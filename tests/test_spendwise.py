"""Unit tests for SpendWise backend routes, validation, recurring logic, and templates."""
from datetime import date, datetime
import re
import unittest

import app as spendwise_app


class FakeCursor:
    def __init__(self, rows_queue=None, lastrowid=1):
        self.rows_queue = list(rows_queue or [])
        self.executed = []
        self.many = []
        self.lastrowid = lastrowid
        self.rowcount = 1
        self._last = []

    def execute(self, sql, params=None):
        self.executed.append((sql, params))
        self._last = self.rows_queue.pop(0) if self.rows_queue else []

    def executemany(self, sql, seq):
        self.many.append((sql, list(seq)))

    def fetchone(self):
        if isinstance(self._last, list):
            return self._last[0] if self._last else None
        return self._last

    def fetchall(self):
        return self._last if isinstance(self._last, list) else []

    def close(self):
        pass


class FakeConn:
    def __init__(self, cursor):
        self.cursor_obj = cursor
        self.committed = False
        self.rolled_back = False

    def cursor(self, dictionary=False):
        return self.cursor_obj

    def commit(self):
        self.committed = True

    def rollback(self):
        self.rolled_back = True

    def close(self):
        pass


class SpendWiseTestCase(unittest.TestCase):
    def setUp(self):
        self.client = spendwise_app.app.test_client()
        self.orig_get_db = spendwise_app.get_db_connection
        self.orig_check = spendwise_app.check_60_day_period

    def tearDown(self):
        spendwise_app.get_db_connection = self.orig_get_db
        spendwise_app.check_60_day_period = self.orig_check

    def _login_session(self, user_id=1):
        with self.client.session_transaction() as sess:
            sess["user_id"] = user_id

    def test_public_routes_render_for_guests_and_logged_in_users(self):
        for route in ["/", "/about", "/how-it-works", "/contact"]:
            resp = self.client.get(route)
            self.assertEqual(resp.status_code, 200, route)

        self._login_session(1)
        for route in ["/", "/about", "/how-it-works", "/contact"]:
            resp = self.client.get(route)
            self.assertEqual(resp.status_code, 200, route)

    def test_protected_apis_require_login(self):
        checks = [
            ("GET", "/api/income"),
            ("POST", "/api/income/bulk"),
            ("GET", "/api/expenses"),
            ("POST", "/api/expenses/bulk"),
            ("GET", "/api/recurring/due"),
            ("POST", "/api/recurring/log"),
            ("GET", "/api/budgets"),
            ("GET", "/api/goals"),
        ]
        for method, path in checks:
            resp = self.client.open(path, method=method, headers={"Accept": "application/json"})
            self.assertEqual(resp.status_code, 401, (method, path))

    def test_contact_form_validation_and_persistence(self):
        bad = self.client.post("/api/contact", json={"name": "", "email": "bad", "message": "hi"})
        self.assertEqual(bad.status_code, 400)

        cur = FakeCursor(lastrowid=42)
        conn = FakeConn(cur)
        spendwise_app.get_db_connection = lambda: conn

        ok = self.client.post("/api/contact", json={
            "name": "Amina",
            "email": "amina@example.com",
            "subject": "Feedback",
            "message": "Love the quick add bar!"
        })
        self.assertEqual(ok.status_code, 201)
        data = ok.get_json()
        self.assertTrue(data["success"])
        self.assertEqual(data["id"], 42)
        self.assertTrue(conn.committed)

    def test_next_recurring_date_calculations(self):
        self.assertEqual(spendwise_app._next_recurring_date(date(2026, 1, 31), "Monthly"), date(2026, 2, 28))
        self.assertEqual(spendwise_app._next_recurring_date(date(2026, 12, 15), "Monthly"), date(2027, 1, 15))
        self.assertEqual(spendwise_app._next_recurring_date(date(2026, 3, 1), "Daily"), date(2026, 3, 2))
        self.assertEqual(spendwise_app._next_recurring_date(date(2026, 3, 1), "Weekly"), date(2026, 3, 8))
        self.assertEqual(spendwise_app._next_recurring_date(date(2024, 2, 29), "Yearly"), date(2025, 2, 28))

    def test_bulk_expenses_and_validation(self):
        self._login_session(1)
        spendwise_app.check_60_day_period = lambda uid: {"expired": False}
        today_str = date.today().strftime("%Y-%m-%d")

        cur = FakeCursor([
            [{"created_at": datetime.now()}],
            [{"created_at": datetime.now()}],
        ])
        conn = FakeConn(cur)
        spendwise_app.get_db_connection = lambda: conn

        resp = self.client.post("/api/expenses/bulk", json={"items": [
            {"description": "Swiggy", "amount": 320, "category": "Food", "expense_date": today_str, "payment_method": "UPI"},
            {"description": "Uber", "amount": 180, "category": "Transport", "expense_date": today_str, "payment_method": "Cash"},
        ]})
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(resp.get_json()["inserted"], 2)
        self.assertTrue(conn.committed)

        # Out-of-policy date should fail with 400
        cur_old = FakeCursor([[{"created_at": datetime.now()}]])
        spendwise_app.get_db_connection = lambda: FakeConn(cur_old)
        bad_resp = self.client.post("/api/expenses/bulk", json={"items": [
            {"description": "Old", "amount": 100, "category": "Food", "expense_date": "2020-01-01"}
        ]})
        self.assertEqual(bad_resp.status_code, 400)

    def test_recurring_due_and_log(self):
        self._login_session(1)
        spendwise_app.check_60_day_period = lambda uid: {"expired": False}

        cur_due = FakeCursor([
            [{"created_at": datetime.now()}],
            [{"id": 10, "title": "House Rent", "amount": 15000, "category": "Rent", "last_date": date(2026, 11, 1), "method": "Bank Transfer", "frequency": "Monthly"}],
            [],
        ])
        spendwise_app.get_db_connection = lambda: FakeConn(cur_due)
        r_due = self.client.get("/api/recurring/due")
        self.assertEqual(r_due.status_code, 200)
        due_list = r_due.get_json()["due"]
        self.assertEqual(len(due_list), 1)
        self.assertEqual(due_list[0]["title"], "House Rent")

        cur_log = FakeCursor([
            [{"created_at": datetime.now()}],
            [{"description": "House Rent", "amount": 15000, "category": "Rent", "expense_date": date(2026, 11, 1), "payment_method": "Bank Transfer", "frequency": "Monthly", "notes": ""}],
            [],
        ])
        conn_log = FakeConn(cur_log)
        spendwise_app.get_db_connection = lambda: conn_log
        r_log = self.client.post("/api/recurring/log", json={"items": [{"kind": "expense", "id": 10}]})
        self.assertEqual(r_log.status_code, 201)
        self.assertEqual(r_log.get_json()["logged"], 1)
        self.assertTrue(conn_log.committed)

    def test_app_templates_share_consistent_sidebar_and_quick_add(self):
        pages = [
            ("dashboard.html", "/dashboard"),
            ("income.html", "/income"),
            ("expenses.html", "/expenses"),
            ("budget.html", "/budget"),
            ("reports.html", "/reports"),
            ("goals.html", "/goals"),
            ("settings.html", "/settings"),
        ]
        sidebars = set()
        for tpl, route in pages:
            with spendwise_app.app.test_request_context(route):
                html = spendwise_app.render_template(tpl)
            self.assertIn("/static/js/quick_entry.js", html, tpl)
            self.assertIn('id="profileBtn"', html, tpl)
            self.assertIn('id="profileMenu"', html, tpl)
            match = re.search(r'<aside class="sidebar".*?</aside>', html, re.S)
            self.assertIsNotNone(match, tpl)
            normalized = re.sub(r'\s*class="active"', "", match.group(0)).replace(' aria-current="page"', "")
            sidebars.add(normalized)
        self.assertEqual(len(sidebars), 1)

    def test_ledger_pages_have_summary_strip_range_filter_and_csv_export(self):
        for tpl, route in [("income.html", "/income"), ("expenses.html", "/expenses")]:
            with spendwise_app.app.test_request_context(route):
                html = spendwise_app.render_template(tpl)
            self.assertIn("sw-ledger-summary", html, tpl)
            self.assertIn("this-month", html, tpl)
            self.assertIn("last-30", html, tpl)
            self.assertIn("last-90", html, tpl)
            self.assertIn("Export CSV", html, tpl)
            self.assertNotIn('id="incomeMonthFilter"', html, tpl)
            self.assertNotIn('id="expenseMonthFilter"', html, tpl)

        with spendwise_app.app.test_request_context("/reports"):
            reports_html = spendwise_app.render_template("reports.html")
        self.assertIn("exportReportCsvBtn", reports_html)
        self.assertIn("last-30", reports_html)
        self.assertIn("last-90", reports_html)

    def test_app_templates_load_ui_js_once(self):
        for tpl, route in [
            ("dashboard.html", "/dashboard"),
            ("income.html", "/income"),
            ("expenses.html", "/expenses"),
            ("budget.html", "/budget"),
            ("reports.html", "/reports"),
            ("goals.html", "/goals"),
            ("settings.html", "/settings"),
        ]:
            with spendwise_app.app.test_request_context(route):
                html = spendwise_app.render_template(tpl)
            self.assertEqual(html.count("/static/js/ui.js"), 1, tpl)

    def test_register_validation_success_and_db_error_handling(self):
        # Missing fields -> 400
        bad = self.client.post("/api/register", json={"first_name": "A", "email": "a@example.com"})
        self.assertEqual(bad.status_code, 400)

        # Duplicate email -> 409
        dup_cur = FakeCursor([[(1,)]])
        spendwise_app.get_db_connection = lambda: FakeConn(dup_cur)
        dup = self.client.post("/api/register", json={
            "first_name": "Aarav",
            "last_name": "Patel",
            "email": "aarav@example.com",
            "password": "password123"
        })
        self.assertEqual(dup.status_code, 409)
        self.assertEqual(dup.get_json()["message"], "Email already registered")

        # Valid registration -> 201
        ok_cur = FakeCursor([[]])
        ok_conn = FakeConn(ok_cur)
        spendwise_app.get_db_connection = lambda: ok_conn
        ok = self.client.post("/api/register", json={
            "first_name": "Aarav",
            "last_name": "Patel",
            "email": "aarav@example.com",
            "password": "password123"
        })
        self.assertEqual(ok.status_code, 201)
        self.assertTrue(ok_conn.committed)

        # Unconfigured / unreachable MySQL -> 503 with clear setup message instead of 500
        def broken_db():
            raise RuntimeError("Access denied for user 'root'@'localhost'")
        spendwise_app.get_db_connection = broken_db
        down = self.client.post("/api/register", json={
            "first_name": "Aarav",
            "last_name": "Patel",
            "email": "aarav@example.com",
            "password": "password123"
        })
        self.assertEqual(down.status_code, 503)
        self.assertIn("Database connection failed", down.get_json()["message"])


if __name__ == "__main__":
    unittest.main()

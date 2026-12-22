import unittest
from unittest.mock import patch

from monitor import check_device


class MonitorTests(unittest.TestCase):
    def test_rejects_invalid_ipv4(self):
        result = check_device("999.1.1.1")
        self.assertEqual(result["status"], "Unknown")
        self.assertIsNone(result["responseTime"])

    @patch("monitor.subprocess.run")
    def test_reports_online_when_ping_succeeds(self, run):
        run.return_value.returncode = 0
        result = check_device("127.0.0.1")
        self.assertEqual(result["status"], "Online")
        self.assertGreaterEqual(result["responseTime"], 0)

    @patch("monitor.subprocess.run")
    def test_reports_offline_when_ping_fails(self, run):
        run.return_value.returncode = 1
        result = check_device("192.0.2.1")
        self.assertEqual(result["status"], "Offline")
        self.assertIsNone(result["responseTime"])

    @patch("monitor.subprocess.run", side_effect=FileNotFoundError)
    def test_reports_missing_ping_utility(self, _run):
        result = check_device("127.0.0.1")
        self.assertEqual(result["status"], "Unknown")
        self.assertIn("ping utility", result["error"])


if __name__ == "__main__":
    unittest.main()

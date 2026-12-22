import ipaddress
import json
import platform
import subprocess
import sys
import time


def check_device(ip_address: str) -> dict:
    try:
        ipaddress.IPv4Address(ip_address)
    except ipaddress.AddressValueError:
        return {"ipAddress": ip_address, "status": "Unknown", "responseTime": None, "error": "A valid IPv4 address is required"}

    if platform.system().lower() == "windows":
        command = ["ping", "-n", "1", "-w", "1500", ip_address]
    else:
        command = ["ping", "-c", "1", "-W", "2", ip_address]

    started = time.perf_counter()
    try:
        result = subprocess.run(command, capture_output=True, text=True, timeout=4, check=False)
        elapsed_ms = round((time.perf_counter() - started) * 1000, 2)
        if result.returncode == 0:
            return {"ipAddress": ip_address, "status": "Online", "responseTime": elapsed_ms}
        return {"ipAddress": ip_address, "status": "Offline", "responseTime": None}
    except subprocess.TimeoutExpired:
        return {"ipAddress": ip_address, "status": "Offline", "responseTime": None}
    except FileNotFoundError:
        return {"ipAddress": ip_address, "status": "Unknown", "responseTime": None, "error": "The system ping utility was not found"}
    except OSError:
        return {"ipAddress": ip_address, "status": "Unknown", "responseTime": None, "error": "The monitoring process could not be started"}


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({"ipAddress": None, "status": "Unknown", "responseTime": None, "error": "Usage: python monitor.py <IPv4_ADDRESS>"}))
        sys.exit(2)
    print(json.dumps(check_device(sys.argv[1])))

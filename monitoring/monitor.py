
import platform
import subprocess
import time
import ipaddress
import json
import sys


def check_device(ip_address):
    try:
        ipaddress.ip_address(ip_address)

        system = platform.system().lower()

        if system == "windows":
            command = ["ping", "-n", "1", "-w", "1000", ip_address]
        else:
            command = ["ping", "-c", "1", "-W", "1", ip_address]

        start_time = time.perf_counter()

        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=3
        )

        response_time = round(
            (time.perf_counter() - start_time) * 1000, 2
        )

        if result.returncode == 0:
            return {
                "ipAddress": ip_address,
                "status": "Online",
                "responseTime": response_time
            }

        return {
            "ipAddress": ip_address,
            "status": "Offline",
            "responseTime": None
        }

    except ValueError:
        return {
            "ipAddress": ip_address,
            "status": "Unknown",
            "error": "Invalid IP address"
        }

    except subprocess.TimeoutExpired:
        return {
            "ipAddress": ip_address,
            "status": "Offline",
            "responseTime": None
        }

    except Exception as error:
        return {
            "ipAddress": ip_address,
            "status": "Unknown",
            "error": str(error)
        }


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({
            "error": "Usage: python monitor.py <IP_ADDRESS>"
        }))
        sys.exit(1)

    print(json.dumps(check_device(sys.argv[1])))

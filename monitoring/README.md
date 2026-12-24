# Python Monitoring Module

## Purpose

This module performs one bounded ICMP reachability check for a single IPv4 address supplied by the backend. The backend obtains that address from a registered device record. The script does not scan address ranges or discover devices.

## Requirements

- Python 3.10 or newer.
- The operating system `ping` utility available on PATH.
- Permission to test the target. Use `127.0.0.1` or a simulated/explicitly authorised lab device for development.

## Run the unit tests

From the repository root:

**Windows PowerShell**
```powershell
cd monitoring
py -m unittest -v
```

If the Python launcher is not available but `python` is on PATH:
```powershell
python -m unittest -v
```

**macOS / Linux**
```bash
cd monitoring
python3 -m unittest -v
```

If Windows reports that Python was not found, install Python from https://www.python.org/downloads/windows/, select **Add Python to PATH**, reopen PowerShell, and check `py --version`.

## Run one manual check

**Windows**
```powershell
py monitor.py 127.0.0.1
```

**macOS / Linux**
```bash
python3 monitor.py 127.0.0.1
```

The program prints one JSON result. Possible statuses:

- `Online`: the ping command received a response.
- `Offline`: the ping command did not receive a response within the bounded check.
- `Unknown`: the address was invalid or the check could not be run conclusively.

An Offline result does not prove that a device is powered off. ICMP may be blocked, deprioritised or lost. Response time is measured around the operating-system ping process and is a coarse observation, not a precision network latency metric.

## Test design

Unit tests mock the operating-system subprocess call. They cover invalid IPv4 input, successful ping, unsuccessful ping and a missing ping utility. The tests do not send network traffic.

"""energy-footprint - what a page load, an image, and a comment actually cost.

Order-of-magnitude arithmetic from published network and device intensities.
Every constant below is a range in the real world; this tool takes the middle.
Use it to compare two choices, not to publish a precise number.
"""

from __future__ import annotations

import argparse
import json
import sys

# ---- constants (documented ranges in README.md) ----------------------------

# kWh per GB moved. Fixed broadband sits well below mobile radio.
TRANSFER_KWH_PER_GB = {
    "fixed": 0.060,
    "wifi": 0.060,
    "4g": 0.150,
    "5g": 0.120,
    "3g": 0.300,
}

# Device draw while the screen is on and the page is being read, in watts.
DEVICE_WATTS = {
    "phone": 2.0,
    "tablet": 5.0,
    "laptop": 30.0,
    "desktop": 80.0,
    "tv": 100.0,
}

# Grams CO2e per kWh of grid electricity. Global average is roughly 450.
GRID_G_PER_KWH = 450.0

# Assumed attention time in seconds, when the caller does not supply one.
DEFAULT_SECONDS = {
    "phone": 45.0,
    "tablet": 60.0,
    "laptop": 90.0,
    "desktop": 90.0,
    "tv": 120.0,
}


def load(
    kb: float,
    device: str = "phone",
    network: str = "4g",
    seconds: float | None = None,
    grid: float = GRID_G_PER_KWH,
) -> dict:
    """Estimate one interaction: bytes moved plus attention time."""
    device = device.lower()
    network = network.lower()
    if device not in DEVICE_WATTS:
        raise ValueError(f"device must be one of {sorted(DEVICE_WATTS)}")
    if network not in TRANSFER_KWH_PER_GB:
        raise ValueError(f"network must be one of {sorted(TRANSFER_KWH_PER_GB)}")

    if seconds is None:
        seconds = DEFAULT_SECONDS[device]

    gb = kb / 1_000_000.0
    transfer_kwh = gb * TRANSFER_KWH_PER_GB[network]
    device_kwh = DEVICE_WATTS[device] * (seconds / 3600.0) / 1000.0
    total_kwh = transfer_kwh + device_kwh

    return {
        "kb": round(kb, 1),
        "device": device,
        "network": network,
        "seconds": round(seconds, 1),
        "wh": round(total_kwh * 1000.0, 3),
        "g_co2e": round(total_kwh * grid, 3),
        "share_transfer_pct": round(100.0 * transfer_kwh / total_kwh, 1) if total_kwh else 0.0,
    }


def at_scale(per: dict, views: int, repeat: float = 1.0) -> dict:
    """Scale one interaction to N of them."""
    total_wh = per["wh"] * views * repeat
    return {
        "views": views,
        "repeat": repeat,
        "kwh": round(total_wh / 1000.0, 3),
        "kg_co2e": round(per["g_co2e"] * views * repeat / 1000.0, 3),
        "km_driven": round(per["g_co2e"] * views * repeat / 170.0, 2),
    }


def main(argv: list[str]) -> int:
    p = argparse.ArgumentParser(description="Estimate the energy cost of a web interaction.")
    p.add_argument("kb", type=float, nargs="?", help="kilobytes transferred")
    p.add_argument("--device", default="phone", choices=sorted(DEVICE_WATTS))
    p.add_argument("--network", default="4g", choices=sorted(TRANSFER_KWH_PER_GB))
    p.add_argument("--seconds", type=float, default=None, help="attention time")
    p.add_argument("--views", type=int, default=None, help="scale to N interactions")
    p.add_argument("--repeat", type=float, default=1.0, help="repeat views per user")
    p.add_argument("--grid", type=float, default=GRID_G_PER_KWH, help="g CO2e per kWh")
    p.add_argument("--json", action="store_true")
    a = p.parse_args(argv)

    if a.kb is None:
        print(TABLE)
        return 0

    one = load(a.kb, a.device, a.network, a.seconds, a.grid)
    out = {"one": one}
    if a.views:
        out["scale"] = at_scale(one, a.views, a.repeat)

    if a.json:
        print(json.dumps(out, indent=2))
        return 0

    print(f"{one['kb']:>10.1f} kB on {one['device']} over {one['network']}, {one['seconds']}s")
    print(f"{'':>10} {one['wh']} Wh   {one['g_co2e']} g CO2e   "
          f"({one['share_transfer_pct']}% transfer, rest is the device being on)")
    if "scale" in out:
        s = out["scale"]
        print(f"{'':>10} x{s['views']} x{s['repeat']}: {s['kwh']} kWh, "
              f"{s['kg_co2e']} kg CO2e, about {s['km_driven']} km in a car")
    return 0


TABLE = """\
Reference points, phone on 4G, 450 g CO2e per kWh:

  0.5 kB   a comment's text              ~0.0003 Wh
   50 kB   a tracking script             ~0.002  Wh
  200 kB   a compressed photo            ~0.004  Wh
  2 000 kB a typical page load (2 MB)    ~0.030  Wh
  8 000 kB an autoplaying hero video     ~0.160  Wh

The device, not the data, is usually the bigger term. A 90-second read on a
laptop draws roughly 100x more energy than the 2 MB that arrived.

  energy-footprint 2000 --device laptop --network wifi --views 100000
"""

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

"""Upload the rebuilt toFixed short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
Replaces TZGD4QUnvQ4, which was deleted before it could publish.
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-tofixed2.mp4",
    "thumb": "",
    "title": "Why 1.005 rounds to 1.00 in JavaScript",
    "desc": (
        "Ask for two decimals and the answer comes back 1.00, not 1.01.\n\n"
        "The method is fine. The literal is not. Most decimal fractions "
        "cannot be held exactly in binary, so the nearest double to 1.005 "
        "is 1.00499999999999989, which falls below the midpoint. Rounding "
        "to two places therefore goes down. The console still prints 1.005 "
        "because it shows the shortest string that reads back as the same "
        "number.\n\n"
        "So money should never live in a float. Store 4599 cents, not 45.99 "
        "dollars.\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #webdev #floatingpoint #shorts"
    ),
    "tags": ["javascript", "tofixed", "floating point", "javascript interview", "webdev", "shorts"],
    "publish_at": "2026-12-10T15:15:00Z",  # 21:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

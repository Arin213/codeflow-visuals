"""Upload the toFixed short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-tofixed.mp4",
    "thumb": "",
    "title": "Why 1.005 becomes 1.00 in JavaScript",
    "desc": (
        "Ask JavaScript for the number 1.005 rounded to two decimals. "
        "You get 1.00.\n\n"
        "The method is not broken. The literal is. Most decimal fractions "
        "cannot be stored exactly in binary, so the nearest double to 1.005 "
        "is 1.00499999999999989, which is smaller. Rounding to two places "
        "therefore goes down. The console prints 1.005 because it stops "
        "after the shortest string that reads back as the same number.\n\n"
        "Which is why money should never live in a float: store 4599 cents, "
        "not 45.99 dollars.\n\n"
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

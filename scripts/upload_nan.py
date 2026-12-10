"""Upload the NaN short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-nan.mp4",
    "thumb": "",
    "title": "Why is NaN not equal to itself?",
    "desc": (
        "NaN === NaN returns false. It is the only value in JavaScript "
        "that fails its own equality test.\n\n"
        "NaN is not one object, it is a result. Any operation that cannot "
        "produce a number leaves one behind: zero divided by zero, a failed "
        "parse, a property that is not there. Two failures are not the same "
        "value, so comparing them is false by definition.\n\n"
        "The odd part is typeof NaN, which answers number. It is a number "
        "that refuses to act like one.\n\n"
        "To test for it, ask instead of comparing. Number.isNaN returns true "
        "for a real NaN and false for everything else.\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #webdev #nan #shorts"
    ),
    "tags": ["javascript", "nan", "javascript interview", "number", "webdev", "shorts"],
    "publish_at": "2026-12-12T15:15:00Z",  # 21:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

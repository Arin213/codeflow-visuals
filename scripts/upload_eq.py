"""Upload the double-equals short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-eq.mp4",
    "thumb": "",
    "title": "Why [] == ![] is true in JavaScript",
    "desc": (
        "An empty array equals not-an-empty-array. Both sides end up as 0, "
        "so the answer is true.\n\n"
        "Step by step: ![] is false because an array is truthy. Then [] == false "
        "converts both sides to numbers, so [] becomes 0 and false becomes 0. "
        "0 == 0, so it is true.\n\n"
        "Triple equals never converts types, so [] === ![] is false.\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #webdev #equality #shorts"
    ),
    "tags": ["javascript", "double equals", "javascript interview", "coercion", "webdev", "shorts"],
    "publish_at": "2026-12-07T14:15:00Z",  # 20:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

"""Upload the sort() short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-sort.mp4",
    "thumb": "",
    "title": "Why JavaScript sorts 10 before 2 (and how to fix it)",
    "desc": (
        "[10, 9, 1].sort() gives [1, 10, 9]. Nothing is broken: with no comparator, "
        "sort() converts every element to a string and compares characters. \"10\" "
        "starts with 1, so it lands before \"9\".\n\n"
        "The fix is one argument: .sort(function (a, b) { return a - b; })\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #webdev #arrays #shorts"
    ),
    "tags": ["javascript", "sort", "arrays", "javascript interview", "webdev", "shorts"],
    "publish_at": "2026-12-06T14:15:00Z",  # 20:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

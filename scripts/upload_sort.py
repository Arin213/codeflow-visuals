"""Upload the sort() short as a scheduled YouTube Short.

Same shape as upload_hoist.py: private + publishAt, no thumbnail.
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-sort.mp4",
    "thumb": "src/videos/shorts/sort/thumb.png",
    "title": "Why sort() puts 10 before 2 (JavaScript sorting, 27 seconds)",
    "desc": (
        "[10, 9, 1].sort() returns [1, 10, 9]. Every element is converted to a "
        "string and compared character by character, so \"10\" lands before \"9\". "
        "Pass a comparator that subtracts b from a and the numbers come back.\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #webdev #sort #shorts"
    ),
    "tags": ["javascript", "array sort", "sorting", "comparator", "shorts"],
    "publish_at": "2026-12-06T14:15:00Z",  # 20:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

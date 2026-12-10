"""Upload the object-identity short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-obj.mp4",
    "thumb": "",
    "title": "Why two identical objects are not equal?",
    "desc": (
        "Two empty objects, and JavaScript says they are not equal.\n\n"
        "Give them the same property and the answer does not change. "
        "Compare one object to itself and it becomes true.\n\n"
        "The comparison never looks inside. An object is a reference, so "
        "each literal creates a new address in memory, and triple equals "
        "compares those addresses rather than their contents. Two objects "
        "with identical properties are two different addresses, so they "
        "are never equal. The same reference compared twice is one "
        "address on both sides, so it passes.\n\n"
        "That is why copying an object and comparing it to the original "
        "always fails, and why some libraries ask you to compare by id.\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #webdev #objects #shorts"
    ),
    "tags": ["javascript", "objects", "reference vs value", "javascript interview", "webdev", "shorts"],
    "publish_at": "2026-12-13T15:15:00Z",  # Dec 13, 21:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

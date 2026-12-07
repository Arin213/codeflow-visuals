"""Upload the delete short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-remove.mp4",
    "thumb": "",
    "title": "Why delete does nothing in JavaScript",
    "desc": (
        "delete arr[1] removes the value, not the slot. The array still has "
        "three places, the middle one is just empty.\n\n"
        "What that means in practice: arr.length is still 3. A map over the array "
        "skips the hole, so you get 2 items. arr.filter(Boolean) drops it too. "
        "Every loop agrees the slot is empty, and every length check says the "
        "array is not shorter.\n\n"
        "arr.splice(1, 1) is the one that actually removes: one item out, "
        "length 2.\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #webdev #arrays #shorts"
    ),
    "tags": ["javascript", "delete", "arrays", "javascript interview", "webdev", "shorts"],
    "publish_at": "2026-12-08T14:15:00Z",  # 20:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

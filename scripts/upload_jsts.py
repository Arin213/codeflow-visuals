"""Upload the JS-vs-TS comparison short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-jsts.mp4",
    "thumb": "",
    "title": "JavaScript vs TypeScript: which one catches the bug?",
    "desc": (
        "Same function, same call, two outcomes.\n\n"
        "In JavaScript, add(1, \"2\") quietly returns the text \"12\" and "
        "the bug ships. In TypeScript the same call stops in your editor, "
        "because the inputs are labelled numbers. The editor then becomes "
        "a safety net: autocomplete knows each value, renames update every "
        "use, and a broken shared shape points at the exact line.\n\n"
        "The cost is a compile step, types to maintain, and a learning "
        "curve for new developers. So: JavaScript when starting fast "
        "matters most, TypeScript when other people read your code. Same "
        "language underneath. One of them checks first.\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #typescript #webdev #shorts"
    ),
    "tags": ["javascript", "typescript", "js vs ts", "webdev", "shorts"],
    "publish_at": "2026-12-14T15:15:00Z",  # Dec 14, 21:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

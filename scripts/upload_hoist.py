"""Upload the hoisting short as a scheduled YouTube Short.

Same shape as upload_v7_shorts.py: private + publishAt, no thumbnail (Shorts
do not use one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-hoist.mp4",
    "thumb": "src/videos/shorts/hoist/thumb.png",
    "title": "Why let throws but var does not (hoisting, 30 seconds)",
    "desc": (
        "Three lines that look identical, three different results. Only the name "
        "moves to the top of the scope - the value stays behind, and let keeps it "
        "locked in the temporal dead zone until the declaration runs.\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #webdev #hoisting #shorts"
    ),
    "tags": ["javascript", "hoisting", "temporal dead zone", "let", "var", "shorts"],
    "publish_at": "2026-12-05T14:15:00Z",  # 20:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

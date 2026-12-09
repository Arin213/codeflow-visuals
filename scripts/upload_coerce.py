"""Upload the coercion short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-coerce.mp4",
    "thumb": "",
    "title": "Why 1 + 1 is 11 but 1 - 1 is 0 in JavaScript",
    "desc": (
        "Two values, two operators, two answers that cannot both be right.\n\n"
        "The plus is the only arithmetic operator that prefers text. If either "
        "side is a string, it appends instead of adding, so 1 + '1' is the "
        "string '11'. Every other operator has no text version at all: minus, "
        "multiply, divide and remainder convert both sides to numbers first, "
        "so 1 - '1' is the number 0.\n\n"
        "One operator, two jobs. The types decide which one runs.\n\n"
        "More JavaScript, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#javascript #webdev #coercion #shorts"
    ),
    "tags": ["javascript", "coercion", "type coercion", "javascript interview", "webdev", "shorts"],
    "publish_at": "2026-12-11T15:15:00Z",  # 21:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

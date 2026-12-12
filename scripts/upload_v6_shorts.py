"""Upload the two V6 vertical shorts as scheduled YouTube Shorts.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
Runs right after the V6 long-form goes live, per the wave rule:
shorts publish AFTER the long-form, pin on the first links the film.
"""

import sys

from upload_v7_shorts import token, upload

FILM = "https://youtu.be/4wUxK93XlNg"

SHORTS = [
    {
        "file": "out/video6-short-first.mp4",
        "thumb": "",
        "title": "Why doesn't useState reset to zero on every render?",
        "desc": (
            "Your component is a function. React runs it top to bottom on "
            "every render. So the count should start at zero again. It "
            "doesn't.\n\n"
            "Full film - Why useState Remembers: " + FILM + "\n\n"
            "#react #useState #javascript #shorts"
        ),
        "tags": ["react", "useState", "hooks", "javascript", "shorts"],
        "publish_at": "2026-12-12T14:30:00Z",  # Dec 12, 20:15 NPT
    },
    {
        "file": "out/video6-short-second.mp4",
        "thumb": "",
        "title": "useState remembers because it is a closure with a box",
        "desc": (
            "The value lives outside your function, in React's world. "
            "Follow the arrow from the function to the box and you are "
            "drawing the exact outward search from the closures film.\n\n"
            "Full film - Why useState Remembers: " + FILM + "\n\n"
            "#react #useState #closures #javascript #shorts"
        ),
        "tags": ["react", "useState", "closures", "javascript", "shorts"],
        "publish_at": "2026-12-12T14:35:00Z",  # Dec 12, 20:20 NPT
    },
]

if __name__ == "__main__":
    at = token()
    for item in SHORTS:
        vid = upload(at, item)
        print("DONE", vid)

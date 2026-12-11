"""Upload the SQL-vs-NoSQL comparison short as a scheduled YouTube Short.

Private + publishAt, no thumbnail (Shorts ignore one in the feed).
"""

import sys

from upload_v7_shorts import token, upload

SHORT = {
    "file": "out/short-sql.mp4",
    "thumb": "",
    "title": "SQL vs NoSQL: which database should you pick?",
    "desc": (
        "Same app, two databases. One forces a shape, one adapts to yours.\n\n"
        "SQL keeps data in tables, like a spreadsheet. Every row follows "
        "the same shape, and questions like orders with their customers "
        "are answered by joining tables in one query. Changing the shape "
        "means planning a migration first.\n\n"
        "NoSQL stores documents. Each one can look different, one fetch "
        "brings everything together, and new fields just appear in new "
        "documents. The freedom has a cost: messy data stays hidden.\n\n"
        "Money, reports and connected data point to SQL. Catalogs, chat "
        "and fast-changing data point to NoSQL. Pick SQL when connections "
        "matter most. Pick NoSQL when the shape keeps changing.\n\n"
        "More explainers, visualised: https://www.youtube.com/playlist?list=PLB04dUwlHGBc\n\n"
        "#sql #nosql #database #webdev #shorts"
    ),
    "tags": ["sql", "nosql", "database", "sql vs nosql", "webdev", "shorts"],
    "publish_at": "2026-12-15T15:15:00Z",  # Dec 15, 21:00 NPT
}

if __name__ == "__main__":
    vid = upload(token(), SHORT)
    print("DONE", vid)
    sys.exit(0 if vid else 1)

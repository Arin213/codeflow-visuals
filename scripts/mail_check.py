"""Read an inbox over IMAP and print the newest messages.

    python scripts/mail_check.py                       # team account, last 7 days
    python scripts/mail_check.py --from joeri          # filter by sender or subject
    python scripts/mail_check.py --account unsung      # second account
    python scripts/mail_check.py --days 30 --all       # include spam + sent counts

Credentials: one Gmail app password file per account, stored outside the repo.
    team   -> ~/.gmail-mcp/app-password.txt          (codeflowvisuals.team@gmail.com)
    unsung -> ~/.gmail-mcp/app-password-unsung.txt   (unsung.apricity01@gmail.com)

An app password is 16 characters and Gmail displays it with three spaces. Both
forms authenticate; the raw value is passed through unchanged on purpose.
"""

import argparse
import email
import imaplib
import os
import sys
from datetime import date, timedelta
from email.header import decode_header

ACCOUNTS = {
    "team": ("codeflowvisuals.team@gmail.com", "app-password.txt"),
    "unsung": ("unsung.apricity01@gmail.com", "app-password-unsung.txt"),
}


def dec(value):
    if not value:
        return ""
    parts = []
    for chunk, enc in decode_header(value):
        parts.append(chunk.decode(enc or "utf-8", "replace") if isinstance(chunk, bytes) else chunk)
    return "".join(parts).replace("\n", " ")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--account", default="team", choices=sorted(ACCOUNTS))
    ap.add_argument("--from", dest="sender", default=None, help="match sender or subject")
    ap.add_argument("--days", type=int, default=7)
    ap.add_argument("--all", action="store_true", help="also count spam and sent")
    args = ap.parse_args()

    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    user, filename = ACCOUNTS[args.account]
    path = os.path.join(os.path.expanduser("~"), ".gmail-mcp", filename)
    if not os.path.exists(path):
        print(f"NO CREDENTIAL: {path}")
        print(f"Create an app password for {user} and save it to that path.")
        return 2
    pw = open(path, encoding="utf-8").read().strip()

    m = imaplib.IMAP4_SSL("imap.gmail.com", timeout=40)
    m.login(user, pw)
    since = (date.today() - timedelta(days=args.days)).strftime("%d-%b-%Y")

    def scan(box, limit=15):
        st, _ = m.select(box, readonly=True)
        if st != "OK":
            return
        if args.sender:
            st, data = m.search(None, "SINCE", since, "TEXT", f'"{args.sender}"')
        else:
            st, data = m.search(None, "SINCE", since)
        ids = data[0].split() if data and data[0] else []
        print(f"== {box}  since {since}: {len(ids)}")
        for i in ids[-limit:]:
            _, d = m.fetch(i, "(BODY.PEEK[HEADER.FIELDS (FROM SUBJECT DATE)])")
            msg = email.message_from_bytes(d[0][1])
            print("  ", dec(msg.get("Date"))[:25], "|", dec(msg.get("From"))[:40], "|", dec(msg.get("Subject"))[:70])

    scan("INBOX")
    if args.all:
        scan('"[Gmail]/Spam"', 5)
        scan('"[Gmail]/Sent Mail"', 5)
    m.logout()
    return 0


if __name__ == "__main__":
    sys.exit(main())

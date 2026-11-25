"""Gmail over IMAP/SMTP with an app password. No OAuth, no token expiry.

    python scripts/gmail_imap.py list [n]            newest n inbox messages
    python scripts/gmail_imap.py search "<query>"    IMAP query, or plain text
    python scripts/gmail_imap.py read <uid>          full body of one message
    python scripts/gmail_imap.py send <to> "<subject>" "<body>"

Credential lives outside the repo: %USERPROFILE%\\.gmail-mcp\\app-password.txt
"""
import email
import email.header
import email.utils
import imaplib
import os
import smtplib
import sys
from email.message import EmailMessage
from pathlib import Path

ADDR = "codeflowvisuals.team@gmail.com"
KEY = Path(os.environ["USERPROFILE"]) / ".gmail-mcp" / "app-password.txt"
IMAP_HOST = "imap.gmail.com"
SMTP_HOST = "smtp.gmail.com"

sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def secret() -> str:
    return KEY.read_text(encoding="utf-8").strip().replace(" ", "")


def dec(raw: str | None) -> str:
    if not raw:
        return ""
    return str(email.header.make_header(email.header.decode_header(raw)))


def connect() -> imaplib.IMAP4_SSL:
    box = imaplib.IMAP4_SSL(IMAP_HOST)
    box.login(ADDR, secret())
    box.select("INBOX", readonly=True)
    return box


def headers(box, uids: list[bytes]) -> None:
    if not uids:
        print("(none)")
        return
    for uid in reversed(uids):
        _, data = box.uid("FETCH", uid, "(BODY.PEEK[HEADER.FIELDS (FROM SUBJECT DATE)])")
        raw = data[0][1]
        msg = email.message_from_bytes(raw)
        when = email.utils.parsedate_to_datetime(msg["Date"] or "") if msg["Date"] else None
        stamp = when.strftime("%d %b %H:%M") if when else "?"
        print(f"{uid.decode():>6}  {stamp:<12} {dec(msg['From'])[:44]:<44} {dec(msg['Subject'])[:60]}")


def body_of(msg) -> str:
    for part in msg.walk():
        if part.get_content_type() == "text/plain" and "attachment" not in str(
            part.get("Content-Disposition") or ""
        ):
            charset = part.get_content_charset() or "utf-8"
            return part.get_payload(decode=True).decode(charset, "replace")
    return "(no text/plain part)"


def main(argv: list[str]) -> int:
    if not argv:
        print(__doc__)
        return 2
    cmd, rest = argv[0], argv[1:]

    if cmd == "list":
        n = int(rest[0]) if rest else 10
        box = connect()
        _, data = box.uid("SEARCH", None, "ALL")
        headers(box, data[0].split()[-n:])
        box.logout()
        return 0

    if cmd == "search":
        query = rest[0]
        if not query.startswith("(") and " " not in query.upper().split(":")[0]:
            crit = f'(SUBJECT "{query}")'
        else:
            crit = query
        box = connect()
        _, data = box.uid("SEARCH", None, crit)
        headers(box, data[0].split()[-20:])
        box.logout()
        return 0

    if cmd == "read":
        uid = rest[0]
        box = connect()
        _, data = box.uid("FETCH", uid, "(RFC822)")
        msg = email.message_from_bytes(data[0][1])
        print(f"From:    {dec(msg['From'])}")
        print(f"To:      {dec(msg['To'])}")
        print(f"Date:    {msg['Date']}")
        print(f"Subject: {dec(msg['Subject'])}")
        print("-" * 60)
        print(body_of(msg)[:6000])
        box.logout()
        return 0

    if cmd == "send":
        to, subject, body = rest[0], rest[1], rest[2]
        msg = EmailMessage()
        msg["From"] = ADDR
        msg["To"] = to
        msg["Subject"] = subject
        msg.set_content(body)
        with smtplib.SMTP_SSL(SMTP_HOST, 465) as s:
            s.login(ADDR, secret())
            s.send_message(msg)
        print(f"sent to {to}: {subject}")
        return 0

    print(f"unknown command: {cmd}")
    return 2


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))

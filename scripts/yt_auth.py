"""One-time YouTube Analytics OAuth setup (desktop/installed-app flow).

Reuses the desktop OAuth client already on this machine
(~/.gmail-mcp/gcp-oauth.keys.json) and asks Google for read-only access to
YouTube Analytics. Saves a refresh token to ~/.yt-analytics/token.json.

Run:  python scripts/yt_auth.py
Then: python scripts/yt_stats.py
"""
import http.server
import json
import os
import socketserver
import sys
import threading
import time
import urllib.parse
import webbrowser

import requests

sys.stdout.reconfigure(encoding="utf-8")

KEYS = os.path.expanduser("~/.gmail-mcp/gcp-oauth.keys.json")
STORE = os.path.expanduser("~/.yt-analytics")
TOKEN = os.path.join(STORE, "token.json")
PORT = 8765
REDIRECT = f"http://127.0.0.1:{PORT}/"
SCOPES = [
    "https://www.googleapis.com/auth/yt-analytics.readonly",  # read stats
    "https://www.googleapis.com/auth/youtube.upload",          # upload + schedule
    "https://www.googleapis.com/auth/youtube.force-ssl",       # edit metadata, thumbnails, playlists, comments
]
SCOPE = " ".join(SCOPES)

AUTH = "https://accounts.google.com/o/oauth2/v2/auth"
EXCHANGE = "https://oauth2.googleapis.com/token"


def client():
    d = json.load(open(KEYS, encoding="utf-8"))["installed"]
    return d["client_id"], d["client_secret"]


def main():
    client_id, client_secret = client()
    got = {}

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = urllib.parse.urlparse(self.path).query
            params = urllib.parse.parse_qs(q)
            got.update({k: v[0] for k, v in params.items()})
            body = b"<h2>CodeFlow: authorization received.</h2><p>Close this tab.</p>"
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *a):
            pass

    url = AUTH + "?" + urllib.parse.urlencode({
        "client_id": client_id,
        "redirect_uri": REDIRECT,
        "response_type": "code",
        "scope": SCOPE,
        "access_type": "offline",
        "prompt": "consent",
    })

    httpd = socketserver.TCPServer(("127.0.0.1", PORT), Handler)
    threading.Thread(target=httpd.handle_request, daemon=True).start()

    print("Open this URL and approve:\n\n" + url + "\n")
    try:
        webbrowser.open(url)
    except Exception:
        pass
    print(f"Waiting for the redirect on {REDIRECT} ...")

    httpd.timeout = 300
    while not got:
        time.sleep(0.2)
    httpd.server_close()

    if "error" in got:
        print("Google returned an error:", got["error"], got.get("error_description", ""))
        return 1
    code = got.get("code")
    if not code:
        print("No code received.")
        return 1

    r = requests.post(EXCHANGE, data={
        "code": code,
        "client_id": client_id,
        "client_secret": client_secret,
        "redirect_uri": REDIRECT,
        "grant_type": "authorization_code",
    }, timeout=30)
    if r.status_code != 200:
        print("Token exchange failed:", r.status_code, r.text[:400])
        return 1
    tok = r.json()
    if "refresh_token" not in tok:
        print("No refresh_token returned. Revoke the app and retry with prompt=consent.")
        print(json.dumps(tok, indent=2)[:400])
        return 1

    os.makedirs(STORE, exist_ok=True)
    json.dump(tok, open(TOKEN, "w", encoding="utf-8"), indent=2)
    try:
        os.chmod(TOKEN, 0o600)
    except Exception:
        pass
    print(f"Saved {TOKEN}")
    print("Refresh token expires in ~7 days while the Cloud project stays in Testing.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

#!/usr/bin/env python3
"""Zero-dependency local server for Rufoof brand consultation & live results."""

import json
import os
import secrets
import threading
import time
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
VOTES_FILE = os.path.join(BASE_DIR, "votes.json")
LOCK = threading.Lock()


def read_votes():
    if not os.path.exists(VOTES_FILE):
        return []
    try:
        with open(VOTES_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except (json.JSONDecodeError, OSError):
        return []


def write_votes(votes):
    tmp_path = VOTES_FILE + ".tmp"
    with open(tmp_path, "w", encoding="utf-8") as f:
        json.dump(votes, f, ensure_ascii=False, indent=2)
    os.replace(tmp_path, VOTES_FILE)


def to_int_range(val, low, high):
    try:
        n = int(val)
    except (TypeError, ValueError):
        return None
    return n if low <= n <= high else None


class RufoofHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/votes":
            self.send_response(204)
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.end_headers()
            return
        self.send_error(404)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/votes":
            with LOCK:
                votes = read_votes()
            return self.send_json({"votes": votes, "storage": "local-json"})
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/votes":
            return self.send_json({"error": "Not found"}, 404)

        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            body = json.loads(raw.decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            return self.send_json({"error": "Invalid JSON body"}, 400)

        voter_name = body.get("voterName", "")
        voter_name = voter_name.strip() if isinstance(voter_name, str) else ""
        if len(voter_name) < 2:
            return self.send_json({"error": "يرجى إدخال الاسم الكريم (حرفين على الأقل)"}, 400)

        palette_id = to_int_range(body.get("paletteId"), 1, 3)
        font_id = to_int_range(body.get("fontId"), 1, 3)
        logo_id = to_int_range(body.get("logoId"), 1, 3)
        raw_tag = body.get("taglineId", 1)
        tagline_id = 1 if raw_tag in (None, "") else to_int_range(raw_tag, 1, 3)

        if not (palette_id and font_id and logo_id and tagline_id):
            return self.send_json({"error": "خيارات التصويت غير صالحة"}, 400)

        voter_role = body.get("voterRole", "")
        voter_role = voter_role.strip()[:80] if isinstance(voter_role, str) else ""
        notes = body.get("notes", "")
        notes = notes.strip()[:1200] if isinstance(notes, str) else ""

        norm_name = voter_name.lower()
        now = datetime.now(timezone.utc).isoformat()

        with LOCK:
            votes = read_votes()
            existing_idx = next(
                (i for i, v in enumerate(votes)
                 if isinstance(v.get("voterName"), str) and v["voterName"].strip().lower() == norm_name),
                -1,
            )
            if existing_idx >= 0:
                vote_id = votes[existing_idx].get("id") or f"v_{int(time.time()*1000)}_{secrets.token_hex(3)}"
                votes.pop(existing_idx)
                updated = True
            else:
                vote_id = f"v_{int(time.time()*1000)}_{secrets.token_hex(3)}"
                updated = False

            vote = {
                "id": vote_id,
                "voterName": voter_name[:80],
                "voterRole": voter_role,
                "paletteId": palette_id,
                "fontId": font_id,
                "logoId": logo_id,
                "taglineId": tagline_id,
                "notes": notes,
                "submittedAt": now,
                "updated": updated,
            }
            votes.insert(0, vote)
            write_votes(votes)

        return self.send_json({
            "ok": True,
            "vote": vote,
            "totalVotes": len(votes),
            "storage": "local-json",
        })

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/votes":
            return self.send_json({"error": "Not found"}, 404)

        qs = parse_qs(parsed.query)
        delete_all = qs.get("all", [""])[0] == "true"
        vote_id = qs.get("id", [""])[0]

        with LOCK:
            votes = read_votes()
            if delete_all:
                votes = []
            elif vote_id:
                votes = [v for v in votes if v.get("id") != vote_id]
            else:
                return self.send_json({"error": "Missing id or all=true parameter"}, 400)
            write_votes(votes)

        return self.send_json({"ok": True, "totalVotes": len(votes), "storage": "local-json"})

    def log_message(self, format, *args):
        print(f"[rufoof] {self.address_string()} - {format % args}")


def main():
    port = int(os.environ.get("PORT", "8765"))
    server = ThreadingHTTPServer(("0.0.0.0", port), RufoofHandler)
    print(f"Rufoof voting server running on http://localhost:{port}/")
    print(f"Results dashboard: http://localhost:{port}/results.html")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down...")
        server.server_close()


if __name__ == "__main__":
    main()

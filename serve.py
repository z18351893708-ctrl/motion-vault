#!/usr/bin/env python3
"""
Motion Vault V4 Local Server (port 8765):
  - Serves /Volumes/扩展存储/antigravity/ with HTTP Range support (smooth MP4/MP3 scrubbing)
  - Real PBKDF2-SHA256 Account/Email Auth API:
      POST /motion-vault/api/auth/register
      POST /motion-vault/api/auth/login
      GET  /motion-vault/api/auth/me
      POST /motion-vault/api/auth/logout
  - Material Upload API (saves user uploads directly to external drive & auto-rebuilds vault_data.js):
      POST /motion-vault/api/upload
"""

import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import subprocess
import sys
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path("/Volumes/扩展存储/antigravity")
VAULT = ROOT / "motion-vault"
ASSETS = ROOT / "auto-edit/assets"
USERS_FILE = VAULT / "data/users.json"
MANIFEST_FILE = VAULT / "data/v3_manifest.json"
USED_FILE = VAULT / "data/used_assets.json"
SESSIONS = {}  # token -> {username, email, role, exp}


def hash_pw(password: str, salt: str = None) -> tuple[str, str]:
    salt = salt or secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 120000)
    return salt, dk.hex()


def load_users() -> dict:
    USERS_FILE.parent.mkdir(parents=True, exist_ok=True)
    if USERS_FILE.exists():
        try:
            return json.loads(USERS_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    # Seed default owner account
    salt, h = hash_pw("Vault2026!")
    data = {
        "users": [
            {
                "username": "creator",
                "email": "creator@motionvault.local",
                "salt": salt,
                "pwHash": h,
                "role": "owner",
                "createdAt": "2026-11-26",
            }
        ]
    }
    USERS_FILE.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    return data


def save_users(data: dict):
    USERS_FILE.parent.mkdir(parents=True, exist_ok=True)
    USERS_FILE.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def find_user(users_data: dict, identifier: str):
    key = identifier.strip().lower()
    for u in users_data.get("users", []):
        if u["username"].lower() == key or u["email"].lower() == key:
            return u
    return None


class VaultHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def _send_json(self, code: int, obj: dict):
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _read_json(self) -> dict:
        n = int(self.headers.get("Content-Length", "0"))
        if n <= 0 or n > 35 * 1024 * 1024:
            return {}
        return json.loads(self.rfile.read(n).decode("utf-8"))

    def _get_session(self):
        auth = self.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            tok = auth[7:].strip()
            sess = SESSIONS.get(tok)
            if sess and sess["exp"] > time.time():
                return sess
        return None

    def do_POST(self):
        if self.path == "/motion-vault/api/auth/login":
            body = self._read_json()
            ident = (body.get("identifier") or "").strip()
            pw = body.get("password") or ""
            users_data = load_users()
            u = find_user(users_data, ident)
            if not u:
                return self._send_json(401, {"ok": False, "error": "账号或邮箱不存在"})
            _, h = hash_pw(pw, u["salt"])
            if not hmac.compare_digest(h, u["pwHash"]):
                return self._send_json(401, {"ok": False, "error": "密码错误"})
            tok = secrets.token_urlsafe(32)
            SESSIONS[tok] = {"username": u["username"], "email": u["email"], "role": u.get("role", "member"), "exp": time.time() + 86400 * 14}
            return self._send_json(200, {"ok": True, "token": tok, "user": {"username": u["username"], "email": u["email"], "role": u.get("role", "member")}})

        if self.path == "/motion-vault/api/auth/register":
            body = self._read_json()
            username = (body.get("username") or "").strip()
            email = (body.get("email") or "").strip().lower()
            pw = body.get("password") or ""
            if len(username) < 2 or "@" not in email or len(pw) < 6:
                return self._send_json(400, {"ok": False, "error": "用户名至少2位、需填有效邮箱、密码至少6位"})
            users_data = load_users()
            if find_user(users_data, username) or find_user(users_data, email):
                return self._send_json(409, {"ok": False, "error": "该用户名或邮箱已被注册"})
            salt, h = hash_pw(pw)
            new_u = {"username": username, "email": email, "salt": salt, "pwHash": h, "role": "member", "createdAt": time.strftime("%Y-%m-%d")}
            users_data["users"].append(new_u)
            save_users(users_data)
            tok = secrets.token_urlsafe(32)
            SESSIONS[tok] = {"username": username, "email": email, "role": "member", "exp": time.time() + 86400 * 14}
            return self._send_json(200, {"ok": True, "token": tok, "user": {"username": username, "email": email, "role": "member"}})

        if self.path == "/motion-vault/api/auth/logout":
            auth = self.headers.get("Authorization", "")
            if auth.startswith("Bearer "):
                SESSIONS.pop(auth[7:].strip(), None)
            return self._send_json(200, {"ok": True})

        if self.path == "/motion-vault/api/auth/change-password":
            sess = self._get_session()
            if not sess:
                return self._send_json(401, {"ok": False, "error": "请先登录"})
            body = self._read_json()
            old_pw = body.get("oldPassword") or ""
            new_pw = body.get("newPassword") or ""
            if len(new_pw) < 6:
                return self._send_json(400, {"ok": False, "error": "新密码至少需要 6 位"})
            users_data = load_users()
            u = find_user(users_data, sess["username"])
            if not u:
                return self._send_json(404, {"ok": False, "error": "用户不存在"})
            _, h = hash_pw(old_pw, u["salt"])
            if not hmac.compare_digest(h, u["pwHash"]):
                return self._send_json(400, {"ok": False, "error": "原密码不正确"})
            salt, nh = hash_pw(new_pw)
            u["salt"], u["pwHash"] = salt, nh
            save_users(users_data)
            return self._send_json(200, {"ok": True})

        if self.path == "/motion-vault/api/auth/profile":
            sess = self._get_session()
            if not sess:
                return self._send_json(401, {"ok": False, "error": "请先登录"})
            body = self._read_json()
            new_email = (body.get("email") or "").strip().lower()
            new_display = (body.get("displayName") or "").strip()[:28]
            users_data = load_users()
            u = find_user(users_data, sess["username"])
            if not u:
                return self._send_json(404, {"ok": False, "error": "用户不存在"})
            if new_email and "@" in new_email:
                u["email"] = new_email
                sess["email"] = new_email
            if new_display:
                u["displayName"] = new_display
                sess["displayName"] = new_display
            save_users(users_data)
            return self._send_json(200, {"ok": True, "user": {"username": u["username"], "email": u["email"], "displayName": u.get("displayName", u["username"]), "role": u.get("role", "member")}})

        if self.path == "/motion-vault/api/used/toggle":
            if not self._get_session():
                return self._send_json(401, {"ok": False, "error": "请先登录"})
            body = self._read_json()
            aid = (body.get("id") or "").strip()
            video = (body.get("video") or "手动标记常用").strip()[:60]
            note = (body.get("note") or "剪辑项目已调用").strip()[:80]
            used_data = json.loads(USED_FILE.read_text(encoding="utf-8")) if USED_FILE.exists() else {"used": []}
            arr = used_data.get("used", [])
            exists = any(x.get("id") == aid for x in arr)
            if exists:
                arr = [x for x in arr if x.get("id") != aid]
            else:
                arr.insert(0, {"id": aid, "video": video, "usedAt": time.strftime("%Y-%m-%d"), "note": note})
            used_data["used"] = arr
            USED_FILE.write_text(json.dumps(used_data, ensure_ascii=False, indent=2), encoding="utf-8")
            return self._send_json(200, {"ok": True, "used": not exists, "list": arr})

        if self.path == "/motion-vault/api/upload":
            if not self._get_session():
                return self._send_json(401, {"ok": False, "error": "请先登录后再上传素材"})
            body = self._read_json()
            cat = body.get("category") or "philosophy"
            title = (body.get("title") or "自定义素材").strip()[:48]
            tag = (body.get("tag") or "个人收藏").strip()[:24]
            desc = (body.get("desc") or "创作过程中随手收录的优质素材").strip()[:120]
            orig_name = (body.get("filename") or "upload.png").strip()
            b64 = body.get("dataBase64") or ""
            if "," in b64:
                b64 = b64.split(",", 1)[1]
            try:
                raw = base64.b64decode(b64)
            except Exception:
                return self._send_json(400, {"ok": False, "error": "文件解码失败"})

            ext = Path(orig_name).suffix.lower() or ".png"
            safe_stem = re.sub(r"[^a-zA-Z0-9_-]", "_", Path(orig_name).stem)[:32] or "item"
            fname = f"user_{int(time.time())}_{safe_stem}{ext}"

            if cat == "characters":
                out_dir = ASSETS / "characters"
            elif cat == "lottie":
                out_dir = ASSETS / "lottie"
            elif cat in ("philosophy", "landmarks", "tech_pc", "objects", "business_mood"):
                out_dir = ASSETS / "photos" / cat
            else:
                out_dir = ASSETS / "photos" / "business_mood"
            out_dir.mkdir(parents=True, exist_ok=True)
            (out_dir / fname).write_bytes(raw)

            manifest = json.loads(MANIFEST_FILE.read_text(encoding="utf-8")) if MANIFEST_FILE.exists() else {}
            manifest.setdefault(cat, {})[fname] = {"title": title, "tag": tag, "desc": desc}
            MANIFEST_FILE.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

            # Rebuild vault_data.js + web_assets immediately!
            subprocess.run([sys.executable, str(VAULT / "build_data.py")], check=False)
            return self._send_json(200, {"ok": True, "filename": fname, "category": cat})

        return self._send_json(404, {"ok": False, "error": "Not found"})

    def do_GET(self):
        if self.path == "/motion-vault/api/auth/me":
            sess = self._get_session()
            if not sess:
                return self._send_json(401, {"ok": False})
            return self._send_json(200, {"ok": True, "user": {"username": sess["username"], "email": sess["email"], "role": sess["role"]}})

        range_header = self.headers.get("Range")
        if not range_header:
            return super().do_GET()

        path = self.translate_path(self.path)
        if not os.path.isfile(path):
            return self.send_error(404, "File not found")

        file_size = os.path.getsize(path)
        m = re.match(r"bytes=(\d+)-(\d*)", range_header)
        if not m:
            return super().do_GET()
        start = int(m.group(1))
        end = int(m.group(2)) if m.group(2) else file_size - 1
        end = min(end, file_size - 1)
        if start > end or start >= file_size:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{file_size}")
            self.end_headers()
            return

        length = end - start + 1
        ctype = self.guess_type(path)
        self.send_response(206)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
        self.send_header("Content-Length", str(length))
        self.end_headers()

        with open(path, "rb") as f:
            f.seek(start)
            remaining = length
            while remaining > 0:
                chunk = f.read(min(65536, remaining))
                if not chunk:
                    break
                try:
                    self.wfile.write(chunk)
                except BrokenPipeError:
                    break
                remaining -= len(chunk)

    def log_message(self, format, *args):
        pass


if __name__ == "__main__":
    load_users()
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    server = ThreadingHTTPServer(("127.0.0.1", port), VaultHandler)
    print(f"Motion Vault V4 Auth+Range Server listening on http://127.0.0.1:{port}/motion-vault/", flush=True)
    server.serve_forever()

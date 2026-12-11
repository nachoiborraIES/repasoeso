#!/usr/bin/env python3
"""Servidor local de previsualización compatible con la estructura Jekyll del proyecto."""

import http.server
import json
import mimetypes
import os
import re
import socketserver
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
PORT = 4000


def parse_front_matter(text: str):
    """Extrae el front matter YAML simple y el cuerpo de una plantilla o página."""
    if not text.startswith("---"):
        return {}, text
    parts = re.split(r"^---\s*$", text, maxsplit=2, flags=re.MULTILINE)
    if len(parts) < 3:
        return {}, text
    raw_yaml, body = parts[1], parts[2].lstrip("\r\n")
    meta = {}
    current_list_key = None
    current_item = None

    for line in raw_yaml.splitlines():
        if not line.strip() or line.strip().startswith("#"):
            continue
        if re.match(r"^\s*-\s+", line) and current_list_key:
            item_str = re.sub(r"^\s*-\s+", "", line).strip()
            if ":" in item_str:
                k, v = item_str.split(":", 1)
                current_item = {k.strip(): v.strip().strip('"\'')}
                meta[current_list_key].append(current_item)
            else:
                meta[current_list_key].append(item_str.strip('"\''))
                current_item = None
        elif line.startswith("  ") and current_item is not None and ":" in line:
            k, v = line.strip().split(":", 1)
            current_item[k.strip()] = v.strip().strip('"\'')
        elif ":" in line:
            k, v = line.split(":", 1)
            key = k.strip()
            val = v.strip().strip('"\'')
            if val == "":
                meta[key] = []
                current_list_key = key
                current_item = None
            else:
                meta[key] = val
                current_list_key = None
                current_item = None
    return meta, body


def load_site_data():
    """Carga _config.yml (básico) y los JSON en _data/."""
    site = {
        "title": "Repaso ESO y Bachillerato",
        "description": "Recursos de estudio, apuntes y ejercicios de repaso para ESO y Bachillerato.",
        "lang": "es",
        "baseurl": "",
        "data": {"menus": {}},
    }
    cfg_path = ROOT / "_config.yml"
    if cfg_path.exists():
        for line in cfg_path.read_text(encoding="utf-8").splitlines():
            if ":" in line and not line.strip().startswith("#") and not line.startswith(" "):
                k, v = line.split(":", 1)
                key = k.strip()
                if key in ("title", "description", "lang"):
                    site[key] = v.strip().strip('"\'')

    materias_path = ROOT / "_data" / "materias.json"
    if materias_path.exists():
        site["data"]["materias"] = json.loads(materias_path.read_text(encoding="utf-8"))

    menus_dir = ROOT / "_data" / "menus"
    if menus_dir.is_dir():
        for f in menus_dir.glob("*.json"):
            site["data"]["menus"][f.stem] = json.loads(f.read_text(encoding="utf-8"))

    return site


def resolve_var(expr: str, ctx: dict):
    """Resuelve una variable o literal con soporte básico de filtros Liquid."""
    parts = [p.strip() for p in expr.split("|")]
    val = eval_atom(parts[0], ctx)

    for flt in parts[1:]:
        if flt == "relative_url":
            s = str(val or "")
            if not s.startswith("/") and "://" not in s:
                s = "/" + s
            val = s
        elif flt.startswith("default:"):
            arg = flt.split(":", 1)[1].strip()
            if not val:
                val = eval_atom(arg, ctx)
        elif flt.startswith("append:"):
            arg = flt.split(":", 1)[1].strip()
            val = str(val or "") + str(eval_atom(arg, ctx) or "")
        elif flt.startswith("slice:"):
            args = [int(x.strip()) for x in flt.split(":", 1)[1].split(",")]
            s = str(val or "")
            val = s[args[0] : args[0] + args[1]] if len(args) == 2 else s[args[0]]
    return val


def eval_atom(token: str, ctx: dict):
    token = token.strip()
    if token == "nil" or token == "null":
        return None
    if token == "true":
        return True
    if token == "false":
        return False
    if (token.startswith("'") and token.endswith("'")) or (token.startswith('"') and token.endswith('"')):
        return token[1:-1]
    if token.isdigit():
        return int(token)

    # Soporte para corchetes como site.data.menus[page.materia]
    bracket_match = re.match(r"^([a-zA-Z0-9_.]+)\[([^\]]+)\](.*)$", token)
    if bracket_match:
        base = resolve_path(bracket_match.group(1), ctx)
        key = eval_atom(bracket_match.group(2), ctx)
        if isinstance(base, dict) and key is not None:
            val = base.get(key)
        else:
            val = None
        rest = bracket_match.group(3).lstrip(".")
        if rest and isinstance(val, dict):
            return resolve_path(rest, {"_root": val}, root_obj=val)
        return val

    return resolve_path(token, ctx)


def resolve_path(path: str, ctx: dict, root_obj=None):
    parts = path.split(".")
    cur = root_obj if root_obj is not None else ctx
    for p in parts:
        if isinstance(cur, dict) and p in cur:
            cur = cur[p]
        else:
            return None
    return cur


def eval_condition(cond: str, ctx: dict) -> bool:
    if " or " in cond:
        return any(eval_condition(c.strip(), ctx) for c in cond.split(" or "))
    if " and " in cond:
        return all(eval_condition(c.strip(), ctx) for c in cond.split(" and "))
    if " contains " in cond:
        left, right = cond.split(" contains ", 1)
        lv = str(eval_atom(left.strip(), ctx) or "")
        rv = str(eval_atom(right.strip(), ctx) or "")
        return rv in lv
    if " == " in cond:
        left, right = cond.split(" == ", 1)
        return eval_atom(left.strip(), ctx) == eval_atom(right.strip(), ctx)
    if " != " in cond:
        left, right = cond.split(" != ", 1)
        return eval_atom(left.strip(), ctx) != eval_atom(right.strip(), ctx)
    return bool(eval_atom(cond.strip(), ctx))


TOKEN_RE = re.compile(r"(\{\{.*?\}\}|\{%.*?%\})", re.DOTALL)


def render_liquid(template: str, ctx: dict) -> str:
    tokens = TOKEN_RE.split(template)
    output, _ = _render_tokens(tokens, 0, ctx, stop_tags=set())
    return output


def _render_tokens(tokens, idx, ctx, stop_tags):
    out = []
    n = len(tokens)
    while idx < n:
        tok = tokens[idx]
        if tok.startswith("{{") and tok.endswith("}}"):
            expr = tok[2:-2].strip()
            val = resolve_var(expr, ctx)
            out.append("" if val is None else str(val))
            idx += 1
        elif tok.startswith("{%") and tok.endswith("%}"):
            tag = tok[2:-2].strip()
            cmd = tag.split()[0] if tag else ""
            if cmd in stop_tags:
                return "".join(out), idx

            if cmd == "assign":
                body = tag[len("assign") :].strip()
                var_name, expr = body.split("=", 1)
                ctx[var_name.strip()] = resolve_var(expr.strip(), ctx)
                idx += 1
            elif cmd == "include":
                rest = tag[len("include") :].strip()
                parts = rest.split()
                inc_name = parts[0]
                inc_ctx = dict(ctx)
                inc_vars = {}
                for p in parts[1:]:
                    if "=" in p:
                        k, v = p.split("=", 1)
                        inc_vars[k.strip()] = eval_atom(v.strip(), ctx)
                inc_ctx["include"] = inc_vars
                inc_path = ROOT / "_includes" / inc_name
                if inc_path.exists():
                    out.append(render_liquid(inc_path.read_text(encoding="utf-8"), inc_ctx))
                idx += 1
            elif cmd in ("if", "unless"):
                cond = tag[len(cmd) :].strip()
                cond_val = eval_condition(cond, ctx)
                if cmd == "unless":
                    cond_val = not cond_val
                true_body, next_idx = _render_tokens(tokens, idx + 1, ctx, {"else", f"end{cmd}"})
                false_body = ""
                if next_idx < n and tokens[next_idx][2:-2].strip() == "else":
                    false_body, next_idx = _render_tokens(tokens, next_idx + 1, ctx, {f"end{cmd}"})
                out.append(true_body if cond_val else false_body)
                idx = next_idx + 1
            elif cmd == "for":
                m = re.match(r"for\s+(\w+)\s+in\s+(.+)", tag)
                var_name, list_expr = m.group(1), m.group(2).strip()
                items = eval_atom(list_expr, ctx) or []
                body_start = idx + 1
                # Encontrar endfor correspondiente
                _, end_idx = _render_tokens(tokens, body_start, dict(ctx), {"endfor"})
                block_tokens = tokens[body_start:end_idx]
                total = len(items)
                for i, item in enumerate(items):
                    loop_ctx = dict(ctx)
                    loop_ctx[var_name] = item
                    loop_ctx["forloop"] = {
                        "index": i + 1,
                        "index0": i,
                        "first": i == 0,
                        "last": i == total - 1,
                        "length": total,
                    }
                    rendered_item, _ = _render_tokens(block_tokens, 0, loop_ctx, set())
                    out.append(rendered_item)
                idx = end_idx + 1
            else:
                idx += 1
        else:
            out.append(tok)
            idx += 1
    return "".join(out), idx


def render_page(file_path: Path) -> bytes:
    site = load_site_data()
    raw = file_path.read_text(encoding="utf-8")
    page_meta, content = parse_front_matter(raw)
    ctx = {"site": site, "page": page_meta}
    rendered = render_liquid(content, ctx)

    layout_name = page_meta.get("layout")
    while layout_name:
        layout_path = ROOT / "_layouts" / f"{layout_name}.html"
        if not layout_path.exists():
            break
        l_meta, l_body = parse_front_matter(layout_path.read_text(encoding="utf-8"))
        ctx["content"] = rendered
        rendered = render_liquid(l_body, ctx)
        layout_name = l_meta.get("layout")

    return rendered.encode("utf-8")


class JekyllPreviewHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        req_path = unquote(self.path.split("?", 1)[0]).lstrip("/")
        target = ROOT / req_path

        if target.is_dir():
            target = target / "index.html"
        elif not target.exists() and (ROOT / f"{req_path}.html").exists():
            target = ROOT / f"{req_path}.html"

        if not target.exists() or not target.is_file():
            self.send_error(404, f"Archivo no encontrado: /{req_path}")
            return

        if target.suffix == ".html":
            try:
                body = render_page(target)
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
            except Exception as exc:
                self.send_error(500, f"Error renderizando {req_path}: {exc}")
        else:
            ctype, _ = mimetypes.guess_type(str(target))
            data = target.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", ctype or "application/octet-stream")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

    def log_message(self, format, *args):
        print(f"[preview] {self.address_string()} - {format % args}")


if __name__ == "__main__":
    os.chdir(ROOT)
    with socketserver.TCPServer(("127.0.0.1", PORT), JekyllPreviewHandler) as httpd:
        print(f"Servidor de previsualizacion activo en http://localhost:{PORT}/")
        httpd.serve_forever()

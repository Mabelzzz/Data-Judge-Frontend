#!/usr/bin/env python3
import io
import json
import os
import re
import zipfile
from typing import Any, List, Tuple


def parse_concatenated_json(text: str) -> List[Any]:
    """
    Parse text that may contain:
    - a JSON array
    - multiple JSON objects concatenated (no commas)
    - objects separated by whitespace/newlines

    Returns a list of parsed JSON objects.
    """
    s = text.strip()
    if not s:
        return []

    # If it's already a valid JSON (e.g., array), load directly.
    try:
        obj = json.loads(s)
        if isinstance(obj, list):
            return obj
        return [obj]
    except json.JSONDecodeError:
        pass

    # Otherwise: decode sequential JSON objects using raw_decode
    decoder = json.JSONDecoder()
    i = 0
    n = len(s)
    out: List[Any] = []

    while i < n:
        # Skip whitespace
        while i < n and s[i].isspace():
            i += 1
        if i >= n:
            break

        # Skip separators if any (commas between objects, or stray chars)
        if s[i] in ",;":
            i += 1
            continue

        try:
            obj, end = decoder.raw_decode(s, i)
            out.append(obj)
            i = end
        except json.JSONDecodeError:
            # Attempt to recover:
            # find next plausible JSON start '{' or '[' and jump
            nxt_curly = s.find("{", i + 1)
            nxt_brack = s.find("[", i + 1)
            candidates = [x for x in [nxt_curly, nxt_brack] if x != -1]
            if not candidates:
                break
            i = min(candidates)

    return out


def slugify(name: str) -> str:
    name = name.strip().lower()
    name = re.sub(r"[^a-z0-9]+", "_", name)
    name = re.sub(r"_+", "_", name).strip("_")
    return name or "reviews"


def main(
    zip_path: str = "data2.zip",
    out_dir: str = "out_array_json22",
):
    if not os.path.exists(zip_path):
        raise SystemExit(f"❌ ZIP not found: {zip_path}")

    os.makedirs(out_dir, exist_ok=True)

    with zipfile.ZipFile(zip_path, "r") as z:
        members = [m for m in z.namelist() if not m.endswith("/")]

        if not members:
            raise SystemExit("❌ ZIP has no files.")

        print(f"✅ Found {len(members)} file(s) in {zip_path}")
        converted = 0

        for member in members:
            raw = z.read(member)

            # Try decode as UTF-8 (most common)
            try:
                text = raw.decode("utf-8")
            except UnicodeDecodeError:
                # fallback: windows-1252 (rare) — you can add more if needed
                text = raw.decode("cp1252", errors="replace")

            arr = parse_concatenated_json(text)

            # Build output filename:
            base = os.path.basename(member)
            base_no_ext = os.path.splitext(base)[0]
            out_name = f"{base_no_ext}.array.json"
            out_path = os.path.join(out_dir, out_name)

            with open(out_path, "w", encoding="utf-8") as f:
                json.dump(arr, f, ensure_ascii=False, indent=2)

            print(f"  → {member}  ==>  {out_path}  ({len(arr)} item(s))")
            converted += 1

        print(f"\n🎉 Done. Converted {converted} file(s). Output folder: {out_dir}")


if __name__ == "__main__":
    main()

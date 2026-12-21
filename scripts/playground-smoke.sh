#!/usr/bin/env bash
# Usage: WP_PLAYGROUND_CLI=/path/to/wp-playground-cli bash scripts/playground-smoke.sh 7.2 4.4.3 8.3
set -euo pipefail
wp_version="${1:-7.2}"
elementor_version="${2:-4.4.3}"
php_version="${3:-8.3}"
cli="${WP_PLAYGROUND_CLI:-wp-playground-cli}"
root="$(cd "$(dirname "$0")/.." && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/result"
curl --fail --silent --show-error --location "https://downloads.wordpress.org/plugin/elementor.$elementor_version.zip" --output "$tmp/elementor.zip"
unzip -q "$tmp/elementor.zip" -d "$tmp"
archive="$(python3 "$root/scripts/build.py")"
unzip -q "$archive" -d "$tmp"
"$cli" run-blueprint --wp "$wp_version" --php "$php_version" \
  --mount-dir "$tmp/elementor" /wordpress/wp-content/plugins/elementor \
  --mount-dir "$tmp/itech-elementor-clipboard" /wordpress/wp-content/plugins/itech-elementor-clipboard \
  --mount-dir "$tmp/result" /testresults --blueprint "$root/scripts/smoke-blueprint.json"
python3 - "$tmp/result/smoke.json" "$wp_version" "$elementor_version" <<'PY'
import json,sys
data=json.load(open(sys.argv[1]))
assert data['wp']==sys.argv[2],data
assert data['elementor']==sys.argv[3],data
assert all(data[k] for k in ('activation','editor_assets','ajax')),data
print(json.dumps(data,indent=2))
PY

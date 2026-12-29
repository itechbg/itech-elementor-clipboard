"""Generate reproducible gettext PO, POT and MO files from the reviewed catalogs."""
import gettext
import json
import pathlib
import re
import struct
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
DOMAIN = 'itech-elementor-clipboard'
SOURCE = ROOT / (DOMAIN + '.php')
MESSAGES = set(re.findall(r"__\( '([^']+)', 'itech-elementor-clipboard' \)", SOURCE.read_text()))
CATALOGS = json.loads((ROOT / 'languages/translations.json').read_text())

def quote(s):
    return json.dumps(s, ensure_ascii=False)

def po(mapping):
    return ''.join(f'msgid {quote(k)}\nmsgstr {quote(v)}\n\n' for k,v in sorted(mapping.items()))

def mo(mapping):
    rows = [(k.encode(), v.encode()) for k,v in sorted(mapping.items())]
    n = len(rows)
    start_ids = 28 + n * 16
    ids = b''.join(k + b'\0' for k,_ in rows)
    start_trans = start_ids + len(ids)
    translations = b''.join(v + b'\0' for _,v in rows)
    def table(seq, offset):
        parts = []
        for s in seq:
            parts.append(struct.pack('<II', len(s), offset))
            offset += len(s) + 1
        return b''.join(parts)
    return (struct.pack('<7I', 0x950412de, 0, n, 28, 28+n*8, 0, 0)
            + table((k for k,_ in rows), start_ids)
            + table((v for _,v in rows), start_trans) + ids + translations)

def generate():
    header = 'Project-Id-Version: iTech Elementor Clipboard 1.2.0\nContent-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\n'
    files = {f'{DOMAIN}.pot': po({'': header, **{k:'' for k in MESSAGES}}).encode()}
    for locale, mapping in CATALOGS.items():
        assert re.fullmatch(r'[a-z]{2}_[A-Z]{2}', locale)
        assert set(mapping) == MESSAGES, f'{locale}: missing or obsolete messages'
        assert all(isinstance(v,str) and v.strip() for v in mapping.values())
        data = {'':header+f'Language: {locale}\n', **mapping}
        binary = mo(data)
        import io
        gt = gettext.GNUTranslations(io.BytesIO(binary))
        assert all(gt.gettext(k)==v for k,v in mapping.items()), locale
        files[f'{DOMAIN}-{locale}.po'] = po(data).encode()
        files[f'{DOMAIN}-{locale}.mo'] = binary
    return files

if __name__ == '__main__':
    print(f'{len(CATALOGS)} locales, {len(MESSAGES)} messages each: gettext round-trip passed')
    generate()

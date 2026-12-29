"""Build only distribution files, under the canonical plugin slug."""
import pathlib, re, zipfile
from localize import generate
root = pathlib.Path(__file__).resolve().parents[1]
slug = 'itech-elementor-clipboard'
php = root / (slug + '.php')
readme = root / 'readme.txt'
version = re.search(r'^\s*\* Version: ([\d.]+)$', php.read_text(), re.M).group(1)
assert re.search(r'^Stable tag: '+re.escape(version)+r'$', readme.read_text(), re.M)
output = root / 'dist' / (slug + '-' + version + '.zip')
output.parent.mkdir(exist_ok=True)
files = [php, readme, root/'LICENSE', root/'assets/itech-ecp-editor.js', root/'assets/itech-ecp-editor.css']
with zipfile.ZipFile(output, 'w', compression=zipfile.ZIP_DEFLATED) as z:
    for f in files:
        z.write(f, slug + '/' + f.relative_to(root).as_posix())
    for name, data in generate().items():
        z.writestr(slug + '/languages/' + name, data)
with zipfile.ZipFile(output) as z:
    assert z.testzip() is None
print(output)

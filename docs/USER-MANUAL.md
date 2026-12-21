# User manual / Ръководство

## English

1. Install and activate Elementor and iTech Clipboard Image Paste. Disable overlapping clipboard plugins if needed.
2. Open a page in Elementor. Select **Tabs** (classic), **Accordion** (classic), **Toggle**, or **Text Editor**. Expand the relevant content field and choose Visual mode.
3. On Windows press Win+Shift+S, select an area, and wait until the image is copied. On macOS use Shift+Control+Command+4. Click the exact content field, then Ctrl+V (Windows) or Command+V (Mac).
4. Wait for the upload notification. Check the preview and add meaningful alternative text for informative screenshots. Click Update/Publish.
5. Reload the page and confirm the image is displayed. The original attachment is in Media > Library.

If you switch fields before completion, select the image manually with Add Media. Text and HTML copied without an image file are not affected.

## Български

1. Инсталирайте Elementor и активирайте iTech Clipboard Image Paste. При конфликт изключете други разширения за поставяне на изображения.
2. Отворете страницата в Elementor. Изберете класическия widget Раздели, Акордеон, Toggle или Текстов редактор. Разгънете полето Съдържание и изберете Визуален редактор.
3. Натиснете Win+Shift+S, маркирайте областта и кликнете в бялото текстово поле. Натиснете Ctrl+V.
4. Изчакайте потвърждението за качване. Проверете изображението, добавете описателен алтернативен текст при необходимост и запазете страницата.
5. Презаредете и проверете резултата. Изображението се пази в Медия > Библиотека.

## Troubleshooting

| Symptom | Action |
|---|---|
| Nothing happens | Reopen Elementor, hard-refresh, choose Visual mode, and verify the editor is a classic TinyMCE field. |
| Upload denied | Reload to refresh nonce; check document editing and media upload permissions. |
| Size error | Reduce screenshot dimensions or file size. Check PHP/WordPress limits. |
| Attachment uploaded but not inserted | Select it manually using Add Media; wait for upload before switching fields. |
| Page does not retain image | Test with other paste plugins disabled; report widget/version and reproducible steps. |
| Atomic element | Use a classic Text Editor field or manually insert/select an image widget. |

Never include passwords, cookies, nonces or sensitive screenshots in public reports.

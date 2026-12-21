/* GPL-2.0-or-later | iTech Clipboard Image Paste for Elementor */
(function () {
	'use strict';
	const cfg = window.iTechElementorClipboard;
	if (!cfg || window.iTechElementorClipboardLoaded) return;
	window.iTechElementorClipboardLoaded = true;
	const strings = cfg.strings;
	const watched = new WeakSet(), attached = new WeakMap(), busy = new WeakSet(), handled = new WeakSet();
	const extensions = {'image/png':'png', 'image/jpeg':'jpg', 'image/webp':'webp', 'image/gif':'gif'};
	let manager = null, timer = null;

	function notice(message, error, persistent) {
		let el = document.getElementById('itech-ecp-notice');
		if (!el) {
			el = document.createElement('div');
			el.id = 'itech-ecp-notice';
			el.setAttribute('role', 'status');
			el.setAttribute('aria-live', 'polite');
			document.body.appendChild(el);
		}
		el.classList.toggle('itech-ecp-error', !!error);
		el.textContent = message;
		el.hidden = false;
		clearTimeout(timer);
		if (!persistent) timer = setTimeout(() => { el.hidden = true; }, error ? 8500 : 3500);
	}

	function getImage(event) {
		const clip = event.clipboardData;
		if (!clip) return null;
		for (const item of Array.from(clip.items || [])) {
			if (item.kind === 'file' && /^image\//i.test(item.type)) {
				const file = item.getAsFile();
				if (file) return file;
			}
		}
		return Array.from(clip.files || []).find(file => /^image\//i.test(file.type)) || null;
	}

	async function upload(file) {
		const form = new FormData();
		form.append('action', 'itech_ecp_upload');
		form.append('nonce', cfg.nonce);
		form.append('post_id', String(cfg.postId));
		form.append('image', file, 'screenshot.' + extensions[file.type]);
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 90000);
		try {
			const response = await fetch(cfg.endpoint, {
				method:'POST', credentials:'same-origin', body:form, signal:controller.signal
			});
			let payload;
			try { payload = await response.json(); } catch (_) {
				throw new Error(strings.response);
			}
			if (!response.ok || !payload.success || !payload.data || !payload.data.url) {
				throw new Error(payload && payload.data && payload.data.message || strings.failed);
			}
			return payload.data;
		} catch (error) {
			if (error.name === 'AbortError') throw new Error(strings.timeout);
			throw error;
		} finally {
			clearTimeout(timeout);
		}
	}

	function isControl(editor) {
		try {
			const el = editor.getElement();
			return !!el && (String(editor.id || '').startsWith('elementorwpeditor') ||
				!!el.closest('.elementor-control-type-wysiwyg'));
		} catch (_) { return false; }
	}

	async function paste(editor, event) {
		const native = event.originalEvent || event;
		const file = getImage(native);
		if (!file || handled.has(native) || !isControl(editor)) return;
		handled.add(native);
		event.preventDefault();
		event.stopPropagation();
		if (event.stopImmediatePropagation) event.stopImmediatePropagation();
		if (busy.has(editor)) return notice(strings.busy, true);
		if (!Object.prototype.hasOwnProperty.call(extensions, file.type)) return notice(strings.format, true);
		if (!file.size || file.size > Number(cfg.maxBytes)) return notice(strings.size, true);
		busy.add(editor);
		try {
			const body = editor.getBody(), field = editor.getElement();
			const original = editor.getContent();
			const bookmark = editor.selection.getBookmark(2, true);
			notice(strings.uploading, false, true);
			const image = await upload(file);
			if (editor.removed || !body.isConnected || !field.isConnected ||
				editor.getBody() !== body || editor.getElement() !== field ||
				(editor.isHidden && editor.isHidden()) || editor.getContent() !== original) {
				notice(strings.changed, true);
				return;
			}
			const src = new URL(image.url, window.location.href);
			if (!/^https?:$/.test(src.protocol)) throw new Error(strings.url);
			const img = editor.getDoc().createElement('img');
			img.src = src.href;
			img.alt = '';
			img.className = 'wp-image-' + Number(image.id);
			img.style.maxWidth = '100%';
			img.style.height = 'auto';
			if (Number(image.width) > 0) img.width = Number(image.width);
			if (Number(image.height) > 0) img.height = Number(image.height);
			editor.selection.moveToBookmark(bookmark);
			const insert = () => editor.insertContent(img.outerHTML);
			if (editor.undoManager && editor.undoManager.transact) editor.undoManager.transact(insert);
			else insert();
			editor.nodeChanged();
			editor.save();
			// Elementor 4.3/4.4 WYSIWYG saveEditor subscribes to TinyMCE change/keyup.
			const fire = editor.dispatch || editor.fire;
			if (fire) fire.call(editor, 'change');
			notice(strings.success);
		} catch (error) {
			notice(error.message || strings.failed, true);
		} finally {
			busy.delete(editor);
		}
	}

	function detach(editor) {
		const prior = attached.get(editor);
		if (prior) {
			prior.doc.removeEventListener('paste', prior.listener, true);
			attached.delete(editor);
		}
	}

	function attach(editor) {
		try {
			const doc = editor.getDoc(), body = editor.getBody();
			if (!doc || !body || !isControl(editor)) return;
			const prior = attached.get(editor);
			if (prior && prior.doc === doc && prior.body === body) return;
			detach(editor);
			const listener = event => {
				if (editor.removed || editor.getDoc() !== doc || editor.getBody() !== body) return;
				if (event.target !== body && !body.contains(event.target)) return;
				paste(editor, event);
			};
			doc.addEventListener('paste', listener, true);
			attached.set(editor, {doc, body, listener});
		} catch (_) { /* TinyMCE is still initializing. */ }
	}

	function watch(editor) {
		if (!editor || !editor.on) return;
		if (!watched.has(editor)) {
			watched.add(editor);
			editor.on('init', () => attach(editor));
			editor.on('remove', () => detach(editor));
			// Fallback for editors where TinyMCE forwards the event itself.
			editor.on('paste', event => paste(editor, event));
		}
		attach(editor);
	}

	function scan() {
		const tm = window.tinymce || window.tinyMCE;
		if (!tm) return;
		if (tm !== manager) {
			manager = tm;
			if (tm.on) tm.on('AddEditor', event => watch(event.editor));
		}
		Array.from(tm.editors || []).forEach(watch);
		if (tm.activeEditor) watch(tm.activeEditor);
	}

	scan();
	// Repeater controls may recreate the editor after opening another tab.
	setInterval(scan, 500);
	document.addEventListener('focusin', scan, true);
})();

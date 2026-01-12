# Word Swapper (Chrome Extension, MV3)

Replaces the word "AI" with "✨ Magic ✨" on webpages using a content script and keeps changes applied as pages update dynamically via a MutationObserver.

## Files
- `manifest.json`: Manifest V3 with a content script that runs on `<all_urls>` at `document_idle`.
- `content.js`: Walks the DOM, targets Text nodes only, and replaces `\bAI\b` case-insensitively and globally. Also observes dynamic changes.

## Install (Load Unpacked)
1. Open Chrome and go to `chrome://extensions/`.
2. Enable "Developer mode" (top-right).
3. Click "Load unpacked" and select this folder.
4. Navigate to any webpage and you should see occurrences of "AI" swapped to "✨ Magic ✨".

## Notes
- Only Text nodes are modified; tags and attributes are not touched.
- Skips `SCRIPT`, `STYLE`, `NOSCRIPT`, `IFRAME`, `TEXTAREA`, and contentEditable elements to avoid breaking behavior.

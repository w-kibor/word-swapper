// Word Swapper Content Script (Manifest V3)
// Replaces the word "AI" with "✨ Magic ✨" in text nodes.

(function () {
  const AI_TEST = /\bAI\b/i; // quick, non-global test
  const AI_REPLACE = /\bAI\b/gi; // global & case-insensitive replace

  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'IFRAME', 'TEXTAREA', 'TEMPLATE'
  ]);

  function replaceInTextNode(node) {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const original = node.nodeValue;
    if (!original || !AI_TEST.test(original)) return;
    node.nodeValue = original.replace(AI_REPLACE, '✨ Magic ✨');
  }

  function walk(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      replaceInTextNode(node);
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node;
      if (SKIP_TAGS.has(el.tagName)) return;
      if (el.isContentEditable) return;
    }

    const children = node.childNodes;
    for (let i = 0; i < children.length; i++) {
      walk(children[i]);
    }
  }

  function observeMutations(root) {
    if (!root) return;

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'characterData') {
          replaceInTextNode(m.target);
        } else if (m.type === 'childList') {
          m.addedNodes && m.addedNodes.forEach((n) => {
            walk(n);
          });
        }
      }
    });

    observer.observe(root, {
      characterData: true,
      childList: true,
      subtree: true
    });

    return observer;
  }

  function init() {
    try {
      walk(document.body);
      observeMutations(document.body);
    } catch (e) {
      // fail silently to avoid breaking pages
      // console.error('Word Swapper error:', e);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

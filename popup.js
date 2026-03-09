let editor = null;

// Configure Monaco AMD loader
require.config({
  paths: {
    vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs'
  }
});

// Load Monaco Editor
require(['vs/editor/editor.main'], function () {
  editor = monaco.editor.create(document.getElementById('editor-container'), {
    value: '',
    language: 'python',
    theme: 'vs-dark',
    automaticLayout: true,
    minimap: { enabled: false },
    fontSize: 14,
    lineNumbers: 'on',
    scrollBeyondLastLine: false,
    wordWrap: 'on',
    tabSize: 4,
    insertSpaces: true,
    autoIndent: 'full',
    formatOnPaste: true,
    formatOnType: true,
    bracketPairColorization: { enabled: true },
    matchBrackets: 'always',
    suggestOnTriggerCharacters: true,
    quickSuggestions: true,
    padding: { top: 10 }
  });

  // Focus editor on load
  editor.focus();
});

// Language selector
const languageSelector = document.getElementById('language-selector');
languageSelector.addEventListener('change', function () {
  if (editor) {
    monaco.editor.setModelLanguage(editor.getModel(), this.value);
    editor.focus();
  }
});

// Copy button
const copyBtn = document.getElementById('copy-btn');
copyBtn.addEventListener('click', async function () {
  if (editor) {
    const content = editor.getValue();
    try {
      await navigator.clipboard.writeText(content);
      const originalText = copyBtn.textContent;
      copyBtn.textContent = 'Copied!';
      copyBtn.classList.add('copied');
      setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.classList.remove('copied');
      }, 1200);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
    editor.focus();
  }
});

// Clear button
const clearBtn = document.getElementById('clear-btn');
clearBtn.addEventListener('click', function () {
  if (editor) {
    editor.setValue('');
    editor.focus();
  }
});

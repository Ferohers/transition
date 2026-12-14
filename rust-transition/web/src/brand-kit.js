const folders = {
  guidelines: ['Guidelines', 'Start with voice and tone. Add approved brand standards, usage rules, and examples.'],
  logo: ['Logos', 'Add approved SVG or PNG marks, including light and dark variants.'],
  colors: ['Colors', 'Record brand colors, their HEX values, and where to use them in palette.md or colors.json.'],
  fonts: ['Fonts', 'Add licensed font files and record families, weights, and fallbacks in fonts.md.'],
  assets: ['Assets', 'Add approved photography, illustrations, and templates.'],
  '': ['Other files', 'The kit README and any files outside the standard folders appear here.'],
};

const editable = /\.(?:md|txt|json|ya?ml|toml|csv|svg|css)$/i;
const stack = { display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 };
const row = { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' };
const muted = { margin: 0, color: 'var(--cth-ink-500)', fontSize: 12, lineHeight: '17px' };
const mono = { fontFamily: 'var(--cth-font-mono)', overflowWrap: 'anywhere' };

function requireSuccess(result, fallback) {
  if (!result?.ok) throw new Error(result?.error || fallback);
  return result;
}

export function createBrandKitSection(React, Btn, Icon) {
  const { createElement: h, useEffect, useId, useRef, useState } = React;

  return function BrandKitSection({ heading, panel, onOpen }) {
    const [kit, setKit] = useState(null);
    const [folder, setFolder] = useState('guidelines');
    const [busy, setBusy] = useState('Loading Brand Kit…');
    const [errors, setErrors] = useState([]);
    const [status, setStatus] = useState('');
    const [dragging, setDragging] = useState(false);
    const [confirmation, setConfirmation] = useState(null);
    const input = useRef(null);
    const inFlight = useRef(false);
    const sectionTitle = useRef(null);
    const confirmationTitle = useId();

    async function load() {
      const result = await window.cth.brandKitList();
      setKit(requireSuccess(result, 'Could not load the Brand Kit.'));
    }

    async function run(label, operation) {
      if (inFlight.current) return;
      inFlight.current = true;
      setBusy(label);
      setErrors([]);
      setStatus('');
      try {
        await operation();
      } catch (error) {
        setErrors((existing) => [...existing, error.message]);
      } finally {
        setBusy('');
        inFlight.current = false;
      }
    }

    useEffect(() => {
      void run('Loading Brand Kit…', load);
    }, []);

    function addFiles(files, skippedFolders = false) {
      if (!files.length && !skippedFolders) return;
      void run('Adding files…', async () => {
        const failures = skippedFolders ? ['Drop individual files or use Add files.'] : [];
        let added = 0;
        for (const file of files) {
          try {
            if (file.size > kit.maxFileBytes) throw new Error('The file exceeds the 25 MB limit.');
            requireSuccess(await window.cth.brandKitUpload(kit.root, `${folder}/${file.name}`, file), 'Could not add the file.');
            added++;
          } catch (error) {
            failures.push(`${file.name} · ${error.message}`);
          }
        }
        setErrors(failures);
        if (added) setStatus(`Added ${added} ${added === 1 ? 'file' : 'files'}.`);
        await load();
      });
    }

    function handleDrop(event) {
      if (!event.dataTransfer.types.includes('Files')) return;
      event.preventDefault();
      setDragging(false);
      if (!kit || !folder || busy || confirmation) return;
      const items = Array.from(event.dataTransfer.items).filter((item) => item.kind === 'file');
      const entries = items.map((item) => ({ item, entry: item.webkitGetAsEntry?.() }));
      const files = entries.length
        ? entries.filter(({ entry }) => !entry?.isDirectory).map(({ item }) => item.getAsFile()).filter(Boolean)
        : Array.from(event.dataTransfer.files);
      addFiles(files, entries.some(({ entry }) => entry?.isDirectory));
    }

    function cancelDelete() {
      confirmation?.trigger.focus();
      setConfirmation(null);
    }

    function confirmDelete() {
      const { path } = confirmation;
      void run('Deleting file…', async () => {
        requireSuccess(await window.cth.brandKitDelete(kit.root, path), 'Could not delete the file.');
        setConfirmation(null);
        setStatus(`Deleted ${path.split('/').pop()}.`);
        setKit((current) => ({ ...current, files: current.files.filter((file) => file !== path) }));
        sectionTitle.current?.focus();
        await load();
      });
    }

    const categories = kit ? [...Object.keys(folders).filter((key) => kit.folders.includes(key)), ''] : [];
    const files = kit?.files.filter((path) => folder
      ? path.startsWith(`${folder}/`)
      : !kit.folders.some((key) => path.startsWith(`${key}/`))) ?? [];
    const [label, description] = folders[folder];

    return h('section', {
      'data-brand-kit': true, style: stack,
      onDragOver: (event) => {
        if (!event.dataTransfer.types.includes('Files')) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'none';
      },
      onDrop: (event) => {
        if (event.dataTransfer.types.includes('Files')) event.preventDefault();
      },
    },
    h('div', { style: { ...row, justifyContent: 'space-between' } },
      h('h2', { style: { ...heading, margin: 0 }, ref: sectionTitle, tabIndex: -1 }, 'Brand Kit'),
      h(Btn, { size: 'sm', disabled: !!busy || !!confirmation, onClick: () => void run('Refreshing Brand Kit…', load) }, kit || busy ? 'Refresh' : 'Retry')),
    h('p', { style: muted }, 'Keep the approved brand references Office agents use when a task calls for your brand. Edit the starter documents before using them in a brief.'),
    kit && h('div', { style: { ...panel, ...stack } },
      h('code', { dir: 'ltr', style: { ...muted, ...mono }, title: kit.root }, 'hive/projects/brandkit/'),
      h('div', { role: 'group', 'aria-label': 'Brand Kit folders', style: row },
        categories.map((key) => h(Btn, {
          key, size: 'sm', kind: folder === key ? 'default' : 'ghost',
          style: folder === key ? { fontWeight: 600, background: 'var(--cth-cream-200)' } : undefined,
          dataAttrs: { 'aria-pressed': folder === key },
          disabled: !!busy || !!confirmation,
          onClick: () => { setFolder(key); setErrors([]); setStatus(''); },
        }, folders[key][0]))),
      h('div', { style: { ...stack, gap: 4 } },
        h('h3', { style: { margin: 0, fontSize: 13, fontWeight: 600 } }, label),
        folder && h('code', { style: { ...muted, ...mono } }, `${folder}/`),
        h('p', { style: muted }, description)),
      folder && h('div', {
        'data-brand-kit-drop': folder,
        style: {
          ...row, justifyContent: 'space-between', borderRadius: 8, padding: '8px 12px',
          border: `1px dashed var(--cth-ink-${dragging ? '500' : '300'})`,
          background: `var(--cth-cream-${dragging ? '200' : '100'})`,
        },
        onDragOver: (event) => {
          if (!event.dataTransfer.types.includes('Files') || busy || confirmation) return;
          event.preventDefault();
          event.stopPropagation();
          event.dataTransfer.dropEffect = 'copy';
          setDragging(true);
        },
        onDragLeave: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false);
        },
        onDrop: (event) => {
          event.stopPropagation();
          handleDrop(event);
        },
      },
      h('span', { style: muted }, 'Drop files here · 25 MB per file'),
      h('input', {
        type: 'file', multiple: true, hidden: true, ref: input, 'aria-label': `Add files to ${label}`,
        onChange: (event) => {
          const files = Array.from(event.target.files);
          event.target.value = '';
          addFiles(files);
        },
      }),
      h(Btn, { size: 'sm', kind: 'primary', disabled: !!busy || !!confirmation, onClick: () => input.current?.click() },
        h(Icon, { name: 'plus', size: 12 }), 'Add files')),
      files.length === 0
        ? h('p', { style: muted }, 'No files here yet.')
        : h('ul', { style: { listStyle: 'none', margin: 0, padding: 0 } },
          files.map((path) => {
            const name = folder ? path.slice(folder.length + 1) : path;
            const asking = confirmation?.path === path;
            return h('li', { key: path, style: { borderTop: '1px solid var(--cth-ink-100)', padding: '6px 0' } },
              h('div', { style: row },
                h('span', { style: { ...mono, fontSize: 12, flex: '1 1 160px', minWidth: 0 } }, name),
                editable.test(name) && h(Btn, {
                  size: 'sm', disabled: !!busy || !!confirmation,
                  dataAttrs: { 'aria-label': `Edit ${name} in IDE` },
                  onClick: async () => {
                    if (await onOpen(kit.root, path) === false) setErrors(['Could not open the file. Refresh the Brand Kit and try again.']);
                  },
                }, 'Edit in IDE'),
                h(Btn, {
                  size: 'sm', kind: 'ghost', disabled: !!busy || (!!confirmation && !asking),
                  dataAttrs: { 'aria-label': `Delete ${name}`, 'aria-expanded': asking, 'aria-controls': asking ? confirmationTitle : undefined },
                  onClick: (event) => {
                    setErrors([]);
                    if (asking) cancelDelete();
                    else setConfirmation({ path, trigger: event.currentTarget });
                  },
                }, 'Delete')),
              asking && h('div', {
                id: confirmationTitle, role: 'group', 'aria-label': 'Confirm file deletion',
                style: { ...stack, gap: 6, padding: '6px 0' },
                onKeyDown: (event) => {
                  if (event.key !== 'Escape' || busy) return;
                  event.stopPropagation();
                  cancelDelete();
                },
              },
              h('p', { style: { ...muted, overflowWrap: 'anywhere' } }, `Permanently delete ${name} from the shared Brand Kit?`),
              h('div', { style: row },
                h(Btn, { size: 'sm', disabled: !!busy, onClick: cancelDelete, dataAttrs: { autoFocus: true } }, 'Cancel'),
                h(Btn, { size: 'sm', kind: 'danger', disabled: !!busy, onClick: confirmDelete }, 'Delete file'))));
          }))),
    (busy || status) && h('div', { role: 'status', style: muted }, busy || status),
    errors.length > 0 && h('div', { role: 'alert', style: { ...stack, gap: 4, color: 'var(--cth-status-blocked)', fontSize: 12, overflowWrap: 'anywhere' } },
      errors.map((error, index) => h('div', { key: index }, error))));
  };
}

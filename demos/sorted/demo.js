// A walk through the Sorted Mac app. It replays recorded answers, so no real files are read or moved.

const STEPS = ['Choose a folder', 'Clean up', 'Sort', 'Done'];

const state = {};

function startOver() {
  state.step = 0;
  state.trash = new Set(allCleanupFiles().filter((file) => file.startsOnTrash).map((file) => file.path));
  state.isStudent = false;
  state.usesNewNames = true;
  state.plan = null; // the sorted files, once the AI has "read" them
}

// ===== Looking things up =====

function allCleanupFiles() {
  return RECORDING.sections.flatMap((section) => section.groups.flatMap((group) => group.files));
}

// Some files are in two lists, such as a copied folder that is also similar to another one.
function filesInTrash() {
  const byPath = new Map(allCleanupFiles().map((file) => [file.path, file]));
  return [...state.trash].map((path) => byPath.get(path));
}

function bytesInTrash() {
  return filesInTrash().reduce((total, file) => total + file.size, 0);
}

function filesToSort() {
  const answers = RECORDING.answers[state.isStudent ? 'student' : 'everyone'];
  return answers.filter((file) => !state.trash.has(file.path));
}

function foldersInPlan() {
  const names = new Set([...RECORDING.existingFolders, ...state.plan.map((file) => file.folder)]);
  return [...names].sort((a, b) => a.localeCompare(b));
}

function nameAfterSorting(file) {
  return state.usesNewNames && file.newName ? file.newName : file.path;
}

function readableSize(bytes) {
  return bytes < 1000 ? `${bytes} bytes` : `${Math.round(bytes / 1000)} kB`;
}

function countOf(number, word) {
  return `${number} ${word}${number === 1 ? '' : 's'}`;
}

// ===== Small building blocks =====

// Makes an element: element('p', { className: 'quiet' }, 'Hello')
function element(tag, properties = {}, ...children) {
  const made = Object.assign(document.createElement(tag), properties);
  made.append(...children.filter((child) => child !== null));
  return made;
}

function button(label, onclick, className = '') {
  return element('button', { type: 'button', className, onclick }, label);
}

function heading(text) {
  return element('h1', { tabIndex: -1 }, text);
}

// A blue folder or a white page, drawn with a few shapes.
function icon(isFolder, size) {
  const holder = element('span', { className: 'icon' });
  const shapes = isFolder
    ? '<path d="M3 9a3 3 0 0 1 3-3h9l4 4h15a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#5aa9f5"/><path d="M3 15h34v16a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#7cc0ff"/>'
    : '<path d="M9 3h15l8 8v26H9z" fill="#fff" stroke="#a9a9b2" stroke-width="1.5"/><path d="M24 3v8h8" fill="#e9e9ec" stroke="#a9a9b2" stroke-width="1.5"/><path d="M14 19h13M14 24h13M14 29h8" stroke="#c4c4cc" stroke-width="1.5"/>';
  holder.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">${shapes}</svg>`;
  holder.style.width = `${size}px`;
  return holder;
}

// ===== Step 1: choose a folder =====

function chooseScreen() {
  const junk = RECORDING.sections.find((section) => section.title === 'Leftover junk').groups[0].files;
  const existing = RECORDING.existingFolders.map((path) => ({ path, isFolder: true }));
  const mess = [...existing, ...RECORDING.answers.everyone, ...junk];
  return [
    element('div', { className: 'centered' },
      heading('This folder is a mess'),
      element('p', { className: 'quiet' }, 'Copies, mystery names and leftovers. See what Sorted does with it.')),
    element('ul', { className: 'mess' },
      ...mess.map((file) => element('li', {}, icon(file.isFolder, 44), file.path))),
  ];
}

// ===== Step 2: clean up =====

function cleanUpScreen() {
  return [
    element('div', {},
      heading(`You could free up ${readableSize(RECORDING.bytesToFree)}`),
      element('p', { className: 'quiet' }, 'Green stays. Red goes to the Trash. Documents always start on Keep, so only you can choose to trash one.')),
    element('div', { className: 'chips' }, ...RECORDING.sections.map((section) => element('button', {
      type: 'button',
      onclick: () => document.getElementById(section.title).scrollIntoView(),
    }, section.title, element('strong', {}, section.count)))),
    ...RECORDING.sections.map(cleanUpSection),
  ];
}

function cleanUpSection(section) {
  return element('section', { id: section.title },
    element('h2', {}, section.title),
    element('p', { className: 'quiet small' }, section.about),
    ...section.groups.map((group) => {
      const noneLeft = group.title && group.files.every((file) => state.trash.has(file.path));
      return element('div', { className: 'group' },
        group.title ? element('p', { className: 'group-title' }, group.title) : null,
        noneLeft ? element('p', { className: 'warning' }, 'None will be left') : null,
        ...group.files.map((file) => cleanUpRow(section, file)));
    }));
}

function cleanUpRow(section, file) {
  const isTrash = state.trash.has(file.path);
  const details = [file.note, readableSize(file.size)].filter(Boolean).join(' · ');

  function choiceButton(label, goesToTrash) {
    const made = button(label, () => {
      if (goesToTrash) state.trash.add(file.path); else state.trash.delete(file.path);
      redrawInPlace();
    }, goesToTrash ? 'trash' : 'keep');
    made.id = `${section.title}/${file.path}/${label}`;
    made.setAttribute('aria-pressed', String(isTrash === goesToTrash));
    made.setAttribute('aria-label', `${label} ${file.path}`);
    return made;
  }

  return element('div', { className: `row ${isTrash ? 'is-trash' : ''}` },
    icon(file.isFolder, 28),
    element('div', { className: 'words' },
      element('div', { className: 'name' }, file.path),
      element('div', { className: 'quiet small' }, details)),
    element('div', { className: 'choice' }, choiceButton('Keep', false), choiceButton('Trash', true)));
}

// ===== Step 3: sort =====

function sortScreen() {
  return state.plan ? planScreen() : askScreen();
}

function askScreen() {
  const studentSwitch = element('input', {
    type: 'checkbox', checked: state.isStudent, onchange: (event) => { state.isStudent = event.target.checked; },
  });
  return [
    element('div', {},
      heading(`Sort ${countOf(filesToSort().length, 'loose file')} and folders`),
      element('p', { className: 'quiet' }, 'Apple Intelligence reads each one, then suggests where it goes and what to call it. Code is never renamed.')),
    element('div', { className: 'panel' },
      element('label', { className: 'switch' }, studentSwitch, element('span', {}, "I'm a student, sort school files by class")),
      element('p', { className: 'quiet small' }, 'Try it both ways to see the difference.')),
    element('div', { className: 'panel' },
      element('strong', {}, 'Private by design'),
      element('p', { className: 'quiet small' }, 'In the Mac app, the AI reads your files right on your Mac, even with the Wi-Fi off. Sorted has no permission to use the internet, so it can\'t send them anywhere.')),
  ];
}

// Goes through the file names quickly, then shows the recorded plan.
async function readFiles() {
  const files = filesToSort();
  const bar = element('progress', { max: files.length, value: 0 });
  bar.setAttribute('aria-label', 'Files read');
  const name = element('p', { className: 'quiet' });
  document.getElementById('screen').replaceChildren(element('div', {}, heading('Reading your files'), name, bar));
  document.getElementById('actions').replaceChildren();
  document.querySelector('h1').focus();
  for (const [index, file] of files.entries()) {
    name.textContent = file.path;
    bar.value = index + 1;
    await new Promise((resolve) => setTimeout(resolve, 90));
  }
  state.plan = files.map((file) => ({ ...file }));
  draw();
}

function planScreen() {
  const namesSwitch = element('input', {
    id: 'names', type: 'checkbox', checked: state.usesNewNames,
    onchange: (event) => { state.usesNewNames = event.target.checked; redrawInPlace(); },
  });
  return [
    element('div', {},
      heading('Here is the plan'),
      element('p', { className: 'quiet' }, 'Open a folder to see what goes in it. If the AI got one wrong, pick another folder.')),
    element('div', { className: 'panel' },
      element('label', { className: 'switch' }, namesSwitch, element('span', {}, 'Use the clearer names it suggested'))),
    element('div', {}, ...foldersInPlan().map((folder) => folderInPlan(folder, true))),
  ];
}

function folderInPlan(folder, canChange) {
  const files = state.plan.filter((file) => file.folder === folder);
  const isAlreadyThere = RECORDING.existingFolders.includes(folder);
  return element('details', { id: `folder/${folder}` },
    element('summary', {}, folder,
      isAlreadyThere ? element('span', { className: 'tag' }, 'Already there') : null,
      element('span', { className: 'count' }, files.length)),
    ...files.map((file) => element('div', { className: 'file' },
      element('div', {}, nameAfterSorting(file)),
      nameAfterSorting(file) !== file.path ? element('div', { className: 'old-name' }, file.path) : null,
      canChange ? element('div', { className: 'quiet small' }, file.summary) : null,
      canChange ? folderPicker(file) : null)));
}

function folderPicker(file) {
  const picker = element('select', {
    id: `move/${file.path}`,
    onchange: (event) => { file.folder = event.target.value; redrawInPlace(); },
  }, ...foldersInPlan().map((folder) => element('option', { selected: folder === file.folder }, folder)));
  picker.setAttribute('aria-label', `Folder for ${file.path}`);
  return element('label', {}, 'Goes in', picker);
}

// ===== Step 4: done =====

function doneScreen() {
  const trashed = filesInTrash();
  return [
    element('div', {},
      heading('All tidy'),
      element('p', { className: 'quiet' },
        `${countOf(state.plan.length, 'item')} moved into ${countOf(foldersInPlan().length, 'folder')}. `
        + (trashed.length ? `${countOf(trashed.length, 'item')} went to the Trash, which frees up ${readableSize(bytesInTrash())}. ` : '')
        + 'In the app, you can put any of it back.')),
    element('div', {}, ...foldersInPlan().map((folder) => folderInPlan(folder, false))),
  ];
}

// ===== Moving between steps =====

function goTo(step) {
  state.step = step;
  if (step < 3) state.plan = null;
  draw();
}

function actionsForStep() {
  const total = (text) => element('span', { className: 'total' }, text);
  switch (state.step) {
    case 0: return [button('Scan this folder', () => goTo(1), 'main')];
    case 1: return [
      total(`${countOf(state.trash.size, 'item')} marked Trash, ${readableSize(bytesInTrash())}`),
      button('Back', () => goTo(0)),
      button(state.trash.size ? `Move ${state.trash.size} to Trash` : 'Next: Sort', () => goTo(2), 'main'),
    ];
    case 2: return state.plan
      ? [button('Back', () => goTo(2)), button(`Move ${countOf(state.plan.length, 'item')}`, () => goTo(3), 'main')]
      : [button('Back', () => goTo(1)), button('Suggest folders', readFiles, 'main')];
    default: return [button('Start over', () => { startOver(); draw(); }, 'main')];
  }
}

function drawSteps() {
  document.getElementById('steps').replaceChildren(...STEPS.map((label, index) => {
    const item = element('li', { className: index === state.step ? 'current' : index < state.step ? 'finished' : '' },
      element('span', { className: 'number' }, index + 1), element('span', { className: 'label' }, label));
    if (index === state.step) item.setAttribute('aria-current', 'step');
    return item;
  }));
}

function drawScreen() {
  const screens = [chooseScreen, cleanUpScreen, sortScreen, doneScreen];
  document.getElementById('screen').replaceChildren(...screens[state.step]());
  document.getElementById('actions').replaceChildren(...actionsForStep());
  drawSteps();
}

// A new step: start at the top, and tell screen readers where they are.
function draw() {
  drawScreen();
  document.getElementById('screen').scrollTop = 0;
  document.querySelector('h1').focus({ preventScroll: true });
}

// After a small change, keep the same place, open folders and focused button.
function redrawInPlace() {
  const screen = document.getElementById('screen');
  const place = screen.scrollTop;
  const focused = document.activeElement.id;
  const openFolders = [...screen.querySelectorAll('details[open]')].map((folder) => folder.id);
  drawScreen();
  openFolders.forEach((id) => { const folder = document.getElementById(id); if (folder) folder.open = true; });
  screen.scrollTop = place;
  document.getElementById(focused)?.focus({ preventScroll: true });
}

startOver();
drawScreen();

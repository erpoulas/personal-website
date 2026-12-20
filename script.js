// Keeps --footer-height in sync with the fixed footer's actual rendered height
// so `main`'s padding-bottom never overlaps or under-clears it.
function setFooterVar() {
  const footer = document.getElementById('footer');
  if (!footer) return;
  const height = footer.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--footer-height', height + 'px');
}

window.addEventListener('load', setFooterVar);
window.addEventListener('resize', setFooterVar);

// Scales each fixed-size p5.js sketch to fit its frame's current width
// (see .sketch-frame in styles.css).
const sketchResizer = new ResizeObserver((entries) => {
  entries.forEach(({ target }) => {
    const size = parseFloat(getComputedStyle(target).getPropertyValue('--sketch-size'));
    target.style.setProperty('--sketch-scale', target.clientWidth / size);
  });
});
document.querySelectorAll('.sketch-frame').forEach((frame) => sketchResizer.observe(frame));

// ===== Projects page =====
// Shows either the grid of every project or the one project named in the
// address (projects.html#sorted), without reloading the page. Links only
// change the address, so the Back button and shared links both work.
const projectList = document.getElementById('project-list');
const projectView = document.getElementById('project-view');
const pageTitle = document.title;
let openProject = null;
let listScroll = 0; // where the visitor was in the grid, to return them there

// Demos and videos load when their project opens and are removed when it
// closes, so nothing keeps playing in the background. Swapping in a fresh
// copy, rather than changing src, keeps them out of the Back button's history.
function setFrames(project, loaded) {
  project.querySelectorAll('iframe[data-src]').forEach((frame) => {
    const fresh = frame.cloneNode();
    if (loaded) fresh.src = fresh.dataset.src;
    else fresh.removeAttribute('src');
    frame.replaceWith(fresh);
  });
}

// Pictures wait until they are needed, then all load at once, so none are
// missing if the page is printed straight away.
function loadPictures(container) {
  container.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
}

function closeProject() {
  if (!openProject) return;
  openProject.hidden = true;
  setFrames(openProject, false);
  openProject = null;
}

// Points the previous and next links at the projects on either side of the open
// one, skipping any the chosen badge hides and going round at both ends.
function updateProjectSteps() {
  const items = [...projectView.querySelectorAll('.project-picker li')];
  const current = items.findIndex((item) => item.querySelector('a').hash === `#${openProject.id}`);
  const after = [...items.slice(current + 1), ...items.slice(0, current)].filter((item) => !item.hidden);
  projectView.querySelector('.project-steps').hidden = after.length === 0;
  if (after.length === 0) return;

  const pointTo = (step, item) => {
    step.href = item.querySelector('a').hash;
    step.querySelector('.project-step-name').textContent = item.textContent.trim();
  };
  pointTo(document.getElementById('previous-project'), after[after.length - 1]);
  pointTo(document.getElementById('next-project'), after[0]);
}

function showProject(project) {
  const cameFromList = !projectList.hidden;
  if (cameFromList) listScroll = window.scrollY;

  closeProject();
  projectList.hidden = true;
  projectView.hidden = false;
  project.hidden = false;
  openProject = project;
  loadPictures(project);
  setFrames(project, true);

  projectView.querySelectorAll('.project-picker li a').forEach((link) => {
    if (link.hash === `#${project.id}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  updateProjectSteps();

  // Start at the top of the new project, without jumping past it if the
  // visitor is already above that point.
  const viewTop = projectView.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: cameFromList ? 0 : Math.min(window.scrollY, viewTop), behavior: 'instant' });

  const title = project.querySelector('h1');
  document.title = `${title.textContent} | ${pageTitle}`;
  title.focus({ preventScroll: true }); // so screen readers announce the new project
}

function showProjectList() {
  if (!openProject) return;
  const card = projectList.querySelector(`a[href="#${openProject.id}"]`);
  closeProject();
  projectView.hidden = true;
  projectList.hidden = false;
  document.title = pageTitle;
  window.scrollTo({ top: listScroll, behavior: 'instant' });
  card.focus({ preventScroll: true }); // keyboard users carry on from the same card
}

function followAddress() {
  const name = window.location.hash.slice(1);
  const project = [...document.querySelectorAll('.project')].find(({ id }) => id === name);
  if (project) showProject(project);
  else showProjectList();
}

// Badges: show only the projects that have the chosen one, in the big and
// the small grid alike. An empty badge means every project.
function filterByBadge(badge) {
  document.querySelectorAll('[data-badges]').forEach((item) => {
    item.hidden = badge !== '' && !item.dataset.badges.split('|').includes(badge);
  });
  document.querySelectorAll('.badge-button').forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.badge === badge);
  });
  if (openProject) updateProjectSteps();
  const count = projectList.querySelectorAll('[data-badges]:not([hidden])').length;
  document.getElementById('badge-count').textContent = `Showing ${count} projects`;
}

// Touchscreens: swiping left on an open project goes to the next one, and
// swiping right to the previous one.
const SWIPE_DISTANCE = 60; // px a finger must travel sideways
const SCREEN_EDGE = 30; // px left alone, since phones use edge swipes to go back
let swipeStart = null;

function startSwipe(event) {
  const { clientX: x, clientY: y } = event.touches[0];
  const usesOwnSwipes = event.target.closest('.carousel, .project-picker');
  const nearEdge = x < SCREEN_EDGE || x > window.innerWidth - SCREEN_EDGE;
  const zoomedIn = window.visualViewport.scale > 1.05; // then a swipe moves around the page
  const ignored = event.touches.length > 1 || usesOwnSwipes || nearEdge || zoomedIn;
  swipeStart = ignored ? null : { x, y };
}

function endSwipe(event) {
  if (!swipeStart) return;
  const { clientX, clientY } = event.changedTouches[0];
  const across = clientX - swipeStart.x;
  const down = clientY - swipeStart.y;
  swipeStart = null;

  const isSideways = Math.abs(across) > SWIPE_DISTANCE && Math.abs(across) > Math.abs(down) * 2;
  const isSelectingText = !window.getSelection().isCollapsed;
  if (!isSideways || isSelectingText || projectView.querySelector('.project-steps').hidden) return;
  document.getElementById(across < 0 ? 'next-project' : 'previous-project').click();
}

if (projectList) {
  document.querySelectorAll('.badge-button').forEach((button) => {
    button.addEventListener('click', () => filterByBadge(button.dataset.badge));
  });
  window.addEventListener('hashchange', followAddress);
  window.addEventListener('load', () => loadPictures(projectList));
  projectView.addEventListener('touchstart', startSwipe, { passive: true });
  projectView.addEventListener('touchend', endSwipe);
  projectView.addEventListener('touchcancel', () => { swipeStart = null; });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && openProject) window.location.hash = '';
  });
  followAddress();
}

// "Skip to content" moves past the navbar, and past the small grid of
// projects when one is open. Handled here because following the link would
// change the address and close the open project.
document.querySelector('.skip-link').addEventListener('click', (event) => {
  event.preventDefault();
  const target = openProject ? openProject.querySelector('h1') : document.getElementById('main');
  target.focus();
  target.scrollIntoView();
});

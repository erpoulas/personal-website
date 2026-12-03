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

// Lazily loads modal iframes (video embeds, p5.js sketches) only while
// their modal is open, so nothing loads on page load and nothing keeps
// playing in the background after the modal is closed.
document.querySelectorAll('.modal').forEach((modal) => {
  const iframes = modal.querySelectorAll('iframe[data-src]');
  if (!iframes.length) return;

  modal.addEventListener('show.bs.modal', () => {
    iframes.forEach((iframe) => { iframe.src = iframe.dataset.src; });
  });

  modal.addEventListener('hidden.bs.modal', () => {
    iframes.forEach((iframe) => { iframe.src = ''; });
  });
});

// Adds "Previous / Next" buttons to the bottom of each project modal, in
// the order the cards appear on the page (wrapping round at the ends), so
// a new card joins the sequence without touching any modal. The buttons
// use Bootstrap's own data-bs-toggle="modal": clicking one inside an open
// modal closes it and opens the target.
const projects = [...document.querySelectorAll('.project-card .stretched-link')].map((link) => ({
  id: link.getAttribute('data-bs-target').slice(1),
  title: link.textContent.trim(),
}));

function projectNavButton(project, direction) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `project-nav-link project-nav-${direction}`;
  button.dataset.bsToggle = 'modal';
  button.dataset.bsTarget = `#${project.id}`;
  // Spoken name for screen readers, which would otherwise read the arrow
  // and run the label into the title ("← PreviousExperimenting in p5.js").
  button.setAttribute('aria-label', `${direction === 'prev' ? 'Previous' : 'Next'} project: ${project.title}`);

  const label = document.createElement('span');
  label.className = 'project-nav-label';
  label.textContent = direction === 'prev' ? '← Previous' : 'Next →';

  const title = document.createElement('span');
  title.className = 'project-nav-title';
  title.textContent = project.title;

  button.append(label, title);
  return button;
}

projects.forEach((project, i) => {
  const modalContent = document.querySelector(`#${project.id} .modal-content`);
  if (!modalContent) return;
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const nav = document.createElement('nav');
  nav.className = 'modal-footer project-nav';
  nav.setAttribute('aria-label', 'More projects');
  nav.append(projectNavButton(prev, 'prev'), projectNavButton(next, 'next'));
  modalContent.append(nav);
});

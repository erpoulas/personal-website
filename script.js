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

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function setMenu(open) {
  mobileNav.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menuButton.addEventListener('click', () => setMenu(mobileNav.hidden));
mobileNav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

const closeOutsideMenu = event => {
  if (!mobileNav.hidden && !mobileNav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
};
document.addEventListener('focusin', closeOutsideMenu);
document.addEventListener('click', closeOutsideMenu);
window.matchMedia('(max-width: 980px)').addEventListener('change', () => setMenu(false));

const search = document.querySelector('.lookup');
if (search) {
  const dialog = document.querySelector('dialog');
  const input = dialog.querySelector('input');
  const results = [...dialog.querySelectorAll('a')];
  const status = dialog.querySelector('[role="status"]');
  const list = dialog.querySelector('.search-results');
  const index = results.map(link => (link.textContent + ' ' + link.dataset.apps).toLowerCase());
  function filterResults() {
    const terms = input.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    results.forEach((link, i) => {
      link.hidden = !terms.every(term => index[i].includes(term));
      if (!link.hidden) count++;
    });
    status.textContent = count ? count + (count === 1 ? ' product' : ' products') : 'No matches. Try another app or plan name.';
    list.scrollTop = 0;
  }
  search.addEventListener('click', () => {
    filterResults();
    dialog.showModal();
    input.select();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  input.addEventListener('input', filterResults);
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    const first = results.find(link => !link.hidden);
    if (event.key === 'ArrowDown' && first) {
      event.preventDefault();
      first.focus();
    }
    if (event.key === 'Enter' && input.value.trim()) first?.click();
  });
}

const productNav = document.querySelector('[data-product-nav]');
if (productNav) {
  const links = [...productNav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  let scheduled = false;
  const updateCurrentSection = () => {
    scheduled = false;
    const cutoff = (document.querySelector('.site-header')?.offsetHeight || 0) + productNav.offsetHeight + 26;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= cutoff) current = section;
      else break;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sections.at(-1);
    links.forEach(link => {
      if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const scheduleSectionUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateCurrentSection);
  };
  window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
  window.addEventListener('resize', scheduleSectionUpdate);
  window.addEventListener('hashchange', scheduleSectionUpdate);
  updateCurrentSection();
}

const serviceTabs = Array.from(document.querySelectorAll('.service-tabs [role="tab"]'));
function selectService(selected) {
  for (const tab of serviceTabs) {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  }
}
serviceTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectService(tab));
  tab.addEventListener('keydown', event => {
    const count = serviceTabs.length;
    const next = {ArrowLeft: (index + count - 1) % count, ArrowRight: (index + 1) % count, Home: 0, End: count - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectService(serviceTabs[next]);
    serviceTabs[next].focus();
  });
});

document.querySelectorAll('.ribbon').forEach(ribbon => {
  const button = ribbon.querySelector('button');
  button.hidden = false;
  button.addEventListener('click', () => {
    const paused = ribbon.classList.toggle('paused');
    button.setAttribute('aria-label', paused ? 'Resume app scrolling' : 'Pause app scrolling');
    button.querySelector('path').setAttribute('d', paused ? 'M5 2l11 7-11 7z' : 'M4 3h3v12H4zM11 3h3v12h-3z');
  });
});

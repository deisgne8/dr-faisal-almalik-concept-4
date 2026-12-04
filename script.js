const hero = document.querySelector('.hero-scroll');
const media = document.querySelector('.hero-media');
const one = document.querySelector('.line-one');
const two = document.querySelector('.line-two');
const deck = document.querySelector('.hero-deck');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
matchMedia('(max-width: 1150px)').addEventListener('change', closeMenu);
const primaryLinks = [...nav.querySelectorAll('a:not(.nav-signin):not(.nav-arabic)')];
function syncActiveLink() {
  const hash = location.hash || '#top';
  primaryLinks.forEach(link => {
    if (link.hash === hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', syncActiveLink);
syncActiveLink();

let target = 0, current = 0;
function clamp(v,min=0,max=1){ return Math.min(max,Math.max(min,v)); }
function render(){
  const rect=hero.getBoundingClientRect();
  target=clamp(-rect.top/(rect.height-innerHeight));
  current += (target-current)*.1;
  const intro=clamp(current/.24), transition=clamp((current-.16)/.38), exit=clamp((current-.68)/.32);
  media.style.transform=`scale(${1.04+current*.13}) translate3d(${current*-1.5}%,${current*-1.5}%,0)`;
  media.style.opacity=`${1-exit*.72}`;
  one.style.transform=`translate3d(0,${(1-intro)*24}px,0)`; one.style.opacity=String(1-intro*.72);
  if(two){ two.style.transform=`translate3d(${transition*-10}%,${(1-intro)*18}px,0)`; two.style.opacity=String(.25+intro*.75); }
  deck.style.transform=`translate3d(0,${transition*-24}px,0)`; deck.style.opacity=String(.28+transition*.72);
  requestAnimationFrame(render);
}
render();

// Reveal headings word-by-word as they enter the viewport, and reset them on exit.
const revealHeadings = document.querySelectorAll('main h2, main h3');
revealHeadings.forEach((heading) => {
  heading.classList.add('reveal-heading');
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  let index = 0;
  textNodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (/\s+/.test(part) || !part) fragment.append(part);
      else {
        const word = document.createElement('span');
        word.className = 'reveal-word';
        word.style.setProperty('--reveal-index', index++);
        word.textContent = part;
        fragment.append(word);
      }
    });
    node.replaceWith(fragment);
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
revealHeadings.forEach((heading) => revealObserver.observe(heading));


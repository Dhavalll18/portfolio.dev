const root = document.documentElement;
const theme = document.getElementById('theme');
const menu = document.getElementById('menu');
const links = document.getElementById('navlinks');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.textContent = dark ? '☼' : '☾';
  theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#080a0d' : '#f1f4f5';
}
syncTheme();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('dz-theme-v3', root.dataset.theme); } catch {}
  syncTheme();
});
function closeMenu() {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','Open navigation');
  menu.textContent = '☰';
}
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.textContent = open ? '×' : '☰';
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('click', e => {
  if (links.classList.contains('open') && !links.contains(e.target) && !menu.contains(e.target)) closeMenu();
});
addEventListener('resize', () => { if (innerWidth > 680) closeMenu(); });

const progress = document.getElementById('progress');
function updateProgress() {
  const height = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (height > 0 ? Math.max(0, Math.min(100, scrollY / height * 100)) : 0) + '%';
}
addEventListener('scroll', updateProgress, {passive:true});
addEventListener('resize', updateProgress);
updateProgress();
document.querySelectorAll('details').forEach(d => d.addEventListener('toggle', updateProgress));

if ('IntersectionObserver' in window) {
  const navLinks = [...links.querySelectorAll('a')];
  const sectionObserver = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      navLinks.forEach(a => {
        const active = a.hash === '#' + e.target.id;
        a.classList.toggle('active', active);
        if (active) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
  }, {rootMargin:'-18% 0px -58% 0px'});
  document.querySelectorAll('main section[id]').forEach(s => sectionObserver.observe(s));

  if (!reducedMotion.matches) {
    root.classList.add('js-reveal');
    const revealObserver = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        revealObserver.unobserve(e.target);
      }
    }, {threshold:.06});
    document.querySelectorAll('.reveal').forEach(e => revealObserver.observe(e));
    document.addEventListener('focusin', e => e.target.closest('.reveal')?.classList.add('is-visible'));
  }
}

const dialog = document.getElementById('command-dialog');
const search = document.getElementById('command-search');
const commandLinks = [...dialog.querySelectorAll('.command-list a')];
const commandEmpty = document.getElementById('command-empty');
function filterCommands() {
  const q = search.value.trim().toLowerCase();
  commandLinks.forEach(a => a.hidden = !a.textContent.toLowerCase().includes(q));
  commandEmpty.hidden = commandLinks.some(a => !a.hidden);
}
function openCommand() {
  if (previewDialog.open) previewDialog.close();
  if (!dialog.open) dialog.showModal();
  search.value = '';
  filterCommands();
  search.focus();
}
document.getElementById('command-open').addEventListener('click',openCommand);
document.getElementById('command-close').addEventListener('click',()=>dialog.close());
search.addEventListener('input',filterCommands);
search.addEventListener('keydown',e=>{
  if(e.key==='Enter'){
    const first = commandLinks.find(a=>!a.hidden);
    if(first){ e.preventDefault(); first.click(); }
  }
  if(e.key==='ArrowDown'){
    e.preventDefault();
    commandLinks.find(a=>!a.hidden)?.focus();
  }
});
commandLinks.forEach(a=>a.addEventListener('click',()=>dialog.close()));

const previewDialog = document.getElementById('preview-dialog');
const previewImage = document.getElementById('preview-image');
document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
  const title = button.dataset.previewTitle;
  previewImage.src = button.dataset.preview;
  previewImage.alt = title + ' application screenshot';
  document.getElementById('preview-title').textContent = title;
  previewDialog.showModal();
}));
document.getElementById('preview-close').addEventListener('click',()=>previewDialog.close());
previewDialog.addEventListener('close',()=>{previewImage.removeAttribute('src');previewImage.alt='';});
[dialog,previewDialog].forEach(d => d.addEventListener('click', e => {
  if(e.target === d) {
    const r = d.getBoundingClientRect();
    if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  }
}));
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault();
    dialog.open ? dialog.close() : openCommand();
  }
  if(e.key==='Escape') {
    if(dialog.open || previewDialog.open) {
      e.preventDefault();
      if(previewDialog.open) previewDialog.close();
      else dialog.close();
    }
    closeMenu();
  }
});

document.getElementById('copy').addEventListener('click',async()=>{
  const email=document.getElementById('email').textContent.trim();
  const status=document.getElementById('copy-status');
  try{
    await navigator.clipboard.writeText(email);
    status.textContent='Email copied.';
  }catch{
    status.textContent='Select and copy the email address above.';
  }
});

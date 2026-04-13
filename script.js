function goTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Active tab on scroll
const sections = ['hero','tentang','visi-misi','tugas','pengurus','proker','berita','galeri','kontak'];
const tabs = document.querySelectorAll('.ptab');

window.addEventListener('scroll', () => {
  let current = 'hero';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  const map = {'hero':0,'tentang':1,'visi-misi':2,'tugas':3,'pengurus':4,'proker':5,'berita':6,'galeri':7,'kontak':8};
  tabs.forEach((t,i) => t.classList.toggle('active', i === (map[current] ?? 0)));
});
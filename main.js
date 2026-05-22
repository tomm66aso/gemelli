const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (!nav) return;
  nav.classList.toggle('dark', window.scrollY > 40);
});

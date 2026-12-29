(() => {
 const root = document.documentElement, toggle = document.querySelector('#theme-toggle');
 const ar = root.lang === 'ar';
 const sync = () => {
   const dark = root.dataset.theme === 'dark';
   toggle.setAttribute('aria-label', ar ? (dark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن') : (dark ? 'Switch to light theme' : 'Switch to dark theme'));
   toggle.title = toggle.getAttribute('aria-label');
   document.querySelector('#theme-color').content = dark ? '#100d20' : '#f9f7ff';
 };
 sync();
 toggle.addEventListener('click', () => {
   root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
   try { localStorage.setItem('eagle-tech-theme', root.dataset.theme); } catch (e) {}
   sync();
 });
})();

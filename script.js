// mobile nav
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('nav');
  if (burger && nav){
    burger.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // purchase buttons -> placeholder action, swap for real checkout/telegram link later
  document.querySelectorAll('[data-course]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
      const course = btn.getAttribute('data-course');
      alert('Заявку на курс «' + course + '» прийнято. Тут підключається оплата або форма запису.');
    });
  });

  // header shadow once the page is scrolled
  const header = document.querySelector('header');
  if (header){
    window.addEventListener('scroll', () => {
      header.classList.toggle('solid', window.scrollY > 40);
    });
  }

  // back-to-top button, injected once so it doesn't need to be pasted into every page
  const btt = document.createElement('button');
  btt.id = 'btt';
  btt.title = 'Нагору';
  btt.innerHTML = '&uarr;';
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(btt);
  window.addEventListener('scroll', () => {
    btt.classList.toggle('show', window.scrollY > 500);
  });

  const stripTrack = document.querySelector('.strip-track');
  if (stripTrack && stripTrack.children.length > 0) {
    requestAnimationFrame(() => {
      const container = stripTrack.parentElement;
      const originalContent = stripTrack.innerHTML;
      const minWidth = container ? container.offsetWidth * 2 : window.innerWidth * 2;

      while (stripTrack.scrollWidth < minWidth) {
        stripTrack.innerHTML += originalContent;
      }

      const originalWidth = stripTrack.scrollWidth / 2;
      stripTrack.style.setProperty('--marquee-distance', `${originalWidth}px`);
      const duration = Math.max(18, originalWidth / 15);
      stripTrack.style.setProperty('--marquee-duration', `${duration}s`);
    });
  }
});

// swap a missing <img> for a labeled placeholder box instead of a broken-image icon
function imgFallback(imgEl, path){
  const ph = document.createElement('div');
  ph.className = 'ph';
  ph.innerText = path;
  imgEl.replaceWith(ph);
}

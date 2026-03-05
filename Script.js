// core UI interactions: nav, reveal on scroll, project modal, contact form
document.addEventListener('DOMContentLoaded', () => {

  // mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => mainNav.classList.toggle('show'));
  }

  // scroll reveal using IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

  // animate skill bars when in view
  const bars = document.querySelectorAll('.bar-fill');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const w = getComputedStyle(el).getPropertyValue('--w') || '70%';
        el.style.width = w;
        barObserver.unobserve(el);
      }
    });
  }, {threshold:0.2});
  bars.forEach(b => barObserver.observe(b));

  // project modal
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');

  function openProject(data) {
    // build modal content
    const obj = typeof data === 'string' ? JSON.parse(data) : data;
    modalContent.innerHTML = `
      <h2>${obj.title}</h2>
      <p class="muted">${obj.desc || ''}</p>
      ${(obj.images || []).map(i=>`<img src="${i}" alt="${obj.title}" style="max-width:100%;border-radius:8px;margin-top:12px">`).join('')}
      <div style="margin-top:14px">${obj.links ? `<a class="btn ghost" href="${obj.links.code}" target="_blank">View code</a>` : ''}</div>
    `;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-open-project').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      const data = card.dataset.project;
      openProject(data);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (ev) => {
    if (ev.target === modal) closeModal();
  });

  // contact form handling (simple client-side)
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const message = form.elements['message'].value.trim();

      if (!name || !email || !message) {
        showToast('Please complete all fields.');
        return;
      }
      // basic email regex
      const re = /\S+@\S+\.\S+/;
      if (!re.test(email)) {
        showToast('Please provide a valid email.');
        return;
      }

      // simulate sending -> show success toast
      form.reset();
      showToast('Message sent — thank you!');
    });
  }

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    toast.style.display = 'block';
    setTimeout(()=> {
      toast.classList.remove('show');
      toast.style.display = 'none';
    }, 3000);
  }

  // "Learn more" / CTA alert (optional)
  window.showMessage = () => alert('Thanks for visiting — check my projects and contact me if you want to collaborate.');

});
// Enhanced interactions for GymPulse demo — theme, mobile nav, counters, pricing toggle, trainer filter, toasts, and persistence
document.addEventListener('DOMContentLoaded', ()=>{
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Utility: smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // ======================
  // THEME SWITCH (persist)
  // ======================
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  function applyTheme(theme){
    if(theme === 'light') root.classList.add('light'); else root.classList.remove('light');
    if(themeToggle) themeToggle.innerHTML = theme === 'light' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
  }
  const savedTheme = localStorage.getItem('gympulse_theme') || 'dark';
  applyTheme(savedTheme);
  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const next = root.classList.contains('light') ? 'dark' : 'light';
      localStorage.setItem('gympulse_theme', next);
      applyTheme(next);
      showToast(next === 'light' ? 'Light theme enabled' : 'Dark theme enabled');
    });
  }

  // ======================
  // MOBILE NAV (clone links)
  // ======================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMobile = document.getElementById('nav-mobile');
  const navLinks = document.getElementById('nav-links');
  function buildMobileNav(){
    if(!navMobile || !navLinks) return;
    navMobile.innerHTML = '';
    const clone = navLinks.cloneNode(true);
    clone.style.flexDirection = 'column';
    clone.querySelectorAll('a').forEach(a=>{a.addEventListener('click', ()=>{navMobile.classList.remove('open'); navMobile.setAttribute('aria-hidden','true');});});
    navMobile.appendChild(clone);
    const actions = document.createElement('div');
    actions.style.marginTop = 'auto';
    actions.style.display = 'flex';
    actions.style.flexDirection = 'column';
    actions.style.gap = '0.5rem';
    const loginBtn = document.createElement('button'); loginBtn.className='btn btn-outline'; loginBtn.textContent='Login'; loginBtn.addEventListener('click', ()=>{document.getElementById('login-modal').setAttribute('aria-hidden','false');});
    const themeBtn = document.createElement('button'); themeBtn.className='btn btn-ghost'; themeBtn.textContent='Toggle theme'; themeBtn.addEventListener('click', ()=>{themeToggle.click();});
    actions.appendChild(loginBtn); actions.appendChild(themeBtn);
    navMobile.appendChild(actions);
  }
  buildMobileNav();
  if(mobileToggle){
    mobileToggle.addEventListener('click', ()=>{
      navMobile.classList.toggle('open');
      const open = navMobile.classList.contains('open');
      navMobile.setAttribute('aria-hidden', String(!open));
    });
  }

  // ======================
  // MODALS / FAKE AUTH with persistence
  // ======================
  const loginModal = document.getElementById('login-modal');
  const dashboardModal = document.getElementById('dashboard-modal');
  const openLogin = document.getElementById('open-login');
  const joinNow = document.getElementById('join-now');
  const loginClose = document.getElementById('login-close');
  const closeLogin = document.getElementById('close-login');

  function showModal(el){ if(!el) return; el.setAttribute('aria-hidden','false'); trapFocus(el); }
  function hideModal(el){ if(!el) return; el.setAttribute('aria-hidden','true'); releaseFocus(); }

  if(openLogin) openLogin.addEventListener('click', ()=> showModal(loginModal));
  if(joinNow) joinNow.addEventListener('click', ()=> showModal(loginModal));
  if(loginClose) loginClose.addEventListener('click', ()=> hideModal(loginModal));
  if(closeLogin) closeLogin.addEventListener('click', ()=> hideModal(loginModal));

  // simple focus trap
  let previousActive = null;
  function trapFocus(modal){
    previousActive = document.activeElement;
    const focusable = modal.querySelectorAll('a[href], button, textarea, input, [tabindex]:not([tabindex="-1"])');
    if(focusable.length) focusable[0].focus();
    modal.addEventListener('keydown', handleTrap);
    function handleTrap(e){
      if(e.key === 'Tab'){
        const first = focusable[0]; const last = focusable[focusable.length-1];
        if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
        else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
      }
      if(e.key === 'Escape'){ hideModal(modal); }
    }
    modal._trapHandler = handleTrap;
  }
  function releaseFocus(){ if(previousActive) previousActive.focus(); }

  // login form
  const loginForm = document.getElementById('login-form');
  function openDashboardFor(username){
    document.getElementById('welcome-msg').textContent = `Welcome back, ${username}!`;
    showModal(dashboardModal);
    showToast(`Logged in as ${username}`);
  }
  if(loginForm){
    loginForm.addEventListener('submit', e=>{
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      if(!username){ showToast('Please enter a username'); return; }
      localStorage.setItem('gympulse_user', username);
      hideModal(loginModal);
      openDashboardFor(username);
    });
  }

  // if user in storage, set logged in state
  const existingUser = localStorage.getItem('gympulse_user');
  if(existingUser){
    // change login button label
    if(openLogin) openLogin.textContent = existingUser;
  }
  document.getElementById('dashboard-close').addEventListener('click', ()=> hideModal(dashboardModal));
  document.getElementById('logout').addEventListener('click', ()=>{ localStorage.removeItem('gympulse_user'); hideModal(dashboardModal); showToast('Logged out'); if(openLogin) openLogin.textContent='Login'; });

  // close modals on background click
  document.addEventListener('click', e=>{
    if(e.target === loginModal) hideModal(loginModal);
    if(e.target === dashboardModal) hideModal(dashboardModal);
  });

  // ======================
  // PLANS: Pricing toggle (monthly/yearly)
  // ======================
  const priceToggle = document.getElementById('price-toggle');
  function updatePrices(isYearly){
    document.querySelectorAll('.plan-card').forEach(card=>{
      const amountEl = card.querySelector('.price-amount');
      const periodEl = card.querySelector('.period');
      const m = parseFloat(card.getAttribute('data-monthly')||'0');
      const y = parseFloat(card.getAttribute('data-yearly')||String(Math.round(m*12*0.85)));
      if(isYearly){ amountEl.textContent = '$'+y; periodEl.textContent = '/yr'; }
      else { amountEl.textContent = '$'+m; periodEl.textContent = '/mo'; }
    });
  }
  if(priceToggle){
    priceToggle.addEventListener('click', ()=>{
      const isYearly = priceToggle.getAttribute('aria-checked') === 'true';
      priceToggle.setAttribute('aria-checked', String(!isYearly));
      updatePrices(!isYearly);
    });
    priceToggle.addEventListener('keydown', e=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); priceToggle.click(); } });
  }

  // wire select plan to login/dashboard
  document.querySelectorAll('.select-plan').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      if(localStorage.getItem('gympulse_user')){
        openDashboardFor(localStorage.getItem('gympulse_user'));
      } else {
        showModal(loginModal);
      }
    });
  });

  // ======================
  // CONTACT form with toast
  // ======================
  const contactForm = document.getElementById('contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', e=>{
      e.preventDefault();
      const name = document.getElementById('cname').value.trim();
      const email = document.getElementById('cemail').value.trim();
      const msg = document.getElementById('cmsg').value.trim();
      if(!name || !email || !msg){ showToast('Please complete the form'); return; }
      contactForm.reset();
      showToast('Thanks — message received!');
    });
  }

  // ======================
  // TOAST utility
  // ======================
  function showToast(text, ms=2500){
    const t = document.createElement('div'); t.className='toast'; t.textContent = text; document.body.appendChild(t);
    setTimeout(()=> t.classList.add('visible'), 10);
    setTimeout(()=>{ t.remove(); }, ms);
  }

  // ======================
  // TRAINER SEARCH + BROCHURE
  // ======================
  const trainerSearch = document.getElementById('trainer-search');
  if(trainerSearch){
    trainerSearch.addEventListener('input', ()=>{
      const q = trainerSearch.value.trim().toLowerCase();
      document.querySelectorAll('.trainer-card').forEach(card=>{
        const name = card.getAttribute('data-name')||'';
        const role = card.getAttribute('data-role')||'';
        const show = (name+ ' '+role).toLowerCase().includes(q);
        card.style.display = show ? '' : 'none';
      });
    });
  }
  const downloadBrochure = document.getElementById('download-brochure');
  if(downloadBrochure){
    downloadBrochure.addEventListener('click', ()=>{
      const content = `GymPulse Brochure\n\nPlans:\n- Basic: $19/mo\n- Pro: $39/mo\n- Elite: $69/mo\n\nContact us to join!`;
      const blob = new Blob([content], {type:'text/plain'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'gympulse-brochure.txt'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      showToast('Brochure downloaded');
    });
  }

  // ======================
  // SCROLLSPY: highlight nav
  // ======================
  const sections = Array.from(document.querySelectorAll('main > section, main > div.section'));
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a'));
  function onScrollSpy(){
    const y = window.scrollY + 120;
    let current = null;
    sections.forEach(s=>{ const top = s.offsetTop; if(top <= y) current = s; });
    navAnchors.forEach(a=> a.classList.remove('active'));
    if(current){
      const id = current.id;
      const active = navAnchors.find(a=> a.getAttribute('href') === '#'+id);
      if(active) active.classList.add('active');
    }
  }
  window.addEventListener('scroll', onScrollSpy); onScrollSpy();

  // ======================
  // COUNTERS (animate when visible)
  // ======================
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target; const target = parseInt(el.getAttribute('data-target')||'0',10);
        let current = 0; const step = Math.max(1, Math.floor(target/60));
        const iv = setInterval(()=>{
          current += step; if(current >= target){ el.textContent = String(target); clearInterval(iv); } else el.textContent = String(current);
        }, 16);
        counterObserver.unobserve(el);
      }
    });
  }, {threshold:0.5});
  counters.forEach(c=> counterObserver.observe(c));

  // ======================
  // REVEAL ON SCROLL
  // ======================
  const reveals = document.querySelectorAll('section, .feature-card, .plan-card, .trainer-card, .workout');
  reveals.forEach(r=> r.classList.add('reveal'));
  const ro = new IntersectionObserver(entries=>{ entries.forEach(en=>{ if(en.isIntersecting) en.target.classList.add('visible'); }); }, {threshold:0.12});
  reveals.forEach(r=> ro.observe(r));

  // ======================
  // CHATBOT (keep original behaviour)
  // ======================
  const chatToggle = document.getElementById('chat-toggle');
  const chatWindow = document.getElementById('chat-window');
  const chatBody = document.getElementById('chat-body');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  let chatOpen = false;
  if(chatToggle) chatToggle.addEventListener('click', ()=>{ chatOpen = !chatOpen; chatWindow.setAttribute('aria-hidden', String(!chatOpen)); });
  function appendUser(msg){ const div = document.createElement('div'); div.className='user-msg'; div.textContent=msg; chatBody.appendChild(div); chatBody.scrollTop = chatBody.scrollHeight; }
  function appendBot(msg){ const div = document.createElement('div'); div.className='bot-msg'; div.textContent=msg; chatBody.appendChild(div); chatBody.scrollTop = chatBody.scrollHeight; }
  if(chatForm) chatForm.addEventListener('submit', e=>{ e.preventDefault(); const value = chatInput.value.trim(); if(!value) return; appendUser(value); chatInput.value = ''; setTimeout(()=>{ const lower = value.toLowerCase(); if(lower.includes('plan')) appendBot('Our Pro plan is the most popular — great balance of features and price.'); else if(lower.includes('trainer')) appendBot('We have experts in strength, cardio, and mobility — which do you prefer?'); else if(lower.includes('price')||lower.includes('cost')) appendBot('Prices start at $19/mo. Click "See Plans" to view details.'); else appendBot('Thanks for your message! Our team will reply via email shortly.'); },600); });

  // accessibility: allow Enter on hero CTA join-now to open login
  const joinBtn = document.getElementById('join-now'); if(joinBtn) joinBtn.addEventListener('keydown', e=>{ if(e.key==='Enter') openLogin.click(); });

  // initial price update (monthly default)
  updatePrices(false);
});

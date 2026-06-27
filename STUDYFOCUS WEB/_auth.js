/* ═══════════════════════════════════════════════
   AUTH GUARD — Study Focus
   Jab bhi koi page open ho, check karo login hai ya nahi.
   Nahi hai toh login.html pe redirect karo.
═══════════════════════════════════════════════ */
(function(){
  const PUBLIC_PAGES = ['login.html','register.html','privacy.html','terms.html','contact.html'];
  const currentPage  = window.location.pathname.split('/').pop() || 'index.html';

  // Agar current page public hai toh check mat karo
  if(PUBLIC_PAGES.some(p => currentPage.endsWith(p))) return;

  // Check login
  const user = localStorage.getItem('sf_currentUser');
  if(!user || user === 'null'){
    // Save attempted page to redirect back after login
    sessionStorage.setItem('sf_redirect_after_login', currentPage);
    window.location.href = 'login.html';
    return;
  }

  // User logged in — update hero name if dashboard
  try{
    const u = JSON.parse(user);
    if(u && u.first){
      // Update welcome text if element exists
      const hero = document.querySelector('.hero-title');
      if(hero && hero.textContent.includes('Vraj')){
        hero.textContent = 'Welcome, ' + u.first + ' ' + (u.avatar||'👋');
      }
    }
  }catch(e){}
})();

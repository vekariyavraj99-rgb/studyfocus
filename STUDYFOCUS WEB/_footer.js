/* ═══════════════════════════════════════════════
   STUDY FOCUS — Footer + Center Rating Notification
   - Footer: Visitor counter + Copyright
   - Rating: Center screen popup after 30s
═══════════════════════════════════════════════ */
(function(){

  /* ══════════════════════════════════
     1. INJECT FOOTER HTML
  ══════════════════════════════════ */
  const footer = document.createElement('div');
  footer.id = 'sf-footer';
  footer.innerHTML = `
    <!-- Contact Us Section -->
    <div class="footer-contact">
      <div class="fc-title">Contact Us</div>
      <div class="fc-sub">Have a question or feedback? We're always here to help.</div>
      <div class="fc-layout">
        <div class="fc-info">
          <div class="fc-item">
            <div class="fc-icon-wrap">📍</div>
            <div><div class="fc-label">Location</div><div class="fc-val">Gujarat, India</div></div>
          </div>
          <div class="fc-item">
            <div class="fc-icon-wrap">📧</div>
            <div><div class="fc-label">Email</div><div class="fc-val"><a href="mailto:vekariyavraj100@gmail.com">vekariyavraj100@gmail.com</a></div></div>
          </div>
          <div class="fc-item">
            <div class="fc-icon-wrap">👨‍💻</div>
            <div><div class="fc-label">Developer</div><div class="fc-val">Vraj Vekariya</div></div>
          </div>
          <div class="fc-item">
            <div class="fc-icon-wrap">⏰</div>
            <div><div class="fc-label">Support</div><div class="fc-val">24 / 7 — Always Available</div></div>
          </div>
        </div>
        <div class="fc-form-card" id="fcCard">
          <div class="fc-form-title">Send Message</div>
          <div id="fcForm">
            <div class="fc-field">
              <input class="fc-inp" id="fcName" placeholder="Full Name" type="text"/>
              <div class="fc-underline"></div>
            </div>
            <div class="fc-field">
              <input class="fc-inp" id="fcEmail" placeholder="Email" type="email"/>
              <div class="fc-underline"></div>
            </div>
            <div class="fc-field">
              <textarea class="fc-inp" id="fcMsg" placeholder="Type your Message..."></textarea>
              <div class="fc-underline"></div>
            </div>
            <button class="fc-btn" onclick="sendContactMsg()">Send →</button>
          </div>
          <div class="fc-success" id="fcSuccess">
            <span>🎉</span>
            <div class="fc-success-title">Message Sent!</div>
            <div class="fc-success-sub">We'll reply within 24 hours.</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Divider -->
    <div style="height:1px;background:linear-gradient(90deg,transparent,rgba(99,102,241,.15),transparent);margin:0 0 24px;"></div>
    <div class="footer-visitor">
      <div class="vis-card">
        <div class="vis-icon">🌐</div>
        <div>
          <div class="vis-lbl"><span class="live-dot"></span>Total Visitors</div>
          <div class="vis-num" id="visTotal">...</div>
          <div class="vis-sub">All time</div>
        </div>
      </div>
      <div class="vis-card">
        <div class="vis-icon">📅</div>
        <div>
          <div class="vis-lbl"><span class="live-dot"></span>Today</div>
          <div class="vis-num" id="visToday">...</div>
          <div class="vis-sub">Visitors today</div>
        </div>
      </div>
      <div class="vis-card">
        <div class="vis-icon">⭐</div>
        <div>
          <div class="vis-lbl">Avg Rating</div>
          <div class="vis-num" id="visRatingNum">—</div>
          <div class="vis-sub" id="visRatingCnt">No ratings yet</div>
        </div>
      </div>
    </div>
    <div class="footer-copy">
      <div class="copy-text">
        © ${new Date().getFullYear()} <span class="brand">Study Focus</span> — All Rights Reserved &nbsp;|&nbsp;
        Made with <span class="heart">❤️</span> for Students
      </div>
      <div class="copy-links">
        <a href="privacy.html">Privacy Policy</a>
        <a href="terms.html">Terms of Use</a>
        <a href="contact.html">Contact Us</a>
      </div>
      <div class="dev-credit">
        <span class="dev-line">✦ &nbsp; Designed &amp; Developed by &nbsp;</span>
        <span class="dev-name">Vraj Vekariya</span>
        <span class="dev-line"> &nbsp; ✦</span>
      </div>
    </div>
  `;
  document.body.appendChild(footer);

  /* ══════════════════════════════════
     2. INJECT RATING OVERLAY (center)
  ══════════════════════════════════ */
  const overlay = document.createElement('div');
  overlay.id = 'ratingOverlay';
  overlay.innerHTML = `
    <div id="ratingPopup">
      <button class="rp-close" onclick="closeRating()">✕</button>

      <!-- Default state -->
      <div id="rpMain">
        <span class="rp-emoji">🌟</span>
        <div class="rp-title">Enjoying Study Focus?</div>
        <div class="rp-sub">You've been using the app for a bit!<br>How would you rate your experience?</div>
        <div class="rp-stars" id="rpStars">
          <span class="rp-star" data-v="1" onclick="pickStar(1)">★</span>
          <span class="rp-star" data-v="2" onclick="pickStar(2)">★</span>
          <span class="rp-star" data-v="3" onclick="pickStar(3)">★</span>
          <span class="rp-star" data-v="4" onclick="pickStar(4)">★</span>
          <span class="rp-star" data-v="5" onclick="pickStar(5)">★</span>
        </div>
        <div class="rp-labels"><span>😞 Terrible</span><span>Amazing! 🤩</span></div>
        <button class="rp-btn" id="rpSubmitBtn" onclick="submitRating()">⚡ Submit Rating</button>
        <a class="rp-skip" onclick="closeRating()">Maybe later →</a>
      </div>

      <!-- Done state -->
      <div class="rp-done" id="rpDone">
        <span class="rp-done-emoji">🎉</span>
        <div class="rp-done-title">Thank You!</div>
        <div class="rp-done-sub">Your feedback means a lot to us 💙</div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  /* ══════════════════════════════════
     3. VISITOR COUNTER
  ══════════════════════════════════ */
  const TOTAL_KEY = 'sf_total_visitors';
  const TODAY_KEY = 'sf_today_' + new Date().toISOString().slice(0,10);
  const SESS_KEY  = 'sf_session_v';

  let total = parseInt(localStorage.getItem(TOTAL_KEY) || '1247');
  let today = parseInt(localStorage.getItem(TODAY_KEY) || '0');

  if(!sessionStorage.getItem(SESS_KEY)){
    sessionStorage.setItem(SESS_KEY,'1');
    total += 1; today += 1;
    localStorage.setItem(TOTAL_KEY, total);
    localStorage.setItem(TODAY_KEY, today);
  }

  animCount(document.getElementById('visTotal'), total, 1400);
  animCount(document.getElementById('visToday'), today, 900);

  function animCount(el, target, dur){
    if(!el) return;
    const from = Math.max(0, target - 60);
    let st = performance.now();
    (function step(ts){
      const p = Math.min((ts-st)/dur, 1);
      const ease = 1-Math.pow(1-p,3);
      el.textContent = Math.round(from+(target-from)*ease).toLocaleString();
      if(p<1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    })(st);
  }

  /* ══════════════════════════════════
     4. RATING DATA HELPERS
  ══════════════════════════════════ */
  const RATE_KEY = 'sf_ratings_v2';

  function getRD(){
    return JSON.parse(localStorage.getItem(RATE_KEY)||'{"total":0,"sum":0,"userRating":0}');
  }
  function saveRD(d){ localStorage.setItem(RATE_KEY, JSON.stringify(d)); }

  function refreshRatingDisplay(){
    const d = getRD();
    const avg = d.total > 0 ? (d.sum/d.total).toFixed(1) : '—';
    const cnt = d.total > 0 ? d.total+' rating'+(d.total>1?'s':'') : 'No ratings yet';
    const el1 = document.getElementById('visRatingNum');
    const el2 = document.getElementById('visRatingCnt');
    if(el1) el1.textContent = avg;
    if(el2) el2.textContent = cnt;
    // Highlight stars if already rated
    if(d.userRating > 0) highlightStars(d.userRating);
  }
  refreshRatingDisplay();

  /* ══════════════════════════════════
     5. STAR INTERACTION
  ══════════════════════════════════ */
  let chosenStar = 0;

  // Hover effect
  overlay.addEventListener('mouseover', e=>{
    if(e.target.classList.contains('rp-star'))
      highlightStars(+e.target.dataset.v);
  });
  overlay.addEventListener('mouseout', e=>{
    if(e.target.classList.contains('rp-star'))
      highlightStars(chosenStar || getRD().userRating || 0);
  });

  window.pickStar = function(v){
    chosenStar = v;
    highlightStars(v);
    const btn = document.getElementById('rpSubmitBtn');
    btn.classList.add('show');
    // Update label based on rating
    const labels = ['😞 Terrible','😕 Poor','😐 Okay','😊 Good','🤩 Amazing!'];
    btn.textContent = labels[v-1] + ' — Submit!';
  };

  function highlightStars(v){
    document.querySelectorAll('.rp-star').forEach(s=>{
      if(+s.dataset.v<=v) s.classList.add('lit');
      else s.classList.remove('lit');
    });
  }

  /* ══════════════════════════════════
     6. SUBMIT RATING
  ══════════════════════════════════ */
  window.submitRating = function(){
    if(!chosenStar) return;
    const d = getRD();
    if(d.userRating > 0){
      d.sum = d.sum - d.userRating + chosenStar;
    } else {
      d.total += 1;
      d.sum   += chosenStar;
    }
    d.userRating = chosenStar;
    saveRD(d);
    refreshRatingDisplay();

    // Switch to done state
    document.getElementById('rpMain').style.display = 'none';
    document.getElementById('rpDone').style.display = 'block';

    // Particle burst from center
    if(window.burst) burst(window.innerWidth/2, window.innerHeight/2, 30);
    else {
      // Built-in mini burst
      const cols=['#6366f1','#8b5cf6','#f59e0b','#10b981','#ec4899'];
      for(let i=0;i<25;i++){
        const p=document.createElement('div');
        const ang=Math.random()*360,vel=60+Math.random()*140;
        const dx=Math.cos(ang*Math.PI/180)*vel,dy=Math.sin(ang*Math.PI/180)*vel;
        const sz=4+Math.random()*8,col=cols[i%cols.length];
        Object.assign(p.style,{position:'fixed',left:window.innerWidth/2+'px',top:window.innerHeight/2+'px',
          width:sz+'px',height:sz+'px',borderRadius:'50%',background:col,
          boxShadow:`0 0 ${sz*2}px ${col}`,pointerEvents:'none',zIndex:99999,
          transition:'transform .8s cubic-bezier(.22,1,.36,1),opacity .8s',opacity:'1'});
        document.body.appendChild(p);
        requestAnimationFrame(()=>{p.style.transform=`translate(${dx}px,${dy}px) scale(0)`;p.style.opacity='0';});
        setTimeout(()=>p.remove(),850);
      }
    }

    // Save — don't show popup again for 7 days
    localStorage.setItem('sf_rated_until', Date.now() + 7*24*60*60*1000);

    // Auto close after 2.5s
    setTimeout(()=> closeRating(), 2500);
  };

  /* ══════════════════════════════════
     7. OPEN / CLOSE
  ══════════════════════════════════ */
  window.closeRating = function(){
    document.getElementById('ratingOverlay').classList.remove('show');
    sessionStorage.setItem('sf_popup_shown','1');
  };

  function openRating(){
    // Reset to main state
    const d = getRD();
    document.getElementById('rpMain').style.display = 'block';
    document.getElementById('rpDone').style.display  = 'none';
    chosenStar = d.userRating || 0;
    highlightStars(chosenStar);
    const btn = document.getElementById('rpSubmitBtn');
    if(chosenStar > 0) btn.classList.add('show');
    else btn.classList.remove('show');
    document.getElementById('ratingOverlay').classList.add('show');
  }

  /* ══════════════════════════════════
     8. AUTO-TRIGGER — 30 SECONDS
  ══════════════════════════════════ */
  function shouldShow(){
    if(sessionStorage.getItem('sf_popup_shown')) return false;
    const until = parseInt(localStorage.getItem('sf_rated_until')||'0');
    if(Date.now() < until) return false;
    return true;
  }

  if(shouldShow()){
    setTimeout(()=>{
      if(shouldShow()){
        openRating();
      }
    }, 15000); // 15 seconds after page load
  }

  /* Close overlay on background click */
  overlay.addEventListener('click', e=>{
    if(e.target === overlay) closeRating();
  });

  /* ══════════════════════════════════
     CONTACT FORM SEND
  ══════════════════════════════════ */
  window.sendContactMsg = function(){
    const name  = document.getElementById('fcName').value.trim();
    const email = document.getElementById('fcEmail').value.trim();
    const msg   = document.getElementById('fcMsg').value.trim();
    if(!name||!email||!msg){
      const t = document.getElementById('toast');
      if(t){ t.textContent='⚠️ Please fill all fields'; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),3000); }
      return;
    }

    // Disable button
    const btn = document.querySelector('.fc-btn');
    if(btn){ btn.disabled=true; btn.textContent='Sending...'; }

    // Send via EmailJS
    emailjs.send('service_5lwoojh', 'template_r286dpc', {
      name:    name,
      email:   email,
      message: msg,
      title:   'Study Focus Contact Form',
      time:    new Date().toLocaleString()
    }).then(()=>{
      // Success
      document.getElementById('fcForm').style.display='none';
      document.getElementById('fcSuccess').style.display='flex';
      const card = document.getElementById('fcCard');
      const r = card ? card.getBoundingClientRect() : {left:window.innerWidth/2,top:window.innerHeight/2,width:0,height:0};
      const cx = r.left + r.width/2, cy = r.top + r.height/2;
      const cols=['#6366f1','#8b5cf6','#f59e0b','#10b981','#ec4899'];
      for(let i=0;i<20;i++){
        const p=document.createElement('div');
        const ang=Math.random()*360,vel=50+Math.random()*100;
        const dx=Math.cos(ang*Math.PI/180)*vel,dy=Math.sin(ang*Math.PI/180)*vel;
        const sz=3+Math.random()*7,col=cols[i%cols.length];
        Object.assign(p.style,{position:'fixed',left:cx+'px',top:cy+'px',
          width:sz+'px',height:sz+'px',borderRadius:'50%',background:col,
          boxShadow:`0 0 ${sz*2}px ${col}`,pointerEvents:'none',zIndex:9999,
          transition:'transform .7s cubic-bezier(.22,1,.36,1),opacity .7s',opacity:'1'});
        document.body.appendChild(p);
        requestAnimationFrame(()=>{p.style.transform=`translate(${dx}px,${dy}px) scale(0)`;p.style.opacity='0';});
        setTimeout(()=>p.remove(),800);
      }
    }).catch((err)=>{
      console.error('EmailJS error:', err);
      const t = document.getElementById('toast');
      if(t){ t.textContent='❌ Failed to send. Try emailing directly: vekariyavraj100@gmail.com'; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),5000); }
      if(btn){ btn.disabled=false; btn.textContent='Send →'; }
    });
  };

})();

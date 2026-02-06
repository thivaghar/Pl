// Small interactivity: nav toggle, set year, handle contact stub
(function(){
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  navToggle.addEventListener('click', ()=> nav.classList.toggle('open'));

  // set year in footer
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;

  // contact form stub
  const form = document.getElementById('contact-form');
  const sendBtn = document.getElementById('send-btn');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';
    setTimeout(()=>{
      alert('Thanks — message simulated. Replace with your backend or email handler.');
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send';
      form.reset();
    }, 800);
  });
})();
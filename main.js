document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.querySelector('.nav-toggle');
  const panel = document.getElementById('nav-panel');
  if(!toggle || !panel) return;

  toggle.addEventListener('click', function(){
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    panel.classList.toggle('open');
    panel.setAttribute('aria-hidden', String(expanded));
  });

  // Close panel when a link is clicked
  panel.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      panel.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      panel.setAttribute('aria-hidden','true');
    });
  });

  // Close on Escape
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape'){
      panel.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      panel.setAttribute('aria-hidden','true');
    }
  });
});

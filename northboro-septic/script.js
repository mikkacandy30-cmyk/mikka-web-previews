(function(){
  var f=document.getElementById('estForm');
  if(!f) return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true;
    f.querySelectorAll('[required]').forEach(function(el){
      if(!el.value.trim()){ok=false;el.style.borderColor='#b0413e';}else{el.style.borderColor='';}
    });
    var s=f.querySelector('.form-status');
    s.hidden=false;
    if(!ok){s.textContent='Please add your name and phone number so we can get back to you.';return;}
    s.innerHTML='Thank you! This is a redesign preview, so the form doesn\'t send anything yet. To reach Northboro Septic now, please call <a href="tel:+15083937266">(508) 393-7266</a>.';
    f.reset();
  });
})();

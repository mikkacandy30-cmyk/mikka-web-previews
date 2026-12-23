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
    if(!ok){s.hidden=false;s.textContent='Please add your name and phone number so we can get back to you.';return;}
    s.hidden=false;
    s.innerHTML='Thank you! This is a redesign preview, so the form doesn\'t send anything yet. To reach Arborist Services of Kalamazoo now, please call <a href="tel:+12693815412">269.381.5412</a>.';
    f.reset();
  });
})();

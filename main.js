(function(){
  var t=document.getElementById('navtoggle'),n=document.getElementById('navlinks');
  if(!t||!n)return;
  t.addEventListener('click',function(){
    var o=n.classList.toggle('open');
    t.setAttribute('aria-expanded',o?'true':'false');
    t.textContent=o?'✕':'☰';
  });
})();

(function(){
var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Header turns solid on scroll; optional parallax band
var hdr = document.getElementById('hdr');
var bandBg = document.getElementById('bandBg');
function onScroll(){
  if (hdr) hdr.classList.toggle('solid', scrollY > 80);
  if (bandBg && !reduce) {
    var r = bandBg.parentElement.getBoundingClientRect();
    bandBg.style.transform = 'translateY(' + ((r.top + r.height/2 - innerHeight/2) * -0.18) + 'px)';
  }
}
addEventListener('scroll', onScroll, {passive:true}); onScroll();

// Home hero slideshow: slow zoom + crossfade
var slides = [].slice.call(document.querySelectorAll('.slide'));
var dots = [].slice.call(document.querySelectorAll('#dots i'));
var label = document.getElementById('slideLabel');
var labels = ['The Forest','The Canopy','The Timber','The Grove'];
var cur = 0;
function go(n){
  slides[cur].classList.remove('on'); if (dots[cur]) dots[cur].classList.remove('on');
  cur = n % slides.length;
  var sl = slides[cur]; void sl.offsetWidth; sl.classList.add('on');
  if (dots[cur]) { void dots[cur].offsetWidth; dots[cur].classList.add('on'); }
  if (label) label.textContent = labels[cur] || '';
}
if (slides.length > 1 && !reduce) setInterval(function(){ go(cur + 1); }, 7000);

// Scroll reveal
var io = new IntersectionObserver(function(es){ es.forEach(function(e){
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}); }, {threshold:.15});
document.querySelectorAll('.reveal,.img-reveal').forEach(function(el){ io.observe(el); });
document.querySelectorAll('.grid .tile, .why-grid .why, .spec-grid .spec').forEach(function(el,i){ el.style.transitionDelay = (i%3)*0.12 + 's'; });

// Decor list swaps the photo on hover / as you scroll
var imgs = [].slice.call(document.querySelectorAll('#decorVisual img'));
if (imgs.length) {
  var showDecor = function(i){ imgs.forEach(function(im,k){ im.classList.toggle('on', k === +i); }); };
  var lis = document.querySelectorAll('#decorList li');
  lis.forEach(function(li){ li.addEventListener('mouseenter', function(){ showDecor(li.dataset.img); }); });
  var io2 = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) showDecor(e.target.dataset.img); }); }, {rootMargin:'-45% 0px -45% 0px'});
  lis.forEach(function(li){ io2.observe(li); });
}
})();
// WhatsApp button: tuck away while scrolling down, and near sections that already have WhatsApp/contact buttons
(function(){
  var wa = document.querySelector('.float-wa'); if (!wa) return;
  var lastY = scrollY, idle, down = false, seen = new Set();
  function update(){ wa.classList.toggle('away', seen.size > 0 || down); }
  var obs = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
    update();
  }, {threshold:0.05});
  document.querySelectorAll('#contact, .cta-band, footer').forEach(function(z){ obs.observe(z); });
  addEventListener('scroll', function(){
    var y = scrollY;
    if (y > lastY + 2 && y > 200) down = true; else if (y < lastY - 2) down = false;
    lastY = y; update();
    clearTimeout(idle); idle = setTimeout(function(){ down = false; update(); }, 900);
  }, {passive:true});
})();

// En celular, el botón flotante de WhatsApp se oculta al bajar y cuando ya hay
// otro botón de WhatsApp o un formulario a la vista, para no tapar contenido.
(function(){
  var b=document.querySelector(".fwa");
  if(!b||!("IntersectionObserver" in window))return;
  var vistos=new Set(),y=window.scrollY,bajando=false;
  function pinta(){b.classList.toggle("oculto",bajando||vistos.size>0)}
  var o=new IntersectionObserver(function(es){
    es.forEach(function(e){e.isIntersecting?vistos.add(e.target):vistos.delete(e.target)});pinta();
  });
  document.querySelectorAll('a[href*="wa.me"]:not(.fwa),form,.cf').forEach(function(e){o.observe(e)});
  window.addEventListener("scroll",function(){
    var n=window.scrollY;
    if(Math.abs(n-y)<8)return;
    bajando=n>y&&n>80;y=n;pinta();
  },{passive:true});
})();

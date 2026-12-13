/* Imaginarium — (1.6) celular: botão "Painéis" na barra de cima. No celular os painéis começam
   escondidos e abrem por cima da imagem (css/celular.css); tocar na imagem fecha a gaveta. */
(function () {
  'use strict';
  var mq = matchMedia('(max-width: 820px), (max-height: 500px)');
  function avisar() { try { window.IMG && IMG.bus && IMG.bus.emit('dock:change'); } catch (e) { /* ignora */ } }
  function montar() {
    var dir = document.getElementById('menubar-right');
    if (!dir || document.querySelector('.nb-paineis')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'nb-paineis'; b.textContent = 'Painéis';
    b.title = 'Mostrar ou esconder os painéis (camadas, cores, histórico…)';
    b.addEventListener('click', function () { document.body.classList.toggle('hide-dock'); avisar(); });
    dir.insertBefore(b, dir.firstChild);
    if (mq.matches) document.body.classList.add('hide-dock');
    var st = document.getElementById('stage');
    if (st) st.addEventListener('pointerdown', function () {
      if (mq.matches && !document.body.classList.contains('hide-dock')) { document.body.classList.add('hide-dock'); avisar(); }
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();

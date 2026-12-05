/* Invitation pages: a coupon in the link (?coupon=CODE) is shown and carried on to the app */
(function(){
  var code = '';
  try { var m = location.search.match(/[?&]coupon=([^&#]+)/); if (m) { code = decodeURIComponent(m[1]).trim().toUpperCase(); sessionStorage.setItem('ddp.coupon', code); } else code = sessionStorage.getItem('ddp.coupon') || ''; } catch(e) {}
  if (!/^[A-Z0-9-]{3,40}$/.test(code)) return;
  var T = { pt: '🎁 Você ganhou acesso gratuito ao app com o cupom', en: '🎁 You have free access to the app with the coupon', es: '🎁 Tienes acceso gratuito a la app con el cupón', fr: '🎁 Vous avez un accès gratuit à l’application avec le code' };
  var bar = document.createElement('div');
  bar.style.cssText = 'background:#B8506A;color:#fff;text-align:center;font:600 14px/1.4 Montserrat,system-ui,sans-serif;padding:10px 16px';
  function txt(){ var l = (document.documentElement.lang || 'pt').slice(0, 2); bar.innerHTML = (T[l] || T.en) + ' <b style="background:#fff;color:#B8506A;border-radius:6px;padding:2px 8px;margin-left:4px;letter-spacing:.05em">' + code + '</b>'; }
  txt(); document.body.insertBefore(bar, document.body.firstChild);
  new MutationObserver(txt).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var u; try { u = new URL(a.getAttribute('href'), location.href); } catch(err) { return; }
    if (u.origin !== location.origin && u.hostname !== 'baladoneuroeducation.com.br') return;
    u.searchParams.set('coupon', code); a.href = u.toString();
  }, true);
})();

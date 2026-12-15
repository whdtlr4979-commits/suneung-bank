/* 앱으로 설치하기: 안드로이드 크롬 · 삼성인터넷 · PC 크롬/엣지는 설치 창을 띄우고,
   아이폰 · 아이패드 사파리는 '홈 화면에 추가' 방법을 알려 줘요. 이미 앱으로 열었으면 버튼을 숨겨요. */
(function(){
  if ('serviceWorker' in navigator && window.isSecureContext) {
    addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
  }
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var deferred = null;
  function btns(){ return Array.prototype.slice.call(document.querySelectorAll('[data-install]')); }
  function show(on){ btns().forEach(function(b){ b.hidden = !on; }); }

  addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); deferred = e; show(true); });
  addEventListener('appinstalled', function(){ deferred = null; show(false); });

  function iosSheet(){
    var d = document.getElementById('installSheet');
    if (!d) {
      d = document.createElement('div'); d.id = 'installSheet'; d.className = 'install-sheet'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', '홈 화면에 추가하는 방법');
      var safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|NAVER|KAKAOTALK/i.test(ua);
      d.innerHTML = '<div class="is-card"><img src="img/app/apple-180.png" alt="" width="56" height="56"><b>홈 화면에 기출각 설치하기</b>' +
        (safari ? '' : '<p class="is-warn">아이폰에서는 <b>사파리</b>로 열어야 설치할 수 있어요.</p>') +
        '<ol><li>화면 아래(아이패드는 위)의 <b>공유 버튼</b> <span class="is-share" aria-hidden="true">⬆︎</span>을 눌러요.</li>' +
        '<li>목록을 내려 <b>홈 화면에 추가</b>를 눌러요.</li><li>오른쪽 위 <b>추가</b>를 누르면 끝이에요.</li></ol>' +
        '<button type="button" class="is-ok">알겠어요</button></div>';
      d.addEventListener('click', function(e){ if (e.target === d || e.target.closest('.is-ok')) d.classList.remove('open'); });
      document.body.appendChild(d);
    }
    d.classList.add('open');
  }

  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-install]'); if (!b) return;
    if (deferred) { deferred.prompt(); deferred.userChoice.then(function(){ deferred = null; show(false); }); }
    else if (isIOS) iosSheet();
  });
  document.addEventListener('DOMContentLoaded', function(){ show(!standalone && (isIOS || !!deferred)); });
})();

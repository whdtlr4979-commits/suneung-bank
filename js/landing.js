/* 기출각 · 처음 화면 (과목 고르기) */
(function(){
  'use strict';
  var COUNTS = {kor: '2,493', eng: '2,025', math: '3,024', soc: '175', sci: '175'};
  document.querySelectorAll('[data-count]').forEach(function(el){
    el.innerHTML = '<b>' + COUNTS[el.dataset.count] + '</b>문항';
  });
  var root = document.documentElement, btn = document.getElementById('landTheme');
  function sync(){ btn.querySelector('use').setAttribute('href', root.getAttribute('data-theme') === 'dark' ? '#i-sun' : '#i-moon'); }
  btn.onclick = function(){
    var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', t); sync();
    try { localStorage.setItem('qbank.theme', t); } catch (e) {}
  };
  sync();
  document.title = '기출각 · 기출 풀다 보면, 1등급 각';
})();

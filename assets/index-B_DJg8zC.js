(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function c(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(e){if(e.ep)return;e.ep=!0;const r=c(e);fetch(e.href,r)}})();const n=[{id:"sansu-bunsho",title:"算数文章題メーカー",description:"AIを活用して、小学生向けの楽しい算数文章題を自動生成します。",url:"https://htoko-jp.github.io/sansu-bunsho/",category:"文章題",color:"#FFADAD"},{id:"sansu-print",title:"算数プリントメーカー",description:"計算問題や図形問題など、多様な算数プリントを簡単に作成できます。",url:"https://htoko-jp.github.io/sansu-print-maker01/",category:"プリント",color:"#9BF6FF"}];document.querySelector("#link-container").innerHTML=n.map(t=>`
  <a href="${t.url}" class="link-card" target="_blank" rel="noopener noreferrer" style="--card-color: ${t.color}">
    <span class="card-category">${t.category}</span>
    <h2 class="card-title">${t.title}</h2>
    <p class="card-description">${t.description}</p>
    <div class="card-arrow">VISIT →</div>
  </a>
`).join("");

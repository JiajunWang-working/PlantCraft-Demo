(()=>{var L=(e,a,t=[])=>{let s=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(a).forEach(l=>{s.setAttribute(l,String(a[l]))}),t.length&&t.forEach(l=>{let h=L(...l);s.appendChild(h)}),s},x=([e,a,t])=>L(e,a,t);var f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var g=["svg",f,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var S=["svg",f,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];var w=["svg",f,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["rect",{width:"10",height:"8",x:"7",y:"8",rx:"1"}]]];var k=["svg",f,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];var P=["svg",f,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var i=["svg",f,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var A=["svg",f,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];function y(e,a){e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||e.target.closest("input,select,textarea,video,[contenteditable]")||e.key!=="ArrowLeft"&&e.key!=="ArrowRight"||(e.preventDefault(),e.repeat||a(e.key==="ArrowRight"?1:-1))}var r=e=>document.getElementById(e),u=[{at:"00:00",title:"\u4ECE\u4E00\u7247\u82B1\u6D77\u5F00\u59CB",film:r("meadow")},{at:"00:20",title:"\u516B\u5E27\u4E4B\u540E\uFF0C\u5B83\u662F\u54EA\u4E00\u7247\uFF1F",view:"match",question:!0},{at:"00:55",title:"\u4E00\u6735\u4FA7\u82B1\u6536\u5230\u7684\u6D88\u606F",film:r("growth")},{at:"02:35",title:"\u4E00\u682A\u96CF\u83CA\uFF0C\u4E09\u8F6E\u68C0\u67E5",view:"review"},{at:"03:25",title:"\u516D\u5E27\u4E2D\u7684\u540C\u4E00\u7247\u53F6",view:"archive"},{at:"03:43",title:"\u56DE\u5230\u539F\u9898\uFF0C\u63ED\u6653\u7F16\u53F7",view:"match"},{at:"04:10",title:"\u4ECE\u4E00\u7247\u53F6\u5B50\u56DE\u5230\u82B1\u6D77",view:"classroom"}],c=r("projection"),p=r("seek"),M=new Map,n=e=>String(e).padStart(2,"0"),R=e=>n(Math.floor(e/60))+":"+n(Math.floor(e%60)),d=-1,o,b;function m(e,a,t){let s=r(e);s.replaceChildren(x(a,{"aria-hidden":!0,"stroke-width":1.6})),t&&(s.title=t,s.setAttribute("aria-label",t))}function T(){let e=u[d]?.film;if(!e)return;let a=e.duration||0;p.max=a,p.value=e.currentTime,p.disabled=!a,r("elapsed").textContent=R(e.currentTime)+" / "+R(a)}function B(){let e=u[d]?.film;e&&(T(),r("notice").hidden=!e.error,m("play-film",e.ended?A:e.paused?i:P,e.ended?"\u91CD\u64AD":e.paused?"\u64AD\u653E":"\u6682\u505C"))}function F(){let e=u[d].film;if(e){if(r("overture").hidden=!0,c.focus(),!e.paused)return e.pause();e.play().catch(a=>{o===e&&a.name!=="AbortError"&&(r("notice").hidden=!1)})}}function q(){u[d].view==="match"&&o.contentWindow.postMessage(o.inert?"plantcraft:question":"plantcraft:answer","*")}function O(e){if(!M.has(e)){let a=document.createElement("iframe");a.className="pending",a.src=e==="classroom"?"classroom.html?defense":"index.html?defense#"+e,a.addEventListener("load",()=>{e==="match"&&q(),a.classList.remove("pending")}),M.set(e,a),c.append(a)}return M.get(e)}function D(e){if(!u[e]||d===e)return;o&&(o instanceof HTMLVideoElement?o.pause():o.contentWindow.postMessage("plantcraft:pause","*"),o.hidden=!0,r("overture").hidden=!0),d=e;let{view:a,film:t,title:s,at:l,question:h}=u[e];o=t??O(a),o.hidden=!1,a&&(o.title=s,o.inert=!!h,q()),r("notice").hidden=!0,r("screen-hint").hidden=!0,r("film-controls").hidden=!t,r("before").disabled=e===0,r("after").disabled=e===u.length-1,r("ordinal").textContent=n(e+1)+" / "+n(u.length),r("caption").textContent=s,r("timing").textContent=l+" \u2013 "+(u[e+1]?.at??"05:00"),H.forEach((U,v)=>U.setAttribute("aria-current",v===e?"step":"false")),B(),c.focus({preventScroll:!0})}var H=u.map(({title:e,at:a,film:t},s)=>{let l=document.createElement("button");return l.title=a+" \xB7 "+e,l.setAttribute("aria-label",l.title),l.onclick=()=>D(s),r("chapters-bar").append(l),t&&(t.onclick=F,t.ontimeupdate=T,t.onloadedmetadata=t.onplay=t.onpause=t.onended=t.onerror=B),l}),C=e=>D(d+e);window.addEventListener("message",e=>{let a=e.data;!o?.contentWindow||e.source!==o.contentWindow||a?.type!=="plantcraft:turn"||(a.step===1||a.step===-1)&&C(a.step)});window.addEventListener("keydown",e=>{y(e,C),!(e.code!=="Space"||!u[d].film||e.altKey||e.ctrlKey||e.metaKey)&&(e.target.closest("button")||(e.preventDefault(),e.repeat||F()))});p.oninput=()=>{r("overture").hidden=!0,o.currentTime=p.valueAsNumber,B()};r("start").prepend(x(i,{"aria-hidden":!0}));r("start").onclick=r("play-film").onclick=F;m("before",g);m("after",S);r("before").onclick=()=>C(-1);r("after").onclick=()=>C(1);r("fullscreen").onclick=async()=>{clearTimeout(b);let e=r("screen-hint");e.hidden=!0;try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{e.hidden=!1,b=setTimeout(()=>{e.hidden=!0},4e3)}c.focus()};document.onfullscreenchange=()=>document.fullscreenElement?m("fullscreen",k,"\u9000\u51FA\u5168\u5C4F"):m("fullscreen",w,"\u5168\u5C4F");document.onfullscreenchange();D(0);})();
/*! Bundled license information:

lucide/dist/esm/createElement.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/defaultAttributes.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/arrow-left.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/arrow-right.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/fullscreen.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/minimize.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/pause.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/play.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/icons/rotate-ccw.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

/* Dissuasion. Modes (réglés dans l'Admin) : bloc = copie/clic droit/capture dissuadés ; fil = filigrane plein écran. */
(function(){var d=document,b=d.body,P=window.LD_PROT||{bloc:true,fil:true};
function hide(){if(P.bloc)b.classList.add('masque')}function show(){b.classList.remove('masque')}
if(P.bloc){
 var stop=function(e){if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;e.preventDefault();return false};
 ['contextmenu','copy','cut','dragstart','selectstart','gesturestart'].forEach(function(t){d.addEventListener(t,stop)});
 d.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;if(k==='printscreen'||k==='f12'||(c&&'cxsupa'.indexOf(k)>-1&&k.length===1)||(c&&e.shiftKey)){e.preventDefault();hide()}});
 d.addEventListener('keyup',function(e){if((e.key||'').toLowerCase()==='printscreen'){try{navigator.clipboard.writeText(' ')}catch(x){}hide();setTimeout(show,1500)}});
 window.addEventListener('blur',function(){setTimeout(function(){var a=d.activeElement&&d.activeElement.tagName;if(!d.hasFocus()&&!/^(SELECT|INPUT|TEXTAREA|IFRAME)$/.test(a))hide()},200)});window.addEventListener('focus',show);
 d.addEventListener('visibilitychange',function(){d.hidden?hide():show()});window.addEventListener('beforeprint',hide);window.addEventListener('afterprint',show);
 d.querySelectorAll('img').forEach(function(i){i.setAttribute('draggable','false')});
}
if(P.fil){
 var wmk=d.createElement('div');wmk.id='filigrane';
 var svg="<svg xmlns='http://www.w3.org/2000/svg' width='340' height='200'><text x='20' y='110' transform='rotate(-28 170 100)' font-family='Arial,sans-serif' font-size='21' font-weight='bold' fill='rgb(150,150,150)' fill-opacity='.16'>© LanDoo · Hassane DONKO</text></svg>";
 wmk.style.backgroundImage='url("data:image/svg+xml;utf8,'+encodeURIComponent(svg)+'")';b.appendChild(wmk);
 new MutationObserver(function(){if(!d.getElementById('filigrane')){hide();b.appendChild(wmk);setTimeout(show,300)}}).observe(b,{childList:true});
}
})();

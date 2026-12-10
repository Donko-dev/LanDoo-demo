/* Boutique LanDoo : catalogue, fiche produit (galerie, couleurs, tailles), favoris, panier mémorisé, paiement sur le site. */
document.addEventListener('DOMContentLoaded',function(){var B=location.pathname.split('/').pop()||'boutique.php',L=window.LD,X=window.LDX,$=function(i){return document.getElementById(i)},cart=[],fav=[],q='',cat='',tri='',onlyfav=false,cp=null,sel={},LB={mobile:'Mobile Money',carte:'Carte bancaire',crypto:'Crypto (autres monnaies)',cryptod:'Crypto (BTC, ETH, LTC, TRX, SOL, USDT)',carte2:'Carte bancaire internationale',ligne:'Paiement en ligne'};
try{cart=JSON.parse(localStorage.getItem('ld_c')||'[]');fav=JSON.parse(localStorage.getItem('ld_f')||'[]')}catch(e){}
function sv(){try{localStorage.setItem('ld_c',JSON.stringify(cart));localStorage.setItem('ld_f',JSON.stringify(fav))}catch(e){}}
function P(id){return L.produits.filter(function(p){return p.id==id})[0]}
function esc(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
function U(p){return p.usd||p.eur*X.rates.eur}function E(p){return p.eur||p.usd/X.rates.eur}
function px(p){var d='data-usd="'+p.usd+'" data-eur="'+p.eur+'"';if(p.ousd||p.oeur)d+=' data-ousd="'+p.ousd+'" data-oeur="'+p.oeur+'"';return '<span class="px" '+d+'></span>'}
function pct(p){var a=p.ousd||p.oeur,b=p.ousd?p.usd:p.eur;return a?Math.round((1-b/a)*100):0}
function draw(){var r=L.produits.filter(function(p){var t=(p.nom+' '+p.desc).toLowerCase();return(!q||t.indexOf(q)>-1)&&(!cat||p.cat==cat)&&(!onlyfav||fav.indexOf(p.id)>-1)});
 if(tri=='a')r.sort(function(a,b){return U(a)-U(b)});if(tri=='d')r.sort(function(a,b){return U(b)-U(a)});if(tri=='n')r.sort(function(a,b){return a.nom.localeCompare(b.nom)});
 $('vide').hidden=!!r.length;$('nf').textContent=fav.length;
 $('grille').innerHTML=r.map(function(p){return '<article class="prod" data-d="'+esc(p.id)+'" style="cursor:pointer"><button class="coeur'+(fav.indexOf(p.id)>-1?' on':'')+'" data-f="'+esc(p.id)+'" aria-label="Favori">♥</button>'+((p.ousd||p.oeur)?'<span class="badge">-'+pct(p)+'%</span>':'')+'<img loading="lazy" src="'+esc(p.imgs[0])+'" alt="'+esc(p.nom)+'"><h3>'+esc(p.nom)+'</h3>'+px(p)+'</article>'}).join('');X.tr()}
function uniq(p,k){var o=[];p.variants.forEach(function(v){if(v[k]&&o.indexOf(v[k])<0)o.push(v[k])});return o}
function vidx(){var p=cp,cs=uniq(p,'couleur'),ts=uniq(p,'taille');for(var j=0;j<p.variants.length;j++){var v=p.variants[j];if((!cs.length||v.couleur==sel.c)&&(!ts.length||v.taille==sel.t))return j}return -1}
function det(id){cp=P(id);if(!cp)return;var cs=uniq(cp,'couleur'),ts=uniq(cp,'taille');sel={c:cs[0]||'',t:ts[0]||''};var ex=!cs.length&&!ts.length;
 $('dtlc').innerHTML='<div class="det"><div class="gal"><img class="g" id="gp" src="'+esc(cp.imgs[0])+'" alt="'+esc(cp.nom)+'"><div class="mini-g">'+cp.imgs.map(function(s,i){return '<img src="'+esc(s)+'" alt="" data-g="'+i+'" class="'+(i?'':'on')+'">'}).join('')+'</div></div><div><h2>'+esc(cp.nom)+'</h2><p>'+px(cp)+'</p>'+
 (cs.length?'<p class="doux petit">Couleur</p><div class="chips" id="cc">'+cs.map(function(c){return '<button type="button" data-c="'+esc(c)+'" class="'+(c==sel.c?'on':'')+'">'+esc(c)+'</button>'}).join('')+'</div>':'')+
 (ts.length?'<p class="doux petit">Taille</p><div class="chips" id="tc">'+ts.map(function(t){return '<button type="button" data-t="'+esc(t)+'" class="'+(t==sel.t?'on':'')+'">'+esc(t)+'</button>'}).join('')+'</div>':'')+
 (ex?'<select id="vsel">'+cp.variants.map(function(v,j){return '<option value="'+j+'">'+esc(v.label)+'</option>'}).join('')+'</select><br><br>':'')+
 '<button class="btn" id="dadd" data-i18n="ajouter">Ajouter au panier</button> <button class="btn btn-o" type="button" id="dclose" data-i18n="fermer">Fermer</button><p class="desc">'+esc(cp.desc)+'</p><p class="doux petit">'+esc(cp.guide)+'</p><p class="doux petit">Impression sur demande - Pas de stock - Produit premium LanDoo</p></div></div>';
 $('dadd').onclick=function(){var j=ex?+$('vsel').value:vidx();if(j<0){alert('Combinaison indisponible');return}add(cp.id,j);$('dtl').close()};$('dclose').onclick=function(){$('dtl').close()};X.tr();
 try{history.replaceState(null,'',B+'?p='+encodeURIComponent(id))}catch(e){}$('dtl').showModal()}
function add(id,j){var k=cart.filter(function(c){return c.p==id&&c.j==j})[0];k?k.q=Math.min(10,k.q+1):cart.push({p:id,j:j,q:1});sv();panier()}
document.addEventListener('click',function(e){var t=e.target,d=t.dataset||{};
 if(d.f){var i=fav.indexOf(d.f);i>-1?fav.splice(i,1):fav.push(d.f);sv();draw();return}
 if(d.g!=null){var im=t.parentNode.querySelectorAll('img');[].forEach.call(im,function(x){x.classList.remove('on')});t.classList.add('on');$('gp').src=t.src;return}
 if(d.c!=null&&t.tagName=='BUTTON'){sel.c=d.c;[].forEach.call($('cc').children,function(b){b.classList.toggle('on',b.dataset.c==d.c)});var j=vidx();if(j>-1&&cp.variants[j].img)$('gp').src=cp.variants[j].img;return}
 if(d.t!=null&&t.tagName=='BUTTON'){sel.t=d.t;[].forEach.call($('tc').children,function(b){b.classList.toggle('on',b.dataset.t==d.t)});return}
 if(d.m){var c=cart[+d.x];c.q+=+d.m;if(c.q<1)cart.splice(+d.x,1);else if(c.q>10)c.q=10;sv();panier();return}
 if(d.r){cart.splice(+d.r,1);sv();panier();return}
 var a=t.closest&&t.closest('[data-d]');if(a&&a.dataset.d&&$('grille').contains(a))det(a.dataset.d)});
$('dtl').addEventListener('close',function(){try{history.replaceState(null,'',B)}catch(e){}});
function tot(){var u=0,e=0,n=0;cart.forEach(function(c){var p=P(c.p);u+=U(p)*c.q;e+=E(p)*c.q;n+=c.q});return{u:u,e:e,n:n}}
function panier(){cart=cart.filter(function(c){return P(c.p)&&P(c.p).variants[c.j]});var t=tot();
 $('lignes').innerHTML=cart.map(function(c,x){var p=P(c.p),v=p.variants[c.j];return '<li>'+esc(p.nom)+' - '+esc(v.label)+' <span class="qt"><button data-m="-1" data-x="'+x+'" aria-label="−">−</button> '+c.q+' <button data-m="1" data-x="'+x+'" aria-label="+">+</button></span><b>'+X.fmt(U(p)*c.q,E(p)*c.q)+'</b><button class="x" data-r="'+x+'" aria-label="×">×</button></li>'}).join('');
 $('total').textContent=X.fmt(t.u,t.e);$('nb').textContent=t.n;$('barre').hidden=!t.n;document.body.style.paddingBottom=t.n?'96px':''}
var cs=[];L.produits.forEach(function(p){if(p.cat&&cs.indexOf(p.cat)<0)cs.push(p.cat)});$('cat').innerHTML+=cs.map(function(c){return '<option>'+esc(c)+'</option>'}).join('');
$('rech').oninput=function(){q=this.value.toLowerCase();draw()};$('cat').onchange=function(){cat=this.value;draw()};$('tri').onchange=function(){tri=this.value;draw()};
$('favs').onclick=function(){onlyfav=!onlyfav;this.style.boxShadow=onlyfav?'0 0 0 2px #D4AF37':'';draw()};
function maj(){var pa=$('frm').pays.value,s=pa?(L.liv[pa]!=null?L.liv[pa]:L.livdef):null,pc=X.pay(),t=tot(),it=pc=='EUR'?t.e:t.u,sh=s==null?0:(pc=='EUR'?s/X.rates.eur:s);
 $('liv').textContent=s==null?'':X.t('livraison')+' : '+X.money(sh,pc)+' - '+X.t('total')+' : '+X.money(it+sh,pc);
 $('conv').textContent=(X.cur=='GBP'||X.cur=='XOF')?'Les prix sont affichés en '+(X.cur=='XOF'?'FCFA':'livres sterling')+' à titre indicatif. Votre paiement est converti automatiquement en '+(pc=='EUR'?'euros':'dollars US')+'.':''}
$('frm').pays.onchange=maj;
$('payer').onclick=function(){if(!L.moyens.length){alert('Le paiement sera bientôt disponible.');return}$('moyens').innerHTML='<legend>Moyen de paiement</legend>'+L.moyens.map(function(k,i){return '<label><input type="radio" name="moyen" value="'+k+'"'+(i?'':' checked')+'> '+LB[k]+'</label>'}).join('');var ps=$('frm').pays;if(ps.options.length<2)ps.innerHTML='<option value="">Pays</option>'+(L.pays||[]).map(function(p){return '<option value="'+p[0]+'">'+esc(p[1])+'</option>'}).join('');
 $('coin').innerHTML=Object.keys(L.coins||{}).map(function(k){return '<option value="'+k+'">'+esc(L.coins[k])+'</option>'}).join('');cb();maj();$('dlg').showModal()};
function cb(){var r=document.querySelector('#frm input[name=moyen]:checked');$('coinbox').hidden=!(r&&r.value=='cryptod')}
$('moyens').addEventListener('change',cb);
$('fermer').onclick=function(){$('dlg').close()};
$('frm').onsubmit=function(e){e.preventDefault();var o=Object.fromEntries(new FormData(this)),moyen=o.moyen,coin=o.coin;delete o.moyen;delete o.coin;var go=this.querySelector('.btn');if(L.demo){alert('Paiement démo : aucun paiement réel n’est effectué.');return}
 go.disabled=true;fetch('checkout.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cur:X.pay(),moyen:moyen,coin:coin,client:o,items:cart.map(function(c){return{p:c.p,v:c.j,q:c.q}})})}).then(function(r){return r.json()}).then(function(r){
 if(r.kind=='redirect')location=r.url;else if(r.kind=='widget'){var s=document.createElement('script');s.src=r.src;s.onload=function(){$('dlg').close();window[r.fn](r.cfg);go.disabled=false};document.head.appendChild(s)}else{alert(r.erreur||'Paiement indisponible');go.disabled=false}}).catch(function(){alert('Erreur réseau');go.disabled=false})};
document.addEventListener('ldchange',function(){draw();panier();maj()});
draw();panier();if(L.sel)det(L.sel);});

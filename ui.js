/* Interface commune : thème, langue (9), devise (4), menu mobile, prix, lettre d'information. */
(function(){var D=document,R=D.documentElement,$=function(i){return D.getElementById(i)};
var K='accueil boutique blog evenements promotions livres apropos contact ajouter details payer panier rechercher favoris livraison total fermer lire inscrire aucunepromo'.split(' ');
var W={fr:'Accueil|Boutique|Blog|Événements|Promotions|Livres Blancs|À propos|Contact|Ajouter au panier|Détails|Payer|Panier|Rechercher un produit|Favoris|Livraison|Total|Fermer|Lire la suite|S’inscrire|Aucune promotion pour le moment',
en:'Home|Shop|Blog|Events|Promotions|White Papers|About|Contact|Add to cart|Details|Pay|Cart|Search a product|Favorites|Shipping|Total|Close|Read more|Register|No promotions at the moment',
de:'Startseite|Shop|Blog|Veranstaltungen|Aktionen|Whitepaper|Über uns|Kontakt|In den Warenkorb|Details|Bezahlen|Warenkorb|Produkt suchen|Favoriten|Versand|Gesamt|Schließen|Weiterlesen|Anmelden|Derzeit keine Aktionen',
es:'Inicio|Tienda|Blog|Eventos|Promociones|Libros blancos|Acerca de|Contacto|Añadir al carrito|Detalles|Pagar|Carrito|Buscar un producto|Favoritos|Envío|Total|Cerrar|Leer más|Inscribirse|No hay promociones por ahora',
pt:'Início|Loja|Blog|Eventos|Promoções|Livros brancos|Sobre|Contacto|Adicionar ao carrinho|Detalhes|Pagar|Carrinho|Procurar um produto|Favoritos|Envio|Total|Fechar|Ler mais|Inscrever-se|Sem promoções de momento',
tr:'Ana sayfa|Mağaza|Blog|Etkinlikler|Kampanyalar|Beyaz kitaplar|Hakkımızda|İletişim|Sepete ekle|Ayrıntılar|Öde|Sepet|Ürün ara|Favoriler|Kargo|Toplam|Kapat|Devamını oku|Kaydol|Şu anda kampanya yok',
ru:'Главная|Магазин|Блог|События|Акции|Белые книги|О нас|Контакты|В корзину|Подробнее|Оплатить|Корзина|Найти товар|Избранное|Доставка|Итого|Закрыть|Читать далее|Записаться|Сейчас нет акций',
zh:'首页|商店|博客|活动|促销|白皮书|关于我们|联系我们|加入购物车|详情|支付|购物车|搜索商品|收藏|配送|合计|关闭|阅读更多|报名|暂无促销',
ar:'الرئيسية|المتجر|المدونة|الفعاليات|العروض|الكتب البيضاء|من نحن|اتصل بنا|أضف إلى السلة|التفاصيل|ادفع|السلة|ابحث عن منتج|المفضلة|الشحن|المجموع|إغلاق|اقرأ المزيد|سجّل|لا توجد عروض حالياً'};
var T={};for(var l in W){T[l]={};W[l].split('|').forEach(function(s,i){T[l][K[i]]=s})}
var FL={fr:'🇫🇷 Français',en:'🇬🇧 English',de:'🇩🇪 Deutsch',es:'🇪🇸 Español',pt:'🇵🇹 Português',tr:'🇹🇷 Türkçe',ru:'🇷🇺 Русский',zh:'🇨🇳 中文',ar:'🇸🇦 العربية'};
var G=function(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}},S=function(k,v){try{localStorage.setItem(k,v)}catch(e){}};
var X=window.LDX={lang:G('ld_lang','fr'),cur:G('ld_cur','USD'),rates:window.LD_RATES||{eur:1.08,gbp:.79,xof:607},
 t:function(k){return(T[X.lang]&&T[X.lang][k])||T.fr[k]||k},
 val:function(u,e,c){var r=X.rates,b=u||e*r.eur;if(c=='EUR')return e||u/r.eur;if(c=='GBP')return b*r.gbp;if(c=='XOF')return e?e*655.957:u*r.xof;return b},
 money:function(v,c){try{return new Intl.NumberFormat(X.lang=='zh'?'zh-CN':X.lang,{style:'currency',currency:c,maximumFractionDigits:c=='XOF'?0:2}).format(v)}catch(x){return v.toFixed(2)+' '+c}},fmt:function(u,e){return X.money(X.val(+u||0,+e||0,X.cur),X.cur)},
 pay:function(){return X.cur=='EUR'||X.cur=='XOF'?'EUR':'USD'},
 apply:function(){R.lang=X.lang;R.dir=X.lang=='ar'?'rtl':'ltr';X.tr();D.dispatchEvent(new Event('ldchange'))},tr:function(){[].forEach.call(D.querySelectorAll('[data-i18n]'),function(n){n.textContent=X.t(n.dataset.i18n)});[].forEach.call(D.querySelectorAll('[data-i18n-ph]'),function(n){n.placeholder=X.t(n.dataset.i18nPh)});
  [].forEach.call(D.querySelectorAll('.px'),function(n){var d=n.dataset,s=X.fmt(d.usd,d.eur);n.innerHTML=(d.ousd||d.oeur)?'<s>'+X.fmt(d.ousd,d.oeur)+'</s>'+s:s});}};
var th=$('theme');function ic(){if(th)th.textContent=R.getAttribute('data-theme')=='clair'?'☀️':'🌙'}ic();
if(th)th.onclick=function(){var n=R.getAttribute('data-theme')=='clair'?'sombre':'clair';R.setAttribute('data-theme',n);S('ld_theme',n);ic()};
var sl=$('lang');if(sl){sl.value=X.lang;sl.onchange=function(){X.lang=sl.value;S('ld_lang',X.lang);X.apply()}}
var sc=$('cur');if(sc){sc.value=X.cur;sc.onchange=function(){X.cur=sc.value;S('ld_cur',X.cur);X.apply()}}
var b=$('burger');if(b)b.onclick=function(){var o=$('menu').classList.toggle('ouvert');b.setAttribute('aria-expanded',o)};
var nl=$('nl');if(nl)nl.onsubmit=function(e){e.preventDefault();if(window.LD&&LD.demo){alert('Démo : inscription non enregistrée.');return}fetch('abonner.php',{method:'POST',body:JSON.stringify({email:$('nlm').value})}).then(function(r){return r.json()}).then(function(r){alert(r.ok?'Merci !':'Email invalide');if(r.ok)$('nlm').value=''})};
X.apply();})();

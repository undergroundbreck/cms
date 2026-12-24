(function(){
  var UTM='utm_source=coloradomountainsports.com&utm_medium=referral&utm_campaign=cms_hub';
  // mobile menu
  var mb=document.querySelector('.menu-btn'),mn=document.querySelector('.mnav');
  function menu(o){mn.classList.toggle('open',o);document.documentElement.classList.toggle('mm-lock',o);mb.setAttribute('aria-expanded',o);if(o){mn.scrollTop=0;mn.querySelector('.mm-x').focus({preventScroll:true})}}
  if(mb&&mn){mb.addEventListener('click',function(){menu(true)});mn.querySelector('.mm-x').addEventListener('click',function(){menu(false);mb.focus()});addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('open')){menu(false);mb.focus()}});addEventListener('pageshow',function(e){if(e.persisted)menu(false)});
    mn.querySelectorAll('[data-until]').forEach(function(a){if(Date.now()>=Date.parse(a.dataset.until))a.hidden=true})}
  // close the menu when a link is tapped; same-page anchors (e.g. /#visit) scroll after it closes
  if(mb&&mn)mn.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;
    menu(false);
    var u=new URL(a.href,location.href);
    if(u.origin===location.origin&&u.pathname===location.pathname&&u.hash){e.preventDefault();
      if(location.hash!==u.hash)history.pushState(null,'',u.hash);
      var id=u.hash.slice(1);setTimeout(function(){if(id==='visit'&&typeof fromUrl==='function')fromUrl();else{var el=document.getElementById(id);if(el)el.scrollIntoView({block:'start'})}},60)}});
  // highlight shop card from ?s= or #hash
  // shop tabs + lazy street maps
  function loadMap(p){var m=p&&p.querySelector('.vmap[data-map]');if(!m||m.dataset.done)return;m.dataset.done=1;fetch(m.dataset.map).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){m.insertAdjacentHTML('beforeend',t)}).catch(function(){m.innerHTML='<img src="'+m.dataset.map+'" alt="" style="width:100%;height:100%;object-fit:cover">'})}
  function showTab(t,scroll){var tabs=document.querySelectorAll('.vtabs button');if(!tabs.length)return false;var ok=false;
    tabs.forEach(function(b){var on=b.dataset.t===t;if(on)ok=true;b.setAttribute('aria-selected',on);var p=document.getElementById(b.dataset.t);if(p){p.hidden=!on;if(on)loadMap(p)}});
    if(ok&&scroll){var go=function(){document.getElementById('visit').scrollIntoView({block:'start',behavior:'instant'})},moved=false;['wheel','touchstart','keydown','mousedown'].forEach(function(e){addEventListener(e,function(){moved=true},{passive:true,once:true})});/* land again after the product rows above load in */[60,900,2000,3500].forEach(function(t){setTimeout(function(){if(!moved)go()},t)})}return ok}
  document.querySelectorAll('.vtabs button').forEach(function(b){b.addEventListener('click',function(){showTab(b.dataset.t)})});
  var vis=document.getElementById('visit');
  if(vis){if('IntersectionObserver' in window){var vo=new IntersectionObserver(function(es){if(es[0].isIntersecting){loadMap(vis.querySelector('.vpanel:not([hidden])'));vo.disconnect()}},{rootMargin:'400px'});vo.observe(vis)}else loadMap(vis.querySelector('.vpanel'))}
  function fromUrl(){var q=new URLSearchParams(location.search).get('s'),h=(location.hash||'').slice(1),t=q||h;if(t==='visit')t='salida';if(t)showTab(t,true)}
  fromUrl();addEventListener('hashchange',fromUrl);
  // Salida hours by date (America/Denver)
  (function(){var now=new Date(),d=Date.parse.bind(Date),ret=function(a){return now<d(a)};
    var rows,note=document.getElementById('smsholiday'),h=document.getElementById('smshours');
    if(ret('2026-12-25T00:00:00-07:00'))rows=[['Every day through Dec 24','10am to 7pm'],['Christmas Day','Closed']];
    else if(ret('2026-12-26T00:00:00-07:00'))rows=[['Today, Christmas Day','Closed'],['Every day','10am to 6pm']];
    else rows=[['Every day','10am to 6pm']];
    if(h)h.innerHTML=rows.map(function(r){return '<div><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'}).join('');
    if(note&&!ret('2027-01-02T00:00:00-07:00'))note.hidden=true;
    var f=document.querySelector('[data-hours=ft]');if(f){f.innerHTML='<span>'+(rows[0][0].indexOf('Dec 24')>-1?'Every day thru Dec 24':rows[0][0].indexOf('Christmas')>-1?'Christmas Day':'Every day')+'</span><b>'+rows[0][1].replace(' to ',' &ndash; ')+'</b>'}
  })();
  // map draw + pins
  var map=document.querySelector('.routemap');
  if(map){
    var ct=map.querySelector('.ct');
    if(ct&&ct.getTotalLength){var L=ct.getTotalLength();ct.style.transition='none';ct.style.strokeDasharray=L;ct.style.strokeDashoffset=L;ct.getBoundingClientRect();ct.style.transition='';}
    var draw=function(){map.classList.add('on');if(ct)ct.style.strokeDashoffset=0};
    var done=false,chk=function(){if(done)return;var r=map.getBoundingClientRect();if(r.top<innerHeight*0.8&&r.bottom>0){done=true;setTimeout(draw,150);removeEventListener('scroll',chk)}};
    addEventListener('scroll',chk,{passive:true});chk();
    var pins=map.querySelectorAll('.pin');
    function hi(n,on){var c=document.getElementById('lm'+n),p=map.querySelector('.pin[data-n="'+n+'"]');if(c)c.classList.toggle('hi',on);if(p)p.classList.toggle('hi',on)}
    pins.forEach(function(p){var n=p.getAttribute('data-n');
      p.addEventListener('mouseenter',function(){hi(n,true)});p.addEventListener('mouseleave',function(){hi(n,false)});
      p.addEventListener('click',function(){var c=document.getElementById('lm'+n);if(c){c.scrollIntoView({behavior:'smooth',block:'center'});hi(n,true);setTimeout(function(){hi(n,false)},1800)}});
      p.addEventListener('keydown',function(e){if(e.key==='Enter')p.dispatchEvent(new Event('click'))});
    });
    document.querySelectorAll('.lm').forEach(function(c){var n=c.id.slice(2);c.addEventListener('mouseenter',function(){hi(n,true)});c.addEventListener('mouseleave',function(){hi(n,false)})});
  }
  // live products from the SMS store
  var esc=function(t){return String(t||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  function feed(box,opts){
    var el=document.getElementById(box);if(!el)return;
    var u='https://app.ecwid.com/api/v3/121988801/products?token=public_BxAgmWV6tccpicmpWY1AvVjKcvK24vSh&sortBy=ADDED_TIME_DESC&limit=60&enabled=true&inStock=true'+(opts.cat?'&category='+opts.cat+'&withSubcategories=true':'')+'&responseFields=items(name,url,thumbnailUrl,imageUrl,defaultDisplayedPriceFormatted,attributes)';
    fetch(u).then(function(r){return r.json()}).then(function(d){
      var seen={},out=[];
      (d.items||[]).forEach(function(p){
        if(!p.thumbnailUrl||!p.url||out.length>=opts.n)return;
        var b=(p.attributes||[]).filter(function(a){return a.type==='BRAND'})[0],brand=b?b.value:'';
        if(opts.skip&&opts.skip.test(p.name))return;
        var key=brand+'|'+p.name.split(' ').slice(0,3).join(' ');if(seen[key])return;seen[key]=1;
        out.push('<a class="prod" href="'+esc(p.url)+'?'+UTM+'&utm_content='+opts.tag+'"><span class="tag">NEW</span><div class="pimg"><img src="'+esc(p.imageUrl||p.thumbnailUrl)+'" alt="'+esc(p.name)+'" loading="lazy"></div><div class="brand">'+esc(brand)+'</div><div class="name">'+esc(p.name)+'</div><div class="price">'+esc(p.defaultDisplayedPriceFormatted)+'</div></a>');
      });
      if(out.length>=opts.min){el.innerHTML=out.join('');var w=document.getElementById(opts.wrap||box);if(w)w.hidden=false}
    }).catch(function(){});
  }
  feed('prods',{n:8,min:4,tag:'new_gear_item',wrap:'newgear'});
  feed('aprods',{n:4,min:2,cat:201879337,tag:'apparel_item',wrap:'aprods'});
  // email signup -> SMS Klaviyo list
  var f=document.getElementById('cmsform');
  if(f)f.addEventListener('submit',function(e){
    e.preventDefault();var m=document.getElementById('cmsmsg');
    if(f.website.value)return;
    var em=f.email.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){m.textContent='Check that email address.';return}
    var towns=[].slice.call(f.querySelectorAll('input[name=town]:checked')).map(function(x){return x.value});
    var body={data:{type:'subscription',attributes:{custom_source:'coloradomountainsports.com signup',profile:{data:{type:'profile',attributes:{email:em,properties:{cms_signup:true,cms_towns:towns}}}}},relationships:{list:{data:{type:'list',id:'TN44PE'}}}}};
    m.textContent='Signing you up...';
    fetch('https://a.klaviyo.com/client/subscriptions/?company_id=ULDp29',{method:'POST',headers:{'Content-Type':'application/vnd.api+json',revision:'2024-10-15'},body:JSON.stringify(body)})
      .then(function(r){if(r.ok||r.status===202){m.textContent="You're on the list. Watch your inbox for opening news.";f.reset()}else m.textContent='Something went sideways. Try again?'})
      .catch(function(){m.textContent='Something went sideways. Try again?'});
  });
})();

/* town page street maps: inline the SVG so its labels use the page fonts */
(function(){[].forEach.call(document.querySelectorAll('.tmap[data-map]'),function(m){fetch(m.getAttribute('data-map')).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){m.insertAdjacentHTML('beforeend',t)}).catch(function(){})})})();

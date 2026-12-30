(function(){
var OPEN=new Date('2027-01-04T10:00:00+09:00'),END=new Date('2027-01-22T17:00:00+09:00'),APPLY='https://youth.seoul.go.kr/';
var SEOUL=["건국대학교", "경희대학교", "고려대학교", "국민대학교", "덕성여자대학교", "동국대학교", "동덕여자대학교", "명지대학교", "명지전문대학", "배화여자대학교", "삼육대학교", "상명대학교", "서울과학기술대학교", "서울시립대학교", "서울여자대학교", "성신여자대학교", "세종대학교", "숙명여자대학교", "숭실대학교", "이화여자대학교", "인덕대학교", "중앙대학교", "한국성서대학교", "한국외국어대학교", "한양대학교(서울)", "홍익대학교"],GG=["가천대학교", "가톨릭대학교(성심교정)", "강남대학교", "경기대학교", "단국대학교", "대진대학교", "동남보건대학교", "인하대학교", "차의과학대학교", "청강문화산업대학교", "한경국립대학교", "한국공학대학교", "한국항공대학교", "한세대학교", "한양대학교(ERICA)"],TWO=["경희대학교", "명지대학교", "중앙대학교", "한국외국어대학교", "동국대학교", "경기대학교"];
var $=function(s,r){return [].slice.call((r||document).querySelectorAll(s))},box=document.getElementById('box'),menu=document.getElementById('menu');
function now(){return new Date()}
function show(h){document.getElementById('boxin').innerHTML=h;if(!box.open)box.showModal()}
function mobile(){return innerWidth<1024}
function track(n,p){(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},p||{}))}
/* 남은 시간 */
function tick(){var n=now(),t=n<OPEN?OPEN:END,l=n<OPEN?'신청 시작까지':n<END?'신청 마감까지':'신청이 마감됐어요',s=Math.max(0,Math.floor((t-n)/1000)),v={d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60,label:l};
$('[data-t]').forEach(function(e){var k=e.dataset.t,x=k=='label'?l:String(v[k]).padStart(2,'0');if(e.textContent!=x)e.textContent=x})}
if($('[data-t]').length){tick();setInterval(tick,1000)}
/* 채널톡 */
var chatReady=false;
(function(){var w=window;if(w.ChannelIO)return;var ch=function(){ch.c(arguments)};ch.q=[];ch.c=function(a){ch.q.push(a)};w.ChannelIO=ch;var s=document.createElement('script');s.async=true;s.src='https://cdn.channel.io/plugin/ch-plugin-web.js';document.head.appendChild(s);
ch('boot',{pluginKey:'2ce74c27-613d-4bfa-baa1-77dd5af82350',hideChannelButtonOnBoot:true},function(e){chatReady=!e})})();
var A={
apply:function(e){track('apply_click');var n=now();if(n>=OPEN&&n<END)return true;
 if(n<OPEN)show('<h3>신청은 1월 4일(월) 10시에 열려요</h3><p>신청할 때 청년몽땅정보통 회원가입이 꼭 필요해요. 미리 가입해 두면 바로 신청할 수 있어요.</p><div class="acts"><a class="btn" href="'+APPLY+'" target="_blank" rel="noopener">청년몽땅정보통 가기</a></div>');
 else show('<h3>1학기 신청이 마감됐어요</h3><p>관심 가져 주셔서 고마워요.</p>')},
chat:function(){track('chat_click');if(chatReady){window.ChannelIO('showMessenger');return}
 show('<h3>채팅을 불러오지 못했어요</h3><p>전화나 이메일로 물어보셔도 돼요.<br>02-734-1626, 1628<br>seoulyoung@ccei.kr</p><div class="acts"><a class="btn" href="tel:02-734-1626">전화하기</a></div>')},
notice:function(){show('<h3>모집공고문을 준비하고 있어요</h3><p>공고문이 확정되면 여기에서 PDF와 HWP로 받을 수 있어요.</p>')},
soon:function(){show('<h3>기업 정보를 준비하고 있어요</h3><p>참여기업의 모집 직무와 하는 일은 1월 4일(월) 18시까지 차례로 올라와요.</p>')},
job:function(e){show('<h3>'+e.dataset.job+'</h3><p>이 직무를 모집하는 기업은 1월 4일(월) 18시까지 차례로 올라와요.</p><div class="acts"><a class="btn" href="companies.html#'+encodeURIComponent(e.dataset.job)+'">참여기업 보기</a></div>')},
schools:function(){var f=function(a){return '<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'};show('<h3>참여대학 41개교</h3><h4>서울</h4>'+f(SEOUL)+'<h4>경기·인천</h4>'+f(GG))},
menu:function(){menu.showModal()},
nav:function(e){var t=document.getElementById((mobile()?'m-':'')+e.dataset.to);if(menu.open)menu.close();if(!t)return true;var h=document.querySelector(mobile()?'.root.mo .head':'.root.pc .head').getBoundingClientRect().height;scrollTo({top:t.getBoundingClientRect().top+scrollY-h+1})},
top:function(){scrollTo({top:0})},
share:function(){var d={title:document.title,url:location.href.split('#')[0]};if(navigator.share){navigator.share(d).catch(function(){});return}
 var ok=function(){show('<h3>주소를 복사했어요</h3><p>친구에게 붙여넣어 보내 주세요.</p>')},no=function(){show('<h3>이 주소를 복사해 보내 주세요</h3><p style="word-break:break-all">'+d.url.replace(/[<&]/g,'')+'</p>')};if(navigator.clipboard)navigator.clipboard.writeText(d.url).then(ok,no);else no()},
chip:function(e){pick(e.dataset.chip)}};
function pick(c){$('[data-chip]').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.chip==c))})}
if($('[data-chip]').length&&location.hash){try{var c=decodeURIComponent(location.hash.slice(1));if($('[data-chip]').some(function(x){return x.dataset.chip==c}))pick(c)}catch(e){}}
document.addEventListener('click',function(ev){var c=ev.target.closest('[data-close]');if(c){c.closest('dialog').close();return}
 if(ev.target.tagName=='DIALOG'){ev.target.close();return}
 var e=ev.target.closest('[data-act]');if(e&&A[e.dataset.act]&&A[e.dataset.act](e)!==true)ev.preventDefault()});
$('[data-in=co]').forEach(function(i){i.addEventListener('keydown',function(e){if(e.key=='Enter')A.soon()})});
/* 우리 학교 찾기 */
var AL={'서울과기대':'서울과학기술대학교','한국외대':'한국외국어대학교','외대':'한국외국어대학교','이대':'이화여자대학교','숙대':'숙명여자대학교','고대':'고려대학교','시립대':'서울시립대학교','에리카':'한양대학교(ERICA)','항공대':'한국항공대학교','한국공대':'한국공학대학교','차의대':'차의과학대학교','홍대':'홍익대학교','건대':'건국대학교','중대':'중앙대학교'};
function norm(s){return s.replace(/\s/g,'').toLowerCase().replace(/여대/,'여자대').replace(/대학교?|대$/g,'')}
function find(q){if(!q)return null;var all=SEOUL.concat(GG),a=AL[q.replace(/\s|학교$/g,'')];if(a)return[a];var ex=all.filter(function(x){return x==q});if(ex.length)return ex;var n=norm(q);if(n.length<2)return n?undefined:null;var same=all.filter(function(x){return norm(x.replace(/\(.*/,''))==n});if(same.length)return same;if(/대(학교)?$/.test(q))return[];return all.filter(function(x){return norm(x).indexOf(n)==0||x.toLowerCase().indexOf(q.toLowerCase())>=0})}
$('[data-in=school]').forEach(function(i){var f=i.closest('.finder'),R={};$('[data-res]',f).forEach(function(e){R[e.dataset.res]=e});var h=R.i.querySelector('h3'),p=R.i.querySelector('p'),h0=h.textContent,p0=p.textContent;
 function put(k){for(var x in R)R[x].hidden=x!=k}
 function run(){var q=i.value.trim(),r=find(q);h.textContent=h0;p.textContent=p0;if(r==null)return put('i');
  if(!r.length)return put('2');
  if(r.length>1){h.textContent='어느 학교인가요?';p.innerHTML=r.map(function(x){return '<button type="button" data-pick="'+x+'" style="display:block;padding:4px 0;text-decoration:underline">'+x+'</button>'}).join('');return put('i')}
  var s=r[0],k=TWO.indexOf(s)>=0?'1':SEOUL.indexOf(s)>=0?'0':'1';R[k].querySelector('h3').textContent=s+', 참여대학이에요';
  if(k=='1')R[k].querySelector('[data-msg]').textContent=TWO.indexOf(s)>=0?'서울 캠퍼스는 사는 곳 제한이 없어요. 경기·인천 캠퍼스는 본인이나 부모 중 1인이 서울에 살아야 해요.':'경기·인천 소재 대학은 본인이나 부모 중 1인이 서울에 살아야 신청할 수 있어요.';put(k)}
 i.addEventListener('input',run);i.addEventListener('change',run);f.addEventListener('click',function(e){var b=e.target.closest('[data-pick]');if(b){i.value=b.dataset.pick;run()}})});
})();

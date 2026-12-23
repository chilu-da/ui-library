import {items,index,byName,collections,bookOf,categories,nav,first,motion,search,slug} from './model.js'
import {preview,icon,escape as esc,interact,example} from './examples.js'
import {guide,lessons} from './guide.js'
const main=document.querySelector('main'),header=document.querySelector('header'),root=document.documentElement
let params,section,book,current,topic,limit,moreList,noticeTimer
const url=(s='C',extra={})=>{
 const p=new URLSearchParams()
 if(s!=='C')p.set('s',s)
 for(const [k,v] of Object.entries(extra))if(v!==undefined&&v!==null&&v!=='')p.set(k,v)
 return p.size?'?'+p:'./'
}
const get=k=>params.get(k)||''
const here=extra=>url('C',{...Object.fromEntries(params),...extra})
const a=(href,label,cls='',active=false)=>'<a href="'+esc(href)+'" class="'+cls+'" '+(active?'aria-current="page"':'')+'>'+label+'</a>'
const tool=(href,key,title)=>'<a class="tool" href="'+esc(href)+'" title="'+title+'" aria-label="'+title+'">'+icon(key)+'</a>'
const row=(href,title,val='',active=false)=>a(href,'<span>'+esc(title)+'</span><small>'+esc(val)+'</small>'+icon(active?'check':'next',17),'row',active)
const back=(href,title)=>a(href,icon('back',16)+esc(title),'back')
const h1=t=>'<h1>'+esc(t)+'</h1>'
function title(s){document.title=s+' — UI Library'}
const name=x=>x.label||x.name
const category=x=>x.topic||categories[x.cat][0]
const detailURL=x=>url(x.book?bookOf(x.book).section:x.section,{book:x.book,id:x.id,part:x.label})
function headerHTML(){
 return tool(url('menu'),'menu','メニュー').replace('class="tool"','class="tool mobile"')+a('./','UI Library','brand')+'<nav aria-label="メイン">'+Object.entries(nav).map(([key,label])=>a(url(key),label,'',key===section)).join('')+'</nav><div class="tools">'+tool(url('search'),'search','検索')+tool(url('compare'),'compare','比較')+tool(url('settings'),'settings','設定')+'</div>'
}
function listOf(s){
 if(s==='M')return motion
 if(s==='D'||s==='L')return collections.filter(b=>b.section===s)
 const list=items.filter(x=>x.section===s)
 return s==='C'?[...first,...list.filter(x=>!first.includes(x))]:list
}
function homeURL(t=''){return url(section,{book:book?.key,cat:t})}
function side(links){return '<aside><nav aria-label="目次">'+links+'</nav></aside>'}
function layout(left,content){return left+'<article>'+content+'</article>'}
function tile(x){
 if(x.key)return a(url(x.section,{book:x.key}),'<div><strong>'+esc(x.title)+'</strong><small>'+esc(x.org)+'</small></div>'+icon('next',18),'collection')
 return a(detailURL(x),preview(x)+'<strong>'+esc(name(x))+'</strong>'+(root.dataset.names==='both'&&lessons[x.name]?'<small>'+lessons[x.name][0]+'</small>':''),'tile')
}
function grid(list){return '<div class="grid '+(list[0]?.key?'books':'')+'">'+list.map(tile).join('')+'</div>'}
function capped(list,fn,step=32){
 moreList={list,fn,step}
 return '<div id="results">'+fn(list.slice(0,limit))+'</div>'+ (list.length>limit?'<button id="more" class="more">さらに表示</button>':'')
}
function listing(isMenu){
 const all=book?book.rows:listOf(section),key=x=>x.group||category(x)
 const groups=!book&&['C','F','P'].includes(section)?categories.filter(c=>c[2]===section).map(c=>c[0]):[...new Set(all.map(key))]
 if(!groups.includes(topic))topic=''
 const heading=book?.title||nav[section]
 const left=(book?back(url(section),nav[section]):'')+[['','すべて'],...groups.map(g=>[g,g])].map(([g,t])=>a(homeURL(g),esc(t)+(isMenu?icon('next',16):''),isMenu?'row':'side',topic===g)).join('')
 if(isMenu){title('カテゴリ');return '<section>'+back(homeURL(topic),heading)+h1('カテゴリ')+left+'</section>'}
 title(topic||heading)
 const source=book?'<a class="external" target="_blank" rel="noopener" href="'+esc(book.url)+'">出典'+icon('external',15)+'</a>':''
 const filtered=topic?all.filter(x=>key(x)===topic):all
 return layout(side(left),'<div class="heading">'+h1(topic||heading)+source+a(here({menu:'yes'}),'カテゴリ'+icon('down',16),'mobile filter')+'</div>'+(book&&topic?back(homeURL(),book.title):'')+capped(filtered,grid))
}
const variants=['Button','Switch','Slider','Tabs','Text Field','Checkbox','Radio Button','Select','Icon Button','Segmented Control','Linear Progress','Tab Bar','Color Picker','Navigation Rail','Accordion','Dialog','Pagination','Date Picker','Avatar','Toggle','Search Field','Card','Table','Tooltip','Badge','Carousel','Sidebar','Menu Item','Tree View']
const versions=n=>collections.map(b=>b.rows.find(r=>r.name===n)).filter(Boolean)
const comparable=variants.filter(n=>versions(n).length>1)
function compare(){
 const n=comparable.find(v=>slug(v)===get('id'))||'Button'
 title(n+'を比較')
 const choices=versions(n)
 const order=['shadcn','material','glass','apple','fluent','carbon','mui','ant','radix','spectrum']
 choices.sort((a,b)=>order.indexOf(a.book)-order.indexOf(b.book))
 const selected=get('set').split(',')
 let list=choices.filter(x=>selected.includes(x.book))
 if(list.length<2)list=choices.slice(0,3)
 const picker='<select id="component" aria-label="比較する項目">'+comparable.map(t=>'<option value="'+slug(t)+'" '+(t===n?'selected':'')+'>'+t+'</option>').join('')+'</select>'
 const checks='<div class="choose">'+choices.map(x=>'<label><input type="checkbox" value="'+x.book+'" '+(list.includes(x)?'checked '+(list.length===2?'disabled':''):'')+'>'+esc(bookOf(x.book).title)+'</label>').join('')+'</div>'
 return '<article><div class="heading">'+h1('比較')+picker+'</div>'+checks+'<div class="compare">'+list.map((x,i)=>'<div><h2>'+esc(bookOf(x.book).title)+'</h2>'+preview(x,true,i)+row(detailURL(x),name(x))+'</div>').join('')+'</div><p class="note">見本は各体系の特徴を簡略化した図です。仕様は各項目の出典で確認できます。</p></article>'
}
function detail(x){
 const n=x.name,t=name(x),cat=category(x),lesson=lessons[n]||[]
 const siblings=(book?.rows||listOf(section)).filter(y=>category(y)===cat)
 const related=lesson[4]?lesson[4].split('|').map(byName).filter(Boolean):siblings.filter(y=>y.id!==x.id).sort((a,b)=>(b.kind===x.kind)-(a.kind===x.kind)).slice(0,4)
 const tabs={'':'概要'}
 if(lesson[4])tabs.types='種類'
 const states=['Button','Icon Button','Switch','Checkbox','Radio Button','Text Field','Slider','Select','Toggle'].includes(n)
 if(states)tabs.states='状態'
 if(lesson[1])tabs.parts='構造'
 if(x.section!=='M')tabs.usage='使い方'
 if(lesson[3])tabs.code='コード'
 const tab=Object.hasOwn(tabs,get('tab'))?get('tab'):''
 const parent=homeURL(cat)
 const left=back(parent,cat)+siblings.map(y=>a(detailURL(y),esc(name(y)),'side',y===x)).join('')
 const crumb=back(parent,cat)
 const compareLink=comparable.includes(n)?tool(url('compare',{id:x.id}),'compare','比較'):''
 const action='<button class="tool" id="share" aria-label="リンクをコピー" title="リンクをコピー">'+icon('link')+'</button>'
 const source=book?'<a href="'+esc(book.url)+'" class="external" target="_blank" rel="noopener">'+esc(book.title)+icon('external',16)+'</a>':''
 const navBar=Object.keys(tabs).length>1?'<nav class="sub" aria-label="詳細">'+Object.entries(tabs).map(([key,label])=>a(here({tab:key}),label,'',key===tab)).join('')+'</nav>':''
 const demo=preview(x,true)+(x.section==='M'?'<button class="replay" id="replay">'+icon('play',15)+'再生</button>':'')
 let body=''
 if(!tab){
 const refs=versions(n).filter(y=>y.book!==x.book)
 if(book&&x.label!==n)refs.unshift({...byName(n),base:true})
 body=demo+'<p>'+esc(x.desc)+'</p>'+source+(refs.length?'<h2>掲載コレクション</h2>'+refs.map(y=>row(detailURL(y),y.base?'図鑑':bookOf(y.book).title,name(y)===t?'':name(y))).join(''):'')
 if(x.section!=='M'&&!lesson[4]&&related.length)body+='<h2>関連項目</h2>'+grid(related)
 }else if(tab==='states'){
 const html=example(x,0)
 const toggle=['Radio Button','Switch','Checkbox','Toggle'].includes(n)
 const examples=toggle?['未選択','選択中','操作不可']:['通常','フォーカス','操作不可']
 body='<div class="states">'+examples.map((t,i)=>{
  let sample=html.replaceAll('name="r0"','name="r'+i+'"')
  if(toggle&&i===0)sample=sample.replace(' checked','')
  if(i===2)sample=sample.replace(/<(input|select|button) /g,'<$1 disabled ')
  return '<div><div inert class="sample '+(x.book||'')+(!toggle&&i===1?' focused':'')+'">'+sample+'</div>'+t+'</div>'
 }).join('')+'</div>'
 }
 else if(tab==='parts')body=demo+'<p>'+esc(lesson[1])+'</p>'
 else if(tab==='types')body=grid(related)
 else if(tab==='usage')body='<p>'+esc(lesson[2]||guide[x.cat])+'</p>'+source+(related.length?'<h2>関連項目</h2>'+grid(related):'')
 else body='<div class="code"><button id="copy" class="tool" title="コードをコピー" aria-label="コードをコピー">'+icon('copy')+'</button><pre><code>'+esc(lesson[3])+'</code></pre></div>'
 title(t)
 return layout(side(left),'<div class="trail">'+crumb+'</div><div class="heading">'+h1(t)+compareLink+action+'</div>'+navBar+body)
}
function results(){
 const q=get('q'),list=search(q)
 const rows=xs=>xs.map(x=>row(x.key?url(x.section,{book:x.key}):detailURL(x),x.name,x.key?nav[x.section]:category(x))).join('')
 if(!q.trim())return ''
 return list.length?capped(list,rows):'<p role="status">一致する項目がありません。</p>'
}
function find(){
 title('検索')
 return '<section>'+h1('検索')+'<div class="query">'+icon('search')+'<input id="query" type="search" maxlength="100" aria-label="項目名や用途を検索" placeholder="項目名や用途" autocomplete="off" value="'+esc(get('q'))+'"></div><div id="matches">'+results()+'</div></section>'
}
const settings={
 appearance:['外観',['theme','background']],display:['表示',['density','names']],access:['アクセシビリティ',['motion','contrast']],about:['このサイトについて',[]],
 theme:['テーマ',{auto:'システム',light:'ライト',dark:'ダーク'}],
 background:['プレビュー背景',{auto:'標準',plain:'ページと同じ',grid:'方眼'}],
 density:['一覧の間隔',{auto:'標準',compact:'狭い'}],
 names:['項目名',{auto:'英語',both:'日本語名がある場合は併記'}],
 motion:['動きを減らす',{auto:'システム',reduce:'常に減らす'}],
 contrast:['コントラスト',{auto:'標準',high:'高くする'}]
}
const settingURL=k=>url('settings',{page:k})
function prefs(){
 const key=Object.hasOwn(settings,get('page'))?get('page'):''
 const [label,values]=settings[key]||['設定',['appearance','display','access','about']]
 const parent=Object.keys(settings).find(k=>Array.isArray(settings[k][1])&&settings[k][1].includes(key))
 const up=key?back(settingURL(parent),settings[parent]?.[0]||'設定'):back('./','UI Library')
 title(label)
 let content
 if(key==='about')content='<p>UI Library は、画面の部品と操作方法を調べるための図鑑です。見本には独自に作成した模式図と、操作できる例を使用しています。各製品の仕様や実装は出典を参照してください。</p><p>表示設定はこのブラウザに保存されます。</p><h2>出典</h2>'+collections.map(b=>a(b.url,esc(b.title)+icon('external',16),'row')).join('')
 else if(Array.isArray(values))content=values.map(k=>row(settingURL(k),settings[k][0],settings[k][1][root.dataset[k]]||'')).join('')
 else content=Object.entries(values).map(([v,t])=>'<button class="row" data-pref="'+key+'" value="'+v+'" aria-pressed="'+(root.dataset[key]===v)+'">'+t+(root.dataset[key]===v?icon('check',19):'')+'</button>').join('')
 return '<section>'+up+h1(label)+content+'</section>'
}
function render(restore=false){
 params=new URLSearchParams(location.search)
 section=get('s')||'C'
 if(!Object.hasOwn(nav,section)&&!['menu','search','compare','settings'].includes(section))section='C'
 topic=get('cat')
 book=collections.find(b=>b.key===get('book')&&b.section===section)
 current=book?book.rows.find(x=>x.id===get('id')&&(!get('part')||get('part')===x.label)):(section==='M'?motion:index.has(get('id'))?[index.get(get('id'))]:[]).find(x=>x.id===get('id')&&x.section===section)
 limit=Math.max(32,Math.min(1024,Number(get('show'))||32))
 header.innerHTML=headerHTML()
 if((get('id')&&nav[section]&&!current)||(get('book')&&!book)){title('項目が見つかりません');main.innerHTML='<section>'+back('./','UI Library')+h1('項目が見つかりません')+row(url('search'),'検索')+'</section>'}
 else if(section==='menu'){title('メニュー');main.innerHTML='<section>'+h1('メニュー')+Object.entries(nav).map(([s,t])=>row(url(s),t)).join('')+'</section>'}
 else main.innerHTML=section==='settings'?prefs():section==='search'?find():section==='compare'?compare():current?detail(current):listing(get('menu')==='yes')
 const aside=main.querySelector('aside'),sel=aside?.querySelector('[aria-current]')
 if(aside&&sel)aside.scrollTop=restore&&history.state?.side!=null?history.state.side:Math.max(0,sel.offsetTop-aside.clientHeight/2)
 window.scrollTo(0,restore?history.state?.top||0:0)
 if(!restore) (document.querySelector('#query')||main).focus({preventScroll:true})
}
history.scrollRestoration='manual'
function go(href){
 history.replaceState({top:scrollY,side:document.querySelector('aside')?.scrollTop},'',location.href)
 history.pushState({},'',href);render()
}
function notify(t){
 const out=document.querySelector('#notice');out.textContent=t;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>out.textContent='',2200)
}
document.addEventListener('click',async e=>{
 const link=e.target.closest('a')
 if(link&&link.origin===location.origin&&!link.hash&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();go(link.href);return}
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.sample)return interact(b)
 if(b.id==='copy'||b.id==='share'){
 const data=b.id==='copy'?document.querySelector('code').textContent:location.href
 try{await navigator.clipboard.writeText(data);notify('コピーしました')}catch{window.prompt('コピーする内容',data)}
 }
 if(b.id==='more'){
 const {list,fn,step}=moreList
 const area=document.querySelector('#results')
 
 const firstNew=area.querySelectorAll('a').length
 const html=fn(list.slice(limit,limit+step))
 const existing=area.querySelector('.grid')
 if(existing){
  const tmp=document.createElement('div');tmp.innerHTML=html
  existing.append(...tmp.firstElementChild.children)
 }else area.insertAdjacentHTML('beforeend',html)
 limit+=step;params.set('show',limit);history.replaceState(history.state,'',here({}))
 if(limit>=list.length)b.remove()
 area.querySelectorAll('a')[firstNew]?.focus({preventScroll:true})
 }
 if(b.dataset.pref){
 const key=b.dataset.pref
 try{localStorage.setItem('ui-library:'+key,b.value)}catch{notify('設定はこの画面を閉じるまで有効です')}
 root.dataset[key]=b.value
 main.innerHTML=prefs();main.querySelector('[aria-pressed=true]').focus()
 }
 if(b.id==='replay'){
 const track=document.querySelector('.track')
 track.classList.remove('playing');void track.offsetWidth;track.classList.add('playing')
 }
})
document.addEventListener('input',e=>{
 if(e.target.id!=='query')return
 limit=32;params.set('q',e.target.value);params.delete('show')
 history.replaceState({},'',here({}));document.querySelector('#matches').innerHTML=results()
})
document.addEventListener('change',e=>{
 if(e.target.id==='component')go(url('compare',{id:e.target.value}))
 if(e.target.closest('.choose')){
 const set=[...document.querySelectorAll('.choose :checked')].map(i=>i.value).join(',')
 go(here({set}));main.querySelector('.choose input[value="'+e.target.value+'"]')?.focus()
 }
})
document.addEventListener('keydown',e=>{
 if(e.isComposing||document.querySelector('dialog[open]'))return
 if((e.key==='/'&&!e.target.closest('textarea,input,select')&&!e.ctrlKey&&!e.metaKey)||((e.metaKey||e.ctrlKey)&&e.key==='k')){
 e.preventDefault();if(section==='search')document.querySelector('#query').focus();else go(url('search'))
 }
})
window.addEventListener('popstate',()=>render(true))
window.addEventListener('storage',()=>{preferences();render(true)})
render(!!history.state)

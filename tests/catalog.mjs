import assert from 'node:assert/strict'
import {items,bookOf,collections,index,search,motion,first,nav,categories} from '../public/model.js'
import {preview} from '../public/examples.js'
import {guide} from '../public/guide.js'
assert.equal(items.length,905)
assert.equal(index.size,905)
assert.equal(categories.length,37)
assert.equal(guide.length,37)
assert.equal(new Set(first).size,first.length)
assert.equal(search('ぱんくず')[0].id,'breadcrumb')
assert.equal(search('スイッチ')[0].id,'switch')
assert.equal(search('Navigation Rail')[0].id,'navigation-rail')
assert.equal(search('存在しない語句').length,0)
const main={querySelector(){return null},focus(){}}
const events={}
globalThis.document={querySelector(s){return s==='main'?main:s==='header'?{}:null},documentElement:{dataset:{}},addEventListener(){}}
globalThis.location={search:''}
globalThis.history={state:null}
globalThis.window={scrollTo(){},addEventListener(k,fn){events[k]=fn}}
await import('../public/app.js')
const visit=p=>{
 location.search='?'+new URLSearchParams(p)
 events.popstate()
 assert.ok(!main.innerHTML.includes('undefined'),location.search)
 assert.match(main.innerHTML,/<h1>/)
 return main.innerHTML
}
for(const s of [...Object.keys(nav),'settings','compare','menu','search'])visit({s})
for(const x of [...items,...motion,...collections.flatMap(b=>b.rows)]){
 const params={s:x.book?bookOf(x.book).section:x.section,id:x.id}
 if(x.book){params.book=x.book;params.part=x.label}
 const html=visit(params)
 assert.ok(html.includes('id="share"'),location.search)
 assert.ok(preview(x).length>80)
 if(x.section!=='M')assert.ok(visit({...params,tab:'usage'}).includes('<p>'),x.id)
}
for(const b of collections)for(const group of new Set(b.rows.map(x=>x.topic)))assert.ok(visit({s:b.section,book:b.key,cat:group}).includes('class="tile"'))
for(const [cat,,s] of categories)assert.ok(visit({s,cat}).includes('class="tile"'))
assert.ok(visit({s:'settings',page:'theme'}).includes('ライト'))
assert.ok(!visit({s:'search',q:'<img onerror=alert(1)>'}).includes('<img'))
console.log('Validated 905 entries, 37 categories, '+collections.reduce((s,b)=>s+b.rows.length,0)+' collection routes, 12 motion routes, search and settings.')

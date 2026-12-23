import {figures} from './model.js'
export const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
 search:'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 compare:'M3 4h7v16H3z M14 4h7v16h-7z',
 settings:'M9.5 3.8 10 2h4l.5 1.8 2.4 1.4 1.9-.5 2 3.5-1.4 1.4v4.8l1.4 1.4-2 3.5-1.9-.5-2.4 1.4L14 22h-4l-.5-1.8-2.4-1.4-1.9.5-2-3.5 1.4-1.4V9.6L3.2 8.2l2-3.5 1.9.5z M15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0',
 menu:'M3 6h18M3 12h18M3 18h18',back:'M14.5 5 7.5 12l7 7',next:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',check:'M4 12l5 5L20 6',plus:'M5 12h14M12 5v14',close:'M5 5l14 14M19 5 5 19',copy:'M9 9h11v12H9z M5 15H3V3h11v2',external:'M14 4h6v6 M20 4 9 15 M10 5H4v15h15v-6',heart:'M12 20 3.6 11A5.4 5.4 0 0 1 12 4.7a5.4 5.4 0 0 1 8.4 6.3Z',play:'M6 4v16l13-8z',home:'M3 11 12 3l9 8v10h-7v-7h-4v7H3z',user:'M4 21a8 7 0 0 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',link:'M9 14l6-6 M10 7l2-2a5 5 0 0 1 7 7l-2 2M14 17l-2 2a5 5 0 0 1-7-7l2-2'
}
export const icon=(key,w=20)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'
export const figure=x=>'<svg class="figure" viewBox="-2 -2 124 62" aria-hidden="true">'+figures[x.fig]+'</svg>'
const fields={'Text Field':'text','Email Input':'email','Password Input':'password','Telephone Input':'tel','URL Input':'url','Number Input':'number','Search Field':'search','Search Bar':'search','Date Picker':'date','Date Input':'date','Time Picker':'time','Date-time Picker':'datetime-local','Month Picker':'month','Week Picker':'week','Color Picker':'color','Spin Button':'number','Outlined Text Field':'text','Filled Text Field':'text'}
const tab=(labels,type='seg')=>'<div class="'+type+'" role="group">'+labels.map((label,i)=>'<button aria-pressed="'+(!i)+'" data-sample="choice">'+label+'</button>').join('')+'</div>'
const action=(label,style='')=>'<button class="action '+style+'" data-sample="press">'+label+'</button>'
export function example(x,uid){
 const n=x.name
 if(x.section==='M')return '<div class="track '+x.id+'"><i></i></div>'
 if(fields[n]){
  const t=fields[n]
  return '<input class="field '+(n==='Filled Text Field'?'filled':'')+'" autocomplete="off" type="'+t+'" aria-label="'+n+'" placeholder="'+({text:'Name',email:'name@example.jp',search:'Search',number:'0',tel:'000-0000',password:'Password',url:'https://'}[t]||'')+'" '+(t==='color'?'value="#546cd6"':'')+'>'
 }
 switch(n){
 case 'Button':case 'Filled Button':return action('Button')
 case 'Text Button':case 'Ghost Button':case 'Outlined Button':case 'Tonal Button':case 'Elevated Button':return action('Button',n.split(' ')[0])
 case 'Destructive Button':return action('削除','danger')
 case 'Icon Button':case 'Floating Action Button':case 'Close Button':case 'Favorite Button':case 'Toggle Button':
 return '<button class="symbol '+(n.startsWith('Floating')?'fab':'')+'" data-sample="toggle" aria-label="'+n+'" aria-pressed="false">'+(n==='Toggle Button'?'<b>B</b>':icon(n==='Favorite Button'?'heart':n==='Close Button'?'close':'plus',17))+'</button>'
 case 'Switch':case 'Toggle':return '<label class="switch"><input type="checkbox" role="switch" aria-label="通知" checked><i></i></label>'
 case 'Slider':case 'Discrete Slider':case 'Volume Control':case 'Opacity Control':case 'Brightness Control':case 'Zoom Control':case 'Vertical Slider':return '<input aria-label="'+n+'" type="range" min="0" max="100" value="55" step="'+(n==='Discrete Slider'?10:1)+'" '+(n==='Vertical Slider'?'class="vertical"':'')+'>'
 case 'Checkbox':return '<input type="checkbox" aria-label="選択" checked>'
 case 'Radio Button':case 'Radio Group':return '<div class="radios"><input type="radio" name="r'+uid+'" aria-label="選択肢1" checked><input type="radio" name="r'+uid+'" aria-label="選択肢2"></div>'
 case 'Tabs':case 'Tab Bar':return tab(['Day','Week'],'tabs')
 case 'Segmented Control':case 'Segmented Button':case 'Toggle Group':case 'Button Group':return tab(['Day','Week','Month'])
 case 'Select':case 'Native Select':case 'Multi-select':return '<select aria-label="表示期間" '+(n==='Multi-select'?'multiple':'')+'><option>Day</option><option>Week</option><option>Month</option></select>'
 case 'Pagination':return tab(['1','2','3','4'],'pages')
 case 'Linear Progress':return '<progress max="100" value="72" aria-label="進捗"></progress>'
 case 'Indeterminate Progress':return '<progress aria-label="進捗"></progress>'
 case 'Avatar':return '<span class="avatar">'+icon('user',25)+'</span>'
 case 'Breadcrumb':return '<span class="crumb">Home '+icon('next',13)+' Library</span>'
 case 'Textarea':return '<textarea aria-label="メモ" rows="3" placeholder="メモ"></textarea>'
 case 'Number Stepper':case 'Quantity Selector':return '<div class="step"><button data-sample="minus" aria-label="減らす">−</button><output>1</output><button data-sample="plus" aria-label="増やす">+</button></div>'
 case 'Accordion':case 'Disclosure':case 'Collapsible':case 'Expansion Panel':return '<details><summary>営業時間</summary>10:00 – 18:00</details>'
 case 'Dialog':case 'Modal Dialog':case 'Confirmation Dialog':case 'Alert Dialog':return '<button class="action" data-sample="dialog">ダイアログを開く</button><dialog><form method="dialog">変更を保存しますか？<div><button>キャンセル</button><button class="action">保存</button></div></form></dialog>'
 case 'Navigation Rail':case 'Bottom Navigation Bar':case 'Top Navigation Bar':return tab(['home','search','user'].map((k,i)=>icon(k,19)+['Home','Search','Profile'][i]),n==='Navigation Rail'?'rail':'strip')
 case 'Tooltip':return '<button class="symbol hint" aria-label="追加">'+icon('plus',16)+'<span role="tooltip">追加</span></button>'
 case 'Rating':return '<div class="stars">'+[1,2,3,4,5].map(i=>'<button data-sample="rate" aria-label="'+i+'点" aria-pressed="'+(i<=3)+'">★</button>').join('')+'</div>'
 case 'Color Swatch':case 'Color Palette':case 'Semantic Color':case 'Dynamic Color':return '<div class="palette"><i></i><i></i><i></i><i></i></div>'
 case 'Liquid Glass Material':case 'Glassmorphism':return '<div class="glassplate">Library</div>'
 case 'Autocomplete':case 'Combobox':return '<input class="field" aria-label="都道府県" placeholder="都道府県" list="list'+uid+'"><datalist id="list'+uid+'"><option>大阪府</option><option>京都府</option><option>東京都</option></datalist>'
 default:return ''
 }
}
export function preview(x,live=false,uid=0){
 const html=example(x,uid)
 const cls='sample '+(x.book||'')+(['Liquid Glass Material','Glassmorphism'].includes(x.name)?' glass':'')+(live?' live':'')
 return '<div class="'+cls+'" '+(live?'':'inert aria-hidden="true"')+'>'+((live||!['Dialog','Confirmation Dialog','Modal Dialog','Alert Dialog','Accordion','Collapsible','Disclosure','Expansion Panel','Navigation Rail','Top Navigation Bar','Bottom Navigation Bar','Tooltip','Multi-select','Vertical Slider'].includes(x.name))&&html||figure(x))+'</div>'
}
export function interact(b){
 const siblings=[...b.parentNode.children]
 switch(b.dataset.sample){
 case 'press':b.dataset.original ||= b.textContent;b.textContent=b.textContent.trim()==='完了'?(b.dataset.original||'Button'):'完了';break
 case 'toggle':b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');break
 case 'choice':case 'rate':siblings.forEach((s,i)=>s.setAttribute('aria-pressed',b.dataset.sample==='rate'?i<=siblings.indexOf(b):s===b));break
 case 'dialog':b.nextElementSibling.showModal();break
 case 'minus':case 'plus':siblings[1].value=Math.max(0,Number(siblings[1].value)+(b.dataset.sample==='plus'?1:-1));break
 }
}

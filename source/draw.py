from math import sin,cos,pi,sqrt
from html import escape
import re
INK='#202124'; MID='#686b70'; GREY='#bec1c6'; PALE='#e1e3e6'; WHITE='#ffffff'; BG='#f5f5f5'
def f(x): return '%g'%round(x,2)
def paint(fill,stroke,width):
 return 'fill="'+(fill or 'none')+'"'+(' stroke="'+stroke+'" stroke-width="'+f(width)+'"' if stroke else '')
class D:
 def __init__(self):self.svg=''
 def r(self,x,y,w,h,fill=WHITE,stroke=None,rad=0):
  self.svg+=f'<rect x="{f(min(x,x+w))}" y="{f(min(y,y+h))}" width="{f(abs(w))}" height="{f(abs(h))}" rx="{f(rad)}" {paint(fill,stroke,.7)}/>'
 def l(self,x,y,X,Y,col=MID,width=.9,dash=False):
  d=' stroke-dasharray="2 2"' if dash else ''
  self.svg+=f'<path d="M{f(x)} {f(y)}L{f(X)} {f(Y)}" stroke="{col}" stroke-width="{f(width)}"{d}/>'
 def circ(self,x,y,r,fill=WHITE,stroke=None):
  self.svg+=f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" {paint(fill,stroke,.8)}/>'
 def text(self,x,y,t,size=8,col=INK,b=False,center=False):
  self.svg+=f'<text x="{f(x)}" y="{f(y+size*.8)}" font-size="{size}" font-weight="{600 if b else 400}" fill="{col}" text-anchor="{"middle" if center else "start"}">{escape(str(t))}</text>'
 def poly(self,points,fill=None,stroke=INK,width=.9):
  self.svg+='<path d="M'+' '.join(f(x)+','+f(y) for x,y in points)+('Z' if fill else '')+'" '+paint(fill,stroke,width)+'/>'
 def path(self,points,col=INK,width=1.2):self.poly(points,None,col,width)
 def arc(self,cx,cy,r,start,end,col=INK,width=2):
  pts=[(cx+r*cos(a*pi/180),cy+r*sin(a*pi/180)) for a in [start+(end-start)*i/32 for i in range(33)]];self.path(pts,col,width)
 def wedge(self,cx,cy,r,a,b,fill):
  pts=[(cx,cy)]+[(cx+r*cos((a+(b-a)*i/24)*pi/180),cy+r*sin((a+(b-a)*i/24)*pi/180)) for i in range(25)];self.poly(pts,fill,None)
 def chevron(self,x,y,d='right',col=MID):
  if d=='down':self.path([(x-3,y-2),(x,y+2),(x+3,y-2)],col)
  else:self.path([(x-2,y-3),(x+2,y),(x-2,y+3)],col)
 def check(self,x,y,col=WHITE):self.path([(x-3,y),(x-1,y+2),(x+4,y-4)],col,1)
 def arrow(self,x,y,X,Y,col=INK):
  self.l(x,y,X,Y,col,1.2);a=__import__('math').atan2(Y-y,X-x);self.path([(X-5*cos(a-.65),Y-5*sin(a-.65)),(X,Y),(X-5*cos(a+.65),Y-5*sin(a+.65))],col)
 def bars(self,x,y,w,rows=3,dy=8):
  for i in range(rows):self.r(x,y+i*dy,w*(.95 if i%3==0 else .7 if i%3==1 else .85),2.6,GREY,None,1)
 def icon(self,x,y,k='plus',size=12,col=INK):
  # x,y center
  a=size/2
  if k in ('plus','add'):self.l(x-a,y,x+a,y,col,1.3);self.l(x,y-a,x,y+a,col,1.3)
  elif k=='x':self.l(x-a,y-a,x+a,y+a,col,1.3);self.l(x-a,y+a,x+a,y-a,col,1.3)
  elif k in ('back','up'):self.arrow(x+a,y,x-a,y,col) if k=='back' else self.arrow(x,y+a,x,y-a,col)
  elif k=='copy':self.r(x-5,y-6,8,9,None,col,1);self.r(x-2,y-3,8,9,WHITE,col,1)
  elif k=='share':self.r(x-5,y-1,10,7,None,col,1);self.arrow(x,y+1,x,y-8,col)
  elif k=='heart':self.poly([(x,y+7),(x-7,y),(x-7,y-4),(x-3,y-6),(x,y-3),(x+3,y-6),(x+7,y-4),(x+7,y)],None,col,1.1)
  elif k=='menu':
   for j in [-4,0,4]:self.l(x-a,y+j,x+a,y+j,col,1.2)
  elif k=='dots':
   for j in [-4,0,4]:self.circ(x+j,y,1.1,col)
  elif k=='refresh':self.arc(x,y,6,25,310,col,1.4);self.arrow(x+3,y-5,x+6,y-2,col)
  elif k=='play':self.poly([(x-4,y-6),(x+6,y),(x-4,y+6)],col,None)
  elif k=='expand':
   for q,p in [(1,1),(-1,1),(1,-1),(-1,-1)]:self.path([(x+q*3,y+p*6),(x+q*6,y+p*6),(x+q*6,y+p*3)],col)
  elif k=='bookmark':self.poly([(x-4,y-6),(x+4,y-6),(x+4,y+6),(x,y+2),(x-4,y+6)],None,col)
  elif k=='search':self.circ(x-1,y-1,4.5,None,col);self.l(x+2.5,y+2.5,x+7,y+7,col,1.3)
  elif k=='file':self.poly([(x-5,y-7),(x+1,y-7),(x+5,y-3),(x+5,y+7),(x-5,y+7)],WHITE,col);self.path([(x+1,y-7),(x+1,y-3),(x+5,y-3)],col)
  elif k=='folder':self.poly([(x-7,y-4),(x-1,y-4),(x+1,y-1),(x+8,y-1),(x+8,y+6),(x-7,y+6)],PALE,col)
  elif k=='person':self.circ(x,y-4,3,col);self.r(x-5,y+1,10,7,col,None,3)
  elif k=='lock':self.arc(x,y-1,4,180,360,col,1.4);self.r(x-6,y-1,12,8,PALE,col,1)
  else:self.r(x-5,y-5,10,10,None,col,2);self.circ(x,y,2,col)
 def button(self,t='Action',kind='button',x=28,y=18,w=64,h=22):
  dark=kind in ('button','togglebtn','loadbtn','hold')
  if kind=='raise':self.r(x+1,y+2,w,h,GREY,None,4)
  fill=INK if dark else PALE if kind=='tonal' else WHITE
  if kind in ('text','link'):fill=None
  if kind not in ('text','link'):self.r(x,y,w,h,fill,INK if kind=='outline' else GREY if kind=='raise' else None,h/2 if kind=='pill' else 4)
  self.text(x+w/2,y+h/2-3.5,t,8,WHITE if dark else INK,False,True)
  if kind=='link':self.l(x+11,y+h/2+5,x+w-11,y+h/2+5,INK)
 def field(self,text='Name',x=19,y=18,w=82,h=22,kind='input'):
  self.r(x,y,w,h,PALE if kind=='field' else WHITE,GREY,3);self.text(x+6,y+7,text[:22],8,MID)
 def frame(self,x=12,y=5,w=96,h=48,bar=True):
  self.r(x,y,w,h,WHITE,GREY,3)
  if bar:self.l(x,y+8,x+w,y+8,GREY);self.circ(x+5,y+4,1,MID);self.circ(x+9,y+4,1,GREY)
 def menu(self,labels=['Open','Edit','Copy'],x=30,y=6,w=60):
  self.r(x,y,w,len(labels)*12+6,WHITE,GREY,3)
  for i,t in enumerate(labels):
   if i==1:self.r(x+2,y+3+i*12,w-4,11,PALE,None,2)
   self.text(x+5,y+5+i*12,t[:15],7)
 def checkbox(self,x,y,chosen=True,mixed=False):
  self.r(x,y,10,10,INK if chosen else WHITE,INK,2)
  if mixed:self.l(x+2,y+5,x+8,y+5,WHITE,1.5)
  elif chosen:self.check(x+5,y+5)
 def radio(self,x,y,on=False):
  self.circ(x,y,4.5,WHITE,INK)
  if on:self.circ(x,y,2.5,INK)
 def picture(self,x,y,w,h):
  self.r(x,y,w,h,PALE,None,2);self.circ(x+w*.72,y+h*.24,3.2,WHITE)
  self.poly([(x+2,y+h-2),(x+w*.38,y+h*.39),(x+w*.61,y+h*.74),(x+w*.77,y+h*.51),(x+w-2,y+h-2)],GREY,None)
 def file(self,x,y):
  self.icon(x,y,'file',12)
 def table(self,x=12,y=6,w=96,h=46,cols=4,rows=4,mode=''):
  self.r(x,y,w,h,WHITE,GREY,2);self.r(x,y,w,h/rows,PALE)
  for i in range(1,cols):self.l(x+w*i/cols,y,x+w*i/cols,y+h,GREY,.55)
  for i in range(1,rows):self.l(x,y+h*i/rows,x+w,y+h*i/rows,GREY,.55)
  for j in range(rows):
   for i in range(cols):
    if mode in ('access','routing') and i>0 and j>0 and (i+j)%2==0:self.check(x+w*(i+.5)/cols,y+h*(j+.5)/rows,INK)
    elif mode=='grid' and j==2 and i==1:self.r(x+w*i/cols+1,y+h*j/rows+1,w/cols-2,h/rows-2,None,INK)
    else:self.l(x+w*i/cols+4,y+h*(j+.5)/rows,x+w*(i+.7)/cols,y+h*(j+.5)/rows,MID,1.2)
  if mode=='sort':self.chevron(x+w/cols-5,y+5,'down')
 def list(self,x=16,y=6,w=88,h=46,kind='',labels=None):
  self.r(x,y,w,h,WHITE,GREY,2)
  rows=3
  for j in range(rows):
   yy=y+j*h/rows
   if j:self.l(x+3,yy,x+w-3,yy,PALE)
   if kind in ('select','settings'):self.chevron(x+w-8,yy+h/rows/2)
   if kind in ('sort','queue','upload','download','music','devices','conversation','files','lesson'):self.icon(x+8,yy+h/rows/2,'file' if kind=='files' else 'menu',8,MID)
   elif kind in ('error','clipboard'):self.circ(x+8,yy+h/rows/2,2.3,INK)
   elif kind=='selected' and j==1:self.r(x+2,yy+1,w-4,h/rows-2,PALE)
   if labels:self.text(x+15,yy+4,labels[j%len(labels)],7)
   else:self.bars(x+16,yy+5,w*.6,1)
 def plot(self,k):
  x,y,w,h=18,7,84,43
  if k in ('pie','donut','sunburst'):
   for a,b,col in [(0,140,INK),(140,255,GREY),(255,360,PALE)]:self.wedge(60,29,22,a,b,col)
   if k!='pie':self.circ(60,29,11,WHITE)
   if k=='sunburst':self.arc(60,29,16,0,360,WHITE,1.3);self.l(60,29,76,29,WHITE,1)
  elif k in ('gauge','bullet','funnel'):
   if k=='gauge':
    self.arc(60,38,23,180,360,PALE,5);self.arc(60,38,23,180,293,INK,5);self.l(60,38,75,23,INK,1.5);self.circ(60,38,2,INK);self.text(60,42,'72',10,INK,True,True)
   elif k=='bullet':
    self.r(18,24,84,12,PALE);self.r(18,26,52,8,INK);self.l(80,20,80,40,INK,1.3)
   else:
    for i in range(4):self.r(19+i*8,7+i*11,82-i*16,9,[INK,MID,GREY,PALE][i],None,1)
  elif k in ('heat','calheat','choropleth','treemap','contour','surface'):
   if k in ('heat','calheat'):
    for i in range(9):
     for j in range(5):self.r(13+i*10.5,5+j*9.5,8,8,[PALE,GREY,MID,INK][(i*i+j*2+i*j)%4])
   elif k=='treemap':
    for xx,yy,ww,hh,co in [(13,6,45,46,MID),(60,6,48,21,GREY),(60,29,25,23,INK),(87,29,21,23,PALE)]:self.r(xx,yy,ww,hh,co)
   elif k=='choropleth':
    for p,co in [([(15,12),(41,6),(52,23),(35,37),(14,33)],GREY), ([(41,6),(74,8),(83,30),(52,23)],MID), ([(35,37),(52,23),(83,30),(75,50),(44,53)],PALE), ([(74,8),(103,17),(99,44),(75,50),(83,30)],INK)]:self.poly(p,co,WHITE)
   elif k=='contour':
    for i in range(4):
     pts=[(60+(35-i*6)*cos(a*pi/180)*(1+.1*sin(3*a*pi/180)),29+(20-i*4)*sin(a*pi/180)) for a in range(0,361,12)];self.path(pts,MID,1)
   else:
    for j in range(5):self.path([(21+i*13,40-j*4-10*sin(i*.85+j*.5)) for i in range(7)],MID)
    for i in range(7):self.path([(21+i*13,40-j*4-10*sin(i*.85+j*.5)) for j in range(5)],GREY)
  elif k in ('network','flow','sankey','chord','radar'):
   if k=='radar':
    for rr in [10,20]:self.poly([(60+rr*cos((i*72-90)*pi/180),29+rr*sin((i*72-90)*pi/180)) for i in range(5)],None,GREY)
    self.poly([(60+r*cos((i*72-90)*pi/180),29+r*sin((i*72-90)*pi/180)) for i,r in enumerate([18,10,17,13,19])],PALE,INK)
   elif k=='sankey':
    for i in range(3):
     self.r(12,7+i*17,10,10,INK); self.r(98,10+i*15,10,10,MID)
    for i,j,ww in [(0,0,5),(0,1,3),(1,0,3),(1,2,5),(2,1,5),(2,2,3)]:self.path([(22,12+i*17),(46,12+i*17),(76,15+j*15),(98,15+j*15)],GREY,ww)
   elif k=='chord':
    self.circ(60,29,23,None,MID)
    for i in range(6):
     a=i*pi/3;self.circ(60+23*cos(a),29+23*sin(a),3,INK);self.l(60+23*cos(a),29+23*sin(a),60+23*cos(a+2*pi/3),29+23*sin(a+2*pi/3),GREY,1.5)
   else:
    pts=[(20,29),(44,13),(44,43),(75,14),(76,43),(101,29)]
    for a,b in [(0,1),(0,2),(1,3),(1,4),(2,4),(3,5),(4,5)]:
     self.arrow(*pts[a],*pts[b],MID) if k=='flow' else self.l(*pts[a],*pts[b],GREY)
    for i,(xx,yy) in enumerate(pts):self.circ(xx,yy,4.5,WHITE if i%2 else INK,MID)
  else:
   if k!='spark':self.l(x,y,x,y+h,GREY);self.l(x,y+h,x+w,y+h,GREY)
   vals=[16,28,22,36,30,40]; pts=[(x+4+i*(w-8)/5,y+h-v) for i,v in enumerate(vals)]
   if k in ('line','area','spark','crosshair','tooltip','brush','navigator'):
    if k=='area':self.poly([(pts[0][0],y+h)]+pts+[(pts[-1][0],y+h)],PALE,None)
    self.path(pts,INK,1.5)
    for xx,yy in pts:self.r(xx-1.4,yy-1.4,2.8,2.8,INK)
    if k in ('crosshair','tooltip'):self.l(pts[3][0],y,pts[3][0],y+h,GREY,1,True);self.l(x,pts[3][1],x+w,pts[3][1],GREY,1,True)
    if k=='tooltip':self.r(58,1,34,12,WHITE,GREY,2);self.text(75,4,'36',7,INK,True,True)
    if k=='brush':self.r(43,y,30,h,None,INK);self.l(43,y,43,y+h,INK,2)
    if k=='navigator':self.r(23,44,74,7,PALE,GREY);self.r(38,44,30,7,MID)
   elif k in ('scatter','bubble'):
    for i,(xx,yy) in enumerate([(24,39),(33,28),(46,33),(51,19),(63,24),(78,14),(91,12),(88,29)]):self.circ(xx,yy,2 if k=='scatter' else 2+i%3*1.5,INK if i%2 else MID)
   elif k=='hbar':
    for i,v in enumerate(vals[:4]):self.r(x+1,y+3+i*10,v*1.8,7,INK)
   elif k in ('candle','box','error','violin'):
    for i in range(4):
     xx=x+12+i*20;yy=y+9+(i%2)*6
     if k=='violin':
      self.poly([(xx,yy),(xx-5,yy+8),(xx-7,yy+16),(xx-3,yy+25),(xx,yy+31),(xx+3,yy+25),(xx+7,yy+16),(xx+5,yy+8)],PALE,MID);self.l(xx,yy+6,xx,yy+27,INK)
     else:
      self.l(xx,yy,xx,yy+30,INK)
      if k=='error':self.l(xx-4,yy,xx+4,yy,INK);self.l(xx-4,yy+30,xx+4,yy+30,INK);self.r(xx-2,yy+14,4,4,INK)
      else:self.r(xx-4,yy+6,8,17,INK if k=='candle' and i%2==0 else WHITE,INK);self.l(xx-4,yy+15,xx+4,yy+15,INK)
   else:
    for i,v in enumerate(vals[:5]):
     xx=x+5+i*16
     if k=='stacked':self.r(xx,y+h-v,10,v*.55,GREY);self.r(xx,y+h-v*.45,10,v*.45,INK)
     elif k=='grouped':self.r(xx,y+h-v,6,v,INK);self.r(xx+6,y+h-v*.7,6,v*.7,GREY)
     elif k=='waterfall':self.r(xx,y+5+(4-i)*6,11,11,INK if i%2 else MID)
     else:self.r(xx,y+h-v,14 if k=='hist' else 9,v,INK)
 def draw(self,kind,param='',name=''):
  # The names and values are examples; these are generic diagrammatic sketches.
  p=param
  if kind=='chart':self.plot(p);return
  if kind in ('radial','pie'):
   if kind=='pie':
    for i,col in enumerate([INK,MID,GREY,PALE]):self.wedge(60,29,23,-90+i*90,i*90,col)
    self.circ(60,29,6,WHITE)
   else:
    self.circ(60,29,8,INK)
    for i,k in enumerate(['plus','file','menu','heart','search','copy']):
     xx=60+23*cos(i*pi/3);yy=29+23*sin(i*pi/3);self.circ(xx,yy,6.5,WHITE,MID);self.icon(xx,yy,k,6,MID)
   return
  if kind in ('button','outline','text','raise','tonal','link','pill','togglebtn','hold','loadbtn'):
   self.button(p or 'Action',kind)
   if kind=='hold':self.l(28,45,92,45,GREY,2);self.l(28,45,67,45,INK,2)
   if kind=='loadbtn':self.arc(34,29,4,0,290,WHITE,1.3)
  elif kind=='icon':
   self.r(45,14,30,30,WHITE,GREY,5);self.icon(60,29,p or 'plus')
  elif kind=='fab':self.circ(84,34,16,INK);self.icon(84,34,p or 'plus',13,WHITE)
  elif kind=='fabmenu':
   for i in range(3):self.circ(82-i*4,43-i*15,9 if i else 12,INK if i==0 else WHITE,GREY);self.icon(82-i*4,43-i*15,'plus' if i==0 else 'file',8,WHITE if i==0 else INK)
  elif kind in ('split','select'):
   self.field(p or 'Option',17,17,86,24);self.chevron(95,29,'down')
   if kind=='split':self.l(83,17,83,41,GREY)
  elif kind in ('group','chips','tokens'):
   vals=p.split(',') if p else ['A','B','C']
   if kind=='tokens' and not p:vals=['Name x','Tag x']
   if kind=='tokens' and p=='tags':vals=['UI x','Web x']
   n=len(vals);w=min(35,94/n);sx=(120-w*n-(n-1)*(3 if kind!='group' else 0))/2
   for i,t in enumerate(vals):
    xx=sx+i*(w+(3 if kind!='group' else 0));self.r(xx,19,w,20,INK if i==0 and kind!='tokens' else WHITE,GREY,10 if kind!='group' else 2);self.text(xx+w/2,26,t[:9],7,WHITE if i==0 and kind!='tokens' else INK,False,True)
  elif kind in ('navtop','navbottom','rail','sidenav','drawer','collapse','appbar','toolbar','floatbar','tabs','master','stacknav','sticky','desktop','window','spatial','snap','responsive'):
   if kind in ('toolbar','floatbar'):
    self.r(18,19,84,20,WHITE,GREY,9 if kind=='floatbar' else 3)
    for i,k in enumerate(['back','plus','copy','menu']):self.icon(28+i*21,29,k,9)
   elif kind=='tabs':
    vals=p.split(',') if p else ['One','Two','Three'];self.r(11,18,98,22,WHITE,None);w=98/len(vals)
    for i,t in enumerate(vals):self.text(11+w*(i+.5),24,t[:12],7,INK if i==0 else MID,False,True)
    self.l(11,39,109,39,GREY);self.l(11,39,11+w,39,INK,2)
   elif kind=='stacknav':
    for i in range(3):self.r(18+i*25,7+i*4,34,42,WHITE,GREY,3);self.l(20+i*25,16+i*4,50+i*25,16+i*4,GREY);self.icon(25+i*25,12+i*4,'back',7)
   elif kind=='responsive':
    self.r(8,8,61,38,WHITE,GREY,2);self.r(72,9,23,37,WHITE,GREY,2);self.r(99,18,14,28,WHITE,GREY,2)
    for xx,yy,w in [(12,14,53),(75,15,17),(101,23,10)]:self.bars(xx,yy,w,3,6)
   elif kind=='snap':
    self.frame();self.r(15,17,43,33,None,INK,2);self.r(61,17,43,15,None,GREY,2);self.r(61,34,43,16,None,GREY,2)
   elif kind=='spatial':
    for i in range(3):self.r(18+i*12,8+i*7,63,31,WHITE,GREY,3);self.bars(25+i*12,15+i*7,42,2,7)
   elif kind=='desktop':
    self.frame();self.icon(22,23,'file');self.icon(22,37,'folder');self.r(44,16,55,30,WHITE,GREY,2);self.bars(49,22,43,3,6)
   else:
    self.frame()
    if kind in ('sidenav','drawer','collapse','rail','master'):
     if kind=='drawer':self.r(13,14,94,38,GREY)
     sw=18 if kind=='rail' else 34 if kind!='collapse' else 22
     sx=108-sw if p=='right' else 12
     self.r(sx+1,14,sw,38,PALE if kind!='drawer' else WHITE,None,2);self.l(sx+sw if p!='right' else sx,14,sx+sw if p!='right' else sx,52,GREY)
     for j in range(3):
      if kind=='rail':self.circ(sx+9,20+j*12,2.4,INK if j==0 else MID)
      else:self.r(sx+4,18+j*10,sw-7,5,GREY if j==0 else WHITE,None,1)
     if kind!='drawer':self.bars(54 if kind!='rail' else 40,20,44 if kind!='rail' else 58,3,8)
     if kind=='collapse':self.chevron(34,29)
     if kind=='master':self.l(55,14,55,52,GREY)
    elif kind=='navbottom' or (kind=='sticky' and p=='bottom'):
     self.r(14,39,92,12,PALE);self.bars(20,19,65,2,6)
     for i in range(3):self.icon(30+i*30,45,'plus' if i==0 else 'menu',7,INK if i==0 else MID)
    else:
     self.r(14,14,92,11,PALE)
     if kind=='navtop':
      vals=p.split(',') if p else ['Home','Files','More']
      for i,t in enumerate(vals):self.text(17+i*29,17,t[:8],6,INK if i==0 else MID)
     elif kind=='window':self.icon(99,19,'x',7)
     else:self.icon(21,19,'back',8);self.bars(32,18,38,1)
     self.bars(22,31,68,3,6)
  elif kind in ('crumb','pages','dots','steps'):
   if kind=='crumb':
    vals=p.split(',') if p else ['Home','List','Item'];xx=8
    for i,t in enumerate(vals):
     self.text(xx,25,t,7,INK if i==len(vals)-1 else MID);xx+=len(t)*3.7+4
     if i<len(vals)-1:self.chevron(xx,29);xx+=7
   elif kind=='pages':
    for i,t in enumerate(['<','1','2','3','>']):
     xx=14+i*20
     if i==2:self.r(xx-3,19,17,20,INK,None,3)
     self.text(xx+5,25,t,9,WHITE if i==2 else INK,False,True)
   elif kind=='dots':
    for i in range(4 if p not in ('typing','thinking') else 3):self.circ(43+i*11,29,3.3,INK if i==0 else GREY)
   else:
    n=len(p.split(',')) if p else 3;xs=[20+i*80/(n-1) for i in range(n)];self.l(xs[0],27,xs[-1],27,GREY,1.5)
    for i,xx in enumerate(xs):
     self.circ(xx,27,7,INK if i==0 else WHITE,INK);self.text(xx,23,str(i+1),8,WHITE if i==0 else INK,False,True)
  elif kind in ('menu','menugroup','context','cascade','mega','command','suggest','filter','query','results','multiselect'):
   if kind=='cascade':self.menu(['Folder','More >','Edit'],12,7,49);self.menu(['One','Two'],62,19,47)
   elif kind=='mega':
    self.frame();self.r(14,14,92,32,WHITE,GREY,2)
    for i in range(3):self.bars(20+i*28,20,23,3,7)
   elif kind in ('command','suggest','multiselect','results'):
    self.field('Search...' if kind in ('command','results') else '@name' if p=='mention' else 'Type...',17,3,86,16);self.icon(94,11,'search' if kind in ('command','results') else 'menu',7,MID)
    self.menu(['Item 1','Item 2','Item 3'],17,20,86)
   elif kind=='filter':
    self.frame();self.r(14,15,43,37,PALE)
    for i in range(3):self.checkbox(19,18+i*10,i==0);self.l(32,23+i*10,47,23+i*10,MID)
    self.bars(64,20,36,3,8)
   elif kind=='query':
    for j in range(2):self.r(8,10+j*24,30,18,WHITE,GREY,3);self.text(11,16+j*24,'Name',7);self.r(41,10+j*24,24,18,PALE,None,3);self.text(53,16+j*24,'=',8,INK,True,True);self.r(69,10+j*24,42,18,WHITE,GREY,3);self.text(76,16+j*24,'Value',7)
   else:
    labels=p.split(',') if p and ',' in p else ['Open','Edit','Copy']
    if kind=='context':self.icon(20,14,'menu');self.menu(labels,37,10,65)
    else:self.menu(labels,26,5,68)
    if kind=='menugroup':self.l(29,29,91,29,GREY)
  elif kind in ('input','field','textarea','inputgroup','search','otp','floatlabel','inline','editor','signature','mic','compose','login','form','wizard','validation','textselect','magnifier','highlight'):
   if kind in ('input','field','search','inputgroup','inline','floatlabel','validation'):
    t=p or ('Search' if kind=='search' else 'Name')
    if kind=='floatlabel':self.text(23,9,'Label',7,MID);self.field('Value',18,18,84,22)
    elif kind=='validation':self.field('Invalid',18,8,84,21);self.text(20,33,'Check this value',7,INK);self.l(20,29,100,29,INK,1.2)
    elif kind=='inline':self.text(20,25,'Editable text',9);self.icon(94,29,'menu',8)
    else:
     self.field(t,14,17,92,24,kind)
     if kind=='search':self.icon(95,29,'search',9,MID)
     if kind=='inputgroup':self.l(86,17,86,41,GREY);self.icon(96,29,'x' if p=='clear' else 'plus',8)
   elif kind=='otp':
    for i,v in enumerate(['1','2','3','4','5','6']):self.r(8+i*18,16,15,26,WHITE,GREY,3);self.text(15.5+i*18,26,'*' if p=='pin' else v,10,INK,True,True)
   elif kind in ('signature','textselect','magnifier','highlight'):
    self.r(10,9,100,39,WHITE,GREY,3)
    if kind=='signature':self.path([(17,39),(26,20),(35,35),(45,16),(50,32),(64,24),(68,35),(82,21),(102,30)],INK,1.3);self.l(17,42,103,42,GREY)
    elif kind=='magnifier':self.bars(18,20,81,3,8);self.circ(61,22,15,WHITE,INK);self.text(61,18,'Text',10,INK,True,True)
    else:self.r(21,19,49,12,GREY);self.text(24,22,'Selected text',8);self.bars(19,36,85,1);self.circ(21,33,2.3,INK);self.circ(70,33,2.3,INK)
   elif kind=='mic':
    self.r(19,17,82,24,WHITE,GREY,4);self.r(54,20,12,13,INK,None,6);self.arc(60,28,10,0,180,INK,1.2);self.l(60,38,60,42,INK)
   elif kind=='compose':
    self.r(10,10,100,39,WHITE,GREY,5);self.text(17,17,'Write a message',8,MID);self.icon(20,39,'plus',8);self.circ(97,39,8,INK);self.icon(97,39,'up',8,WHITE)
   elif kind in ('form','login','wizard'):
    self.frame(24,4,72,50,False)
    if kind=='wizard':
     for i in range(3):self.circ(48+i*12,10,2,INK if i==0 else GREY)
    for i,v in enumerate(['Name','Email'] if not p else [p[:10].title(),'Value']):self.r(32,14+i*13,56,10,WHITE,GREY,2);self.text(36,16+i*13,v,6,MID)
    self.button('Next' if kind=='wizard' else 'Save','button',57,42,31,8)
   else:
    self.r(11,7,98,44,WHITE,GREY,3)
    if kind=='editor':self.r(12,8,96,10,PALE);self.text(16,10,'B     I     U    =',7,INK,True)
    self.bars(17,21,78,3,7)
    if p=='counter':self.text(91,44,'24/80',6,MID,False,True)
  elif kind in ('checkrow','radiorow','radiolist','checklist','list','groupedlist','row','rank','files','settings','conversation','transfer','tree','layers','kv','detail','profile','notices','feed','thread','reply'):
   if kind in ('checkrow','radiorow'):
    if kind=='checkrow':self.checkbox(21,24,p!='Off',p=='Mixed')
    else:self.radio(26,29,True)
    self.text(39,25,p if p else 'Option',8)
   elif kind in ('radiolist','checklist'):
    labels={'theme':['System','Light','Dark'],'payment':['Card','Cash','Other'],'quiz':['Answer A','Answer B','Answer C'],'repeat':['Mon','Wed','Fri'],'permission':['Read','Write','Share'],'shipping':['Standard','Express','Pickup']}.get(p,['Option A','Option B','Option C'])
    for i,t in enumerate(labels):
     yy=12+i*15
     if kind=='radiolist':self.radio(24,yy+4,i==0)
     else:self.checkbox(19,yy-1,i!=2)
     self.text(37,yy,t,8)
   elif kind=='transfer':
    self.list(8,8,40,42);self.list(72,8,40,42);self.arrow(50,24,69,24);self.arrow(69,34,50,34)
   elif kind in ('tree','layers'):
    for j,(xx,yy) in enumerate([(17,7),(29,19),(41,31),(29,43)]):
     if j:self.l(xx-6,yy-6,xx-6,yy+4,GREY);self.l(xx-6,yy+4,xx,yy+4,GREY)
     self.icon(xx+4,yy+4,'folder' if p in ('folder','layer') or kind=='layers' else 'file',7);self.r(xx+11,yy+2,46-j*6,4,GREY,None,1)
   elif kind=='kv':
    self.r(13,7,94,44,WHITE,GREY,2)
    for i in range(3):self.bars(19,15+i*12,33,1);self.r(68,14+i*12,30,5,PALE if p else GREY,None,1)
   elif kind=='row':
    self.r(10,17,100,24,WHITE,GREY,4);self.text(18,26,p or 'Item',8);self.chevron(101,29)
   elif kind=='rank':
    for i in range(3):self.text(16,11+i*15,str(i+1),9,INK,True);self.bars(30,14+i*15,55-i*8,1);self.text(99,11+i*15,str(90-i*10),8,MID,False,True)
   elif kind in ('profile','detail'):
    self.r(12,7,96,44,WHITE,GREY,4);self.circ(31,25,12,PALE);self.icon(31,25,'person',11,MID);self.bars(49,17,53,3,8);self.button('View','outline',68,37,31,10)
   elif kind in ('thread','reply'):
    self.r(11,7,98,17,WHITE,GREY,3);self.bars(17,13,60,1);self.l(22,24,22,42,GREY);self.l(22,42,34,42,GREY);self.r(34,32,75,18,WHITE,GREY,3);self.bars(40,39,55,1)
   else:
    labels={'recent':['Search A','Search B','Search C'],'queue':['Waiting','Running','Done'],'music':['Track 1','Track 2','Track 3'],'settings':['General','Display','Theme'],'devices':['Device A','Device B','Device C'],'log':['INFO','WARN','DONE'],'sessions':['Mac','Phone','Tablet'],'orders':['Order A','Order B','Order C'],'booking':['18:00','19:00','20:00'],'lesson':['Lesson 1','Lesson 2','Lesson 3']}.get(p)
    if kind=='files':p='files'
    if kind=='settings':p='settings'
    if kind=='conversation':p='conversation'
    if kind=='notices':labels=['Notification','Update','Message']
    if kind=='feed':labels=['New post','Update','Article']
    self.list(kind=p,labels=labels)
  elif kind in ('switch','slider','vslider','counter','spin','dial','wheel','scrub','gradient','curve','xy','color','swatches','rating','emoji','iconpicker','keys','keyboard','keypad','equalizer','level','joystick','dpad'):
   if kind=='switch':self.r(40,18,40,22,INK,None,11);self.circ(68,29,9,WHITE)
   elif kind in ('slider','scrub','gradient','vslider'):
    if kind=='vslider':self.l(60,7,60,51,GREY,4);self.l(60,26,60,51,INK,4);self.circ(60,26,6,WHITE,INK)
    elif kind=='gradient':
     for i in range(12):self.r(12+i*8,20,8,18,['#eeeeee','#dddddd','#cccccc','#bbbbbb','#aaaaaa','#999999','#888888','#777777','#666666','#555555','#444444','#333333'][i])
     for xx in [14,56,106]:self.poly([(xx,38),(xx-4,45),(xx+4,45)],INK,None)
    else:
     self.l(15,29,105,29,GREY,4);self.l(15 if p!='range' else 35,29,71,29,INK,4);self.circ(71,29,5,WHITE,INK)
     if p=='range':self.circ(35,29,5,WHITE,INK)
     if p=='discrete':
      for i in range(6):self.circ(15+i*18,29,1.2,INK)
     if kind=='scrub':self.text(16,40,'0:00',6,MID);self.text(86,40,'3:40',6,MID)
     if p and p not in ('range','discrete') and kind=='slider':self.text(60,10,p.title()[:15],7,MID,False,True)
   elif kind in ('counter','spin'):
    self.r(24,17,72,24,WHITE,GREY,4);self.text(60,24,'2' if p=='2' else '12',10,INK,True,True)
    if kind=='counter':self.l(45,17,45,41,GREY);self.l(75,17,75,41,GREY);self.text(34,25,'-',9);self.text(84,25,'+',9)
    else:self.l(82,17,82,41,GREY);self.chevron(89,25,'down');self.chevron(89,35,'down')
   elif kind in ('dial','joystick'):
    self.circ(60,29,22,PALE,GREY);self.circ(60 if kind=='dial' else 68,29 if kind=='dial' else 22,13,WHITE,INK);self.l(60,29,70,19,INK,2)
    if p:self.text(60,46,p[:8],7,MID,False,True)
   elif kind=='wheel':
    self.r(34,5,52,48,WHITE,GREY,5)
    for i,t in enumerate(['08','09','10']):self.text(60,12+i*14,t,10,INK if i==1 else GREY,False,True)
    self.r(35,23,50,15,None,INK,3)
   elif kind=='curve':
    self.r(14,6,92,46,WHITE,GREY);self.l(20,46,100,46,GREY);self.l(20,12,20,46,GREY)
    pts=[(20,43),(34,41),(45,34),(60,19),(75,13),(92,10)] if p!='spring' else [(20,43),(33,35),(44,10),(55,21),(67,14),(80,17),(100,15)]
    self.path(pts,INK,1.5)
    for xx,yy in [pts[0],pts[3],pts[-1]]:self.circ(xx,yy,2,WHITE,INK)
   elif kind=='xy':
    self.r(37,6,46,46,WHITE,INK);self.l(60,6,60,52,GREY);self.l(37,29,83,29,GREY);self.circ(70,19,4,INK)
   elif kind in ('color','swatches'):
    if kind=='color':
     for i in range(7):
      for j in range(4):self.r(18+i*9,9+j*10,9,10,[WHITE,PALE,GREY,MID,INK][min(4,(i+j)//2)])
     self.r(88,9,8,40,PALE,GREY);self.circ(58,29,4,None,WHITE)
    else:
     for i,co in enumerate([WHITE,PALE,GREY,MID,INK]):self.r(11+i*20,18,17,22,co,GREY,3)
     self.check(99,29,WHITE)
   elif kind=='rating':
    for i in range(5):
     x=16+i*22;y=29;pts=[(x+(8 if j%2==0 else 3.5)*cos((j*36-90)*pi/180),y+(8 if j%2==0 else 3.5)*sin((j*36-90)*pi/180)) for j in range(10)];self.poly(pts,INK if i<3 else WHITE,INK)
   elif kind in ('emoji','iconpicker'):
    for j in range(2):
     for i in range(4):
      xx=22+i*25;yy=16+j*25
      if kind=='iconpicker':self.icon(xx,yy,['plus','search','copy','file','heart','menu','back','share'][j*4+i],10)
      else:self.circ(xx,yy,8,WHITE,MID);self.circ(xx-2.5,yy-2,1,INK);self.circ(xx+2.5,yy-2,1,INK);self.arc(xx,yy,4,20,155,INK,1)
   elif kind=='keys':
    for i,t in enumerate(['Ctrl','Shift','K'] if p!='game' else ['A','B','X']):self.r(13+i*34,18,30,23,WHITE,GREY,3);self.text(28+i*34,25,t,8,INK,True,True)
   elif kind in ('keyboard','keypad'):
    cols=9 if kind=='keyboard' else 3;rows=3 if kind=='keyboard' else 4;ww=100/cols;hh=44/rows
    for j in range(rows):
     for i in range(cols):
      self.r(10+i*ww,7+j*hh,ww-2,hh-2,WHITE,GREY,2);self.text(10+i*ww+(ww-2)/2,7+j*hh+3,chr(65+(j*cols+i)%26) if kind=='keyboard' else str((j*cols+i+1)%10),6,INK,False,True)
   elif kind in ('equalizer','level'):
    for i in range(5):
     xx=24+i*18;yy=13+(i*7)%25
     if kind=='equalizer':self.l(xx,7,xx,51,GREY,2);self.r(xx-4,yy,8,8,INK,None,1)
     else:self.r(xx,7,9,44,PALE,None,1);self.r(xx,yy,9,51-yy,INK,None,1)
   elif kind=='dpad':
    self.r(48,7,24,44,PALE,GREY,4);self.r(38,18,44,24,PALE,GREY,4);self.circ(60,29,7,INK)
  elif kind in ('calendar','datetime','clock','timer','worldclock','schedule','slots'):
   if kind in ('calendar','datetime'):
    self.r(20,4,80,50,WHITE,GREY,3);self.text(60,8,'DEC 2026' if p!='year' else '2026',7,INK,True,True)
    cols=4 if p in ('month','year') else 7
    for j in range(4):
     for i in range(cols):
      xx=24+i*72/cols; yy=19+j*8
      if (p=='range' and 8<=j*cols+i<=13) or (p=='week' and j==1) or (j==2 and i==3):self.r(xx-1,yy-1,72/cols-1,8,GREY if p in ('range','week') else INK,None,2)
      self.text(xx+72/cols/2-1,yy+1,str(j*cols+i+1),5.5,WHITE if j==2 and i==3 else INK,False,True)
   elif kind=='clock':
    self.circ(60,29,23,WHITE,GREY)
    for i in range(12):a=i*pi/6;self.circ(60+19*sin(a),29-19*cos(a),1.2,MID)
    self.l(60,29,68,17,INK,1.7);self.l(60,29,47,21,INK,1.3);self.circ(60,29,2,INK)
   elif kind=='timer':
    self.text(60,15,p or '00:42',20,INK,True,True);self.r(40,40,40,11,WHITE,GREY,4);self.text(60,42,'Start',7,INK,False,True)
   elif kind=='worldclock':
    for i,(t,v) in enumerate([('Tokyo','15:30'),('London','06:30'),('NY','01:30')]):self.text(16,8+i*15,t,8);self.text(100,8+i*15,v,8,INK,True,True);self.l(15,20+i*15,105,20+i*15,GREY)
   elif kind=='slots':
    for i in range(6):self.r(15+i%3*31,11+i//3*21,28,18,INK if i==1 else WHITE,GREY,3);self.text(29+i%3*31,17+i//3*21,str(10+i)+':00',7,WHITE if i==1 else INK,False,True)
   else:
    self.table(12,6,96,46,5,5)
    for x,y,w,h in [(32,17,16,15),(71,26,18,18),(50,35,17,9)]:self.r(x,y,w,h,MID,None,2)
  elif kind in ('card','panel','surface','widget','fieldset','accordion','carousel','masonry','bento','grid','stack','space','divider','splitter','scroll','scrollbar','aspect','cards','gallery','inventory','home','controls','dock','appicon','island','theme','radius','morph','glass','contrast','disabled','empty','type','skeleton'):
   if kind in ('card','panel','surface','widget','fieldset'):
    if p=='elevated':self.r(25,10,74,41,GREY,None,4)
    self.r(22,7,76,44,PALE if p=='filled' else WHITE,GREY,4)
    if kind=='surface':self.r(30,17,60,24,PALE,None,3)
    elif kind=='fieldset':self.text(30,5,'Group',7,INK);self.field('Value',30,17,60,15);self.checkbox(32,37)
    elif kind=='widget':self.text(30,15,'24',17,INK,True);self.bars(30,39,52,1)
    else:self.bars(30,15,58,3,8);self.r(30,40,35,6,MID,None,2)
   elif kind=='accordion':
    self.r(17,5,86,48,WHITE,GREY,3)
    if p in ('open','disclosure','summary'):
     self.text(23,9,'Section',7,INK,True);self.chevron(96,13,'down');self.bars(24,20,65,2,7);self.l(19,38,101,38,GREY);self.text(23,42,'More',7,MID)
    else:
     for i in range(3):self.text(23,10+i*15,'Section '+str(i+1),7);self.chevron(96,14+i*15,'down');self.l(20,21+i*15,100,21+i*15,GREY)
   elif kind=='carousel':
    self.picture(9,10,29,34);self.picture(42,6,36,42);self.picture(82,10,29,34)
    for i in range(3):self.circ(50+i*10,53,1.6,INK if i==1 else GREY)
   elif kind in ('grid','cards','gallery','inventory','home','controls','masonry','bento'):
    if kind=='bento':
     for q in [(11,6,42,46),(56,6,53,20),(56,29,24,23),(83,29,26,23)]:self.r(*q,WHITE,GREY,2)
    elif kind=='masonry':
     for i in range(3):
      hh=[19,30,23][i];self.picture(11+i*33,5,30,hh);self.picture(11+i*33,hh+8,30,45-hh)
    else:
     cols=5 if kind=='inventory' and p=='bar' else 4 if kind in ('inventory','home','controls') else 3
     rows=1 if kind=='inventory' and p in ('bar','one') else 2
     if p=='one':cols=1
     ww=min(29,(102-(cols-1)*4)/cols);hh=21 if rows==2 else 27;sx=(120-(ww+4)*cols+4)/2;sy=(58-(hh+4)*rows+4)/2
     for j in range(rows):
      for i in range(cols):
       xx=sx+i*(ww+4);yy=sy+j*(hh+4)
       if kind=='gallery':self.picture(xx,yy,ww,hh)
       elif kind=='cards':
        self.r(xx,yy,ww,hh,WHITE,INK if p=='select' and i==0 and j==0 else GREY,2);self.bars(xx+3,yy+6,ww-6,2,6)
       else:
        self.r(xx,yy,ww,hh,PALE if (i+j)%2 else WHITE,GREY,4)
        if kind in ('home','controls','inventory'):self.icon(xx+ww/2,yy+hh/2,['plus','file','heart','menu'][i%4],8,MID)
   elif kind in ('stack','space','divider'):
    if kind=='divider':
     self.bars(16,10,88,2,7);self.l(15,29,105,29,INK);self.bars(16,35,88,2,7)
     if p=='vertical':self.l(60,8,60,50,INK)
    else:
     for i in range(3):self.r(22,7+i*16,76,12,WHITE,GREY,2)
     if kind=='space':self.arrow(105,18,105,34)
   elif kind in ('splitter','scroll','scrollbar','aspect'):
    self.frame()
    if kind=='splitter':self.l(58,14,58,52,INK,1.5);self.r(56,25,4,14,GREY,None,1);self.bars(20,21,31,3,8);self.bars(66,21,32,3,8)
    elif kind=='aspect':self.r(25,17,70,31,None,INK,1);self.text(60,28,'16:9',9,INK,True,True)
    else:
     self.bars(19,18,73,5,7);self.r(101,15,3,35,PALE,None,1);self.r(101,20,3,13,MID,None,1)
   elif kind=='dock':
    self.r(12,17,96,24,PALE,GREY,10)
    for i,k in enumerate(['file','menu','heart','search','folder']):self.icon(23+i*18,29,k,10)
   elif kind=='appicon':self.r(42,11,36,36,INK,None,9);self.icon(60,29,'plus',19,WHITE)
   elif kind=='island':
    self.frame(29,3,62,52,False);self.r(43,7,34,8,INK,None,4);self.bars(37,24,46,3,7)
   elif kind=='theme':
    self.r(19,8,82,42,INK if p=='dark' else WHITE,GREY,3);self.r(22,12,76,6,MID if p=='dark' else PALE);self.r(27,25,30,16,PALE if p=='dark' else GREY,None,3);self.r(62,25,30,16,MID,None,3)
   elif kind=='radius':
    for i,r in enumerate([0,5,11]):self.r(11+i*34,17,30,25,WHITE,INK,r)
   elif kind=='morph':
    self.r(12,18,25,25,WHITE,INK,2);self.arrow(42,30,68,30);self.circ(88,30,14,PALE,INK)
   elif kind=='glass':
    for i in range(6):self.r(14+i*14,6,8,46,[PALE,GREY,MID][i%3])
    self.r(30,15,60,28,'#eeeeee',MID,14);self.r(33,18,54,22,WHITE,GREY,11)
   elif kind=='contrast':
    self.r(15,9,43,40,INK);self.text(36.5,21,'Aa',18,WHITE,True,True);self.r(62,9,43,40,WHITE,INK);self.text(83.5,21,'Aa',18,INK,True,True)
   elif kind=='disabled':self.r(29,18,62,22,PALE,None,4);self.text(60,25,'Disabled',8,GREY,False,True)
   elif kind=='empty':
    self.r(22,5,76,48,WHITE,GREY,4);self.icon(60,22,'search' if p=='search' else 'folder',14,MID);self.text(60,36,'No results' if p=='search' else 'No items',8,MID,False,True)
   elif kind=='type':
    if p=='weight':self.text(13,17,'Aa',20,MID);self.text(67,17,'Aa',20,INK,True)
    else:self.text(14,6,'Aa',19,INK,True);self.text(14,27,'Heading',10,INK,True);self.text(14,40,'Body text',8,MID)
   else:
    self.r(11,7,98,44,WHITE,GREY,4);self.circ(25,20,8,PALE);self.r(39,13,58,6,PALE,None,2);self.r(39,24,42,5,PALE,None,2);self.r(19,36,82,5,PALE,None,2)
  elif kind in ('dialog','fullscreen','floating','popover','tooltip','hover','lightbox','scrim','blur','pip','spotlight','coach','hotspot','bottom','filepicker','dropzone','login','lock'):
   if kind=='bottom':
    self.frame(36,3,48,52,False);self.r(37,4,46,50,GREY);self.r(37,27,46,27,WHITE,GREY,5);self.l(53,30,67,30,MID,2);self.bars(43,36,35,2,6)
   elif kind=='tooltip':
    self.r(35,34,50,15,WHITE,GREY,3);self.r(24,7,72,19,INK,None,3);self.poly([(56,26),(64,26),(60,31)],INK,None);self.text(60,13,'More info',7,WHITE,False,True)
   elif kind in ('popover','hover','coach'):
    self.frame();self.r(17,20,30,15,WHITE,GREY,3);self.r(47,15,55,31,WHITE,GREY,4);self.poly([(47,24),(42,27),(47,30)],WHITE,GREY);self.bars(52,22,43,2,7)
   elif kind=='dropzone':
    self.r(17,8,86,42,WHITE,GREY,4)
    for a,b,X,Y in [(17,8,103,8),(17,50,103,50),(17,8,17,50),(103,8,103,50)]:self.l(a,b,X,Y,MID,1,True)
    self.icon(60,22,'up',12);self.text(60,36,'Drop file',8,MID,False,True)
   elif kind in ('fullscreen','lock'):
    self.frame(36,2,48,54,False)
    if p=='loading':self.arc(60,27,9,0,270,INK,2)
    elif kind=='lock':self.icon(60,17,'lock',12);self.text(60,30,'15:30',10,INK,True,True)
    elif p=='splash':self.r(50,18,20,20,INK,None,5)
    else:self.bars(42,12,36,3,8);self.r(44,39,30,8,INK,None,3)
   elif kind in ('spotlight','hotspot','scrim','blur','pip','lightbox'):
    self.frame();self.r(13,14,94,38,GREY if kind in ('scrim','spotlight','lightbox') else PALE)
    if kind=='spotlight':self.r(40,22,42,21,WHITE,None,3)
    elif kind=='hotspot':self.picture(20,18,80,30);self.circ(66,28,7,WHITE,INK);self.circ(66,28,3,INK)
    elif kind=='pip':self.bars(19,19,64,3,6);self.picture(66,30,37,21)
    elif kind=='lightbox':self.picture(36,17,48,33)
    elif kind=='blur':
     self.bars(21,20,73,4,7);self.r(35,23,50,22,'#eeeeee',GREY,4)
    else:self.r(34,19,52,28,WHITE,GREY,4);self.bars(41,25,38,2,7)
   else:
    self.frame();self.bars(20,19,76,4,7);self.r(13,14,94,38,GREY if kind!='floating' else PALE)
    self.r(30,10,60,40,WHITE,GREY,4);self.text(60,15,'Confirm' if p in ('confirm','alert','approval') else 'Select' if kind=='filepicker' else 'Dialog',8,INK,True,True);self.bars(38,28,46,1);self.r(63,37,18,8,INK,None,2)
  elif kind in ('alert','banner','toast','snack','notice','badge','status','signal','progress','ring','spinner','refresh','stat','success','battery','rings'):
   if kind in ('alert','banner','toast','snack','notice'):
    y=10 if kind=='banner' else 33 if kind=='snack' else 8 if kind=='toast' else 17
    self.r(12,y,96,22,INK if kind=='snack' else WHITE,GREY,4);self.circ(24,y+11,5,WHITE,INK);self.text(24,y+7,'!' if p in ('warning','error') else 'i',8,INK,True,True)
    self.text(36,y+8,'Undo' if p=='undo' else 'Complete' if p=='success' else 'Notice',8,WHITE if kind=='snack' else INK);self.icon(99,y+11,'x',7,MID)
   elif kind=='badge':self.r(27,19,66,20,PALE,None,10);self.text(60,25,p or 'New',9,INK,True,True)
   elif kind=='status':self.circ(22,29,4,INK);self.text(33,25,p or 'Online',9)
   elif kind=='signal':
    for i in range(4):self.r(30+i*15,42-(i+1)*8,9,(i+1)*8,INK if i<3 else GREY,None,1)
   elif kind=='progress':
    self.r(15,25,90,8,PALE,None,4)
    if p=='buffer':self.r(15,25,72,8,GREY,None,4)
    xx=35 if p=='indeterminate' else 15;self.r(xx,25,40 if p=='indeterminate' else 54,8,INK,None,4)
    if p and p not in ('indeterminate','buffer'):self.text(16,13,p.upper()[:16],7,MID)
   elif kind in ('ring','spinner','rings','refresh'):
    if kind=='rings':
     for i,r in enumerate([22,16,10]):self.arc(60,29,r,0,360,PALE,3);self.arc(60,29,r,-90,150-i*35,INK,3)
    elif kind in ('spinner','refresh'):self.arc(60,29,15,0,360,PALE,3);self.arc(60,29,15,-90,175,INK,3)
    else:self.arc(60,29,20,0,360,PALE,4);self.arc(60,29,20,-90,180,INK,4);self.text(60,25,'75%',10,INK,True,True)
   elif kind=='stat':self.text(60,17,p if p and len(p)<12 else '1,280',18,INK,True,True);self.l(36,40,84,40,GREY)
   elif kind=='success':self.circ(60,21,13,INK);self.check(60,21);self.text(60,39,'Complete',8,INK,False,True)
   elif kind=='battery':self.r(28,17,59,24,WHITE,INK,4);self.r(89,24,4,10,INK);self.r(32,21,35,16,INK,None,1)
  elif kind in ('table','sheet','timeline','kanban','gantt','tracks','poll','legend','worldclock','file','filecard','doc','receipt','ticket','wallet','barcode','qr','cart','cartitem','product','upload'):
   if kind in ('table','sheet'):self.table(mode=p or ('grid' if kind=='sheet' else ''))
   elif kind=='timeline':
    self.l(26,8,26,50,GREY,1.5)
    for i in range(4):self.circ(26,10+i*12,3,INK if i==0 else WHITE,INK);self.bars(37,9+i*12,61,1)
   elif kind=='kanban':
    for i in range(3):
     xx=11+i*33;self.r(xx,7,30,44,PALE,None,3);self.text(xx+4,10,['To do','Doing','Done'][i],6)
     for j in range(2 if i!=1 else 3):self.r(xx+3,20+j*10,24,8,WHITE,GREY,1)
   elif kind in ('gantt','tracks'):
    self.frame();self.l(37,14,37,52,GREY)
    for i in range(3):self.bars(17,19+i*12,15,1);self.l(37,26+i*12,106,26+i*12,GREY)
    for i,(x,y,w) in enumerate([(40,17,42),(53,29,35),(68,41,35)]):self.r(x,y,w,8,[MID,GREY,INK][i],None,2)
    if kind=='tracks':self.l(62,14,62,52,INK,1.2)
   elif kind=='poll':
    for i,(label,v) in enumerate([('A',70),('B',43),('C',23)]):self.text(12,8+i*15,label,8);self.r(27,7+i*15,v,11,INK if i==0 else GREY,None,2)
   elif kind=='legend':
    for i,t in enumerate(['Series A','Series B','Series C']):self.r(25,9+i*15,10,10,[INK,MID,GREY][i]);self.text(43,11+i*15,t,8)
   elif kind in ('file','filecard','doc','receipt','ticket','wallet','cartitem','product','cart','upload'):
    if kind=='file':self.icon(60,28,'file',26)
    elif kind=='filecard':
     self.r(15,12,90,34,WHITE,GREY,4);self.icon(29,29,'file',13);self.text(43,20,'File.pdf',8,INK,True);self.text(43,33,'24 KB',7,MID)
    elif kind in ('doc','receipt'):
     self.r(36,3,48,52,WHITE,GREY,2);self.text(60,9,'PDF' if kind=='doc' else 'Receipt',8,INK,True,True);self.bars(42,20,36,4,6);self.l(42,45,78,45,GREY)
    elif kind=='ticket':
     self.r(13,9,94,40,WHITE,GREY,4);self.l(83,11,83,47,MID,1,True);self.bars(21,17,53,3,7);self.r(91,18,9,22,INK)
    elif kind=='wallet':
     for i in range(3):self.r(21+i*7,7+i*9,66,28,[PALE,GREY,INK][i],None,4)
     self.text(36,33,'Card',9,WHITE)
    elif kind=='product':
     self.r(24,4,72,50,WHITE,GREY,3);self.picture(28,8,64,24);self.text(29,37,'Product',8,INK,True);self.text(29,47,'1200',7,MID)
    elif kind=='cartitem':
     self.r(12,11,96,36,WHITE,GREY,4);self.picture(17,16,24,24);self.text(47,18,'Product',8);self.text(47,31,'Qty 2',7,MID)
    elif kind=='cart':
     self.list(12,5,96,35,labels=['Product A','Product B','Total']);self.button('Checkout','button',40,42,64,12)
    else:self.icon(60,19,'up',13);self.button('Upload','outline',33,34,54,16)
   elif kind=='barcode':
    xx=19
    for i in range(31):
     w=1+(i*7)%3*.5;self.r(xx,11,w,32,INK);xx+=w+1
    self.text(60,47,'123 456 789',7,INK,False,True)
   else:
    # diagram only, not an encoded QR symbol
    for i in range(13):
     for j in range(13):
      if (i*7+j*11+i*j)%5<2:self.r(33+i*4,3+j*4,4,4,INK)
    for xx,yy in [(33,3),(69,3),(33,39)]:self.r(xx,yy,16,16,INK);self.r(xx+3,yy+3,10,10,WHITE);self.r(xx+6,yy+6,4,4,INK)
  elif kind in ('image','video','audio','media','wave','lyrics','imagecompare','sphere','record','bubble','chat','map','compass','routearrow','floor','canvas','viewport','hud','dashboard','gizmo','bounds','crop','ruler','guides','keyframe','minimap','align','pianoroll','sequencer'):
   if kind=='image':self.picture(24,6,72,46)
   elif kind=='video':
    self.picture(17,5,86,46);self.circ(60,24,11,WHITE);self.icon(60,24,'play',10);self.r(17,42,86,9,INK);self.l(23,46,95,46,WHITE)
    if p=='subtitle':self.r(38,34,44,6,INK);self.text(60,34,'Caption',6,WHITE,False,True)
   elif kind in ('audio','media'):
    self.r(9,11,102,36,WHITE,GREY,4)
    if kind=='audio':self.r(13,15,25,25,PALE,None,3);self.icon(25,27,'play',10);self.bars(43,17,62,1);self.l(44,37,100,37,GREY,2);self.circ(66,37,3,INK)
    else:
     for i,k in enumerate(['back','play','plus','x']):self.icon(24+i*24,29,k,11)
   elif kind=='wave':
    for i in range(43):
     v=3+abs(sin(i*.61)*sin(i*.23+.4))*33;self.l(10+i*2.35,29-v/2,10+i*2.35,29+v/2,INK,1.1)
    if p=='ecg':self.path([(10,29),(25,29),(32,21),(39,32),(46,29),(51,10),(55,47),(60,29),(75,29),(81,21),(89,31),(100,29)],INK,1.5)
   elif kind=='lyrics':
    self.text(60,12,'Line of lyrics',8,MID,False,True);self.text(60,25,'Current line',11,INK,True,True);self.text(60,42,'Next line',8,MID,False,True)
   elif kind=='imagecompare':
    self.picture(9,7,102,44);self.r(61,7,50,44,WHITE,None);self.picture(62,7,49,44);self.l(61,6,61,52,INK,1.5);self.circ(61,29,6,WHITE,INK)
   elif kind=='sphere':
    self.circ(60,29,23,PALE,MID);self.arc(60,29,18,90,270,MID,1);self.arc(60,29,18,-90,90,MID,1);self.l(38,29,82,29,MID);self.arc(60,29,12,0,360,GREY,1)
   elif kind=='record':self.circ(60,29,17,WHITE,INK);self.circ(60,29,9,INK)
   elif kind in ('bubble','chat'):
    self.r(17,9,62,16,PALE,None,6);self.bars(23,15,48,1)
    self.r(42,32,62,16,INK if kind=='chat' else WHITE,GREY,6);self.l(50,40,93,40,WHITE if kind=='chat' else MID,2)
   elif kind in ('map','floor'):
    self.r(10,4,100,50,WHITE,GREY,3)
    if kind=='map':
     for pts in [[(12,21),(43,12),(70,22),(108,12)],[(12,43),(39,31),(70,41),(108,32)],[(28,5),(34,53)],[(77,5),(66,53)]]:self.path(pts,GREY,3)
     if p=='route':self.path([(16,45),(39,31),(43,12),(70,22),(99,14)],INK,2);self.circ(16,45,3,INK);self.circ(99,14,3,INK)
     elif p=='scale':self.l(20,47,49,47,INK,2);self.text(22,38,'500 m',6)
     elif p=='zone':self.poly([(30,16),(71,11),(88,36),(51,48),(28,33)],PALE,INK)
     elif p=='popup':self.r(44,7,52,20,WHITE,GREY,3);self.text(49,13,'Place',7);self.poly([(60,27),(67,35),(73,27)],WHITE,GREY)
     elif p=='cluster':
      for i,(xx,yy) in enumerate([(30,21),(51,38),(82,25)]):self.circ(xx,yy,9,INK);self.text(xx,yy-3,str(i+2),8,WHITE,True,True)
     else:self.circ(65,22,7,INK);self.poly([(60,25),(65,36),(70,25)],INK,None);self.circ(65,22,2.4,WHITE)
    else:
     for x,y,w,h in [(15,9,35,18),(55,9,49,18),(15,31,30,18),(50,31,54,18)]:self.r(x,y,w,h,PALE,MID)
     if p=='route':self.path([(20,17),(52,17),(52,29),(97,29),(97,44)],INK,2)
     if p=='tables':
      for x,y in [(25,18),(69,18),(30,40),(76,40)]:self.r(x-6,y-5,12,10,WHITE,INK,2)
   elif kind=='compass':self.circ(60,29,21,WHITE,GREY);self.poly([(60,11),(53,32),(60,29),(67,32)],INK,None);self.text(60,4,'N',7,INK,True,True)
   elif kind=='routearrow':self.path([(35,47),(35,19),(80,19)],INK,5);self.arrow(68,19,86,19);self.text(60,48,'200 m',7,INK,False,True)
   elif kind in ('canvas','viewport','bounds','crop','ruler','guides','minimap','align','gizmo'):
    self.frame()
    if kind=='ruler':
     for i in range(12):self.l(16+i*8,14,16+i*8,22 if i%2==0 else 19,MID)
     self.r(37,26,43,20,PALE,None,2)
    elif kind in ('guides','align'):
     for i in range(3):self.r(26+i*27,22,14,20,PALE,GREY,1)
     self.l(19,21,103,21,INK,1,True);self.l(60,15,60,50,INK,1,True)
    elif kind in ('gizmo','viewport'):
     self.poly([(36,22),(61,11),(84,22),(61,35)],PALE,MID);self.poly([(36,22),(61,35),(61,50),(36,37)],GREY,MID);self.poly([(61,35),(84,22),(84,37),(61,50)],WHITE,MID)
     if kind=='gizmo':self.arrow(61,35,61,9);self.arrow(61,35,92,44);self.arrow(61,35,29,44)
    elif kind=='minimap':
     self.r(20,19,80,27,PALE,None);self.r(45,23,28,17,None,INK,1);self.r(23,22,16,7,GREY)
    else:
     self.picture(27,16,66,31);self.r(32,14,56,36,None,INK)
     for x,y in [(32,14),(88,14),(32,50),(88,50)]:self.r(x-2,y-2,4,4,WHITE,INK)
     if p=='rotate':self.l(60,14,60,9,INK);self.circ(60,8,2,WHITE,INK)
     if kind=='crop':self.l(50,14,50,50,GREY);self.l(70,14,70,50,GREY)
   elif kind=='keyframe':
    self.l(12,29,108,29,GREY)
    for xx in [25,57,91]:self.poly([(xx,23),(xx+6,29),(xx,35),(xx-6,29)],INK if xx==57 else GREY,None)
   elif kind in ('pianoroll','sequencer'):
    self.table(11,5,98,48,10,6)
    for i,(xx,yy,ww) in enumerate([(22,14,25),(49,22,17),(69,30,26),(40,40,18)]):self.r(xx,yy,ww if kind=='pianoroll' else 8,6,INK,None,1)
   else:
    self.frame();self.arc(35,31,13,180,360,INK,3);self.arc(81,31,13,180,360,MID,3);self.l(35,31,40,21,INK,1.5);self.l(81,31,73,23,INK,1.5);self.text(35,33,'60',9,INK,True,True);self.text(81,33,'24',9,INK,True,True)
  elif kind in ('code','diff','terminal','handle','drag','swipe','pinch','tap','haptic','cursor','focus','crosshair','biometric','statusbar'):
   if kind in ('code','terminal','diff'):
    self.r(10,5,100,48,INK if kind=='terminal' else WHITE,GREY,3)
    col=WHITE if kind=='terminal' else INK
    if kind=='diff':self.r(12,8,96,15,PALE);self.r(12,26,96,15,GREY);self.text(18,12,'- old value',8);self.text(18,30,'+ new value',8)
    else:
     lines=['> run','Output ready','> _'] if kind=='terminal' else ['1  const x = 1;','2  function run() {','3    return x;','4  }']
     for j,t in enumerate(lines):self.text(17,10+j*10,t,7,col)
     if p=='break':self.circ(13,23,2.4,INK)
   elif kind=='handle':
    for i in range(2):
     for j in range(3):self.circ(55+i*10,18+j*10,2.5,MID)
   elif kind=='drag':
    self.r(12,17,30,24,WHITE,GREY,3);self.r(77,14,33,30,None,GREY,3);self.arrow(44,29,73,29);self.icon(26,28,'file',10)
   elif kind=='swipe':
    self.r(12,15,96,28,PALE,None,3);self.r(41,15,67,28,WHITE,GREY,3);self.icon(27,29,'x',10);self.arrow(85,8,45,8)
   elif kind in ('pinch','tap','haptic','cursor','focus','crosshair','biometric'):
    if kind=='focus':self.r(24,12,72,34,None,INK,6);self.r(28,16,64,26,WHITE,GREY,4);self.text(60,26,'Focused',8,INK,False,True)
    elif kind=='crosshair':self.circ(60,29,18,None,GREY);self.l(60,4,60,54,INK);self.l(35,29,85,29,INK)
    elif kind=='cursor':self.poly([(46,10),(46,44),(56,34),(64,46),(70,42),(61,31),(77,31)],WHITE,INK,1.4)
    elif kind=='pinch':self.circ(42,29,8,PALE,MID);self.circ(78,29,8,PALE,MID);self.arrow(35,17,20,17);self.arrow(85,17,100,17)
    elif kind=='tap':
     self.circ(60,29,8,INK);self.circ(60,29,15,None,GREY);self.circ(60,29,22,None,PALE)
    elif kind=='haptic':self.r(43,9,34,40,WHITE,INK,5);self.path([(33,18),(28,23),(33,28),(28,33),(33,39)],MID,1.5);self.path([(87,18),(92,23),(87,28),(92,33),(87,39)],MID,1.5)
    else:
     for i in range(4):self.arc(60,30,5+i*4,210,510,MID,1.1)
   else:
    self.r(15,17,90,24,WHITE,GREY,4);self.text(21,25,'15:30',8,INK,True)
    for i in range(3):self.r(78+i*4,31-3*i,3,3+3*i,INK)
    self.r(94,24,8,7,None,INK,1)
  elif kind in ('avatar','avatars','label'):
   if kind=='label':self.text(19,12,p or 'Name',8,INK,True);self.field('Value',18,22,84,20)
   else:
    for xx in ([43,60,77] if kind=='avatars' else [60]):
     self.circ(xx,29,17,PALE,WHITE);self.icon(xx,29,'person',15,MID)
    if p:self.circ(73,40,5,INK,WHITE)
  else:raise ValueError(f'Unmapped diagram {kind} for {name}')

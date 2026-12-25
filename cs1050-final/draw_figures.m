function draw_figures
% CS1050 vector artwork. All dimensions below are physical PDF points.
cd(fileparts(mfilename('fullpath')));
set(groot,'defaultFigureVisible','off');
trace; forest; topics; transfer; study;
end

function trace
c=palette; T=source('trace'); f=sheet(155);
txt(2,9,'a   Two statements from one conversation history',9,c.ink,'bold');
arrow(222,39,237,39,c.mute,.8);
for i=1:2
 x=10+229*(i-1); col={c.rust,c.green}; tint={c.peach,c.mint};
 card(x,22,210,35,tint{i},3); card(x,22,3,35,col{i},1);
 dates={'11 AUG    /    MESSAGE 46','30 NOV    /    MESSAGE 189'};
 quotes={'Yoga twice a week','Yoga three times a week'};
 txt(x+11,31,dates{i},7,col{i},'bold');
 txt(x+11,46,quotes{i},10,c.ink,'bold');
end
txt(2,73,'b   Which sessions reached the answer model?',9,c.ink,'bold');
txt(72,89,'Retrieved fragments, in rank order',7.6,c.mute);
txt(369,89,'Predicted frequency',7.6,c.mute);
for i=1:2
 keys=["raw","AB"]; q=T(T.method==keys(i),:);
 y=106+24*(i-1); names={'Raw RAG','Linked + hybrid'};pred={'2 / week','3 / week'};
 txt(2,y,names{i},7.8,c.ink,'bold');
 for j=1:10
  x=72+27*j-27; tints={c.light,c.peach,c.mint};col={c.mute,c.rust,c.green}; u=q.label(j)+1;
  card(x,y-9,24,18,tints{u},2);
  txt(x+12,y,num2str(q.position(j)),7.4,col{u},'bold','center');
 end
 arrow(346,y,362,y,c.mute,.9);
 txt(369,y,pred{i},9.3,col{i+1},'bold');
end
txt(72,148,'Tile = message position',7,c.mute);
for i=1:3
 x=180+77*(i-1); lab={'August','November','Other'}; fills={c.peach,c.mint,c.light};
 card(x,144,10,7,fills{i},1);txt(x+14,148,lab{i},7.1,c.mute);
end
finish(f,'trace');
end

function forest
c=palette; f=sheet(158); P=source('paired');
names={'Source links','Hybrid ranking','Combined'};
for i=1:2
 x0=2+(i-1)*238; ds=["personamem","longmemeval"];n=[484,100];
 name={'a   PersonaMem-32K','b   LongMemEval-S'};
 txt(x0,10,name{i},9.4,c.ink,'bold');
 txt(x0+220,10,sprintf('n = %d',n(i)),7.8,c.mute,'normal','right');
 pt=@(v)x0+67+(v+6)*6.02;
 for v=[-5 0 5 10 15]
  if v==0,stroke([pt(v) pt(v)],[25 118],c.mute,.8);else,stroke([pt(v) pt(v)],[25 118],c.axis,.45);end
  txt(pt(v),128,num2str(v),7.5,c.mute,'normal','center');
 end
 for j=1:3
  method=["A","B","AB"];q=P(P.model=="DeepSeek-V4.1-Flash"&P.benchmark==ds(i)&P.reference=="raw"&P.method==method(j),:);
  y=40+30*(j-1); cols={c.blue,c.rust,c.green};col=cols{j};
  if j==3,w='bold';else,w='normal';end
  txt(x0,y,names{j},7.7,c.ink,w);
  stroke([pt(q.low) pt(q.high)],[y y],col,1.35);
  for k=[q.low,q.high],stroke([pt(k) pt(k)],[y-3 y+3],col,.8);end
  mark(pt(q.pp),y,3.7,col,j);
  txt(x0+223,y,sprintf('%+.1f',q.pp),8.2,col,'bold','right');
 end
 txt(x0+130,146,'Accuracy change vs. Raw (pp)',8,c.ink,'normal','center');
end
finish(f,'intervals')
end

function topics
c=palette; f=sheet(219); S=source('topics');
names={'Preference evolution','Shared facts','New suggestions','Aligned recommendations','New scenarios','Reasons for a change','Facts mentioned by user','Knowledge update','Temporal reasoning'};
classes=["track_full_preference_evolution","recall_user_shared_facts","suggest_new_ideas","provide_preference_aligned_recommendations","generalizing_to_new_scenarios","recalling_the_reasons_behind_previous_updates","recalling_facts_mentioned_by_the_user","knowledge-update","temporal-reasoning"];
txt(2,9,'a   Accuracy by question type (%)',9,c.ink,'bold');
txt(327,9,'b   Net answers gained',9,c.ink,'bold');
headers={'Raw','A','B','A+B'};
for j=1:4, txt(164+42*(j-1),28,headers{j},8,c.ink,'bold','center');end
txt(133,28,'n',8,c.mute,'bold','right');
for v=[-2 0 5 10]
 x=362+8.4*v; stroke([x x],[34 37],c.axis,.6);
 txt(x,28,num2str(v),7.5,c.mute,'normal','center');
end
stroke([362 362],[37 213],c.mute,.85);
for i=1:9
 y=46+18.8*(i-1)+double(i>7)*8;
 txt(2,y,names{i},7.9,c.ink);
 r=S(S.category==classes(i),:);
 txt(133,y,num2str(r.size(1)),7.7,c.mute,'normal','right');
 for j=1:4
  keys=["raw","A","B","AB"]; val=r.mean(r.method==keys(j));
  fill=blend([.96 .98 .99],c.dark,min(1,max(0,(val-.35)/.65)));
  x=144+(j-1)*42;card(x,y-8.6,40.5,17.2,fill,0);
  if val>.72,col=[1 1 1];else,col=c.ink;end
  txt(x+20.25,y,sprintf('%.1f',round(val*100,1)),8,col,'normal','center');
 end
 delta=r.sum(r.method=="AB")-r.sum(r.method=="raw");x=362+8.4*delta;
 if delta<0,col=c.rust;a='right';offset=-6;elseif delta>0,col=c.green;a='left';offset=6;else,col=c.mute;a='left';offset=6;end
 stroke([362 x],[y y],col,2);mark(x,y,3,col,1);
 value=sprintf('%+d',delta);if delta==0,value='0';end
 txt(x+offset,y,value,7.7,col,'bold',a);
end
stroke([2 311],[172 172],c.mute,.65);
finish(f,'tasks');
end

function transfer
c=palette;f=sheet(253);T=source('replication');
models=["DeepSeek-V4.1-Flash","DeepSeek-V4-Flash","gpt-4o-mini"];ds=["personamem","longmemeval"];
names={'DeepSeek-V4.1-Flash','DeepSeek-V4-Flash','GPT-4o mini'};
for j=1:3,txt(105+144*(j-1),9,names{j},8.4,c.ink,'bold','center');end
for i=1:2
 for j=1:3
  x=42+144*(j-1);y=23+105*(i-1);w=126;h=78;
  X=@(v)x+w*(v+38)/54; Y=@(v)y+h*(17-v)/31;
  card(x,y,X(0)-x,Y(0)-y,[.865 .95 .92],0);
  card(X(0),y,x+w-X(0),Y(0)-y,[.90 .935 .985],0);
  card(x,Y(0),X(0)-x,y+h-Y(0),[.95 .96 .98],0);
  card(X(0),Y(0),x+w-X(0),y+h-Y(0),[.99 .923 .882],0);
  for v=[-10 0 10]
    if v==0,stroke([x x+w],[Y(v) Y(v)],c.mute,.65);end
    if j==1,txt(x-4,Y(v),num2str(v),7.3,c.mute,'normal','right');end
  end
  for v=[-30 -15 0 10]
    if v==0,stroke([X(v) X(v)],[y y+h],c.mute,.65);end
    txt(X(v),y+h+8,num2str(v),7.3,c.mute,'normal','center');
  end
  r=T(T.benchmark==ds(i)&T.model==models(j)&T.method=="AB",:);
  arrow(X(0),Y(0),X(r.dx),Y(r.dy),c.green,1.45);
  mark(X(0),Y(0),2.6,c.ink,1);
  if i==1,tx=x+6;ty=y+11;else,tx=x+6;ty=y+h-11;end
  a='left';
  txt(tx,ty,sprintf('%+.1f pp',r.dy),8.7,c.dark,'bold',a);
 end
end
txt(9,62,'PersonaMem',8.4,c.ink,'bold','center',90);
txt(9,167,'LongMemEval',8.4,c.ink,'bold','center',90);
txt(248,232,'Change in answer input tokens vs. Raw (%)',8,c.ink,'normal','center');
txt(248,247,'Vertical axis: change in accuracy (percentage points)',7.6,c.mute,'normal','center');
finish(f,'transfer')
end

function study
c=palette;f=sheet(145);T=source('users');
[delta,k]=sort(T.difference*100);
txt(2,9,'a   Change for each held-out user',9,c.ink,'bold');
txt(281,9,'b   Evidence budget check',9,c.ink,'bold');
Y=@(v)95-3.7*v;
for v=[-10 0 10]
 stroke([22 252],[Y(v) Y(v)],c.axis,.6);txt(18,Y(v),num2str(v),7.2,c.mute,'normal','right');
end
for i=1:16
 x=31+14.2*(i-1);val=delta(i);
 if val<0,col=c.rust;elseif val==0,col=c.mute;else,col=c.green;end
 stroke([x x],[Y(0) Y(val)],col,1.8);mark(x,Y(val),3.1,col,1);
 txt(x,24,erase(T.group(k(i)),"p"),7.2,c.mute,'normal','center');
end
txt(137,141,'User ID above each point, change in pp',7.4,c.mute,'normal','center');
S=source('summary');keys=["raw","blind","matched","AB"];labs={'Raw','No option search','Capped','Combined'};
X=@(v)363+13*(v-67);
for v=[68 70 72 74]
 stroke([X(v) X(v)],[118 122],c.axis,.6);txt(X(v),129,num2str(v),7.4,c.mute,'normal','center');
end
for j=1:4
 y=36+(j-1)*24;r=S(S.stage=="test"&S.benchmark=="personamem"&S.model=="DeepSeek-V4.1-Flash"&S.method==keys(j),:);
 val=100*r.accuracy;cols={c.mute,c.blue,c.blue,c.green};
 txt(281,y,labs{j},7.5,c.ink);stroke([X(67) X(val)],[y y],cols{j},1.5);mark(X(val),y,3.1,cols{j},1);
 txt(X(val)+5,y,sprintf('%.1f',val),7.4,cols{j},'bold');
end
txt(410,141,'Accuracy (%)',7.4,c.mute,'normal','center');
finish(f,'budget')
end

function c=palette
c.ink=[.094 .17 .26];c.mute=[.32 .38 .46];c.axis=[.80 .84 .88];c.blue=[.15 .34 .66];c.rust=[.72 .28 .115];c.green=[0 .46 .40];c.dark=[0 .32 .33];c.light=[.925 .94 .955];c.peach=[.985 .892 .815];c.mint=[.835 .944 .896];
end
function T=source(name)
T=readtable(fullfile('data',[name '.csv']),'TextType','string','VariableNamingRule','preserve');
end
function f=sheet(H)
f=figure('Visible','off','Color','w','Units','points','Position',[10 10 468 H],'PaperUnits','points','PaperSize',[468 H],'PaperPosition',[0 0 468 H],'Renderer','painters');
axes(f,'Position',[0 0 1 1],'XLim',[0 468],'YLim',[0 H],'YDir','reverse','Visible','off','NextPlot','add');
end
function txt(x,y,str,fs,color,weight,align,rot)
if nargin<6,weight='normal';end
if nargin<7,align='left';end
if nargin<8,rot=0;end
text(x,y,str,'FontName','Arial','FontSize',fs,'FontWeight',weight,'Color',color,'Interpreter','none','VerticalAlignment','middle','HorizontalAlignment',align,'Rotation',rot);
end
function stroke(x,y,color,lw)
line(x,y,'Color',color,'LineWidth',lw);
end
function card(x,y,w,h,col,r)
if r==0,patch([x x+w x+w x],[y y y+h y+h],col,'EdgeColor','none');else,rectangle('Position',[x y w h],'FaceColor',col,'EdgeColor','none','Curvature',min(1,2*r./[w h]));end
end
function arrow(x,y,u,v,col,lw)
d=[u-x v-y];d=d/norm(d);base=[u v]-6*d;perp=[-d(2) d(1)]*3;
stroke([x base(1)],[y base(2)],col,lw);
z=[base+perp; u v; base-perp];patch(z(:,1),z(:,2),col,'EdgeColor','none');
end
function mark(x,y,r,col,k)
symbols={'o','s','d'};
line(x,y,'Marker',symbols{k},'MarkerSize',r*2,'MarkerFaceColor',col,'MarkerEdgeColor','w','LineWidth',.6,'LineStyle','none')
end
function c=blend(a,b,f)
c=(1-f)*a+f*b;
end
function finish(f,name)
drawnow;
print(f,fullfile('figures',[name '.pdf']),'-dpdf','-painters');
close(f);
end

function memory_plots
% All geometry in physical points, paper width 166 mm.
base=fileparts(mfilename('fullpath')); old=pwd; cleanup=onCleanup(@()cd(old));cd(base);
flowplot; heterogeneity; diagnosis;
if isfile('data/readers.csv'); readers; intervals; end
end
function c=colors
c.ink=[32 45 68]/255; c.blue=[66 88 170]/255;c.light=[191 204 235]/255;
c.red=[189 80 43]/255;c.green=[20 119 110]/255;c.turq=[75 176 155]/255;
c.gray=[86 99 124]/255;c.grid=[215 221 231]/255;c.fog=[245 247 250]/255;
end
function heading(x,y,letter,title)
c=colors;
txt(x,y,letter,11,c.ink,'bold');
text(x+15,y,title,'FontName','Times New Roman','FontSize',11,'FontWeight','bold','Color',c.ink,'Interpreter','none','VerticalAlignment','middle')
end
function ribbon(x,y,z,t,w,col)
u=linspace(0,1,100);xx=x+(z-x)*u; yy=y+(t-y)*u.^2.*(3-2*u);
patch([xx fliplr(xx)],[yy fliplr(yy)+w],col,'EdgeColor','none')
end
function flowplot
c=colors;f=sheet(174); T=source('open_flow');
for j=1:2
 if j==1
   nm="revisit";ref="raw";left="Raw";title='Raw retrieval to revised A+B';
 else
   nm="common";ref="fact";left="Fact";title='Fact RAG to revised A+B';
 end
 u=T(T.sample==nm & T.category=="all" & T.method=="SD" & T.ref==ref,:);
 count=@(a,b)u.count(u.pre==a&u.post==b);
 k=count(1,1);w=count(0,1);l=count(1,0);e=count(0,0);n=sum(u.count);
 x=(j-1)*240; heading(x+1,8,char(96+j),title)
 p=x+42;q=x+186;h=92/n;y=36;gap=13;
 txt(p-2,25,left,8.3,c.gray,'bold','center');txt(q+2,25,'A+B',8.3,c.gray,'bold','center')
 ribbon(p,y,q,y,k*h,c.light);
 ribbon(p,y+(k+l+w)*h+gap,q,y+(k+l+w)*h+gap,e*h,c.grid);
 ribbon(p,y+k*h,q,y+(k+w)*h+gap,l*h,[.93 .54 .34]);
 ribbon(p,y+(k+l)*h+gap,q,y+k*h,w*h,c.turq);
 for z=1:2
  if z==1; a=p-5;num=k+l;align='right';tx=a-5;else;a=q;num=k+w;align='left';tx=a+10;end
  card(a,y,5,num*h,c.blue,0);card(a,y+num*h+gap,5,(n-num)*h,c.gray,0)
  txt(tx,y+num*h/2,num2str(num),10,c.ink,'bold',align)
  txt(tx,y+num*h+gap+(n-num)*h/2,num2str(n-num),10,c.ink,'bold',align)
 end
 txt((p+q)/2,y+k*h/2,sprintf('%d stayed correct',k),8.5,c.ink,'bold','center')
 txt(x+44,157,sprintf('%d fixed',w),9,c.green,'bold','center')
 txt(x+117,157,sprintf('%d lost',l),9,c.red,'bold','center')
 txt(x+186,157,sprintf('%d wrong twice',e),8.3,c.gray,'normal','center')
end
finish(f,'flows')
end
function heterogeneity
c=colors; f=sheet(188); U=source('users');T=source('topics');T=T(T.benchmark=="personamem",:);
heading(1,9,'a','Accuracy within users');heading(217,9,'b','Which choices changed?')
txt(25,29,'11 improved',8,c.green,'bold');txt(86,29,'2 tied',8,c.gray);txt(121,29,'3 declined',8,c.red,'bold')
xx=@(v)26+153*(v-.45)/.5; yy=@(v)158-113*(v-.45)/.5;
for a=.5:.1:.9
 stroke([xx(a) xx(a)],[yy(.45) yy(.95)],c.grid,.42)
 stroke([xx(.45) xx(.95)],[yy(a) yy(a)],c.grid,.42)
 txt(xx(a),167,num2str(round(100*a)),7.4,c.gray,'normal','center')
 txt(21,yy(a),num2str(round(100*a)),7.4,c.gray,'normal','right')
end
patch([xx(.45) xx(.45) xx(.95)],[yy(.45) yy(.95) yy(.95)],[.903 .958 .94],'EdgeColor','none','FaceAlpha',.75)
line([xx(.45) xx(.95)],[yy(.45) yy(.95)],'LineWidth',.8,'Color',c.gray,'LineStyle','--')
for i=1:height(U)
 col=c.green;if U.difference(i)<0;col=c.red;elseif U.difference(i)==0;col=c.gray;end
 mark(xx(U.raw(i)),yy(U.AB(i)),3.3,col,1)
end

txt(103,181,'Raw accuracy (%)',8.2,c.ink,'normal','center')
txt(4,103,'A+B accuracy (%)',8.2,c.ink,'normal','center',90)
labels={'New situations','Recommendations','Shared facts','User statements','Reasons for change','New suggestions','Preference changes'};
R=T(T.method=="raw",:);J=T(T.method=="AB",:);assert(all(R.category==J.category))
[delta,ord]=sort(J.sum-R.sum,'descend'); tx=@(v)328+106*(v-.48)/.5;
line(222,29,'Marker','o','MarkerEdgeColor',c.ink,'MarkerSize',5,'MarkerFaceColor','w');txt(230,29,'Raw',8,c.gray);mark(273,29,3.4,c.ink,3);txt(280,29,'A+B',8,c.gray);txt(465,29,'Net',8,c.gray,'normal','right')
for a=.5:.1:.9
 stroke([tx(a) tx(a)],[39 157],c.grid,.45)
 txt(tx(a),167,num2str(round(a*100)),7.5,c.gray,'normal','center')
end
for j=1:7
 i=ord(j);y=46+(j-1)*17;
 txt(217,y,labels{i},8,c.ink)
 a=tx(R.mean(i));b=tx(J.mean(i)); col=c.green;if delta(j)<0;col=c.red;end
 stroke([a b],[y y],col,1.7)
 line(a,y,'Marker','o','MarkerSize',5.5,'MarkerEdgeColor',c.ink,'MarkerFaceColor','w','LineWidth',1)
 if delta(j)~=0;mark(b,y,3.4,col,3);else;col=c.gray;end
 txt(464,y,strrep(sprintf('%+d',delta(j)),'+0','0'),8.6,col,'bold','right')
end
txt(380,181,'Accuracy (%)',8.2,c.ink,'normal','center')
finish(f,'people')
end
function diagnosis
c=colors;f=sheet(157);T=source('open_summary'); T=T(T.sample=="common",:);
heading(1,9,'a','Updates and time reasoning');heading(254,9,'b','Context length and accuracy')
m=["raw","AB","fact","SD"];names={'Raw','First A+B','Fact RAG','Revised A+B'};
cols=[c.gray;c.red;c.blue;c.green]; x=@(v)88+6*(v-24);
for v=25:5:45
 for yy=[38 60 82 104 126];stroke([x(v) x(v)],[yy-3 yy+3],c.grid,.55);end
 txt(x(v),134,num2str(v),7.5,c.gray,'normal','center')
end
for i=1:4
 u=T(T.method==m(i),:);y=49+(i-1)*22;
 a=u.hits(u.category=="temporal-reasoning");b=u.hits(u.category=="knowledge-update");
 txt(1,y,names{i},8.3,cols(i,:),'bold')
 stroke([x(a) x(b)],[y y],cols(i,:),1.1)
 mark(x(a),y,3.6,cols(i,:),3)
 line(x(b),y,'Marker','o','MarkerFaceColor','w','MarkerSize',5.4,'MarkerEdgeColor',cols(i,:),'LineWidth',1.1)
 txt(x(a)-6,y,num2str(a),8.1,cols(i,:),'bold','right');txt(x(b)+6,y,num2str(b),8.1,cols(i,:),'bold')
end
mark(6,28,3.5,c.ink,3);txt(14,28,'Time reasoning',8,c.ink)
line(103,28,'Marker','o','MarkerFaceColor','w','MarkerSize',5.4,'MarkerEdgeColor',c.ink,'LineWidth',1.1)
txt(111,28,'Knowledge updates',8,c.ink)
txt(154,149,'Correct out of 46',8.2,c.ink,'normal','center')
x=@(v)278+179*v/2600;y=@(v)125-92*(v-68)/22;
for v=70:5:90
 stop=2600;if v==70;stop=1660;elseif v==75;stop=1240;end;stroke([x(0) x(stop)],[y(v) y(v)],c.grid,.45)
 txt(274,y(v),num2str(v),7.5,c.gray,'normal','right')
end
for v=0:500:2500
 txt(x(v),134,num2str(v),7.5,c.gray,'normal','center')
end
txt(366,149,'Mean input tokens per answer',8.2,c.ink,'normal','center')
txt(255,78,'Accuracy (%)',8.2,c.ink,'normal','center',90)
for i=1:4
 u=T(T.method==m(i)&T.category=="all",:);a=x(u.tokens);b=y(u.acc);
 if i==3;stroke([a x(T.tokens(T.category=="all"&T.method=="SD"))],[b b],c.blue,.75);end
 mark(a,b,4.1,cols(i,:),1)
 if i>=3;txt(a,b-10,names{i},8,cols(i,:),'bold','center');else;txt(a+7,b,names{i},8,cols(i,:),'bold');end
end
finish(f,'diagnosis')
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


function readers
T=source('readers'); f=sheet(178); c=colors;
mods=["fresh","flash","mini"];names={'DeepSeek-V4.1-Flash','DeepSeek-V4-Flash','GPT-4o mini'};
groups=["raw","S","D","SD"]; labels={'Raw','A','B','A+B'}; cc=[c.gray;c.blue;c.red;c.green];
lo=max(0,10*floor((min(T.acc)-4)/10));hi=min(100,10*ceil((max(T.acc)+4)/10));yy=@(v)136-100*(v-lo)/(hi-lo);
for j=1:3
 x=29+(j-1)*149;heading(x-9,8,char(96+j),names{j})
 for a=lo:10:hi
    last=x;
  for z=1:4
   val=T.acc(T.sample==mods(j)&T.method==groups(z));
   if abs(yy(a)-(yy(val)-10))<6
    center=x+10+34*(z-1);if center-11>last;stroke([last center-11],[yy(a) yy(a)],c.grid,.45);end
    last=center+11;
   end
  end
  if last<x+122;stroke([last x+122],[yy(a) yy(a)],c.grid,.45);end
  if j==1;txt(x-5,yy(a),num2str(a),7.3,c.gray,'normal','right');end
 end
 for i=1:4
  r=T(T.sample==mods(j)&T.method==groups(i),:);
  xx=x+10+34*(i-1); y=yy(r.acc);
  if i==1;base=y;line([x x+122],[base base],'Color',c.gray,'LineStyle','--','LineWidth',.75);end
  if i~=1;stroke([xx xx],[base y],cc(i,:),2);end
  mark(xx,y,4.3,cc(i,:),1+(i==4)*2);
  txt(xx,y-10,sprintf('%.1f',r.acc),8.1,cc(i,:),'bold','center')
  txt(xx,149,labels{i},8.3,c.ink,'bold','center')
  txt(xx,164,sprintf('%d',r.hits),8.2,c.gray,'normal','center')
 end
end
txt(6,84,'Accuracy (%)',8.4,c.ink,'normal','center',90)
txt(1,164,'Hits',7.5,c.gray,'bold')
finish(f,'readers')
end
function intervals
c=colors; f=sheet(164);T=source('open_pairs');P=source('paired');
T=T(T.sample=="fresh"&T.category=="all",:);
P=P(P.model=="DeepSeek-V4.1-Flash"&P.benchmark=="personamem",:);
D=zeros(5,6);
for j=1:2
 if j==1;n=["A","B","AB","AB","AB"];r=["raw","raw","raw","A","B"];
 else;n=["S","D","SD","SD","SD"];r=["raw","raw","raw","S","D"];end
 for i=1:5
  if j==1;u=P(P.method==n(i)&P.reference==r(i),:);v=u.pp;
  else;u=T(T.method==n(i)&T.ref==r(i),:);v=u.delta;end
  D(i,(j-1)*3+(1:3))=[u.low v u.high];
 end
end
lo=min(-5,5*floor(min(D(:))/5)); hi=max(10,5*ceil(max(D(:))/5));
labs={'A vs. Raw','B vs. Raw','A+B vs. Raw','A+B vs. A','A+B vs. B'};
cols=[c.blue;c.red;c.green;c.green;c.green];
for j=1:2
 x=81+195*(j-1);
 if j==1;heading(x,9,'a','PersonaMem');else;heading(x,9,'b','LongMemEval, new IDs');end
 xx=@(v)x+144*(v-lo)/(hi-lo);
 for a=lo:5:hi
  if a==0;col=c.gray;lw=.85;else;col=c.grid;lw=.45;end
  stroke([xx(a) xx(a)],[23 128],col,lw)
  if hi-lo<=40 || mod(a,10)==0;txt(xx(a),138,num2str(a),7.5,c.gray,'normal','center');end
 end
 for i=1:5
  y=31+(i-1)*20+6*(i>3);if j==1;txt(1,y,labs{i},8.4,c.ink,'bold');end
  d=D(i,(j-1)*3+(1:3)); a=xx(d(1));b=xx(d(3));col=cols(i,:);
  stroke([a b],[y y],col,1.2);stroke([a a],[y-2.2 y+2.2],col,.9);stroke([b b],[y-2.2 y+2.2],col,.9)
  mark(xx(d(2)),y,3.8,col,1+2*(i==3))
  txt(x+179,y,strrep(sprintf('%+.1f',d(2)),'+0.0','0.0'),8.5,col,'bold','right')
 end
end
stroke([0 461],[84 84],c.grid,.5);
txt(272,155,'Paired change in accuracy (percentage points)',8.4,c.ink,'normal','center')
finish(f,'effects')
end

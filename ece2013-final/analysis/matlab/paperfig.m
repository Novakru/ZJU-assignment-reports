function paperfig(dest,whichfigs)
% Plot archived measurements. All coordinates and line widths are in PDF points.
if nargin<1, dest='output'; end
if nargin<2, whichfigs=1:8; end
if ~isfolder(dest), mkdir(dest); end
data=fullfile(fileparts(mfilename('fullpath')),'data');
read=@(s)readmatrix(fullfile(data,[s '.csv']),'NumHeaderLines',1);
k=readtable(fullfile(data,'key.csv'),'TextType','string'); names=cellstr(k.name);
methods={'Dense','Linked dense','Hybrid','Linked hybrid'};
C={'#4C72B0','#DD8452','#55A868','#C34E52'};
ink='#222222';gray='#575757'; faint='#DDDDDD'; cyan='#00B1C3';
rose='#EF8EAD'; peach='#F2A78D'; violet='#992EF6'; purple='#843ABE';
f=[];ax=[];labels={};W=500;H=0;face='Source';
for idx=whichfigs
    switch idx
        case 1, yoga();
        case 2, coverage();
        case 3, userplot();
        case 4, scores();
        case 5, categories();
        case 6, switches();
        case 7, cases();
        case 8, control();
    end
end
function start(w,h,style)
    H=h; W=w; labels={};face=style;
    f=figure('Visible','off','Color','w','Units','pixels','Position',[5 5 W*2 H*2], ...
        'PaperUnits','points','PaperSize',[W H],'PaperPosition',[0 0 W H], ...
        'InvertHardcopy','off','GraphicsSmoothing','on','Renderer','painters');
    ax=axes('Parent',f,'Units','normalized','Position',[0 0 1 1],'Visible','off',...
        'YDir','reverse','XLim',[0 W],'YLim',[0 H],'NextPlot','add','Clipping','off');
end
function finish(stem)
    drawnow;
    print(f,fullfile(dest,[stem '.pdf']),'-dpdf','-vector');
    file=fopen(fullfile(dest,[stem '.json']),'w','n','UTF-8');
    fprintf(file,'%s',jsonencode(struct('width',W,'height',H,'font',face,'labels',{labels}))); fclose(file);
    close(f);fprintf('Figure %s: %d x %d pt\n',stem,W,H);
end
function tx(x,y,str,sz,align,col,bold,ang)
    if nargin<5,align='c';end
    if nargin<6,col=ink;end
    if nargin<7,bold=0;end
    if nargin<8,ang=0;end
    if isnumeric(str),str=num2str(str);end
    labels{end+1}={x,y,str,sz,align,col,bold,ang};
end
function b=rgb(c)
    if isnumeric(c), b=c;return; end
    b=sscanf(c(2:end),'%2x%2x%2x')'/255;
end
function seg(x,y,x2,y2,c,lw,sty)
    if nargin<7,sty='-';end
    line(ax,[x,x2],[y,y2],'Color',rgb(c),'LineWidth',lw,'LineStyle',sty);
end
function poly(x,y,c)
    patch(ax,x,y,rgb(c),'EdgeColor','none');
end
function rect(x,y,w,h,c)
    poly([x x+w x+w x],[y y y+h y+h],c);
end
function marks(x,y,c,sz,mk,edge)
    if nargin<5,mk='o';end
    if nargin<6, edge=c; end
    line(ax,x,y,'LineStyle','none','Marker',mk,'MarkerSize',sz,'MarkerFaceColor',rgb(c),'MarkerEdgeColor',rgb(edge),'LineWidth',0.85);
end
function curve(x,y,c,w,s)
    if nargin<5,s='-';end
    line(ax,x,y,'Color',rgb(c),'LineWidth',w,'LineStyle',s);
end
function col=heat(p)
    P=[0 .45 .72 1]; cs=[rgb('#FBFCF7');rgb('#D8E0BB');rgb('#DFC69F');rgb('#EB9F76')];
    col=interp1(P,cs,max(0,min(1,p)));
end
function yoga()
    start(500,178,'Source'); z=read('trace');
    x=107+(0:9)*41.6;
    for j=1:4
        y=38+(j-1)*33;row=z(z(:,1)==j,:);
        tx(2,y,methods{j},11.5,'l',ink,1)
        seg(89,y-8,499,y-8,'#C3C3C3',.52)
        seg(89,y+8,499,y+8,'#C3C3C3',.52)
        for r=1:10
            v=row(r,4);
            if v==0
                marks(x(r),y,'#AAAAB1',4);continue
            end
            p=y-8+(v-1)*16;
            if v==1, col=peach;else,col=violet;end
            seg(x(r),y,x(r),p,col,1.35);
            if row(r,5)
                marks(x(r),p,col,9,'o',ink);
                marks(x(r),p,ink,2.7);
            else
                marks(x(r),p,col,5.7)
            end
        end
    end
    tx(2,167,'Retrieval rank',11,'l')
    for r=1:10,tx(x(r),167,r,11);end
    marks(8,9,peach,6);tx(18,9,'11 Aug · Twice a week',11,'l');
    marks(139,9,violet,6);tx(149,9,'30 Nov · Three times a week',11,'l');
    marks(304,9,'#AAAAB1',4);tx(313,9,'Other date',11,'l')
    marks(386,9,'#FFFFFF',9,'o',ink);marks(386,9,ink,2.7);tx(396,9,'Frequency stated',11,'l')
    finish('trace')
end
function coverage()
    start(500,360,'Deja'); D=read('coverage');
    yl={'Distinct turns','Repeated turns','Report dates','Fragment share (%)'};
    titles={'Book example','Turn redundancy','Date coverage','Reference sessions'};
    low=[0 0 1 55];high=[10 1 4 100];ticks={0:2:10,0:.2:1,1:1:4,60:10:100};
    for j=1:4
        left=49+251*mod(j-1,2);bot=136+158*floor((j-1)/2);
        X=@(u)left+6+(u-1)*20.35;Y=@(v)bot-104*(v-low(j))/(high(j)-low(j));
        tx(left-46,bot-124,char(96+j),14,'l',ink,1)
        tx(left+96,bot-124,titles{j},11)
        if j>2,tx(left+96,bot+29,'Fragments retained',10.1);end
        tx(left-40,bot-52,yl{j},9.9,'c',ink,0,90)
        seg(left,bot-104,left,bot,ink,.88);seg(left,bot,left+195,bot,ink,.88)
        for u=[1 2 4 6 8 10]
            seg(X(u),bot,X(u),bot+3,ink,.82);tx(X(u),bot+11,u,9.7);
        end
        for v=ticks{j}
            seg(left-3,Y(v),left,Y(v),ink,.82);tx(left-6,Y(v),v,9.7,'r')
        end
        if j==1
            seg(X(6),bot-104,X(6),bot,ink,.7,'--')
            for i=[2 1]
                V=D(D(:,1)==i,3);
                curve(X(1:10),Y(V),C{i},1.3);marks(X(1:10),Y(V),C{i},3.6)
            end
            marks(X(6),Y(6),C{2},6.2,'o',ink); marks(X(10),Y(7),C{1},6.2,'o',ink);
            tx(X(5.6),Y(9),'Turn 301',9.9,'r');
            seg(X(5.1),Y(8.35),X(5.86),Y(6.48),gray,.7);
            tx(X(7.4),Y(2.9),'Dense',9.9,'l',C{1});
            tx(X(1.2),Y(6.6),'Linked dense',9.8,'l','#B85321');
        else
            for i=1:4
                V=D(D(:,1)==i,j+2);
                curve(X(1:10),Y(V),C{i},1.2);marks(X(1:10),Y(V),C{i},3.5)
            end
        end
    end
    for i=1:4
        xx=[46 141 269 360];x=xx(i);
        seg(x,346,x+20,346,C{i},1.3);marks(x+10,346,C{i},4);
        tx(x+27,346,methods{i},10,'l')
    end
    finish('architecture')
end
function switches()
    start(500,222,'Source'); z=read('changes');ord=read('order'); tree=read('tree');
    p=read('profile');yx=zeros(1,17);xx=zeros(1,17);
    tx(1,10,'a',15,'l',ink,1);tx(278,10,'b',15,'l',ink,1);
    tx(104,10,'Open',11,'c',ink,1);tx(161,10,'Choice',11,'c',ink,1);
    tx(404,10,'Personalized choices',11.5,'c',ink,1);
    for j=1:9
        y=32+(j-1)*18.2; id=ord(j); yx(id)=y;xx(id)=57;
        tx(186,y,names{id},10.2,'l');
        for c=1:4
            x=78+26*(c-1)+(c>2)*5;
            v=z(id,c);
            if isnan(v)
                rect(x-12.5,y-8.6,25,17.2,'#F3F2F3'); tx(x,y,'–',11);
            else
                rect(x-12.5,y-8.6,25,17.2,heat(v/9));
                tx(x,y,v,11);
            end
        end
        rect(58,y-8.6,4.5,17.2,cyan)
        if id>7,rect(58,y-8.6,4.5,17.2,'#AF89E3');end
    end
    for j=1:8
        nodes=tree(j,1:2)+1;
        x=54-50*tree(j,3)/max(tree(:,3));
        xx(j+9)=x;yx(j+9)=mean(yx(nodes));
        seg(x,yx(nodes(1)),x,yx(nodes(2)),ink,.72)
        for id=nodes,seg(x,yx(id),xx(id),yx(id),ink,.72);end
    end
    for j=1:4
        heads={'Fixed','Lost','Fixed','Lost'}; tx(78+26*(j-1)+(j>2)*5,197,heads{j},10.1);
    end
    X=@(h)323+23.6*h;Y=@(v)181-24*(v+2);
    for i=0:7
        seg(X(i),27,X(i),188,'#E7E7E7',.9);tx(X(i),198,i,10.5);
    end
    for u=-2:4
        seg(316,Y(u),496,Y(u),'#E7E7E7',1);
        tx(310,Y(u),u,10.5,'r');
    end
    poly([X(p(:,1));flipud(X(p(:,1)))],[Y(p(:,4));flipud(Y(p(:,5)))], '#CCEFF3')
    seg(316,Y(0),496,Y(0),'#828282',.85,'--');
    curve(X(p(:,1)),Y(p(:,3)),cyan,2);
    marks(X(p(:,1)),Y(p(:,3)),cyan,5.6)
    curve([316 496 496 316 316],[27 27 188 188 27],ink,.9)
    tx(286,107,'Change in hits',11,'c',ink,1,90);
    tx(406,214,'Hybrid hits per question',10.5,'c',ink,1);
    finish('switches')
end
function cases()
    start(500,212,'Source');D=read('cases');hits=read('casecounts');
    tt={'Museum visits','Family trips'};annot={'MoMA','Met';'Hawaii','Paris'};
    dates={'8 Jan','15 Jan';'26 May','28 May'};
    key=[51 284;67 446];
    for j=1:2
        x0=87+211*(j-1);X=@(v)x0+v*.324;
        tx(x0+2,9,char(96+j),14,'r',ink,1);
        tx(x0+80,9,tt{j},12,'c',ink,1);
        tx(x0+189,39,'Hits',10.7,'c',gray,1);
        for k=1:2
            u=X(key(j,k));col={'#C45063','#873AC0'};
            tx(u,27,annot{j,k},11.5,'c',col{k},1)
            tx(u,41,dates{j,k},10.5,'c',col{k});
            seg(u,51,u,171,'#C3BCC7',.6,'--')
        end
        for i=1:4
            y=71+(i-1)*33;
            if j==1
                tx(1,y-6,methods{i},11,'l');
                if i==1
                    for unit=1:5,rect(2,43-1.8*unit,6,1.50,'#878591');end
                    tx(13,38.5,'5 fragments',10.6,'l',gray);
                end
            end
            tx(x0+189,y-5,sprintf('%d/9',hits(j,i)),10.8);
            positions=D(D(:,1)==j & D(:,2)==i,4);
            seg(x0,y,X(520),y,'#555555',.56);
            for b=0:25
                v=positions(positions>=b*20 & positions<(b+1)*20);
                if isempty(v),continue;end
                assert(numel(v)*1.8<=27);
                col='#A8A6AD';
                if ismember(key(j,1),v),col=rose;end
                if ismember(key(j,2),v),col='#9855DE';end
                for k=1:numel(v)
                    rect(X(20*b)+.25,y-1.8*k,6,1.50,col)
                end
            end
            for k=1:2
                if ismember(key(j,k),positions)
                    u=X(key(j,k));
                    marks(u,y,ink,3.6,'d');
                end
            end
        end
        for v=[0 100 200 300 400 500]
            seg(X(v),170,X(v),173,ink,.6);tx(X(v),183,v,10);
        end
        tx(x0+82,202,'Dialogue turn',11)
    end
    finish('cases')
end
function userplot()
    start(500,160,'Source');z=read('users');
    Y=@(v)90-v*4.65;
    for u=-5:5:15
        tx(29,Y(u),u,10.5,'r');
        seg(32,Y(u),35,Y(u),ink,.65);
    end
    tx(7,76,'Accuracy change (pp)',11.2,'c',ink,1,90);
    seg(35,12,35,133,ink,.68);seg(35,Y(0),498,Y(0),ink,.74)
    for j=1:16
        x=50+(j-1)*29;v=z(j,2);
        if v<0, co=C{4}; elseif v>0, co=C{1};else, co='#828282';end
        seg(x,Y(0),x,Y(v),co,1.8);marks(x,Y(v),co,6)
        if v==0,str='0';else,str=sprintf('%+.1f',v);end
        tx(x,Y(v)-10*(1-2*(v<0)),str,10.1,'c',ink)
        tx(x,151,sprintf('P%d',z(j,1)),10.4);
    end
    finish('people')
end
function scores()
    start(504,211,'Source');z=read('accuracy');
    for g=1:2
        x=103+201*(g-1);
        titles={'LongMemEval-S','PersonaMem'};
        tx(x+95,9,titles{g},12.1,'c',ink,1);
        seg(x,19,x+190,19,ink,.7)
        for j=1:4
            xx=x+(j-.5)*47.5;
            if j==2 || j==4
                tx(xx,28,'Linked',10.5,'c',ink,1);
            end
            t={'Dense','dense','Hybrid','hybrid'};tx(xx,40,t{j},10.5,'c',ink,1)
            for i=1:9
                y=57+(i-1)*17.9;values=z(i,(g-1)*4+(1:4));v=values(j);
                if isnan(v)
                    rect(xx-23.25,y-8.45,46.5,16.9,'#F5F5F5');tx(xx,y,'–',11);
                else
                    rect(xx-23.25,y-8.45,46.5,16.9,heat((v-45)/50));
                    tx(xx,y,sprintf('%.1f',v),11,'c',ink,v==max(values));
                    if v==max(values),seg(xx-10,y+5.7,xx+10,y+5.7,ink,.85);end
                end
                if g==1 && j==1,tx(1,y,names{i},10.6,'l');end
            end
        end
    end
    tx(1,40,'Reader',10.5,'l',ink,1)
    finish('readers')
end
function categories()
    start(250,126,'Source');z=read('categories');
    words={'Preference history','Recommendations','Reasons for changes','New ideas','New situations','User statements','Shared facts'};
    tx(1,6,'Category',10.6,'l',ink,1);tx(119,6,'Pairs',10.6,'r',ink,1);tx(192,6,'Net correct',10.6,'c',ink,1)
    seg(1,15,249,15,ink,.6);seg(162,19,162,124,ink,.7)
    for j=1:7
        y=26+15.3*(j-1); d=z(j,2);
        tx(1,y,words{j},10.4,'l');tx(119,y,z(j,1),10.4,'r')
        if d<0,col=C{4};ui='r';else,col=C{1};ui='l';end
        rect(162,y-3.3,d*8.35,6.6,col);
        if d~=0,tx(162+d*8.35+4*sign(d),y,sprintf('%+d',d),10.6,ui,ink,1)
        else,tx(166,y,'0',10.6,'l',ink,1);end
    end
    finish('categories')
end
function control()
    start(500,166,'Source');z=read('control');
    X=@(v)38+(v-800)*.126;Y=@(v)130-4.25*(v-42);
    tx(8,69,'Correct answers',11.3,'c',ink,1,90)
    for u=45:5:70
        tx(32,Y(u),u,10.5,'r');seg(35,Y(u),38,Y(u),ink,.75)
    end
    for v=1000:500:4000
        seg(X(v),130,X(v),133,ink,.7);tx(X(v),142,v,10.6)
    end
    seg(38,130,495,130,ink,.82);seg(38,130,38,5,ink,.82)
    tx(266,158,'Mean input tokens per question',11.5,'c',ink,1)
    s={'Linked dense','Dense','Linked dense + calendar','Linked hybrid (12)','Linked hybrid (24)','Hybrid (24)'};
    dx=[-10 9 9 -18 10 -10];dy=[-13 0 0 -13 0 0];
    cc={C{1},C{1},C{2},C{4},C{4},C{3}};
    for i=1:6
        x=X(z(i,1)); y=Y(z(i,2));
        marks(x,y,cc{i},7)
        if i==6,align='r';else,align='l';end
        tx(x+dx(i),y+dy(i),[s{i} '   ' num2str(z(i,2))],10.9,align,ink);
    end
    finish('control')
end
end

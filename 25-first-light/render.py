# FIRST LIGHT 15초 애니매틱: 1080x1920, 24fps, 360프레임(0~359). 프롬프트의 샘플 브리프를 그대로 따름.
import cairocffi as cairo, math, subprocess, sys
W,H,FPS,N=1080,1920,24,360
HX,HY,HR=0.58*W,0.42*H,0.06*W          # 매치컷 기준점: 구멍 중심 58%·42%, 지름 12%
SHOTS=[(0,59,'S01'),(60,119,'S02'),(120,215,'S03'),(216,287,'S04'),(288,359,'S05')]
def ease(t): t=max(0,min(1,t)); return t*t*(3-2*t)
def lerp(a,b,t): return a+(b-a)*t
NIGHT=(0.05,0.07,0.16); WARM=(1.0,0.72,0.35)
def sky(cr,t):  # t 0=밤, 1=해 뜬 하늘
    g=cairo.LinearGradient(0,0,0,H)
    g.add_color_stop_rgb(0,lerp(.05,.35,t),lerp(.07,.45,t),lerp(.16,.75,t))
    g.add_color_stop_rgb(.55,lerp(.10,1,t),lerp(.10,.62,t),lerp(.22,.40,t))
    g.add_color_stop_rgb(1,lerp(.04,.95,t),lerp(.04,.80,t),lerp(.10,.60,t))
    cr.set_source(g); cr.paint()
def rails(cr,alpha=1):
    cr.set_source_rgba(.08,.06,.08,alpha)
    cr.move_to(0,H*.62); cr.curve_to(W*.3,H*.58,W*.7,H*.60,W,H*.57); cr.line_to(W,H); cr.line_to(0,H); cr.fill()
    cr.set_line_width(6); cr.set_source_rgba(.75,.70,.65,alpha*.8)
    for x0,x1 in ((W*.46,W*.20),(W*.70,W*.96)):
        cr.move_to(HX+(x0-HX)*.15,H*.62); cr.line_to(x1,H); cr.stroke()
def sun(cr,r,glow=1):
    rg=cairo.RadialGradient(HX,HY,0,HX,HY,r*4)
    rg.add_color_stop_rgba(0,1,.85,.5,.55*glow); rg.add_color_stop_rgba(1,1,.6,.3,0)
    cr.set_source(rg); cr.arc(HX,HY,r*4,0,2*math.pi); cr.fill()
    cr.set_source_rgb(1,.88,.6); cr.arc(HX,HY,r,0,2*math.pi); cr.fill()
def ticket(cr,x,y,hole=0,glow=0):
    cr.save(); cr.translate(x,y)
    tw,th=W*.78,H*.30
    cr.set_source_rgb(.96,.92,.84); cr.rectangle(-tw*.5,-th*.5,tw,th); cr.fill()
    cr.set_source_rgb(.75,.25,.20); cr.rectangle(-tw*.5,-th*.5,tw,th*.16); cr.fill()
    cr.select_font_face('DM Sans',0,1); cr.set_source_rgb(.15,.13,.12)
    cr.set_font_size(62); cr.move_to(-tw*.44,-th*.18); cr.show_text('NIGHT TRAIN')
    cr.set_font_size(40); cr.move_to(-tw*.44,th*.32); cr.show_text('NO. 0417  ·  SEAT 12C')
    cr.set_font_size(44); cr.move_to(-tw*.44,th*.03); cr.show_text('DATE')
    cr.set_font_size(64); d='28·12'; e=cr.text_extents(d); cr.move_to(HX-x-e[2]/2,HY-y+e[3]/2-e[1]/2-e[3]/2+22); cr.show_text(d)
    if hole>0:
        cr.set_source_rgb(*NIGHT); cr.arc(HX-x,HY-y,HR*hole,0,2*math.pi); cr.fill()
        if glow>0:
            rg=cairo.RadialGradient(HX-x,HY-y,0,HX-x,HY-y,HR*hole*2.5)
            rg.add_color_stop_rgba(0,*WARM,.9*glow); rg.add_color_stop_rgba(1,*WARM,0)
            cr.set_source(rg); cr.arc(HX-x,HY-y,HR*hole*2.5,0,2*math.pi); cr.fill()
            cr.set_source_rgba(1,.88,.6,glow); cr.arc(HX-x,HY-y,HR*hole,0,2*math.pi); cr.fill()
    cr.restore()
def punch(cr,drop,close):
    # 위에서 내려오는 금속 펀치: 위턱(내려옴)과 아래턱(티켓 아래)
    cr.set_source_rgb(.55,.58,.62)
    top=lerp(-H*.2,HY-HR*3.2,drop)+close*HR*2.2
    cr.rectangle(HX-HR*1.4,top-H*.25,HR*2.8,H*.25); cr.fill()
    cr.set_source_rgb(.35,.38,.42); cr.rectangle(HX-HR*1.0,top,HR*2.0,HR*1.0); cr.fill()
    if drop>.5:
        cr.set_source_rgba(.35,.38,.42,ease((drop-.5)*2)); cr.rectangle(HX-HR*1.4,HY+H*.15,HR*2.8,H*.08); cr.fill()
def train(cr,p):
    x=lerp(-W*1.6,W*1.2,p); y=H*.585
    cr.set_source_rgb(.06,.05,.08)
    cr.rectangle(x,y-90,W*1.4,90); cr.fill()
    for i in range(9):
        wx=x+40+i*150
        cr.set_source_rgba(1,.86,.55,.85); cr.rectangle(wx,y-70,90,40); cr.fill()
        cr.set_source_rgba(1,1,1,.35); cr.move_to(wx+10+ (p*300)%80,y-70); cr.line_to(wx+30+(p*300)%80,y-70); cr.line_to(wx+10+(p*300)%80,y-30); cr.close_path(); cr.fill()
def endline(cr,a):
    cr.select_font_face('DM Sans',0,1); cr.set_font_size(70)
    t='Wake up somewhere new.'; e=cr.text_extents(t)
    cr.set_source_rgba(1,1,1,a); cr.move_to((W-e[2])/2,H*.80); cr.show_text(t)
    cr.set_font_size(36); t2='FIRST LIGHT · NIGHT TRAIN'; e=cr.text_extents(t2)
    cr.set_source_rgba(1,1,1,a*.75); cr.move_to((W-e[2])/2,H*.84); cr.show_text(t2)
def frame(f,cr):
    if f<=59:                                   # S01 표가 들어오고 펀치가 날짜 위에 멈춤
        t=f/59; cr.set_source_rgb(*NIGHT); cr.paint()
        ticket(cr,lerp(W*1.5,W*.5,ease(t/.6)),H*.42); punch(cr,ease((t-.4)/.6),0)
    elif f<=119:                                # S02 턱이 닫히고 종이에 따뜻한 빛의 원
        t=(f-60)/59; cr.set_source_rgb(*NIGHT); cr.paint()
        c=ease(t/.3)-ease((t-.35)/.3); ticket(cr,W*.5,H*.42,hole=ease((t-.25)/.1),glow=ease((t-.35)/.5))
        punch(cr,1-ease((t-.6)/.4),max(0,c))
    elif f<=215:                                # S03 구멍으로 밀고 들어가 해 뜨는 선로
        t=ease((f-120)/95)
        sky(cr,t); rails(cr,t); sun(cr,HR,t)
        # 표가 구멍 중심을 기준으로 커지며 화면 밖으로 사라짐(구멍=해)
        s=lerp(1,14,t)
        cr.save(); cr.translate(HX,HY); cr.scale(s,s); cr.translate(-HX,-HY)
        cr.push_group(); ticket(cr,W*.5,H*.42); cr.set_operator(cairo.OPERATOR_CLEAR); cr.arc(HX,HY,HR,0,2*math.pi); cr.fill(); cr.pop_group_to_source(); cr.paint_with_alpha(1-ease((t-.7)/.3))
        cr.restore()
    elif f<=287:                                # S04 기차가 능선을 지나가고 창빛이 흐름
        t=(f-216)/71; sky(cr,1); sun(cr,HR); rails(cr); train(cr,ease(t))
    else:                                       # S05 끝 문장, 두 번 읽을 만큼 유지
        t=(f-288)/71; sky(cr,1); sun(cr,HR); rails(cr)
        cr.set_source_rgba(0,0,0,.25*ease(t/.3)); cr.paint(); endline(cr,ease(t/.25))
surf=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H)
out=sys.argv[1] if len(sys.argv)>1 else 'first_light.mp4'
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgra','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
for f in range(N):
    cr=cairo.Context(surf); cr.set_operator(cairo.OPERATOR_SOURCE); cr.set_source_rgb(0,0,0); cr.paint(); cr.set_operator(cairo.OPERATOR_OVER)
    frame(f,cr); surf.flush(); p.stdin.write(bytes(surf.get_data()))
    if f in (40,100,180,215,216,250,330): surf.write_to_png(f'still_{f:03d}.png')
p.stdin.close(); p.wait()
# 검증: 구간이 이어지고 합이 정확히 360프레임인지
assert SHOTS[0][0]==0 and SHOTS[-1][1]==N-1 and all(SHOTS[i][1]+1==SHOTS[i+1][0] for i in range(4)); print('구간 연속, 합계',sum(b-a+1 for a,b,_ in SHOTS),'프레임')

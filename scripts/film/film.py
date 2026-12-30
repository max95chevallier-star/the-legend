import cv2,sys,subprocess,os
import numpy as np
W,H=1920,1080;FPS=24
def lire(n,debut,duree,vit=1.0):
    r='24/1' if n=='arriere' else '24000/1001'
    p=subprocess.Popen(['ffmpeg','-v','error','-ss',str(debut),'-i',f'/tmp/pv/{n}.mp4','-vf',f'scale={W}:{H}:flags=lanczos','-frames:v',str(int(duree*FPS)),'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
    while 1:
        b=p.stdout.read(W*H*3)
        if len(b)<W*H*3:break
        yield np.frombuffer(b,np.uint8).reshape(H,W,3)
def lisse(x):x=min(1,max(0,x));return x*x*(3-2*x)
Y,X=np.mgrid[0:H,0:W].astype(np.float32)
def gris(f,g=1.15,c=1.12):
    y=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY).astype(np.float32)/255
    y=np.clip(y**g,0,1);y=np.clip((y-.5)*c+.5,0,1);return y
def traiter(n,i,f,etat):
    y=gris(f);out=np.repeat(y[...,None],3,2);cx=None
    t=i/FPS
    if n=='phare':
        g=cv2.cvtColor(cv2.resize(f,(480,270),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY)
        r=cv2.matchTemplate(g,etat['tpl'],cv2.TM_CCOEFF_NORMED);_,v,_,(x,yy)=cv2.minMaxLoc(r)
        # sous-pixel
        def sp(a,b,c):d=a-2*b+c;return 0 if d==0 else .5*(a-c)/d
        if 0<x<r.shape[1]-1:x+=sp(r[yy,int(x)-1],r[yy,int(x)],r[yy,int(x)+1])
        yi=int(yy)
        if 0<yi<r.shape[0]-1:yy=yi+sp(r[yi-1,int(x)],r[yi,int(x)],r[yi+1,int(x)])
        p=np.array([x*4+etat['dx'],yy*4+etat['dy']]);etat['p']=p if 'p' not in etat else etat['p']*.6+p*.4
        cx,cy=etat['p'];a=lisse((t-1.25)/.55)
        d=np.sqrt(((X-cx)/322)**2+((Y-cy)/318)**2)
        m=np.clip((1-d)/.03,0,1)[...,None]
        coeur=np.exp(-(d/.42)**2);larg=np.exp(-(d/.95)**2);halo=np.exp(-(d/1.55)**2)*(d<9)
        det=np.clip(y*1.25+.12,0,1.2)
        jaune=np.stack([.05+.0*y,.70*det+.0*y,1.0*det],2)
        allume=jaune*(.55+.6*larg[...,None])+coeur[...,None]*np.array([.62,.60,.50])
        lum=1-(1-np.clip(allume,0,1))
        out=out*(1-m*a)+lum*m*a
        out=1-(1-np.clip(out,0,1))*(1-a*(1-m[...,0]*.8)[...,None]*halo[...,None]*np.array([.04,.33,.50])*.6)
    if n=='arriere':
        s=cv2.resize(f,(480,270),interpolation=cv2.INTER_AREA);h=cv2.cvtColor(s,cv2.COLOR_BGR2HSV)
        r=(((h[...,0]<9)|(h[...,0]>160))&(h[...,1]>120)&(h[...,2]>45)).astype(np.uint8)
        r=cv2.morphologyEx(r,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
        r=cv2.morphologyEx(cv2.copyMakeBorder(r,40,40,40,40,cv2.BORDER_REPLICATE),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(37,37)))[40:-40,40:-40]
        k,l,st,_=cv2.connectedComponentsWithStats(r)
        if k>1:r=(l==1+st[1:,4].argmax()).astype(np.uint8)
        ct=max(cv2.findContours(r,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea)
        r=cv2.fillPoly(r*0,[cv2.convexHull(ct)],1)
        m=cv2.GaussianBlur(r.astype(np.float32),(0,0),2.2)
        etat['m']=m if 'm' not in etat else etat['m']*.7+m*.3
        m=cv2.resize(etat['m'],(W,H),interpolation=cv2.INTER_CUBIC).clip(0,1)[...,None]
        a=lisse((t-.8)/.5)
        c=f.astype(np.float32)/255;c=np.clip(c*np.array([.8,.95,1.08]),0,1)
        out=out*(1-m*a)+c*m*a
    return np.clip(out,0,1).astype(np.float32),cx
def etat0(n):
    if n!='phare':return {}
    c=cv2.VideoCapture('/tmp/pv/phare.mp4');c.set(cv2.CAP_PROP_POS_FRAMES,96);_,f=c.read()
    g=cv2.cvtColor(cv2.resize(f,(480,270),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY)
    x0,y0=70,52;return {'tpl':g[y0:200,x0:216],'dx':(284/2-x0)*4,'dy':(248/2-y0)*4}

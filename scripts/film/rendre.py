import sys;sys.path.insert(0,sys.path[0])
from film import *
cv2.setNumThreads(1)
n,d,du,c0,c1=sys.argv[1],*map(float,sys.argv[2:6])
def sortie(nom,w):return subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x1080','-r','24','-i','-','-c:v','libx264','-preset','ultrafast','-crf','6','-pix_fmt','yuv444p',f'/tmp/pv/{nom}-{n}.mkv'],stdin=subprocess.PIPE)
g,p=sortie('g',W),sortie('p',810);e=etat0(n);N=int(du*24)
for i,f in enumerate(lire(n,d,du)):
    o,cx=traiter(n,i,f,e);o=(o*255+.5).astype(np.uint8)
    c=cx if cx is not None else (c0+(c1-c0)*i/N)*W
    x=int(min(W-810,max(0,c-405)))
    g.stdin.write(o.tobytes());p.stdin.write(o[:,x:x+810].tobytes())
for q in(g,p):q.stdin.close();q.wait()
print(n,i+1)

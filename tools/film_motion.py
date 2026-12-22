# Makes motion.webp for a set of film frames, so the site can draw the pictures in between.
# Run from the repo: python3 tools/film_motion.py   (needs opencv-python, numpy, pillow)
import cv2,numpy as np,json,os,sys,glob
from multiprocessing import Pool
from PIL import Image
TW,TH,COLS=128,72,8
def pair(a):
  k,i=a;A,B=(cv2.imread(f'public/film/{k}/{j:03d}.webp',0) for j in(i,i+1))
  W,H=(640,360) if k=='wide' else(360,640)
  tw,th=(TW,TH) if k=='wide' else(TH,TW)
  A,B=(cv2.resize(x,(W,H),interpolation=cv2.INTER_AREA) for x in(A,B))
  d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);d.setFinestScale(1)
  f=d.calc(A,B,None);b=d.calc(B,A,None)
  yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
  f=(f-cv2.remap(b,xx+f[...,0],yy+f[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE))/2
  # movement at the half-way picture
  f=cv2.remap(f,xx-f[...,0]/2,yy-f[...,1]/2,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
  f=np.dstack([cv2.medianBlur(f[...,c].astype(np.float32),5) for c in(0,1)]);
  # check: is warping better than a plain cross-fade?
  w=lambda im,s:cv2.remap(im,xx+s*f[...,0],yy+s*f[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(float)
  err=(abs(w(A,-.5)-w(B,.5)).mean(),abs(A.astype(float)-B).mean())
  f=cv2.resize(f,(tw,th),interpolation=cv2.INTER_AREA)/np.float32([W,H])
  s=float(max(abs(f).max(),1e-4));q=np.clip(np.round(f/s*127+128),0,255).astype(np.uint8)
  return np.hstack([q[...,0],q[...,1]]),s,err
def make(k):
  n=len(glob.glob(f'public/film/{k}/[0-9]*.webp'));p=Pool(2).map(pair,[(k,i) for i in range(n-1)])
  h,w=p[0][0].shape;rows=-(-len(p)//COLS);at=np.full((rows*h,COLS*w),128,np.uint8)
  for i,(t,s,e) in enumerate(p):at[(i//COLS)*h:(i//COLS+1)*h,(i%COLS)*w:(i%COLS+1)*w]=t
  Image.fromarray(at).convert('RGB').save(f'public/film/{k}/motion.webp',quality=94,method=6)
  e=np.array([x[2] for x in p]);print(k,n,at.shape,os.path.getsize(f'public/film/{k}/motion.webp')//1024,'KB; mismatch warp/plain',e.mean(0).round(2),'max',e.max(0).round(1),'worse',int((e[:,0]>e[:,1]).sum()))
  return dict(cols=COLS,rows=rows,scale=[round(s,5) for _,s,_ in p])
if __name__=='__main__':
  json.dump({k:make(k) for k in('wide','tall')},open('src/content/filmMotion.json','w'))

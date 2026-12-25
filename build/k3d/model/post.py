"""Finish a render: glow on bright parts, gentle vignette, fine grain. usage: post.py in.png out.jpg [glow] [vig]"""
import cv2, numpy as np, sys
a=cv2.imread(sys.argv[1],cv2.IMREAD_UNCHANGED)[:,:,:3].astype(np.float32)/65535.; g=float(sys.argv[3]) if len(sys.argv)>3 else .5; v=float(sys.argv[4]) if len(sys.argv)>4 else .16
h,w=a.shape[:2]; lin=a**2.2; b=np.clip(lin-.55,0,None); q=cv2.resize(b,(w//4,h//4),interpolation=cv2.INTER_AREA); acc=np.zeros_like(q)
for s,k in ((w/520,.5),(w/170,.32),(w/60,.18)): acc+=cv2.GaussianBlur(q,(0,0),s)*k
lin=lin+cv2.resize(acc,(w,h),interpolation=cv2.INTER_CUBIC)*g; y,x=np.mgrid[0:h,0:w].astype(np.float32); r=np.hypot((x/w-.5)*1.05,(y/h-.5))*1.5; lin*=(1-v*np.clip(r-.35,0,1)**1.6*1.8)[...,None]
o=np.clip(lin,0,1)**(1/2.2); rng=np.random.default_rng(3); o+=rng.normal(0,.0035,(h,w,1)).astype(np.float32); cv2.imwrite(sys.argv[2],(np.clip(o,0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95])

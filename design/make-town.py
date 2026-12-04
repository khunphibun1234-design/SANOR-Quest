# Cuts the illustrated town out of design/source/home-mockup.png → images/town/sanor-town.webp (transparent background).
# Usage: python3 design/make-town.py design/source/home-mockup.png images/town/sanor-town.webp
import cv2,numpy as np,sys
src,out=sys.argv[1],sys.argv[2]
im=cv2.imread(src)[828:1402,8:1016].copy()
h,w=im.shape[:2];bg=np.array([237,245,252],float)
dist=np.abs(im.astype(float)-bg).sum(2)
# background = pixels close to the cream colour that are connected to the border
close=(dist<26).astype(np.uint8)
n,lab=cv2.connectedComponents(close,connectivity=4)
border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
bgmask=np.isin(lab,list(border))
alpha=np.where(bgmask,0,255).astype(np.uint8)
# soft edge: ramp alpha by colour distance within 2px of the background
edge=cv2.dilate(bgmask.astype(np.uint8),np.ones((5,5),np.uint8)).astype(bool)&~bgmask
alpha[edge]=np.clip((dist[edge]-8)/40*255,0,255).astype(np.uint8)
alpha=cv2.GaussianBlur(alpha,(3,3),0)
rgba=np.dstack([im,alpha])
ys,xs=np.where(alpha>8);rgba=rgba[max(0,ys.min()-4):ys.max()+5,max(0,xs.min()-4):xs.max()+5]
cv2.imwrite(out,rgba,[cv2.IMWRITE_WEBP_QUALITY,90]);print(rgba.shape)

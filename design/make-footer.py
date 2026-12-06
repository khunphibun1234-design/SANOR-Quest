# Cuts the compass mark and the river-town engraving out of design/source/footer-mockup.png
# → images/footer/compass.webp and images/footer/river-town.webp (transparent edges, for the dark green footer #08231a).
# Usage: python3 design/make-footer.py design/source/footer-mockup.png images/footer
import cv2,numpy as np,sys
src,out=sys.argv[1],sys.argv[2]
im=cv2.imread(src);bg=np.array([26,35,8],float)
def keyed(c,lo,hi):
    d=np.abs(c.astype(float)-bg).sum(2);return np.clip((d-lo)/(hi-lo)*255,0,255).astype(np.uint8)
# compass: alpha from distance to the background colour
c=im[30:175,55:205];a=keyed(c,18,70)
ys,xs=np.where(a>10);c,a=c[ys.min():ys.max()+1,xs.min():xs.max()+1],a[ys.min():ys.max()+1,xs.min():xs.max()+1]
cv2.imwrite(out+'/compass.webp',np.dstack([c,a]),[cv2.IMWRITE_WEBP_QUALITY,95])
# engraving: keep it opaque but fade every edge into the background, and key out the plain background
t=im[20:525,820:1681];h,w=t.shape[:2]
yy,xx=np.mgrid[0:h,0:w]
fade=np.minimum.reduce([np.clip(xx/110,0,1),np.clip((w-1-xx)/30,0,1),np.clip(yy/40,0,1),np.clip((h-1-yy)/70,0,1)])
a=np.maximum(keyed(t,14,60)/255,0)*fade
a[400:,:70]=0   # the end of the mockup's tagline ("…together.") reaches into this corner
cv2.imwrite(out+'/river-town.webp',np.dstack([t,(a*255).astype(np.uint8)]),[cv2.IMWRITE_WEBP_QUALITY,88])
print('ok',c.shape,t.shape)

from PIL import Image; import numpy as np, cv2
a=np.array(Image.open('qr/character.png').convert('RGB')).astype(int)
H,W,_=a.shape
lum=(a*[0.299,0.587,0.114]).sum(2)
dark=(lum<70).astype(np.uint8)
# flood fill background from border over non-dark pixels
reg=(1-dark).astype(np.uint8)
n,lab=cv2.connectedComponents(reg,connectivity=4)
border=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1])
bg=np.isin(lab,[b for b in border if b!=0]) & (reg==1)
char=~bg
ys,xs=np.where(char); print('char bbox',xs.min(),xs.max(),ys.min(),ys.max(), char.sum())
r,g,b=a[...,0],a[...,1],a[...,2]
glass=char&(r>225)&(g>170)&(b<215)&~((r>250)&(g>235)&(b>215))
ys,xs=np.where(glass); print('glass bbox',xs.min(),xs.max(),ys.min(),ys.max())
head=char&(r>250)&(g>232)&(b>215)
ys,xs=np.where(head); print('head bbox',xs.min(),xs.max(),ys.min(),ys.max())
dbg=np.zeros((H,W,3),np.uint8); dbg[char]=(80,80,80); dbg[glass]=(255,200,0); dbg[head]=(255,255,255)
Image.fromarray(dbg).save('qr/_debug_seg.png')
np.save('qr/_char.npy',char)

"""crew3b: Jayden with both arms down. his talking drawing keeps only the mouth from the old one"""
import cv2,numpy as np
b=cv2.imread('cut/crew3b.png',-1);t=cv2.imread('cut/crew3-talk.png',-1);m=np.zeros(b.shape[:2],np.uint8);cv2.ellipse(m,(1008,258),(33,30),-8,0,360,255,-1);m=cv2.GaussianBlur(m,(0,0),3)[...,None]/255.
o=t.copy();o[:,780:1235]=b[:,780:1235];o[...,:3]=(o[...,:3]*(1-m)+t[...,:3]*m).astype(np.uint8);cv2.imwrite('cut/crew3b-talk.png',o)

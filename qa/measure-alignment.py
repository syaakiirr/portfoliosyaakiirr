from PIL import Image
import numpy as np

a = Image.open('public/images/syakir-portrait.jpeg').convert('L').resize((300,400))
b = Image.open('public/images/syakir-dev.png').convert('L').resize((300,400))
target = np.asarray(a,dtype=float)[205:300,100:200]
target = (target-target.mean())/target.std()
best = (-1,None)
for scale in np.arange(.85,1.151,.01):
    resized=b.resize((int(300*scale),int(400*scale)))
    arr=np.asarray(resized,dtype=float)
    for dy in range(-40,41,2):
        for dx in range(-10,11,2):
            x=int((arr.shape[1]-300)/2)+100+dx
            y=int((arr.shape[0]-400)/2)+205+dy
            crop=arr[y:y+95,x:x+100]
            if crop.shape!=target.shape: continue
            score=np.mean(target*(crop-crop.mean())/max(crop.std(),1))
            if score>best[0]:best=(float(score),(float(scale),dx,dy))
print(best)

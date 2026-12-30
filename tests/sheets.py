import sys,glob; from PIL import Image
O=sys.argv[1]; dy=int(sys.argv[2]) if len(sys.argv)>2 else 0; F=sorted(glob.glob(O+'/0*.png')); I=[Image.open(f).convert('RGB') for f in F]
def sheet(n,box,cols,w,pick=None):
    box=(box[0],box[1]+dy,box[2],box[3]+dy) if n in('mouth',) else box
    P=[I[i] for i in (pick or range(len(I)))]; h=int(w*(box[3]-box[1])/(box[2]-box[0])); S=Image.new('RGB',(cols*w,-(-len(P)//cols)*h))
    for i,p in enumerate(P): S.paste(p.crop(box).resize((w,h),Image.LANCZOS),((i%cols)*w,i//cols*h))
    S.save(f'{O}/{n}.jpg',quality=93)
sheet('head',(280,20,720,460),4,500); sheet('mouth',(370,110,630,300),4,520); sheet('hands',(220,560,780,1000),3,640,range(0,12,2)); sheet('chest',(220,270,780,720),2,900,[0,5,7,10]); sheet('full',(150,0,850,1000),4,480,[0,3,6,9])

import sys,glob
from PIL import Image
fs=sorted(glob.glob('build/stills/*.jpg')); out=sys.argv[1]; cols=2
ims=[Image.open(f).resize((960,540)) for f in fs]; rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(960*cols,540*rows))
for i,im in enumerate(ims): S.paste(im,((i%cols)*960,(i//cols)*540))
S.save(out,quality=85)

import json, subprocess, numpy as np, wave
from scipy.signal import butter, sosfilt
SR=48000; TOT=59.3; N=int(TOT*SR); x=np.arange(N)/SR; rng=np.random.default_rng(3)
def flt(a,f,k='low',o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),np.asarray(a,np.float32)).astype(np.float32)
def tt(d): return np.arange(int(d*SR))/SR
def nz(d): return rng.standard_normal(int(d*SR)).astype(np.float32)
def add(buf,s,t,g=1.):
    i=int(t*SR); s=np.asarray(s,np.float32)
    if i<0: s=s[-i:]; i=0
    j=min(len(buf),i+len(s))
    if i<len(buf): buf[i:j]+=s[:j-i]*g
mtof=lambda m:440*2**((m-69)/12)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','build/voz.mp3','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).copy()
voice=np.zeros(N,np.float32); add(voice,v*1.25,0)
mus=np.zeros(N,np.float32); sfx=np.zeros(N,np.float32)
BPM=100; B=60/BPM
def kick(): s=tt(.35); return np.sin(2*np.pi*(45+90*np.exp(-s*30))*s)*np.exp(-s*9)
def hat(): s=tt(.06); return flt(nz(.06),7000,'high')*np.exp(-s*70)
def clap(): s=tt(.2); return flt(nz(.2),[900,3500],'band')*np.exp(-s*22)
prog=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]  # Am F C G
def pad(ms,d):
    s=tt(d); y=sum(np.sin(2*np.pi*mtof(m)*s)+.4*np.sin(2*np.pi*mtof(m)*1.006*s)+.25*np.sin(2*np.pi*mtof(m+12)*s) for m in ms)
    e=np.minimum(1,np.minimum(s/.3,(d-s)/.4)); return flt(y*e,1800)
def bass(m,d): s=tt(d); return flt(np.sign(np.sin(2*np.pi*mtof(m-24)*s))*np.exp(-s*2.5),400)
t=0;bar=0
while t<TOT-1.5:
    ch=prog[bar%4]; add(mus,pad(ch,4*B+.2),t,.03)
    for k in range(4):
        tb=t+k*B
        if t>=3.9: add(mus,kick(),tb,.42)
        if t>=7.6: add(mus,hat(),tb+B/2,.05); 
        if t>=7.6 and k in(1,3): add(mus,clap(),tb,.07)
        add(mus,bass(ch[0],B*.9),tb,.05 if t>=3.9 else .02)
    for k in range(8):
        if t>=18: add(mus,hat(),t+k*B/2+B/4,.025)
    t+=4*B; bar+=1
# duck
e=flt(np.abs(voice),5); duck=1-.5*np.clip(e/(e.max()*.1+1e-9),0,1); mus*=flt(duck,3)
mus*=np.clip(x/.3,0,1)*np.clip((TOT-x)/2.5,0,1)
# sfx
s=tt(1.4); add(sfx,np.sin(2*np.pi*(40+60*np.exp(-s*6))*s)*np.exp(-s*3)+flt(nz(1.4),2000)*np.exp(-s*10)*.6,0,.55)  # impacto inicial
def whoosh(d=.5): s=tt(d); f=flt(nz(d),[500,4500],'band'); return f*np.sin(np.pi*s/d)**2
for c in [3.95,7.62,18.15,30.5,34.95,40.98,50.55]: add(sfx,whoosh(),c-.3,.16); s=tt(.5); add(sfx,np.sin(2*np.pi*60*s)*np.exp(-s*12),c,.25)
def pop(f=1100): s=tt(.1); return np.sin(2*np.pi*(f+700*s/.1)*s)*np.exp(-s*40)
for a in [11.6,12.48,13.04,15.36,22.32,23.12,24.4,25.2,52.8,53.44,54.4]: add(sfx,pop(),a,.08)
for i in range(6): add(sfx,pop(700+i*120),30.9+i*.42,.07)
for i in range(6): add(sfx,pop(600+i*90),i*.1,.05)
def ding(m): s=tt(.6); return (np.sin(2*np.pi*mtof(m)*s)+.3*np.sin(2*np.pi*mtof(m)*3*s)*np.exp(-s*12))*np.exp(-s*6)
for a in [36.51,38.4,39.75]: add(sfx,ding(84),a,.07)
add(sfx,ding(76),14.2,.06); 
out=voice+mus+sfx; out=np.tanh(out*1.05)/1.05; out*=.9/(np.abs(out).max()+1e-9)
with wave.open('build/mix.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes())
print('ok')

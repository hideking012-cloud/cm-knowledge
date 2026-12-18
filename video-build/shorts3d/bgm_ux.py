import numpy as np, wave
sr=44100; T=80.0; n=int(sr*T); t=np.arange(n)/sr
hz=lambda m:440*2**((m-69)/12)
CH=[[50,57,62,69],[46,53,58,65],[48,55,60,67],[45,52,57,64]]
out=np.zeros(n)
seg=4.0
def lp(x,a):
    y=np.empty_like(x); acc=0.0
    # one-pole lowpass, vectorised via lfilter-like recursion in chunks
    from scipy.signal import lfilter
    return lfilter([a],[1,a-1],x)
for k in range(int(T/seg)+1):
    s0=k*seg; ch=CH[k%4]
    i0=int(s0*sr); i1=min(n,int((s0+seg+1.2)*sr))
    if i0>=n: break
    tt=t[i0:i1]-s0
    env=np.minimum(1,tt/1.2)*np.clip((seg+1.2-tt)/1.2,0,1)
    for m in ch:
        f=hz(m)
        w=(2*((tt*f)%1)-1)+(2*((tt*f*1.004)%1)-1)
        out[i0:i1]+=w*env*0.05
out=lp(out,0.06)
# soft pulse on bass note each beat (0.5s)
for b in np.arange(0,T,0.5):
    k=int(b//seg)%4; f=hz(CH[k][0]-12); i0=int(b*sr); i1=min(n,i0+int(.35*sr)); tt=t[i0:i1]-b
    out[i0:i1]+=np.sin(2*np.pi*f*tt)*np.exp(-tt*9)*0.10
# fade in/out
out*=np.minimum(1,t/2.0)*np.clip((T-t)/3.0,0,1)
out/=np.max(np.abs(out))*1.6
st=np.stack([out,np.roll(out,int(sr*0.012))],1)
with wave.open('bgm.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((st*32767).astype('<i2').tobytes())
print('ok')

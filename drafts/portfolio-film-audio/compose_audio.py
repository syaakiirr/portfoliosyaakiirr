import numpy as np
import wave
from pathlib import Path
SR=44100
DURATION=24
rng=np.random.default_rng(17)
n=SR*DURATION
music=np.zeros((n,2),dtype=np.float64)
fx=np.zeros_like(music)
def add(dst,signal,start,gain=1,pan=0):
    offset=int(start*SR)
    if offset<0: signal=signal[-offset:];offset=0
    count=min(len(signal),n-offset)
    if count<=0:return
    dst[offset:offset+count,0]+=signal[:count]*gain*np.sqrt((1-pan)/2)
    dst[offset:offset+count,1]+=signal[:count]*gain*np.sqrt((1+pan)/2)
def time(d):return np.arange(int(d*SR))/SR
def note(m):return 440*2**((m-69)/12)
# Four evolving chord voicings, ducked gently against the quarter-note pulse.
chords=[[50,57,60,64],[46,53,57,60],[53,60,64,69],[48,55,58,62]]
for bar in range(12):
    t=time(2.7); chord=chords[bar%4]
    pad=sum(np.sin(2*np.pi*note(m)*t+.4*i)+.25*np.sin(2*np.pi*note(m)*1.003*t) for i,m in enumerate(chord))/5
    env=np.minimum(t/.45,1)*np.minimum((2.7-t)/.7,1)
    duck=.45+.55*(1-np.exp(-((t+bar*2)%0.5)*11))
    add(music,pad*env*duck,bar*2,.13,-.22 if bar%2 else .22)
for beat in range(48):
    start=beat*.5
    if 2<=start<21:
        t=time(.4); phase=2*np.pi*(48*t+92*.035*(1-np.exp(-t/.035)))
        kick=np.sin(phase)*np.exp(-t*13)+rng.normal(0,1,len(t))*np.exp(-t*280)*.15
        add(music,kick,start,.62)
        t=time(.23); root=chords[(beat//4)%4][0]-12
        bass=(np.sin(2*np.pi*note(root)*t)+.25*np.sin(4*np.pi*note(root)*t))*np.minimum(t/.012,1)*np.exp(-t*10)
        add(music,bass,start+.25,.27)
        if beat%2:
            t=time(.2); noise=rng.normal(size=len(t)); bright=noise-np.roll(noise,1)
            add(music,(bright*.22+np.sin(2*np.pi*185*t)*.2)*np.exp(-t*24),start,.28)
    for sub in range(2):
        if 2<=start<21:
            t=time(.07); noise=rng.normal(size=len(t)); hat=(noise-np.roll(noise,1))*np.exp(-t*80)
            add(music,hat,start+sub*.25,.052 if sub else .035,(-1 if sub else 1)*.45)
    if 4<=start<22:
        t=time(.65); chord=chords[(beat//4)%4]; pitch=note(chord[beat%4]+12)
        bell=(np.sin(2*np.pi*pitch*t)+.28*np.sin(2*np.pi*pitch*2.01*t))*np.exp(-t*8)*np.minimum(t/.008,1)
        add(music,bell,start+.125,.095, np.sin(beat)*.55)
        add(music,bell,start+.375,.028,-np.sin(beat)*.55)
for cut in [2,6,10,14,18,21]:
    t=time(.62); noise=rng.normal(size=len(t)); sweep=np.sin(2*np.pi*(700*t+1500*t*t))
    whoosh=(noise*.28+sweep*.12)*np.sin(np.pi*t/.62)**2
    add(fx,whoosh,cut-.46,.32,-.25)
    t=time(.65); impact=np.sin(2*np.pi*(45*t+3*(1-np.exp(-t*12))))*np.exp(-t*9)
    add(fx,impact,cut,.46)
# Helmet scan, then a short resolving chime at the contact card.
t=time(1.5); scan=np.sin(2*np.pi*(180*t+500*t*t))*.5+rng.normal(size=len(t))*.06
add(fx,scan*np.sin(np.pi*t/1.5)**2,2.2,.14)
for i,pitch in enumerate([74,77,81]):
    t=time(1.9); chime=np.sin(2*np.pi*note(pitch)*t)*np.exp(-t*3.2)*np.minimum(t/.008,1)
    add(fx,chime,21+i*.1,.13,i*.4-.4)
fade=np.minimum(np.arange(n)/SR/.2,1)*np.clip((DURATION-np.arange(n)/SR)/1.35,0,1)
peak=np.max(np.abs(music+fx))
scale=.79/max(peak,.01)
out=Path(__file__).parent
for name,track in [('music.wav',music),('sound-design.wav',fx)]:
    pcm=(np.clip(track*fade[:,None]*scale,-1,1)*32767).astype('<i2')
    with wave.open(str(out/name),'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('Created original 24-second stereo music and sound-design stems.')

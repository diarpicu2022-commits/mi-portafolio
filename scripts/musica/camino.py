# Pieza original para el portafolio. Escala menor pentatónica (la misma familia del yo japonés y de la música andina).
# Koto por cuerda pulsada, flauta de bambú, colchón, bajo y percusión suave. Todo circular para que el bucle no salte.
import numpy as np,wave
sr=44100;bpm=84;b=60/bpm;bars=24;N=int(round(bars*4*b*sr));R=np.random.default_rng(7)
mix=np.zeros((N,2));rev=np.zeros((N,2))
def f(m):return 440*2**((m-69)/12)
def pon(x,t,vol=1,pan=0,send=.3):
    i=(int(t*sr)+np.arange(len(x)))%N;l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4)
    np.add.at(mix[:,0],i,x*vol*l);np.add.at(mix[:,1],i,x*vol*r);np.add.at(rev[:,0],i,x*vol*send*l);np.add.at(rev[:,1],i,x*vol*send*r)
def koto(m,d=2.6,br=.5):
    n=int(d*sr);T=int(sr/f(m)-.5);y=np.zeros(n+T);e=R.uniform(-1,1,T)
    for _ in range(int(5-4*br)):e=(e+np.roll(e,1))/2
    e-=e.mean();p=max(2,int(T*.17));e=e-np.roll(e,p);y[:T]=e/np.abs(e).max()
    k=T;g=.9975 if m>62 else .9985
    while k<n:
        s=y[k-T:k];q=np.concatenate([[y[k-T-1] if k>T else s[-1]],s[:-1]]);y[k:k+T]=g*(.5*s+.5*q);k+=T
    q=f(m)*(T+.5)/sr;y=np.interp(np.arange(int(n/q)-2)*q,np.arange(n),y[:n]);y*=np.minimum(1,np.linspace(0,8,len(y))[::-1]);return y
def flauta(m,d,v=1):
    n=int(d*sr);t=np.arange(n)/sr;vib=np.clip((t-.25)/.5,0,1)*.006*np.sin(2*np.pi*4.9*t);bend=-.035*np.exp(-t/.05)
    ph=2*np.pi*np.cumsum(f(m)*(1+vib+bend))/sr;a=np.minimum(1,t/.09)*np.minimum(1,(d-t)/.18)*(1+.12*np.sin(2*np.pi*4.9*t))
    s=np.sin(ph)+.22*np.sin(2*ph)+.09*np.sin(3*ph);w=R.normal(size=n);w=np.convolve(w,np.ones(6)/6,'same')-np.convolve(w,np.ones(40)/40,'same')
    return (s*.8+w*.16)*a*v
def colchon(ms,d):
    n=int(d*sr);t=np.arange(n)/sr;a=np.sin(np.pi*np.clip(t/d,0,1))**.7;o=np.zeros((n,2))
    for m in ms:
        for c,(q,k) in enumerate(((.0015,0),(-.0015,1))):
            h=f(m)*(1+q);o[:,c]+=np.sin(2*np.pi*h*t+k)+.3*np.sin(2*np.pi*2*h*t)+.1*np.sin(2*np.pi*3*h*t)
    return o*a[:,None]
def bajo(m,d):
    n=int(d*sr);t=np.arange(n)/sr;return (np.sin(2*np.pi*f(m)*t)+.25*np.sin(4*np.pi*f(m)*t))*np.exp(-t*1.5)*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.05)
def bombo():
    n=int(.45*sr);t=np.arange(n)/sr;return np.sin(2*np.pi*(52*t+3.2*(1-np.exp(-t*26))))*np.exp(-t*9)
def semilla(v):
    n=int(.07*sr);t=np.arange(n)/sr;w=np.diff(R.normal(size=n+1));return w*np.exp(-t*70)*np.minimum(1,t/.004)*v
def madera():
    n=int(.12*sr);t=np.arange(n)/sr;return (np.sin(2*np.pi*880*t)+.5*np.sin(2*np.pi*1320*t))*np.exp(-t*48)
# acordes (raíz, colchón): Em7, G, D, A / Em7, C, G, D
A=[(40,(52,59,62,67)),(43,(50,55,59,64)),(38,(50,57,62,66)),(45,(52,57,59,64)),(40,(52,59,62,67)),(36,(48,55,59,64)),(43,(50,55,59,62)),(38,(50,57,62,64))]
# E G A B D pentatónica
P1=[(0,76,1),(1,74,.5),(1.5,71,1.5),(3,69,1),(4,71,2.5),(6.5,67,.5),(7,69,1),(8,64,3),(11,67,1),(12,69,3.2)]
P2=[(0,71,1),(1,74,1),(2,76,1.5),(3.5,79,.5),(4,76,2),(6,74,1),(7,71,1),(8,74,1.5),(9.5,71,.5),(10,69,2),(12,67,1),(13,69,1),(14,71,1.8)]
ar=[[0,2,4,3,5,4,2,3],[0,3,2,4,5,3,4,2],[0,2,3,5,4,2,5,3]]
penta=[52,55,57,59,62,64,67,69,71,74,76,79,81]
for c in range(bars):
    t=c*4*b;r,ch=A[c%8];sec=c//8
    o=colchon(ch,4*b*1.35);i=(int(t*sr)-int(.4*sr)+np.arange(len(o)))%N;np.add.at(mix,i,o*.022);np.add.at(rev,i,o*.014)
    pon(bajo(r,2.4*b),t,.26,0,.03);pon(bajo(r+(7 if c%2 else 12),1.3*b),t+2.5*b,.17,0,.03)
    ns=[x for x in penta if x>=r+12 and (x%12 in {q%12 for q in ch} or x%12 in(4,11))][:7]
    for k,s in enumerate(ar[c%3]):
        if sec==0 and c<2 and k%2:continue
        pon(koto(ns[s%len(ns)]+ (0),2.2,.35),t+k*b/2+R.uniform(-.008,.012),.17*(1.15 if k%4==0 else .85)*R.uniform(.85,1.05),-.3+.09*k,.35)
    if c%4==3:
        for k,m in enumerate((76,79,81,83)):pon(koto(m,1.8,.6),t+3*b+k*.075,.075,.5,.6)
    if c>=2:
        pon(bombo(),t,.34,0,.05);pon(bombo(),t+2.5*b,.2,0,.05)
        for k in range(8):pon(semilla(1),t+k*b/2+(.03 if k%2 else 0),.022*(1.5 if k%4==2 else 1),.35,.1)
        pon(madera(),t+1*b,.035,-.45,.5);pon(madera(),t+3*b,.045,-.45,.5)
for ini,P,v in((4,P1,1),(12,P2,.95),(16,P1,.8),(20,P2,1)):
    for q,m,d in P:
        x=flauta(m,d*b*1.03,v);pon(x,(ini*4+q)*b,.085,.12,.75)
        if ini==16:pon(koto(m-12,2,.7),(ini*4+q)*b,.12,.3,.4)
# reverberación circular
n=int(2.4*sr);t=np.arange(n)/sr;out=np.zeros_like(mix)
for c in(0,1):
    h=R.normal(size=n)*np.exp(-t*2.6);h=np.convolve(h,np.ones(5)/5,'same');h/=np.sqrt((h**2).sum());H=np.zeros(N);H[:n]=h
    out[:,c]=mix[:,c]+.55*np.fft.irfft(np.fft.rfft(rev[:,c])*np.fft.rfft(H),N)
F=np.fft.rfftfreq(N,1/sr);curva=1/(1+(F/9500)**4)*(F/(F+28))
for c in(0,1):out[:,c]=np.fft.irfft(np.fft.rfft(out[:,c])*curva,N)
out/=np.abs(out).max();out=np.tanh(out*1.5)/np.tanh(1.5);out*=.82/np.abs(out).max()
m=int(.5*sr);w=np.concatenate([out[-m:],out,out[:m]])
with wave.open('musica.wav','wb') as a:a.setnchannels(2);a.setsampwidth(2);a.setframerate(sr);a.writeframes((w*32767).astype('<i2').tobytes())
print('bucle s',N/sr,'rms dB',20*np.log10(np.sqrt((out**2).mean())),'costura',np.abs(out[0]-out[-1]).max(),'salto medio',np.abs(np.diff(out,axis=0)).max())

for m in(64,71,76,83):
    y=koto(m,2);z=np.abs(np.fft.rfft(y*np.hanning(len(y)),2**19));k=int(f(m)*.94*2**19/sr);j=int(f(m)*1.06*2**19/sr);p=(k+z[k:j].argmax())*sr/2**19;print('nota',m,'desafine en cents',round(1200*np.log2(p/f(m)),1))

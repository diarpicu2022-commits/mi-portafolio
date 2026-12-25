# Tres piezas originales más para el portafolio, hechas con código. Uso: python canciones.py carnaval|lluvia|bits
# Todo se escribe en un círculo de N muestras para que el bucle no salte.
import sys,wave
import numpy as np
cual=sys.argv[1];sr=44100
BPM,PULSOS={'carnaval':(104,96),'lluvia':(74,96),'bits':(120,128)}[cual]
b=60/BPM;N=int(round(PULSOS*b*sr));R=np.random.default_rng(11)
mix=np.zeros((N,2));rev=np.zeros((N,2))
f=lambda m:440*2**((m-69)/12)
def pon(x,t,vol=1,pan=0,send=.3):
    i=(int(round(t*sr))+np.arange(len(x)))%N;l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4)
    for c,k in((0,l),(1,r)):np.add.at(mix[:,c],i,x*vol*k);np.add.at(rev[:,c],i,x*vol*send*k)
def cuerda(m,d,g=.9975,br=.5):
    n=int(d*sr);T=int(sr/f(m)-.5);y=np.zeros(n+T);e=R.uniform(-1,1,T)
    for _ in range(int(5-4*br)):e=(e+np.roll(e,1))/2
    e-=e.mean();p=max(2,int(T*.17));e=e-np.roll(e,p);y[:T]=e/np.abs(e).max();k=T
    while k<n:
        s=y[k-T:k];q=np.concatenate([[y[k-T-1] if k>T else s[-1]],s[:-1]]);y[k:k+T]=(g*(.5*s+.5*q))[:len(y[k:k+T])];k+=T
    q=f(m)*(T+.5)/sr;y=np.interp(np.arange(int(n/q)-2)*q,np.arange(n),y[:n]);return y*np.minimum(1,np.linspace(0,8,len(y))[::-1])
def quena(m,d,v=1):
    n=int(d*sr);t=np.arange(n)/sr;vib=np.clip((t-.18)/.3,0,1)*.006*np.sin(2*np.pi*5.6*t);bend=-.03*np.exp(-t/.03)
    ph=2*np.pi*np.cumsum(f(m)*(1+vib+bend))/sr;a=np.minimum(1,t/.035)*np.minimum(1,(d-t)/.06)
    w=R.normal(size=n);w=np.convolve(w,np.ones(5)/5,'same')-np.convolve(w,np.ones(30)/30,'same')
    return (np.sin(ph)*.8+.26*np.sin(2*ph)+.13*np.sin(3*ph)+.04*np.sin(4*ph)+w*(.14+.35*np.exp(-t/.03)))*a*v
def bajo(m,d,c=2.2):
    n=int(d*sr);t=np.arange(n)/sr;return(np.sin(2*np.pi*f(m)*t)+.3*np.sin(4*np.pi*f(m)*t)+.08*np.sin(6*np.pi*f(m)*t))*np.exp(-t*c)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.04)
def bombo(h=52,d=.5,c=9):
    n=int(d*sr);t=np.arange(n)/sr;return np.sin(2*np.pi*(h*t+3.2*(1-np.exp(-t*26))))*np.exp(-t*c)
def ruido(d,c,suave=1):
    n=int(d*sr);t=np.arange(n)/sr;w=np.diff(R.normal(size=n+1))
    if suave>1:w=np.convolve(R.normal(size=n),np.ones(suave)/suave,'same')
    return w*np.exp(-t*c)*np.minimum(1,t/.002)
def frase(P,t0,u,fn):
    q=0
    for m,d in P:
        if m:fn(m,t0+q*u,d*u)
        q+=d
    return q

if cual=='carnaval':
    # Sonsureño: compás de 6/8 con el cruce a 3/4 en el bajo. u es la corchea.
    u=b/3;Em,G,D,B7,C=(40,(64,67,71,76)),(43,(62,67,71,74)),(38,(62,66,69,74)),(47,(63,66,69,71)),(36,(60,64,67,72))
    pA=[G,G,D,D,B7,B7,Em,Em];pB=[C,C,G,G,B7,B7,Em,Em];orden=[pA,pA,pB,pB,pA,pB]
    A1=[(79,2),(81,1),(83,3),(83,2),(86,1),(83,3),(81,2),(83,1),(81,2),(78,1),(81,3),(78,3),(78,2),(79,1),(78,2),(75,1),(71,3),(75,2),(78,1),(79,2),(78,1),(76,3),(76,4),(0,2)]
    A2=A1[:17]+[(75,1),(78,1),(81,1),(79,2),(78,1),(79,1),(78,1),(75,1),(76,5),(0,1)]
    B1=[(84,2),(83,1),(84,3),(84,1),(83,1),(81,1),(79,3),(83,2),(81,1),(83,3),(83,1),(81,1),(79,1),(74,3),(75,2),(78,1),(81,3),(81,1),(79,1),(78,1),(75,3),(76,2),(78,1),(79,2),(78,1),(76,4),(0,2)]
    for x in(A1,A2,B1):assert sum(d for _,d in x)==48,sum(d for _,d in x)
    escala=[64,66,67,69,71,72,74,75,76,78,79,81,83,84,86]
    def tercera(m,ac):  # segunda voz: la nota del acorde que queda debajo
        c=[x for x in range(m-9,m-2) if x%12 in{q%12 for q in ac}];return c[-1]
    for s,prog in enumerate(orden):
        for k,(r,ac) in enumerate(prog):
            c=s*8+k;t=c*6*u
            for e,v in((0,1),(2,.55),(3,.8),(5,.6))if k%4!=3 else((0,1),(1,.45),(2,.6),(3,.85),(4,.5),(5,.7)):
                for j,m in enumerate(ac if e in(0,3)else ac[::-1]):
                    pon(cuerda(m+12,.55 if e else .9,.991,.75),t+e*u+j*.011,.085*v*R.uniform(.9,1.05),-.35,.22)
            for e,m in((0,r),(2,r+7),(4,r+12))if k%2 else((0,r),(3,r+7)):pon(bajo(m,1.7*u),t+e*u,.3,0,.03)
            if s or k>=4:
                pon(bombo(60),t,.42,0,.1);pon(bombo(78,.3,14),t+3*u,.24,.1,.1);pon(bombo(78,.25,16),t+5*u,.16,.1,.1)
                for e,v in enumerate((1,.4,.75,.9,.4,.75)):pon(ruido(.06,60),t+e*u,.03*v,.45,.1)
    for s,P in((0,A1),(1,A2),(2,B1),(3,B1),(4,A2)):
        v=.55 if s==0 else 1
        frase(P,s*48*u,u,lambda m,t,d:pon(quena(m,d*.97,v),t,.105,.15,.5))
        if s in(3,4):
            def dos(m,t,d,s=s):
                ac=orden[s][int(round((t/u-s*48)//6))][1];pon(quena(tercera(m,ac),d*.95,.8),t+.012,.07,-.2,.5)
            frase(P,s*48*u,u,dos)
    frase(B1,5*48*u,u,lambda m,t,d:[pon(cuerda(m,.5,.993,.8),t+j*u/2,.17,.3,.4) for j in range(max(1,int(round(d/u))*2-1))])
    LARGO_REV,MEZ=1.3,.32

elif cual=='lluvia':
    # Acordes con séptima, piano eléctrico, golpe suave con las corcheas atrasadas y lluvia de fondo.
    prog=[(41,(57,60,64,67)),(40,(55,59,62,66)),(38,(57,60,64,65)),(43,(53,59,62,64)),(36,(55,59,62,64)),(45,(55,60,64,67)),(38,(53,57,60,64)),(43,(53,57,59,64))]
    prog[1]=(40,(55,59,62,67))
    def piano(m,d,v=1):
        n=int(d*sr);t=np.arange(n)/sr;h=f(m);ind=1.1*v*np.exp(-t*3.2)
        x=np.sin(2*np.pi*h*t+ind*np.sin(2*np.pi*h*t))+.10*np.sin(2*np.pi*h*7*t)*np.exp(-t*18)
        return x*np.exp(-t*(1.0+m/90))*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.12)*(1+.13*np.sin(2*np.pi*4.3*t))
    def campana(m,d):
        n=int(d*sr);t=np.arange(n)/sr;return(np.sin(2*np.pi*f(m)*t)+.22*np.sin(2*np.pi*f(m)*4*t)*np.exp(-t*7))*np.exp(-t*2.1)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.1)
    atras=.62
    for c in range(24):
        t=c*4*b;r,ac=prog[c%8];s=c//8
        for q,d,v in((0,2.3,1),(1+atras,1.0,.55),(2.5+.06,1.6,.8))if c%2==0 else((0,1.8,.95),(2,2.0,.75)):
            for j,m in enumerate(ac):pon(piano(m,d*b*1.15,v),t+q*b+j*.014+R.uniform(0,.008),.085*v,-.25+.16*j,.35)
        pon(bajo(r,1.6*b,1.2),t,.34,0,.02);pon(bajo(r+7 if c%2 else r,1.0*b,1.8),t+(2+atras)*b,.24,0,.02)
        if c>=2:
            pon(bombo(50),t,.42,0,.03);pon(bombo(50),t+(2+atras)*b,.32,0,.03)
            for q in(1,3):pon(ruido(.16,26,3),t+q*b+.012,.16,.05,.35);pon(bombo(185,.09,40),t+q*b+.012,.12,.05,.3)
            for k in range(8):pon(ruido(.045,95),t+(k//2+(atras if k%2 else 0))*b+R.uniform(0,.006),.03*(.55 if k%2 else 1),.3,.05)
    M1=[(1,76,1),(2,79,.62),(2.62,81,1.4),(4.62,79,.4),(5,76,1),(6,74,1.6),(8.62,72,.4),(9,74,1),(10,76,.62),(10.62,72,1.6),(13,71,.62),(13.62,74,1.8)]
    M2=[(16.62,79,.4),(17,83,1),(18,81,.62),(18.62,79,1.5),(21,76,.62),(21.62,79,.4),(22,76,1.8),(24.62,77,.4),(25,76,1),(26,72,1),(27,69,1),(28,71,1),(29,74,.62),(29.62,76,2)]
    for s,ms in((0,M2),(1,M1+M2),(2,M1+M2)):
        for q,m,d in ms:pon(campana(m if s<2 else m,d*b+1.2),(s*32+q)*b+R.uniform(0,.012),.085,.3,.6)
    def capa(fr,vol):
        for c in(0,1):
            X=np.fft.rfft(R.normal(size=N));F=np.fft.rfftfreq(N,1/sr);y=np.fft.irfft(X*fr(F),N);mix[:,c]+=y/y.std()*vol
    capa(lambda F:(F>500)*np.exp(-((np.log2(np.maximum(F,1)/2600))/1.3)**2),.012)
    for _ in range(520):pon(np.sin(2*np.pi*R.uniform(1400,4200)*np.arange(int(.018*sr))/sr)*np.exp(-np.arange(int(.018*sr))/sr*260),R.uniform(0,N/sr),.012*R.uniform(.2,1),R.uniform(-1,1),.5)
    LARGO_REV,MEZ=1.9,.45

else:
    # Ocho bits: dos pulsos, un triángulo y ruido, como una consola. Los armónicos se cortan antes de 9 kHz.
    def pulso(m,d,an=.25,c=3.,v=1):
        n=int(d*sr);t=np.arange(n)/sr;h=f(m);x=np.zeros(n)
        for k in range(1,int(9000/h)+1):x+=np.sin(np.pi*k*an)/k*np.cos(2*np.pi*k*h*t*1.0-np.pi*k*an)*np.exp(-(k*h/7000)**2)
        return x*.9*np.exp(-t*c)*np.minimum(1,t/.003)*np.minimum(1,(d-t)/.012)*v
    def tri(m,d):
        n=int(d*sr);t=np.arange(n)/sr;return sum((-1)**i*np.sin(2*np.pi*(2*i+1)*f(m)*t)/(2*i+1)**2 for i in range(6))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.015)
    C,G,Am,F,Dm,E=(36,(60,64,67)),(43,(59,62,67)),(45,(60,64,69)),(41,(60,65,69)),(38,(62,65,69)),(40,(59,64,68))
    X=[C,G,Am,F,C,G,F,G];Y=[Am,F,C,G,Dm,Am,F,G];orden=[X,X,Y,X]
    # pares nota, semicorcheas de a dos (corcheas)
    P1=[(76,1),(79,1),(84,2),(83,1),(79,1),(74,2),(76,1),(74,1),(72,2),(69,3),(0,1),(72,1),(74,1),(76,2),(79,1),(76,1),(74,2),(71,2),(72,1),(74,1),(72,1),(69,1),(67,4)]
    P1=[(76,1),(79,1),(84,2),(79,1),(76,1),(79,2), (74,1),(79,1),(83,2),(79,1),(74,1),(79,2), (72,1),(76,1),(81,2),(76,1),(72,1),(76,2), (69,1),(72,1),(77,3),(76,1),(74,1),(72,1),
        (76,1),(79,1),(84,2),(79,1),(84,1),(88,2), (86,1),(83,1),(79,2),(83,1),(79,1),(74,2), (77,1),(81,1),(84,2),(81,1),(77,1),(72,2), (74,1),(77,1),(79,2),(83,1),(79,1),(74,1),(0,1)]
    P2=[(81,3),(79,1),(76,2),(72,2), (77,3),(76,1),(72,2),(69,2), (79,3),(76,1),(72,2),(76,2), (74,4),(0,1),(74,1),(76,1),(77,1),
        (81,3),(77,1),(74,2),(77,2), (76,3),(72,1),(69,2),(72,2), (77,2),(76,1),(74,1),(72,2),(77,2), (79,2),(77,1),(74,1),(71,2),(74,2)]
    for p in(P1,P2):assert sum(d for _,d in p)==64,sum(d for _,d in p)
    e=b/2
    for s,pr in enumerate(orden):
        for k,(r,ac) in enumerate(pr):
            t=(s*8+k)*4*b
            for q in range(8):pon(tri(r+(12 if q%2 else 0),e*.86),t+q*e,.24,0,0)
            for q in range(16):
                m=(list(ac)+[ac[0]+12])[(0,1,2,3,2,1)[q%6] if s!=2 else q%4];pon(pulso(m,e/2*.95,.5,9),t+q*e/2,.05,-.4,.25)
            if s or k>=4:
                for q in(0,2):pon(bombo(58,.18,20),t+q*b,.4,0,0);pon(ruido(.12,30,2),t+(q+1)*b,.11,0,.1)
                for q in range(8):pon(ruido(.03,120),t+q*e,.028*(1 if q%2 else .6),.25,0)
    for s,P,an in((0,P1,.25),(1,P1,.25),(2,P2,.5),(3,P1,.125)):
        frase(P,s*64*e,e,lambda m,t,d:pon(pulso(m,d*.94,an,2.4),t,.12,.2,.3))
        if s in(1,3):frase(P,s*64*e+.75*e,e,lambda m,t,d:pon(pulso(m,d*.6,an,5),t,.035,-.5,.3))
    LARGO_REV,MEZ=.8,.25

n=int(LARGO_REV*sr);t=np.arange(n)/sr;out=np.zeros_like(mix)
for c in(0,1):
    h=R.normal(size=n)*np.exp(-t*6.2/LARGO_REV);h=np.convolve(h,np.ones(5)/5,'same');h/=np.sqrt((h**2).sum());H=np.zeros(N);H[:n]=h
    out[:,c]=mix[:,c]+MEZ*np.fft.irfft(np.fft.rfft(rev[:,c])*np.fft.rfft(H),N)
F=np.fft.rfftfreq(N,1/sr);tapa={'carnaval':9500,'lluvia':5200,'bits':8500}[cual];curva=1/(1+(F/tapa)**4)*(F/(F+28))
for c in(0,1):out[:,c]=np.fft.irfft(np.fft.rfft(out[:,c])*curva,N)
out/=np.abs(out).max();g=1.5
# Mismo volumen percibido que la primera pieza
for _ in range(30):
    y=np.tanh(out*g)/np.tanh(max(g,1));r=np.sqrt((y**2).mean());g*=(10**(float(sys.argv[2] if len(sys.argv)>2 else -17)/20)/r)**.6
out=np.clip(y,-.9,.9);print(cual,'bucle s',round(N/sr,4),'ganancia',round(g,2),'rms dB',round(20*np.log10(np.sqrt((out**2).mean())),1),'pico',round(np.abs(out).max(),2),'costura',round(np.abs(out[0]-out[-1]).max(),4))
m=int(.5*sr);w=np.concatenate([out[-m:],out,out[:m]])
with wave.open(cual+'.wav','wb') as a:a.setnchannels(2);a.setsampwidth(2);a.setframerate(sr);a.writeframes((w*32767).astype('<i2').tobytes())

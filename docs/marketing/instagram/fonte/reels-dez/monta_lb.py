import json,subprocess,sys
tipo,capa,segs,legs,cta=sys.argv[1],sys.argv[2],json.loads(sys.argv[3]),json.loads(sys.argv[4]),sys.argv[5]
d=json.load(open(f'raw/{tipo}.json')); off=d['M']['primeiroQuadro']
AUD='/home/claude/lbtmp/audio/'
inp=['-i',f'raw/{tipo}cfr.mp4','-loop','1','-t','4','-i',capa,'-loop','1','-t','40','-i','fundo_lb.png']
fc=[]; n=len(segs); fc.append(f"[0:v]split={n}"+''.join(f'[s{i}]' for i in range(n)))
for i,(a,b) in enumerate(segs): fc.append(f"[s{i}]trim={a-off:.3f}:{b-off:.3f},setpts=PTS-STARTPTS,scale=702:1560,setsar=1[t{i}]")
fc.append(''.join(f'[t{i}]' for i in range(n))+f"concat=n={n}:v=1:a=0[cel]")
tot=sum(b-a for a,b in segs)
fc.append(f"[2:v]fps=30,trim=0:{tot:.3f},setpts=PTS-STARTPTS[bg];[bg][cel]overlay=189:262:shortest=1[comp]")
fc.append("[1:v]fps=30,scale=1080:1920,setsar=1[capa];[comp][capa]concat=n=2:v=1:a=0,format=yuv420p[base]")
last='base'; k=3
for (txt,s,e) in legs:
    fn=f'leg/{tipo}_{k}.png'; subprocess.run(['node','legenda.js',fn,txt,'lb','topo'],check=True)
    inp+=['-i',fn]; fc.append(f"[{last}][{k}:v]overlay=enable='between(t,{s},{e})'[l{k}]"); last=f'l{k}'; k+=1
fn=f'leg/{tipo}_cta.png'; subprocess.run(['node','legenda.js',fn,cta,'lb','baixo'],check=True); inp+=['-i',fn]
fc.append(f"[{last}][{k}:v]overlay=enable='gte(t,{tot+0.3:.2f})',fade=t=in:st=0:d=0.3,fade=t=out:st={tot+3.5:.2f}:d=0.5[v]"); k+=1
# áudio: falas do app dentro de cada trecho
mix=[]; pos=0
for (a,b) in segs:
    for t,src in d['aud']:
        if a-0.05<=t<b-0.3:
            f=AUD+src.split('/')[-1]; inp+=['-i',f]; dl=int((pos+t-a)*1000); dur=b-t
            fc.append(f"[{k}:a]atrim=0:{dur:.3f},afade=t=out:st={max(dur-0.25,0):.3f}:d=0.25,adelay={dl}|{dl},aresample=44100,aformat=channel_layouts=stereo[a{k}]"); mix.append(f'[a{k}]'); k+=1
    pos+=b-a
fc.append(''.join(mix)+f"amix=inputs={len(mix)}:normalize=0:duration=longest,apad,atrim=0:{tot+4:.3f},loudnorm=I=-14:TP=-1.5,aresample=44100[aud]")
cmd=['ffmpeg','-v','error','-y']+inp+['-filter_complex',';'.join(fc),'-map','[v]','-map','[aud]','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','192k','-t',f'{tot+4:.3f}','-movflags','+faststart',f'out-{tipo}.mp4']
subprocess.run(cmd,check=True); print('ok',tot+4)

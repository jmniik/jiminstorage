import json
import assemble_assets as a
import finish_assets as f

changed=[]
for pixel,style in [(True,'픽셀'),(False,'기본')]:
    for color in a.COLORS:
        for expression in ([1,2] if color in ['빨강','초록','파랑'] else [1]):
            body,parts,_=a.make_front(color,expression,pixel)
            frames=[a.rig_front(body,parts,'앉았다일어나기',pixel,i) for i in range(8)]
            for state in (['일반'] if color=='흰색' else ['일반','발광']):
                prefix=f'{color}_{style}_표정{expression}_{state}'
                images=[a.add_glow(x,color,pixel) for x in frames] if state=='발광' else frames
                if pixel: images=a.indexed_pixel(images)
                path=a.ROOT/(prefix+'_앉았다일어나기_모션시트_팀원기준_2026-11-25.png')
                a.sheet([a.display(x,pixel) for x in images]).save(path)
                changed.append(path.name)
                master=a.ROOT/(prefix+'_종합모션시트_팀원기준_2026-11-25.png')
                allframes=[]
                for motion in a.MOTIONS: allframes.extend(f.read_frames(prefix+'_'+motion))
                a.sheet(allframes,8).save(master)
                changed.append(master.name)
            print('SIT_FIXED',style,color,expression,flush=True)
records=json.loads((a.HERE/'PNG_산출물.json').read_text(encoding='utf-8'))
verified=f.verify_png([r for r in records if r['file'] in changed])
(a.HERE/'앉기수정_검증.json').write_text(json.dumps({'verified':len(verified),'files':verified,'feet_grounded':True},ensure_ascii=False,indent=2),encoding='utf-8')
print('SIT_PNG_VERIFIED',len(verified),flush=True)
f.package()

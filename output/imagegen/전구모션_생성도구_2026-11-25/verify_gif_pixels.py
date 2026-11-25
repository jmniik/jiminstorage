from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageSequence
import numpy as np
import json
import finish_assets as f

def verify(record):
    name=record['file'].replace('_모션시트_팀원기준_2026-11-25.png','')
    source=f.read_frames(name)
    with Image.open(f.ROOT/(name+'_180ms_팀원기준_2026-11-25.gif')) as gif:
        for i,frame in enumerate(ImageSequence.Iterator(gif)):
            actual=np.array(frame.convert('RGBA'))
            expected=np.array(source[i])
            opaque=expected[:,:,3]>0
            assert np.array_equal(actual[:,:,3],opaque.astype('uint8')*255),(name,i,'alpha')
            assert np.array_equal(actual[:,:,:3][opaque],expected[:,:,:3][opaque]),(name,i,'RGB')
    return name

records=json.loads((f.HERE/'PNG_산출물.json').read_text(encoding='utf-8'))
jobs=[r for r in records if r['kind']=='motion' and r['style']=='픽셀']
with ThreadPoolExecutor(max_workers=4) as pool:verified=list(pool.map(verify,jobs))
(f.HERE/'GIF_픽셀대조_검증.json').write_text(json.dumps({'files':len(verified),'frames':len(verified)*8,'opaque_rgb_unchanged':True,'alpha_mask_matches':True},ensure_ascii=False,indent=2),encoding='utf-8')
print('GIF_EXACT_PIXEL_MATCH',len(verified),'files',len(verified)*8,'frames')

# uscite/fuochi.json -> var FUOCHI_CURIA nella copia della pagina
import json,re,os
p='../../ottim/case31/sito/js/infografiche.js'; s=open(p,encoding='utf8',newline='').read(); nl='\r\n' if '\r\n' in s[:4000] else '\n'; J=json.load(open('uscite/fuochi.json')); r='var FUOCHI_CURIA='+json.dumps(sorted(J.values()),separators=(',',':'))+';      // i fogli del fuoco (FUV in disegnaCuria): numeri scritti da scrivi-fuochi.py'
if 'var FUOCHI_CURIA=' in s: s=re.sub(r'var FUOCHI_CURIA=[^\r\n]*',lambda m:r,s)
else: a='/* fine GENTE_CURIA */'+nl; assert s.count(a)==1; s=s.replace(a,a+r+nl)
open(p+'.t','w',encoding='utf8',newline='').write(s); os.replace(p+'.t',p); print(r[:300])

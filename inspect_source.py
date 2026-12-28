import re, pathlib, base64, json
s=pathlib.Path(r'C:\Users\mohd mustufa\Desktop\Texta-Recruitment.html').read_text(encoding='utf-8')
assets=[]
def extract(m):
    mime, data=m.group(1),m.group(2)
    ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/svg+xml':'svg','font/woff2':'woff2'}.get(mime,'bin')
    folder=pathlib.Path('public/assets'); folder.mkdir(parents=True,exist_ok=True)
    name=f'asset-{len(assets)}.{ext}'
    (folder/name).write_bytes(base64.b64decode(data))
    assets.append({'name':name,'mime':mime,'bytes':len(data)})
    return '/assets/'+name
s=re.sub(r'data:([^;,]+);base64,([A-Za-z0-9+/=]+)',extract,s)
pathlib.Path('reference-readable.html').write_text(s,encoding='utf-8')
print(json.dumps(assets,indent=2))
print(s[-20000:])

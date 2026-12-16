import json,subprocess,urllib.parse,sys,re,html
def get(u):
    out=subprocess.run(['curl','-sL','-m','60','-A','Mozilla/5.0','-H','Accept: application/json',u],capture_output=True).stdout
    try: return json.loads(out)
    except Exception: return {}
actid=sys.argv[1]
for title in sys.argv[2:]:
    q=f'"{title}" AND "{actid}"'
    r=get('https://indiacode.gov.in/server/api/discover/search/objects?query='+urllib.parse.quote(q)+'&dsoType=ITEM&size=5')
    objs=r.get('_embedded',{}).get('searchResult',{}).get('_embedded',{}).get('objects',[])
    done=False
    for o in objs:
        it=o['_embedded']['indexableObject']; md=it.get('metadata',{})
        if md.get('dc.identifier.act_id',[{}])[0].get('value')!=actid: continue
        txt={k:v[0]['value'] for k,v in md.items() if k not in('dc.identifier.uri',)}
        body=' '.join(str(v) for k,v in txt.items() if any(s in k for s in ['description','content','text','abstract','section']))
        body=re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',body)))
        print('=====',it['name'],'|',body[:1600]); done=True; break
    if not done: print('===== NOT FOUND',title)

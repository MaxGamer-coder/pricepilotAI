"""PricePilot AI 2.2: offline replay or explicit, single live Serper request."""
import argparse, json, os, re, sys, urllib.request
from decimal import Decimal, InvalidOperation
from urllib.parse import urlsplit

def zar(raw):
    if not isinstance(raw, str) or not re.fullmatch(r'(?:R|ZAR)\s*[\d\s.,]+', raw.strip(), re.I):
        return None
    v = re.sub(r'\s+', '', re.sub(r'^(?:ZAR|R)', '', raw.strip(), flags=re.I))
    if ',' in v and len(v.rsplit(',', 1)[1]) == 2:
        v = v.replace('.', '').replace(',', '.')
    else:
        v = v.replace(',', '')
    try:
        n = Decimal(v)
        return n if n.is_finite() and n > 0 else None
    except InvalidOperation:
        return None

def words(s):
    return re.findall(r'[a-z]+\d*|\d+[a-z]*',re.sub(r'(\d)\s+(gb|tb)\b',r'\1\2',s.lower()))

def match(query, title):
    q,t=set(words(query)),set(words(title))
    if not q or not q <= t: return False
    banned={'fe','ultra','plus','pro','max','mini','lite','edge','case','cover','protector','charger','parts','bundle'}
    if (t & banned)-q: return False
    sizes=lambda x:set(re.findall(r'\b\d+\s*(?:gb|tb)\b',x.lower()))
    qs,ts=sizes(query),sizes(title)
    return not qs or not any(v.replace(' ','') not in {s.replace(' ','') for s in qs} and int(re.match(r'\d+',v)[0])>=64 for v in ts)

def compare(data, query, budget):
    data=data.get('data',data)
    rows=data.get('shopping',data.get('shopping_results',[]))
    accepted, excluded, seen=[],[],set()
    for x in rows:
        title,source=str(x.get('title','')),str(x.get('source',''))
        price=zar(x.get('price'))
        link=x.get('link') or x.get('product_link')
        u=urlsplit(link) if isinstance(link,str) else None
        if not u or u.scheme not in ('http','https') or not u.hostname: link=None
        kind='missing' if not link else 'aggregator' if u.hostname in ('google.com','www.google.com','google.co.za','www.google.co.za') else 'merchant_candidate'
        reason=None
        if not match(query,title): reason='model or variant uncertain'
        elif price is None: reason='ZAR price unverified'
        elif price>budget: reason='over item budget'
        elif re.search(r'\bebay\b|phonesonline\.ie|desertcart\.com\.sa',source,re.I): reason='international merchant excluded'
        elif re.search(r'\b(?:verizon only|wi-fi only|locked to)\b',title,re.I): reason='restricted device'
        key=(source.casefold(),title.casefold(),str(price),link)
        if key in seen: reason='duplicate'
        seen.add(key)
        row={'title':title,'merchant':source,'price_zar':str(price) if price is not None else None,'link':link,'link_type':kind,'stock':'unknown','shipping':'unknown','total':'unknown','condition':'unknown','local_delivery':'unverified'}
        if reason: excluded.append(dict(row,reason=reason))
        else: accepted.append(row)
    accepted.sort(key=lambda x:Decimal(x['price_zar']))
    return {'query':query,'budget_zar':str(budget),'candidates':accepted,'excluded':excluded,'warning':'Candidate item prices only; retailer, condition, stock, delivery and checkout total require verification.'}

def live(query):
    key=os.getenv('SERPER_API_KEY')
    if not key: raise ValueError('Set SERPER_API_KEY for direct Serper access first.')
    req=urllib.request.Request('https://google.serper.dev/shopping',data=json.dumps({'q':query,'gl':'za','hl':'en','num':40,'autocorrect':False}).encode(),headers={'X-API-KEY':key,'Content-Type':'application/json'},method='POST')
    with urllib.request.urlopen(req,timeout=20) as response: return json.load(response)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--query',default='Samsung Galaxy S23 128GB')
    p.add_argument('--budget',type=Decimal,default=Decimal('6000'))
    m=p.add_mutually_exclusive_group(required=True)
    m.add_argument('--replay'); m.add_argument('--live',action='store_true')
    p.add_argument('--approve-provider-charge',action='store_true')
    p.add_argument('--output')
    a=p.parse_args()
    if not a.budget.is_finite() or a.budget<=0: p.error('Budget must be positive.')
    try:
        if a.live:
            if not a.approve_provider_charge: p.error('Check your Serper quota/pricing first, then add --approve-provider-charge.')
            data=live(a.query)
        else:
            with open(a.replay,encoding='utf-8') as f: data=json.load(f)
        result=compare(data,a.query,a.budget)
        result['mode']='live direct Serper' if a.live else 'recorded replay (not current prices)'
        output=json.dumps(result,indent=2,ensure_ascii=True)
        if a.output:
            with open(a.output,'w',encoding='utf-8') as f: f.write(output+'\n')
        print(output)
    except (OSError,ValueError) as e:
        print('Search failed: '+str(e),file=sys.stderr); return 1
    return 0

if __name__=='__main__': sys.exit(main())

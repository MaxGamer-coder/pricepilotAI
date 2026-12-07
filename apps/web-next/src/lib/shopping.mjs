const markets={za:'ZAR',us:'USD',gb:'GBP',de:'EUR',au:'AUD',ca:'CAD'};
export const marketCurrency=market=>markets[market];
const money=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0?Math.round(x*100)/100:null;
const safeUrl=x=>{try{const u=new URL(x);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}};
const normalize=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
export function match(query,title){
 const q=normalize(query), t=normalize(title);
 if(!q||!t)return 'uncertain';
 if(/\b(case|cover|protector|replacement|charger|compatible|for parts|bundle)\b/.test(t)&&! /\b(case|cover|protector|replacement|charger|compatible|for parts|bundle)\b/.test(q))return 'uncertain';
 const tokens=q.split(' ').filter(Boolean);
 if(!tokens.every(x=>t.split(' ').includes(x)))return 'uncertain';
 const modifiers=['fe','ultra','plus','pro','max','mini','lite','edge'];
 if(modifiers.some(x=>t.split(' ').includes(x)&&!tokens.includes(x)))return 'uncertain';
 const sizes=s=>s.match(/\b\d+\s?(?:gb|tb)\b/g)?.map(x=>x.replace(/ /g,''))??[];
 if(sizes(q).some(x=>!sizes(t).includes(x)))return 'uncertain';
 return 'candidate';
}
export function normalizeResults(data,{query,market}){
 if(!Array.isArray(data.shopping_results))return [];
 const seen=new Set(),result=[];
 for(const x of data.shopping_results.slice(0,100)){
 if(!x||typeof x.title!=='string'||typeof x.source!=='string')continue;
 const price=money(x.extracted_price),url=safeUrl(x.product_link??x.link);
 if(price===null||!url)continue;
 const key=[x.source,url,x.title].join('|');if(seen.has(key))continue;seen.add(key);
 const currency=markets[market];
 const shipping=/^free (?:delivery|shipping)$/i.test(String(x.delivery??'').trim())?0:null;
 result.push({id:key,title:x.title,store:x.source,price,currency,shipping,extraFees:null,total:null,stock:'unknown',condition:x.second_hand_condition??'unknown',delivery:x.delivery??'Unknown',url,image:safeUrl(x.thumbnail),rating:money(x.rating),reviews:money(x.reviews),match:match(query,x.title),checkedAt:new Date().toISOString()});
 }
 return result.sort((a,b)=>(a.match==='candidate'?0:1)-(b.match==='candidate'?0:1)||a.price-b.price);
}
export async function searchShopping({query,market,key,fetcher=fetch}){
 if(!key)throw new Error('Provider not configured. Add SERPAPI_KEY on the server.');
 if(!markets[market]||typeof query!=='string'||!query.trim()||query.length>180)throw new Error('Invalid query or market.');
 const url=new URL('https://serpapi.com/search.json');
 for(const [k,v] of Object.entries({engine:'google_shopping',q:query,gl:market,hl:'en',api_key:key}))url.searchParams.set(k,v);
 const res=await fetcher(url,{signal:AbortSignal.timeout(15000),cache:'no-store'});
 if(!res.ok)throw new Error('Shopping provider returned HTTP '+res.status);
 const data=await res.json();if(data.error)throw new Error('Shopping provider rejected the request.');
 return normalizeResults(data,{query,market});
}

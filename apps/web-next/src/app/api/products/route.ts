import { NextRequest, NextResponse } from 'next/server';
import { searchShopping, marketCurrency } from '../../../lib/shopping.mjs';
export const dynamic = 'force-dynamic';
export async function GET(req: NextRequest) {
 const query=req.nextUrl.searchParams.get('q')?.trim() ?? '';
 const market=req.nextUrl.searchParams.get('market') ?? 'za';
 if(!query || query.length>180 || !marketCurrency(market)) return NextResponse.json({error:'Enter a product and supported market.'},{status:400});
 if(!process.env.SERPAPI_KEY) return NextResponse.json({error:'Live search is not configured. Set SERPAPI_KEY on the server.'},{status:503});
 try {
 const offers=await searchShopping({query,market,key:process.env.SERPAPI_KEY});
 return NextResponse.json({offers,provider:'Google Shopping via SerpApi',market});
 } catch {return NextResponse.json({error:'Live provider unavailable or quota exhausted. Try again later.'},{status:502});}
}

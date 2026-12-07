import test from 'node:test';
import assert from 'node:assert/strict';
import {match,normalizeResults,searchShopping} from '../apps/web-next/src/lib/shopping.mjs';
test('variant exclusion',()=>{assert.equal(match('Galaxy S23 128GB','Galaxy S23 FE 128GB'),'uncertain');assert.equal(match('Galaxy S23 128GB','Galaxy S23 256GB'),'uncertain');assert.equal(match('Galaxy S23','Case for Galaxy S23'),'uncertain')});
test('valid candidate',()=>assert.equal(match('Galaxy S23 128GB','Samsung Galaxy S23 128GB'),'candidate'));
test('normalization and duplicate',()=>{const p={title:'Galaxy S23',source:'Test',extracted_price:5000,product_link:'https://example.com/item'};const rows=normalizeResults({shopping_results:[p,p,{...p,extracted_price:-1},{...p,product_link:'javascript:alert(1)'}]},{query:'Galaxy S23',market:'za'});assert.equal(rows.length,1);assert.equal(rows[0].shipping,null);assert.equal(rows[0].total,null);assert.equal(rows[0].currency,'ZAR')});
test('missing key',async()=>assert.rejects(searchShopping({query:'phone',market:'za',key:''}),/not configured/));
test('provider request mocked',async()=>{const r=await searchShopping({query:'phone',market:'za',key:'test',fetcher:async u=>{assert.equal(u.searchParams.get('engine'),'google_shopping');assert.equal(u.searchParams.get('gl'),'za');return {ok:true,json:async()=>({shopping_results:[]})}}});assert.deepEqual(r,[])});
test('provider failure',async()=>assert.rejects(searchShopping({query:'phone',market:'za',key:'test',fetcher:async()=>({ok:false,status:429})}),/429/));

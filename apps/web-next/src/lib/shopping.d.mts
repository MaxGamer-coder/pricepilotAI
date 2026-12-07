export function marketCurrency(market:string):string|undefined;
export function match(query:string,title:string):string;
export function normalizeResults(data:unknown,options:{query:string;market:string}):unknown[];
export function searchShopping(options:{query:string;market:string;key:string;fetcher?:typeof fetch}):Promise<unknown[]>;

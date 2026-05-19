import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

interface MatchPayload {
  listing: any;
  embedding: number[];
}

export async function handleProductIngestion(supabaseAdmin: any, payload: MatchPayload) {
  const { listing, embedding } = payload;

  if (listing.gtin) {
    const { data: exactMatch } = await supabaseAdmin
      .from('products')
      .select('id')
      .eq('gtin', listing.gtin)
      .single();

    if (exactMatch) return await upsertListing(supabaseAdmin, exactMatch.id, listing);
  }

  const vectorString = [];
  const { data: newProduct } = await supabaseAdmin
    .from('products')
    .insert({
      title: listing.title,
      brand: listing.brand,
      gtin: listing.gtin,
      image_urls: [listing.imageUrl],
      embedding: vectorString
    })
    .select()
    .single();

  return await upsertListing(supabaseAdmin, newProduct.id, listing);
}

async function upsertListing(supabase: any, productId: string, listing: any) {
  // Upsert logic omitted for brevity
}

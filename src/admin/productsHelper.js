// Products helper: try Supabase then localStorage fallback

export async function fetchProducts(supabaseClient) {
  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient.from('products').select('*').order('created_at', { ascending: false });
      if (!error && data) return data;
      console.warn('Supabase products fetch failed, falling back to localStorage:', error);
    }
  } catch (e) {
    console.warn('Supabase fetch exception, falling back to localStorage', e);
  }

  // localStorage fallback
  try {
    const raw = localStorage.getItem('brochet_products');
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse local products', e);
    return [];
  }
}

export async function saveProducts(supabaseClient, products) {
  try {
    if (supabaseClient) {
      // Upsert each product. For production use implement batched upsert via RPC or server-side privileged API.
      for (const p of products) {
        const { error } = await supabaseClient.from('products').upsert(p);
        if (error) console.warn('Supabase upsert error for product', p.id, error);
      }
      return true;
    }
  } catch (e) {
    console.warn('Supabase save exception, falling back to localStorage', e);
  }

  try {
    localStorage.setItem('brochet_products', JSON.stringify(products));
    return true;
  } catch (e) {
    console.error('Failed to write products to localStorage', e);
    return false;
  }
}

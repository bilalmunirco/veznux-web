import supabase from './_supabase.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { all } = req.query;
      let query = supabase.from('brands').select('*').order('sort_order', { ascending: true });
      if (!all) query = query.eq('visible', true);
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data);
    }
    if (req.method === 'POST') {
      const { name } = req.body;
      if (!name) return res.status(400).json({ error: 'Name required' });
      const { data: maxRow } = await supabase.from('brands').select('sort_order').order('sort_order', { ascending: false }).limit(1);
      const nextOrder = (maxRow && maxRow.length > 0 ? maxRow[0].sort_order : 0) + 1;
      const { data, error } = await supabase.from('brands').insert({ name: name.toUpperCase(), sort_order: nextOrder }).select().single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    if (req.method === 'PUT') {
      const { id, name, visible, sort_order } = req.body;
      if (!id) return res.status(400).json({ error: 'ID required' });
      const updates = {};
      if (name !== undefined) updates.name = name.toUpperCase();
      if (visible !== undefined) updates.visible = visible;
      if (sort_order !== undefined) updates.sort_order = sort_order;
      const { data, error } = await supabase.from('brands').update(updates).eq('id', id).select().single();
      if (error) throw error;
      return res.status(200).json(data);
    }
    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: 'ID required' });
      const { error } = await supabase.from('brands').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}

import supabase from './_supabase.js';

// Unified admin API — dispatches by ?resource= query param
// Resources: submissions, contacts, services, case-studies, team, testimonials

async function verifyToken(req, res) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) { res.status(401).json({ error: 'Unauthorized' }); return null; }
  const { data: { user }, error: authErr } = await supabase.auth.getUser(token);
  if (authErr || !user) { res.status(401).json({ error: 'Invalid token' }); return null; }
  return user;
}

// ── submissions / contacts ────────────────────────────────────────────────────
async function handleSubmissions(req, res) {
  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return res.status(200).json(data);
  }
  if (req.method === 'DELETE') {
    const id = req.body?.id ?? req.query?.id;
    if (!id) return res.status(400).json({ error: 'ID required' });
    const { error } = await supabase
      .from('contact_submissions')
      .delete()
      .eq('id', parseInt(id));
    if (error) throw error;
    return res.status(200).json({ ok: true });
  }
  res.status(405).json({ error: 'Method not allowed' });
}

// ── services ──────────────────────────────────────────────────────────────────
async function handleServices(req, res) {
  if (req.method === 'GET') {
    const { data, error } = await supabase.from('services').select('*').order('sort_order', { ascending: true });
    if (error) throw error;
    return res.status(200).json(data);
  }
  if (req.method === 'POST') {
    const { title, description, icon_name, features, sort_order } = req.body;
    const { data, error } = await supabase
      .from('services')
      .insert({ title, description, icon_name, features: JSON.stringify(features), sort_order })
      .select().single();
    if (error) throw error;
    return res.status(201).json(data);
  }
  if (req.method === 'PUT') {
    const { id, ...updates } = req.body;
    if (updates.features) updates.features = JSON.stringify(updates.features);
    const { data, error } = await supabase.from('services').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return res.status(200).json(data);
  }
  if (req.method === 'DELETE') {
    const { id } = req.body;
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) throw error;
    return res.status(200).json({ ok: true });
  }
  res.status(405).json({ error: 'Method not allowed' });
}

// ── case-studies ──────────────────────────────────────────────────────────────
async function handleCaseStudies(req, res) {
  if (req.method === 'GET') {
    const { data, error } = await supabase.from('case_studies').select('*').order('id', { ascending: true });
    if (error) throw error;
    return res.status(200).json(data);
  }
  if (req.method === 'POST') {
    const { brand_name, industry, revenue_growth, acos_reduction, organic_rank_improvement, conversion_lift, quote, client_name, client_role } = req.body;
    const { data, error } = await supabase
      .from('case_studies')
      .insert({ brand_name, industry, revenue_growth, acos_reduction, organic_rank_improvement, conversion_lift, quote, client_name, client_role })
      .select().single();
    if (error) throw error;
    return res.status(201).json(data);
  }
  if (req.method === 'PUT') {
    const { id, ...updates } = req.body;
    const { data, error } = await supabase.from('case_studies').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return res.status(200).json(data);
  }
  if (req.method === 'DELETE') {
    const { id } = req.body;
    const { error } = await supabase.from('case_studies').delete().eq('id', id);
    if (error) throw error;
    return res.status(200).json({ ok: true });
  }
  res.status(405).json({ error: 'Method not allowed' });
}

// ── team ──────────────────────────────────────────────────────────────────────
async function handleTeam(req, res) {
  if (req.method === 'GET') {
    const { data, error } = await supabase.from('team_members').select('*').order('sort_order', { ascending: true });
    if (error) throw error;
    return res.status(200).json(data);
  }
  if (req.method === 'POST') {
    const { name, role, specialty, avatar_url, linkedin_url, sort_order } = req.body;
    const { data, error } = await supabase
      .from('team_members')
      .insert({ name, role, specialty, avatar_url, linkedin_url, sort_order })
      .select().single();
    if (error) throw error;
    return res.status(201).json(data);
  }
  if (req.method === 'PUT') {
    const { id, ...updates } = req.body;
    const { data, error } = await supabase.from('team_members').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return res.status(200).json(data);
  }
  if (req.method === 'DELETE') {
    const { id } = req.body;
    const { error } = await supabase.from('team_members').delete().eq('id', id);
    if (error) throw error;
    return res.status(200).json({ ok: true });
  }
  res.status(405).json({ error: 'Method not allowed' });
}

// ── testimonials ──────────────────────────────────────────────────────────────
async function handleTestimonials(req, res) {
  if (req.method === 'GET') {
    const { data, error } = await supabase.from('testimonials').select('*').order('id', { ascending: true });
    if (error) throw error;
    return res.status(200).json(data);
  }
  if (req.method === 'POST') {
    const { client_name, brand, country, country_flag, rating, quote, verified } = req.body;
    const { data, error } = await supabase
      .from('testimonials')
      .insert({ client_name, brand, country, country_flag, rating, quote, verified })
      .select().single();
    if (error) throw error;
    return res.status(201).json(data);
  }
  if (req.method === 'PUT') {
    const { id, ...updates } = req.body;
    const { data, error } = await supabase.from('testimonials').update(updates).eq('id', id).select().single();
    if (error) throw error;
    return res.status(200).json(data);
  }
  if (req.method === 'DELETE') {
    const { id } = req.body;
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (error) throw error;
    return res.status(200).json({ ok: true });
  }
  res.status(405).json({ error: 'Method not allowed' });
}

// ── main handler ─────────────────────────────────────────────────────────────
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  const user = await verifyToken(req, res);
  if (!user) return; // verifyToken already sent the error response

  const resource = req.query.resource;

  try {
    switch (resource) {
      case 'submissions':
      case 'contacts':
        return await handleSubmissions(req, res);
      case 'services':
        return await handleServices(req, res);
      case 'case-studies':
        return await handleCaseStudies(req, res);
      case 'team':
        return await handleTeam(req, res);
      case 'testimonials':
        return await handleTestimonials(req, res);
      default:
        return res.status(400).json({ error: `Unknown resource: "${resource}". Valid values: submissions, contacts, services, case-studies, team, testimonials` });
    }
  } catch (err) {
    console.error('Admin API error:', err);
    res.status(500).json({ error: err.message });
  }
}

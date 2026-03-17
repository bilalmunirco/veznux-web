import supabase from './_supabase.js';
import { randomUUID } from 'crypto';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '5mb',
    },
  },
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'POST') {
      const { image, team_member_id } = req.body;
      if (!image || !team_member_id) {
        return res.status(400).json({ error: 'image (base64) and team_member_id required' });
      }

      // Extract base64 data
      const matches = image.match(/^data:image\/(\w+);base64,(.+)$/);
      if (!matches) {
        return res.status(400).json({ error: 'Invalid image format. Send as data URI.' });
      }

      const ext = matches[1];
      const base64Data = matches[2];
      const buffer = Buffer.from(base64Data, 'base64');
      const fileName = `team/${team_member_id}-${randomUUID()}.${ext}`;

      // Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, buffer, {
          contentType: `image/${ext}`,
          upsert: true,
        });

      if (uploadError) {
        // If bucket doesn't exist, store as base64 in DB directly
        const { data, error } = await supabase
          .from('team_members')
          .update({ avatar_url: image })
          .eq('id', team_member_id)
          .select()
          .single();
        if (error) throw error;
        return res.status(200).json(data);
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      // Update team member
      const { data, error } = await supabase
        .from('team_members')
        .update({ avatar_url: urlData.publicUrl })
        .eq('id', team_member_id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: err.message });
  }
}

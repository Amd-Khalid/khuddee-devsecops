import { createClient } from '@supabase/supabase-js';
import type { NextApiRequest, NextApiResponse } from 'next';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const {
      name,
      email,
      phone,
      company,
      position,
      location,
      startDate,
      duration,
      requirements,
      budget,
      additionalInfo
    } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !position || !location || !startDate || !requirements) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Insert into Supabase (table: hiring_requests)
    const { data, error } = await supabase
      .from('hiring_requests')
      .insert([
        {
          name,
          email,
          phone,
          company,
          position,
          location,
          start_date: startDate,
          duration,
          requirements,
          budget,
          additional_info: additionalInfo,
          status: 'pending',
          created_at: new Date().toISOString(),
        },
      ]);

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ message: 'Failed to submit hiring request' });
    }

    return res.status(200).json({ message: 'Hiring request submitted successfully' });
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
} 
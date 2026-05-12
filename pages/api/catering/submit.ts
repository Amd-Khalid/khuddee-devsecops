import { createClient } from '@supabase/supabase-js';
import type { NextApiRequest, NextApiResponse } from 'next';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { name, email, phone, eventDate, eventType, guestCount, message } = req.body;

    const { data, error } = await supabase
      .from('catering_requests')
      .insert([
        {
          name,
          email,
          phone,
          event_date: eventDate,
          event_type: eventType,
          guest_count: parseInt(guestCount),
          message,
          status: 'pending',
          created_at: new Date().toISOString(),
        },
      ]);

    if (error) throw error;

    return res.status(200).json({ message: 'Catering request submitted successfully' });
  } catch (error) {
    console.error('Error submitting catering request:', error);
    return res.status(500).json({ message: 'Error submitting catering request' });
  }
} 
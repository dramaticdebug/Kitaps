import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  const admins = [
    { 
      username: 'korkaksair', 
      password: '$2a$10$CwTycUXWue0Thq9StjUM0uEn8Ym3I.f7T.m.NAs3W.N3G8lT7nNNC', 
      display_name: 'Korkak Şair' 
    },
    { 
      username: 'muzeyyen', 
      password: '$2a$10$CwTycUXWue0Thq9StjUM0uEn8Ym3I.f7T.m.NAs3W.N3G8lT7nNNC', 
      display_name: 'Müzeyyen' 
    }
  ];

  try {
    const { error } = await supabase.from('admins').upsert(admins, { onConflict: 'username' });
    if (error) throw error;
    return NextResponse.json({ success: true, message: 'Admins fixed successfully!' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message });
  }
}

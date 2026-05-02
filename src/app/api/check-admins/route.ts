import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  const { data, error } = await supabase.from('admins').select('username, display_name');
  return NextResponse.json({ data, error });
}

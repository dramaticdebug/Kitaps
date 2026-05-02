import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data: authors, error } = await supabase
      .from('Author')
      .select('*');

    if (error) throw error;
    return NextResponse.json(authors);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

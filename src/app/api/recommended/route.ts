import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data: recommendations, error } = await supabase
      .from('RecommendedBook')
      .select('*, Author:recommendedById(*)')
      .order('createdAt', { ascending: false });

    if (error) throw error;
    return NextResponse.json(recommendations);
  } catch (error: any) {
    console.error('Recommended API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { data, error } = await supabase
      .from('RecommendedBook')
      .insert([body])
      .select();

    if (error) throw error;
    return NextResponse.json(data[0]);
  } catch (error: any) {
    console.error('Recommended POST Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

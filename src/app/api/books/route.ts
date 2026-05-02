import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const authorSlug = searchParams.get('author');

    let query = supabase
      .from('Book')
      .select('*, Author:authorId(*)');

    if (authorSlug) {
      // Find the author by slug first
      const { data: author } = await supabase
        .from('Author')
        .select('id')
        .eq('slug', authorSlug)
        .single();
      
      if (author) {
        query = query.eq('authorId', author.id);
      } else {
        // If author not found, return empty list
        return NextResponse.json([]);
      }
    }

    const { data: books, error } = await query.order('createdAt', { ascending: false });

    if (error) throw error;
    return NextResponse.json(books);
  } catch (error: any) {
    console.error('Books API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { data, error } = await supabase
      .from('Book')
      .insert([body])
      .select();

    if (error) throw error;
    return NextResponse.json(data[0]);
  } catch (error: any) {
    console.error('Books POST Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    const { data, error } = await supabase
      .from('Book')
      .update(updateData)
      .eq('id', id)
      .select();

    if (error) throw error;
    return NextResponse.json(data[0]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const { error } = await supabase
      .from('Book')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

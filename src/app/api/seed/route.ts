import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    // 1. Authors
    const authors = [
      { name: 'Korkak Şair', slug: 'korkak-sair', bio: 'Hüzünlü mısraların ve geceye yazılan şiirlerin kalemi.' },
      { name: 'Müzeyyen', slug: 'muzeyyen', bio: 'Zarafetin ve nostaljinin sesi, kelimelerin zarif dokunuşu.' }
    ];

    for (const author of authors) {
      await supabase.from('Author').upsert(author, { onConflict: 'slug' });
    }

    // 2. Admin User
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await supabase.from('User').upsert({
      username: 'admin',
      password: hashedPassword
    }, { onConflict: 'username' });

    return NextResponse.json({ success: true, message: 'Database seeded successfully' });
  } catch (error: any) {
    console.error('Seed Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

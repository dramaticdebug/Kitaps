const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
dotenv.config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function main() {
  console.log('Seeding Supabase...');

  // Create Authors
  const { data: korkakSair, error: a1Error } = await supabase
    .from('Author')
    .upsert({ name: 'Korkak Şair' })
    .select()
    .single();

  if (a1Error) console.error('Error adding Korkak Şair:', a1Error);

  const { data: muzeyyen, error: a2Error } = await supabase
    .from('Author')
    .upsert({ name: 'Müzeyyen' })
    .select()
    .single();

  if (a2Error) console.error('Error adding Müzeyyen:', a2Error);

  if (!korkakSair || !muzeyyen) return;

  // Create Books
  const books = [
    {
      title: 'Sessizliğin Dili',
      description: 'İçimizdeki fırtınaların sessiz tanığı olmak... Her satır bir nefes, her sayfa bir itiraf.',
      coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
      authorId: korkakSair.id,
    },
    {
      title: 'Yıldızların Altında',
      description: 'Gökyüzüne bakıp kendini arayan bir ruhun hikâyesi. Kaybolmuş anıların peşinde bir yolculuk.',
      coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
      authorId: muzeyyen.id,
    },
    {
      title: 'Gölgeler ve Işık',
      description: 'Karanlığın içinde parlamayı öğrenmek. Acının güzelliğe dönüştüğü an hakkında bir kitap.',
      coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
      authorId: korkakSair.id,
    },
  ];

  for (const book of books) {
    const { error } = await supabase.from('Book').insert(book);
    if (error) console.error(`Error adding book ${book.title}:`, error);
    else console.log(`Added book: ${book.title}`);
  }

  console.log('Seed completed!');
}

main();

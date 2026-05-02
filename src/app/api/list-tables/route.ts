import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  const { data, error } = await supabase.rpc('get_tables'); // This probably won't work without a custom function
  // Alternative: try to query postgres internal tables
  const { data: tables, error: tableError } = await supabase
    .from('information_schema.tables')
    .select('table_name')
    .eq('table_schema', 'public');
    
  return NextResponse.json({ tables, tableError });
}

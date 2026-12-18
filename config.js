// Koneksi Supabase SimpeDik (URL tanpa /rest/v1/)
const SUPABASE_URL = 'https://tcytkbznokzvtblcquvl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjeXRrYnpub2t6dnRibGNxdXZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1ODcwMjAsImV4cCI6MjExMzE2MzAyMH0.2cmp0s35b_JTJaFMPwfSg4YONATg93vn9TyJIDAlNdo';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
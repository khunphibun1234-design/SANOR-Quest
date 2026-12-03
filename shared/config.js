/* SANOR QUEST · connection settings.
 * Leave both empty to run in demo mode (class data stays in this browser; good for trying the teacher dashboard).
 * To use a real classroom server, create a Supabase project, run supabase/migrations/*.sql, then paste the
 * Project URL and the publishable key (sb_publishable_…) or legacy anon key here (Supabase → Project Settings → API Keys). The anon key is meant to be public:
 * the database rules (row level security) decide what it can do. See docs/SETUP-SUPABASE.md. */
window.SQ_CONFIG = {
  supabaseUrl: 'https://fvbsqredgkhsdhzktury.supabase.co',
  supabaseAnonKey: 'sb_publishable_l3Hwe0oT-caUQaWy05jdRw_xjLL9nvg',  // publishable (public) key, never the secret key
  // shown on schools/ (the page for teachers and school leaders), e.g. 'ครูสมชาย · โทร 08x-xxx-xxxx · LINE @sanorquest'
  contact: ''
};

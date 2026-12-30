
const SUPABASE_URL = "https://unzzfiixjvrosunptkbg.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_YXKE76zA-tpl_U38At0vhw_qCnNYCtR";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("Savours connected to Supabase!");
alert("Savours connected to Supabase successfully!");

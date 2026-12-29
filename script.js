document.getElementById('year').textContent = new Date().getFullYear();
const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('nav');
menuButton.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

(async function () {
  const SUPABASE_URL = 'https://ethecspkzmkvepbxkggn.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_D1qz6YDw5d57ftbAzAJp3A_YhRF9GcI';

  try {
    const { createClient } = await import(
      'https://esm.sh/@supabase/supabase-js@2'
    );

    window.supabaseClient = createClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY
    );

    console.log('Supabase bağlantısı hazır.');
  } catch (error) {
    console.error('Bağlantı hatası:', error);
  }
})();

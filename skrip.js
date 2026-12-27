// Daftar isi: pencarian, penanda bagian yang sedang dibaca, dan pertanyaan yang dibuka saat dicetak.
{
  const nav = document.getElementById('daftar'), cari = document.getElementById('cari'), nihil = document.getElementById('nihil');
  const kotak = document.querySelector('aside details'), sempit = matchMedia('(max-width:900px)');
  const rapikan = () => { kotak.open = !sempit.matches; }; rapikan(); sempit.addEventListener('change', rapikan);
  const bagian = [...document.querySelectorAll('main section')], teks = new Map(bagian.map((s) => [s.id, s.textContent.toLowerCase()]));
  cari.addEventListener('input', () => {
    const kata = cari.value.toLowerCase().split(/\s+/).filter(Boolean); let ada = 0;
    for (const g of nav.children) {
      let n = 0;
      for (const a of g.querySelectorAll('a')) { const ok = kata.every((k) => teks.get(a.hash.slice(1)).includes(k)); a.hidden = !ok; if (ok) n++; }
      g.hidden = !n; ada += n;
    }
    nihil.hidden = ada > 0;
  });
  cari.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = [...nav.querySelectorAll('a')].find((x) => !x.hidden); if (a) a.click(); } });
  nav.addEventListener('click', (e) => { if (e.target.closest('a') && sempit.matches) kotak.open = false; });
  const tandai = () => {
    let kini = bagian[0]; for (const s of bagian) if (s.getBoundingClientRect().top < 140) kini = s;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) kini = bagian[bagian.length - 1];
    for (const a of nav.querySelectorAll('a')) { const on = a.hash === '#' + kini.id; a.classList.toggle('kini', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }
  };
  addEventListener('scroll', tandai, { passive: true }); tandai();
  addEventListener('beforeprint', () => document.querySelectorAll('main details').forEach((d) => { d.open = true; }));
}

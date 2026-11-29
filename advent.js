'use strict';
// Adventskalender für Sophies Winter: Münzen, exklusive Schaufel- und Handschuh-Skins, Code-Skins und ein Skin-Shop.
(function () {
  const SO = window.SOPHIE; if (!SO || !window.Advent) return;
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  let owned = []; try { owned = JSON.parse(ls.get('sophie-skins') || '[]'); } catch (e) { owned = []; }
  const saveOwned = () => ls.set('sophie-skins', JSON.stringify(owned));
  const SK = {
    zuckerstange: { name: 'Zuckerstangen-Schaufel', icon: '🍬', mit: 0xffffff, cuff: 0xe8343a, handle: 0xffffff, blade: 0xe8343a, part: 0xff6a6a },
    lebkuchen: { name: 'Lebkuchen-Set', icon: '🍪', mit: 0xa8652e, cuff: 0xffffff, handle: 0x8a4a22, blade: 0xb8753e, part: 0xd8a070 },
    rentier: { name: 'Rentier-Handschuhe', icon: '🦌', mit: 0x7a4a2a, cuff: 0xd8343a, handle: 0x5a3a20, blade: 0x8a5a3a, part: 0xd8343a },
    eiskristall: { name: 'Eiskristall-Schaufel', icon: '❄️', mit: 0xbfe6ff, cuff: 0xffffff, handle: 0xdff4ff, blade: 0x9ae0ff, glow: 0x1a4a6a, part: 0x9ae0ff },
    schneemann: { name: 'Schneemann-Set', icon: '☃️', mit: 0xffffff, cuff: 0x2a2a2a, handle: 0x3a2a20, blade: 0xff9a1a, part: 0xffffff },
    stern: { name: 'Weihnachtsstern-Schaufel', icon: '⭐', mit: 0xd8343a, cuff: 0xffffff, handle: 0x8a2a2a, blade: 0xffd23a, glow: 0x553300, part: 0xffd23a },
    polarlicht: { name: 'Polarlicht-Set', icon: '🌌', mit: 0x5ad0a0, cuff: 0x9a6aff, handle: 0x2a2a5a, blade: 0x9a6aff, glow: 0x30205a, part: 0x8affc0 },
    sternenschaufel: { name: 'Sophies Sternenschaufel', icon: '🌟', mit: 0x1a2a6a, cuff: 0xffd23a, handle: 0xffd23a, blade: 0xfff2a0, glow: 0x806020, part: 0xffe27a },
    mathilda: { name: 'Mathilda-Pfoten', icon: '🐈', mit: 0xf6f3ec, cuff: 0xcf7a2e, handle: 0x1d1a18, blade: 0xcf7a2e, part: 0xf6f3ec },
    grimmel: { name: 'Grimmel-Handschuhe', icon: '😈', mit: 0x5aa83a, cuff: 0xd8343a, handle: 0x3a6a2a, blade: 0x5aa83a, part: 0x8aff6a },
    feuer: { name: 'Feuer-Schaufel', icon: '🔥', mit: 0x2a2a2a, cuff: 0xff6a1a, handle: 0x3a1a0a, blade: 0xff4a1a, glow: 0x802000, part: 0xff8a2a },
    diamant: { name: 'Diamant-Schaufel', icon: '💎', mit: 0x3a8ad8, cuff: 0xffffff, handle: 0xdff8ff, blade: 0xbff8ff, glow: 0x205a6a, part: 0xffffff },
    regenbogen: { name: 'Regenbogen-Set', icon: '🌈', mit: 0xff6ad8, cuff: 0x6ad8ff, handle: 0xffd23a, blade: 0x7aff6a, glow: 0x302040, part: 0xff9aff },
    pink: { name: 'Pinke Handschuhe', icon: '💗', mit: 0xff8ac8, cuff: 0xffffff },
    blau: { name: 'Blaue Handschuhe', icon: '💙', mit: 0x3a7ad8, cuff: 0xffffff },
    schwarzgold: { name: 'Schwarz-Gold', icon: '🖤', mit: 0x1a1a1a, cuff: 0xffd23a, handle: 0x1a1a1a },
    lila: { name: 'Lila Glitzer', icon: '💜', mit: 0x8a4ad8, cuff: 0xd8a0ff, part: 0xd8a0ff, glow: 0x201040 }
  };
  Object.assign(SO.skins, SK); SO.applySkin();
  const CODES = {'aikpu0':'mathilda', 'd17nz1':'grimmel', '3q4jm2':'feuer', '16sin50':'diamant', '51t3y2':'regenbogen'};
  function h(s) { let x = 5381; for (const ch of s) x = ((x * 33) ^ ch.charCodeAt(0)) >>> 0; return x.toString(36); }
  const ex = (id, desc) => ({ t: 'skin', kind: 'exklusiv', id, icon: SK[id].icon, name: SK[id].name, desc });
  const cd = (id, desc) => ({ t: 'skin', kind: 'code', id, icon: SK[id].icon, name: SK[id].name, desc: desc || 'Ein Code-Skin – sonst nur mit Geheimcode!' });
  const R = [
    { t: 'coins', n: 100 }, { t: 'coins', n: 150 }, { t: 'coins', n: 250 }, { t: 'coins', n: 400 }, { t: 'coins', n: 600 },
    { t: 'coins', n: 1500, icon: '💰', desc: 'Der Nikolaus hat Sophie einen ganzen Stiefel voller Münzen gefüllt!' },
    ex('zuckerstange', 'Rot-weiße Schaufel, weiße Handschuhe, rote Schneefunken.'),
    cd('mathilda'), { t: 'coins', n: 3000 },
    ex('lebkuchen', 'Riecht nach Zimt. Der Schnee krümelt golden.'),
    cd('grimmel'),
    ex('rentier', 'Braune Fäustlinge mit roten Bündchen – wie ein Rentier.'),
    { t: 'coins', n: 8000 },
    ex('schneemann', 'Weiße Handschuhe und ein Schaufelblatt wie eine Karottennase.'),
    cd('feuer'),
    ex('eiskristall', 'Eisblau und leicht leuchtend.'),
    { t: 'coins', n: 20000 },
    cd('diamant'),
    ex('stern', 'Goldene, leuchtende Schaufel mit Sternenfunken.'),
    { t: 'coins', n: 50000, icon: '💰' },
    cd('regenbogen'),
    ex('polarlicht', 'Grün-lila wie das Nordlicht über dem Gipfel.'),
    { t: 'coins', n: 100000, icon: '💰' },
    ex('sternenschaufel', 'Das Hauptgeschenk: Sophies eigene Sternenschaufel – goldener Griff, leuchtendes Blatt, Sternenfunken.')
  ];
  const SHOP = [['pink', 800], ['blau', 800], ['schwarzgold', 6000], ['lila', 25000]].map(([id, price]) => ({ id, name: SK[id].name, icon: SK[id].icon, price }));
  const grant = id => { if (!owned.includes(id)) owned.push(id); saveOwned(); };
  const css = document.createElement('style');
  css.textContent = `.adv-t-cozy .adv-flap{border-radius:18px;border:4px solid #fff;background-image:repeating-linear-gradient(60deg,rgba(255,255,255,.12) 0 6px,transparent 6px 12px),repeating-linear-gradient(-60deg,rgba(255,255,255,.12) 0 6px,transparent 6px 12px),var(--adv-door)}
.adv-t-cozy .adv-door:nth-child(odd) .adv-flap{background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.14) 0 4px,transparent 4px 10px),var(--adv-door2)}
.adv-t-cozy .adv-flap::before{content:"";position:absolute;left:0;right:0;top:-3px;height:14px;background:radial-gradient(circle at 20% 0,#fff 0 9px,transparent 10px),radial-gradient(circle at 60% 0,#fff 0 11px,transparent 12px),radial-gradient(circle at 92% 0,#fff 0 7px,transparent 8px)}
.adv-t-cozy .adv-flap::after{content:"❄";position:absolute;right:8px;bottom:4px;font-size:18px;opacity:.6}
.adv-t-cozy .adv-num{text-shadow:0 3px 0 rgba(0,40,100,.4)}
.adv-t-cozy .adv-in{border-radius:18px}`;
  document.head.appendChild(css);
  function bgFx(g, t, W, H) {
    for (let i = 0; i < 5; i++) { const x = ((t * 25 + i * W / 5) % (W + 200)) - 100, y = H - 30 - (i % 2) * 20; g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(x, y, 60 + (i % 3) * 20, Math.PI, 0); g.fill(); }
    const cx = ((t * 60) % (W + 160)) - 80, cy = H - 40; g.save(); g.translate(cx, cy); g.fillStyle = '#f6f3ec'; g.beginPath(); g.ellipse(0, 0, 26, 14, 0, 0, 7); g.fill(); g.fillStyle = '#cf7a2e'; g.beginPath(); g.ellipse(-8, -4, 9, 6, 0, 0, 7); g.fill(); g.fillStyle = '#1d1a18'; g.beginPath(); g.ellipse(10, 2, 6, 5, 0, 0, 7); g.fill();
    g.fillStyle = '#f6f3ec'; g.beginPath(); g.arc(24, -10, 11, 0, 7); g.fill(); g.fillStyle = '#cf7a2e'; g.beginPath(); g.moveTo(16, -16); g.lineTo(19, -28); g.lineTo(24, -18); g.fill(); g.fillStyle = '#1d1a18'; g.beginPath(); g.moveTo(26, -18); g.lineTo(31, -28); g.lineTo(33, -15); g.fill(); g.restore();
  }
  const A = Advent.create({
    key: 'sophie', title: 'SOPHIES ADVENT', coinName: 'Münzen', coinIcon: '🪙',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;700&display=swap',
    theme: { style: 'cozy', particles: 'snow', music: 'happy', bg: 'linear-gradient(180deg,#5a9ae8,#a9d6ff 60%,#ffe0f0)', bgSolid: '#5a9ae8', text: '#ffffff', acc: '#ffd23a', acc2: '#ff6a8a', door: '#d8343a', door2: '#2a8a4a', inside: 'radial-gradient(circle,#fff8d8,#ffd23a 70%,#e0a020)', num: '#ffffff', font: 'Fredoka,system-ui,sans-serif', tfont: 'Fredoka,system-ui,sans-serif', nfont: 'Fredoka,system-ui,sans-serif', rad: '18px', card: 'linear-gradient(170deg,#2a6ad8,#123a80)', ray: 'rgba(255,240,180,.4)', deco: ['☃️', '🎄', '🐈'], burst: ['#ffd23a', '#ff6a8a', '#ffffff', '#6ad8ff', '#7aff6a'], amount: 120, bgFx },
    rewards: R, shop: SHOP, shopTitle: '🛒 Skin-Shop (für deine Münzen)',
    getCoins: SO.getCoins, addCoins: SO.addCoins, grant, equip: SO.equip, equipped: SO.equipped, owns: id => owned.includes(id),
    buy: id => { const it = SHOP.find(s => s.id === id); if (!it || SO.getCoins() < it.price) return false; SO.addCoins(-it.price); grant(id); return true; },
    redeem: code => { const id = CODES[h(code)]; if (!id) return null; if (owned.includes(id)) return 'have'; grant(id); return cd(id, 'Geheimcode richtig! Der Skin gehört jetzt dir.'); },
    ownedList: () => [{ id: '', icon: '🧤', name: 'Standard' }].concat(owned.filter(id => SK[id]).map(id => ({ id, icon: SK[id].icon, name: SK[id].name }))),
    invTitle: '🧤 Deine Skins', equipText: ' ist jetzt ausgerüstet!', invNote: 'Antippen zum Ausrüsten – du siehst es an Sophies Handschuhen und an der Schaufel.',
    onToggle: on => { if (on) SO.pause(); else SO.resume(); }
  });
  const b1 = A.button('🎄 Adventskalender', 'btn big'); b1.style.cssText = 'background:#d8343a;color:#fff;box-shadow:0 4px 0 #8a1a1a'; SO.menuBtns.appendChild(b1);
  const b2 = A.button('🎄 Kalender (K)'); SO.hudBtns.appendChild(b2);
  addEventListener('keydown', e => { if (e.code === 'KeyK' && !document.querySelector('.adv-root.on')) A.open(); });
})();

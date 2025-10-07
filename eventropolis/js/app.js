(() => {
  const SKEY = {
    signups: "eventropolis.signups" // array of eventIds signed
  };

  const data = window.EVENTROPOLIS;
  const root = document.documentElement;

  const board = document.getElementById('board');
  const leaderRows = document.getElementById('leaderRows');
  const titleEl = document.getElementById('title');
  const bg = document.getElementById('bg');

  const dialog = document.getElementById('signup');
  const dTitle = document.getElementById('suTitle');
  const dBody = document.getElementById('suBody');
  const dConfirm = document.getElementById('suConfirm');

  const signups = new Set(JSON.parse(localStorage.getItem(SKEY.signups) || '[]'));

  // Background
  if (data.images.background) {
    bg.style.backgroundImage = `url('${data.images.background}')`;
    bg.style.backgroundSize = 'cover';
    bg.style.backgroundPosition = 'center';
    bg.style.opacity = '1';
  }

  // Title
  titleEl.textContent = data.title || 'EVENTROPOLIS';

  // Render tiles
  board.innerHTML = '';
  board.style.setProperty('--cols', 12);
  board.style.setProperty('--rows', 8);

  data.tiles.forEach(t => {
    const b = document.createElement('button');
    b.className = 'tile tile--' + t.type;
    b.setAttribute('role', 'gridcell');
    b.style.gridColumn = t.col;
    b.style.gridRow = t.row;
    b.dataset.type = t.type;
    b.dataset.tid = t.id;
    if (t.eventId) b.dataset.eventId = t.eventId;
    // icon image + emoji fallback
    const img = document.createElement('img');
    img.alt = t.type;
    img.src = iconFor(t.type);
    img.onerror = () => {
      img.remove();
      const span = document.createElement('span');
      span.className = 'emoji';
      span.textContent = emojiFor(t.type);
      b.appendChild(span);
    };
    b.appendChild(img);

    // badge
    const showBadge = (typeof t.badge === 'number' && t.badge > 0);
    if (showBadge && !signups.has(t.eventId || '')) {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = String(t.badge);
      b.appendChild(badge);
    }
    if (signups.has(t.eventId || '')) {
      b.classList.add('signed');
    }

    // click -> signup
    if (t.type === 'envelope' && t.eventId) {
      b.addEventListener('click', () => openSignup(t.eventId));
    }

    board.appendChild(b);
  });

  // Leaderboard
  leaderRows.innerHTML = '';
  (data.leaderboard || []).forEach(r => {
    const li = document.createElement('li');
    li.className = 'row';
    const place = document.createElement('div'); place.className = 'place'; place.textContent = '#' + r.place;
    const av = document.createElement('img'); av.width=28; av.height=28; av.alt = r.name; av.src = r.avatar || '';
    av.onerror = () => av.remove();
    const name = document.createElement('div'); name.className = 'name'; name.textContent = r.name;
    const score = document.createElement('div'); score.className = 'score'; score.textContent = r.score + ' pts';
    li.append(place, av, name, score);
    leaderRows.appendChild(li);
  });

  // Dialog logic
  function openSignup(eventId) {
    const ev = data.events[eventId];
    dTitle.textContent = ev?.title || 'Sign up';
    dBody.textContent = ev?.body || 'Join this event?';
    dConfirm.onclick = () => {
      signups.add(eventId);
      localStorage.setItem(SKEY.signups, JSON.stringify(Array.from(signups)));
      // mark tile
      const btn = document.querySelector(`.tile[data-event-id="${eventId}"]`);
      if (btn) {
        btn.classList.add('signed');
        const badge = btn.querySelector('.badge');
        if (badge) badge.remove();
      }
      dialog.close();
    };
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open','');
  }

  // helpers
  function iconFor(type){
    const i = data.images;
    switch(type){
      case 'envelope': return i.envelope;
      case 'chest': return i.chest;
      case 'star': return i.star;
      case 'backpack': return i.backpack;
      case 'question': return i.question;
      default: return '';
    }
  }
  function emojiFor(type){
    switch(type){
      case 'envelope': return '✉️';
      case 'chest': return '🧰';
      case 'star': return '⭐';
      case 'backpack': return '🎒';
      case 'question': return '❓';
      default: return '🟪';
    }
  }
})();
/* App bootstrap */
(() => {
  const { user, items, badges, friends, friendRequests, events, savedPosts, pinAssets } = window.ACM_DATA;

  /* ---------- Storage helpers ---------- */
  const LS = window.ACM_STORE;
  const ACTIVE_TAB_KEY = 'acm.activeTab';
  const PIN_LAYOUT_KEY = 'acm.pinLayout';
  const VIEWED_POSTS_KEY = 'acm.viewedPosts';
  const XP_KEY = 'acm.xp';
  const FRIENDS_KEY = 'acm.friends';
  const REQS_KEY = 'acm.friendRequests';

  /* ---------- State ---------- */
  const state = {
    user: { ...user, xp: LS.getNumber(XP_KEY, user.xp ?? 0) },
    friends: LS.getArray(FRIENDS_KEY, friends),
    friendRequests: LS.getArray(REQS_KEY, friendRequests),
    activeTab: LS.getString(ACTIVE_TAB_KEY, 'pinboard'),
    viewedPosts: new Set(LS.getArray(VIEWED_POSTS_KEY, [])),
    pinLayout: LS.getObject(PIN_LAYOUT_KEY, null),
    zCounter: 10
  };

  /* ---------- DOM ---------- */
  const el = {
    // tabs
    tabs: document.querySelectorAll('.tab'),
    views: {
      pinboard: document.getElementById('view-pinboard'),
      bookmarks: document.getElementById('view-bookmarks'),
      calendar: document.getElementById('view-calendar')
    },
    pinToolbar: document.getElementById('pin-toolbar'),
    assetSelect: document.getElementById('assetSelect'),
    addPinBtn: document.getElementById('addPinBtn'),
    resetLayoutBtn: document.getElementById('resetLayoutBtn'),
    pinboard: document.getElementById('pinboard'),
    // sidebar
    avatar: document.getElementById('playerAvatar'),
    playerName: document.getElementById('playerName'),
    playerLevel: document.getElementById('playerLevel'),
    playerDate: document.getElementById('playerDate'),
    xpBar: document.getElementById('xpBar'),
    xpValue: document.getElementById('xpValue'),
    itemBag: document.getElementById('itemBag'),
    badgesList: document.getElementById('badgesList'),
    friendsList: document.getElementById('friendsList'),
    friendRequests: document.getElementById('friendRequests'),
    // bookmarks
    bookmarksList: document.getElementById('bookmarksList'),
    // calendar
    calHeader: document.getElementById('calendarHeader'),
    calGrid: document.getElementById('calendarGrid'),
    // dialog
    postDialog: document.getElementById('postDialog'),
    dialogTitle: document.getElementById('dialogTitle'),
    dialogMeta: document.getElementById('dialogMeta'),
    dialogBody: document.getElementById('dialogBody'),
    dialogCloseBtn: document.getElementById('dialogCloseBtn')
  };

  /* ---------- Init ---------- */
  init();

  function init() {
    renderSidebar();
    initTabs();
    initPinboard();
    renderBookmarks();
    renderCalendar(new Date());
    applyActiveTab(state.activeTab);
    // dialog backdrop close
    el.postDialog.addEventListener('click', (e) => {
      if (e.target === el.postDialog) el.postDialog.close();
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    el.tabs.forEach((t) => {
      t.addEventListener('click', () => {
        const tab = t.dataset.tab;
        state.activeTab = tab;
        LS.setString(ACTIVE_TAB_KEY, tab);
        applyActiveTab(tab);
      });
    });
  }
  function applyActiveTab(tab) {
    el.tabs.forEach((t) => {
      const on = t.dataset.tab === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    Object.keys(el.views).forEach((k) => {
      const show = k === tab;
      el.views[k].hidden = !show;
    });
    const pinOn = tab === 'pinboard';
    el.pinToolbar.hidden = !pinOn;
  }

  /* ---------- Sidebar ---------- */
  function renderSidebar() {
    // player
    el.avatar.src = user.avatarUrl || '';
    el.playerName.textContent = user.name;
    el.playerLevel.textContent = `Lv. ${user.level}`;
    el.playerDate.textContent = user.dateStr;
    updateXP(0); // sync UI

    // items (12 slots max)
    const bagCount = Math.min(Math.max(items.length, 8), 12);
    el.itemBag.innerHTML = '';
    for (let i = 0; i < bagCount; i++) {
      const slot = document.createElement('div');
      slot.className = 'slot';
      const it = items[i];
      if (it) {
        const img = document.createElement('img');
        img.alt = it.name;
        img.src = it.icon || '';
        img.onerror = () => img.replaceWith(makeFallbackBox(it.name));
        slot.title = it.name;
        slot.appendChild(img);
      }
      el.itemBag.appendChild(slot);
    }

    // badges
    el.badgesList.innerHTML = '';
    badges.forEach((b) => {
      const bd = document.createElement('div');
      bd.className = 'badge';
      const img = document.createElement('img');
      img.width = 24; img.height = 24;
      img.alt = b.name; img.src = b.icon || '';
      img.onerror = () => img.replaceWith(makeFallbackBox('B'));
      bd.title = b.name;
      bd.appendChild(img);
      el.badgesList.appendChild(bd);
    });

    // network
    drawFriends();
    drawFriendRequests();
  }

  function drawFriends() {
    el.friendsList.innerHTML = '';
    state.friends.forEach((f) => {
      const row = document.createElement('div');
      row.className = 'friend';
      const left = document.createElement('div');
      left.className = 'friend-left';
      const av = document.createElement('img');
      av.className = 'f-avatar';
      av.alt = `${f.name} avatar`;
      av.src = f.avatar || '';
      av.onerror = () => av.classList.add('img-missing');
      const name = document.createElement('div');
      name.className = 'f-name';
      name.textContent = f.name;
      const dot = document.createElement('span');
      dot.className = 'status-dot ' + (f.status === 'online' ? 'online' : 'offline');
      left.append(av, name, dot);
      row.append(left);
      el.friendsList.appendChild(row);
    });
    LS.setArray(FRIENDS_KEY, state.friends);
  }

  function drawFriendRequests() {
    el.friendRequests.innerHTML = '';
    state.friendRequests.forEach((r) => {
      const row = document.createElement('div');
      row.className = 'friend';
      const left = document.createElement('div');
      left.className = 'friend-left';
      const av = document.createElement('img');
      av.className = 'f-avatar';
      av.alt = `${r.name} avatar`;
      av.src = r.avatar || '';
      av.onerror = () => av.classList.add('img-missing');
      const name = document.createElement('div');
      name.className = 'f-name';
      name.textContent = r.name;
      left.append(av, name);

      const actions = document.createElement('div');
      actions.className = 'req-actions';
      const accept = document.createElement('button');
      accept.className = 'btn';
      accept.textContent = 'Accept';
      accept.setAttribute('aria-label', `Accept ${r.name}`);
      const decline = document.createElement('button');
      decline.className = 'btn btn-ghost';
      decline.textContent = 'Decline';
      decline.setAttribute('aria-label', `Decline ${r.name}`);
      actions.append(accept, decline);

      accept.addEventListener('click', () => {
        state.friends.push({ id: r.id, name: r.name, status: 'offline', avatar: r.avatar });
        state.friendRequests = state.friendRequests.filter((x) => x.id !== r.id);
        LS.setArray(FRIENDS_KEY, state.friends);
        LS.setArray(REQS_KEY, state.friendRequests);
        drawFriends();
        drawFriendRequests();
      });
      decline.addEventListener('click', () => {
        state.friendRequests = state.friendRequests.filter((x) => x.id !== r.id);
        LS.setArray(REQS_KEY, state.friendRequests);
        drawFriendRequests();
      });

      row.append(left, actions);
      el.friendRequests.appendChild(row);
    });
  }

  function updateXP(delta) {
    state.user.xp = Math.max(0, (state.user.xp || 0) + delta);
    const capped = Math.min(100, state.user.xp % 100);
    el.xpBar.value = capped;
    el.xpBar.max = 100;
    el.xpValue.textContent = String(state.user.xp);
    LS.setNumber(XP_KEY, state.user.xp);
  }

  /* ---------- Pinboard ---------- */
  function initPinboard() {
    // populate asset dropdown
    el.assetSelect.innerHTML = '';
    pinAssets.forEach((a) => {
      const opt = document.createElement('option');
      opt.value = a.id;
      opt.textContent = a.label;
      el.assetSelect.appendChild(opt);
    });

    // load layout
    let layout = state.pinLayout;
    if (!layout) {
      layout = seedDefaultLayout(pinAssets);
      state.pinLayout = layout;
      LS.setObject(PIN_LAYOUT_KEY, layout);
    }
    el.pinboard.innerHTML = '';
    Object.entries(layout).forEach(([uid, data]) => {
      createPinElement(uid, data);
      if (data.z && data.z > state.zCounter) state.zCounter = data.z;
    });

    // interactions
    el.addPinBtn.addEventListener('click', () => {
      const assetId = el.assetSelect.value;
      const asset = pinAssets.find((a) => a.id === assetId) || pinAssets[0];
      const uid = cryptoId();
      const data = { x: 12, y: 12, z: ++state.zCounter, assetId: asset.id };
      state.pinLayout[uid] = data;
      LS.setObject(PIN_LAYOUT_KEY, state.pinLayout);
      createPinElement(uid, data);
    });

    el.resetLayoutBtn.addEventListener('click', () => {
      state.pinLayout = seedDefaultLayout(pinAssets);
      LS.setObject(PIN_LAYOUT_KEY, state.pinLayout);
      el.pinboard.innerHTML = '';
      Object.entries(state.pinLayout).forEach(([uid, d]) => createPinElement(uid, d));
    });
  }

  function seedDefaultLayout(assets) {
    const map = {};
    const add = (id, x, y, z) => (map[cryptoId()] = { x, y, z, assetId: id });
    const cert = assets.find(a => a.id === 'certificate')?.id || assets[0]?.id;
    const poster = assets.find(a => a.id === 'poster')?.id || assets[0]?.id;
    const photo = assets.find(a => a.id === 'photo')?.id || assets[0]?.id;
    const gold = assets.find(a => a.id === 'medal-gold')?.id;
    const silver = assets.find(a => a.id === 'medal-silver')?.id;
    const bronze = assets.find(a => a.id === 'medal-bronze')?.id;
    add(cert, 220, 40, 11);
    add(poster, 36, 360, 10);
    add(photo, 460, 120, 12);
    if (gold) add(gold, 240, 520, 13);
    if (silver) add(silver, 320, 520, 14);
    if (bronze) add(bronze, 400, 520, 15);
    return map;
  }

  function createPinElement(uid, data) {
    const asset = pinAssets.find((a) => a.id === data.assetId) || pinAssets[0];
    const node = document.createElement('div');
    node.className = 'pin';
    node.style.width = asset.w + 'px';
    node.style.height = asset.h + 'px';
    node.style.left = data.x + 'px';
    node.style.top = data.y + 'px';
    node.style.zIndex = String(data.z || 1);
    node.setAttribute('data-uid', uid);
    node.setAttribute('tabindex', '0');
    node.setAttribute('aria-label', asset.label);

    const img = document.createElement('img');
    img.alt = asset.label;
    img.src = asset.img || '';
    img.onerror = () => img.replaceWith(makeFallbackRect(asset.w, asset.h, asset.label));
    node.appendChild(img);

    // actions
    const actions = document.createElement('div');
    actions.className = 'pin-actions';
    const front = document.createElement('button');
    front.className = 'mini';
    front.textContent = 'Front';
    front.setAttribute('aria-label', `Bring ${asset.label} to front`);
    const remove = document.createElement('button');
    remove.className = 'mini';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${asset.label}`);
    actions.append(front, remove);
    node.appendChild(actions);

    front.addEventListener('click', (e) => {
      e.stopPropagation();
      node.style.zIndex = String(++state.zCounter);
      persistPin(uid, { z: state.zCounter });
    });
    node.addEventListener('click', () => {
      node.style.zIndex = String(++state.zCounter);
      persistPin(uid, { z: state.zCounter });
    });
    remove.addEventListener('click', (e) => {
      e.stopPropagation();
      node.remove();
      delete state.pinLayout[uid];
      LS.setObject(PIN_LAYOUT_KEY, state.pinLayout);
    });

    // dragging via Pointer Events
    let drag = null;
    node.addEventListener('pointerdown', (e) => {
      if ((e.target).classList?.contains('mini')) return; // ignore button drags
      node.setPointerCapture(e.pointerId);
      drag = {
        startX: e.clientX, startY: e.clientY,
        origX: parseInt(node.style.left, 10),
        origY: parseInt(node.style.top, 10)
      };
    });
    node.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      const next = clampToBoard(drag.origX + dx, drag.origY + dy, asset, el.pinboard);
      node.style.left = next.x + 'px';
      node.style.top = next.y + 'px';
    });
    node.addEventListener('pointerup', () => {
      if (!drag) return;
      drag = null;
      persistPin(uid, {
        x: parseInt(node.style.left, 10),
        y: parseInt(node.style.top, 10),
        z: parseInt(node.style.zIndex || '1', 10)
      });
    });
    el.pinboard.appendChild(node);
  }

  function persistPin(uid, patch) {
    const current = state.pinLayout[uid] || {};
    state.pinLayout[uid] = { ...current, ...patch };
    LS.setObject(PIN_LAYOUT_KEY, state.pinLayout);
  }

  function clampToBoard(x, y, asset, boardEl) {
    const maxX = Math.max(0, boardEl.clientWidth - asset.w);
    const maxY = Math.max(0, boardEl.clientHeight - asset.h);
    return {
      x: Math.min(maxX, Math.max(0, Math.round(x))),
      y: Math.min(maxY, Math.max(0, Math.round(y)))
    };
  }

  /* ---------- Bookmarks ---------- */
  function renderBookmarks() {
    el.bookmarksList.innerHTML = '';
    savedPosts.forEach((p) => {
      const item = document.createElement('div');
      item.className = 'bookmark-item';

      const left = document.createElement('div');
      left.className = 'bookmark-left';
      const title = document.createElement('div');
      title.className = 'bk-title';
      title.textContent = p.title;
      const date = document.createElement('div');
      date.className = 'bk-date';
      date.textContent = p.date;
      left.append(title, date);

      const right = document.createElement('div');
      right.className = 'bk-icons';
      const viewed = document.createElement('span');
      viewed.className = 'check';
      viewed.textContent = state.viewedPosts.has(p.id) ? '✓' : '';
      const openBtn = document.createElement('button');
      openBtn.className = 'icon-btn';
      openBtn.textContent = 'Open';
      openBtn.setAttribute('aria-label', `Open ${p.title}`);
      right.append(viewed, openBtn);

      openBtn.addEventListener('click', () => openPost(p, viewed));

      item.append(left, right);
      el.bookmarksList.appendChild(item);
    });
  }

  function openPost(post, viewedNode) {
    el.dialogTitle.textContent = post.title;
    el.dialogMeta.textContent = post.date;
    el.dialogBody.textContent = post.body;
    if (typeof el.postDialog.showModal === 'function') {
      el.postDialog.showModal();
      setTimeout(() => el.dialogCloseBtn.focus(), 0);
    } else {
      // Fallback if <dialog> unsupported
      el.postDialog.setAttribute('open', '');
    }
    if (!state.viewedPosts.has(post.id)) {
      state.viewedPosts.add(post.id);
      LS.setArray(VIEWED_POSTS_KEY, Array.from(state.viewedPosts));
      viewedNode.textContent = '✓';
      updateXP(5);
    }
  }

  /* ---------- Calendar ---------- */
  function renderCalendar(now) {
    const year = now.getFullYear();
    const month = now.getMonth(); // 0-based
    const first = new Date(year, month, 1);
    const monthName = first.toLocaleString(undefined, { month: 'long', year: 'numeric' });

    el.calHeader.innerHTML = '';
    const label = document.createElement('div');
    label.textContent = monthName;
    el.calHeader.appendChild(label);

    const daysOfWeek = ['SUN','MON','TUE','WED','THU','FRI','SAT'];

    el.calGrid.innerHTML = '';
    // header row
    daysOfWeek.forEach(d => {
      const head = document.createElement('div');
      head.className = 'calendar-cell';
      head.style.minHeight = '32px';
      head.style.background = 'transparent';
      head.style.border = 'none';
      head.style.textAlign = 'center';
      head.style.fontWeight = '600';
      head.textContent = d;
      el.calGrid.appendChild(head);
    });

    // Compute start offset and total cells (always 6 weeks incl headers -> 6*7+7 header? We'll do 6 rows + 1 header row visually)
    const startOffset = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = 42; // 6 weeks
    for (let i = 0; i < totalCells; i++) {
      const cell = document.createElement('div');
      cell.className = 'calendar-cell';
      const dayNum = i - startOffset + 1;
      const inMonth = dayNum >= 1 && dayNum <= daysInMonth;
      if (inMonth) {
        const d = new Date(year, month, dayNum);
        const dayLabel = document.createElement('div');
        dayLabel.className = 'cell-day';
        dayLabel.textContent = String(dayNum);
        cell.appendChild(dayLabel);

        const dayStr = toISODate(d);
        const todaysEvents = events.filter(ev => ev.signedUp && ev.date === dayStr);
        todaysEvents.forEach(ev => {
          const pill = document.createElement('div');
          pill.className = 'event-pill';
          pill.textContent = ev.title;
          cell.appendChild(pill);
        });
      } else {
        cell.style.opacity = .35;
      }
      el.calGrid.appendChild(cell);
    }
  }

  /* ---------- Utils ---------- */
  function cryptoId() {
    // small uid
    return 'u' + Math.random().toString(36).slice(2, 9);
  }

  function toISODate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function makeFallbackBox(text) {
    const b = document.createElement('div');
    b.style.width = '24px';
    b.style.height = '24px';
    b.style.background = '#2c376f';
    b.style.borderRadius = '6px';
    b.style.display = 'grid';
    b.style.placeItems = 'center';
    b.style.color = '#cdd5ff';
    b.style.fontSize = '12px';
    b.textContent = text?.[0] || '?';
    return b;
  }

  function makeFallbackRect(w, h, label) {
    const r = document.createElement('div');
    r.style.width = w + 'px';
    r.style.height = h + 'px';
    r.style.background = '#fff2';
    r.style.display = 'grid';
    r.style.placeItems = 'center';
    r.style.color = '#112';
    r.textContent = label;
    return r;
  }
})();

/* app.js — Complete Interactive Controller for Royal Crown Salon (Vanilla JS) */
(function () {
  var D = window.SALON_DATA;

  var S = {
    page: 'home',
    hc: { tab: 'all', page: 1, perPage: 35, cat: 'all', len: 'all', type: 'all', maint: 'all', price: 0, q: '', cmp: [], uniqueOnly: true },
    bd: { tag: 'all', page: 1, perPage: 25, q: '' },
    cl: { group: 'all', page: 1, perPage: 21, q: '' },
    sr: { group: 'all', q: '' },
    customImgs: load('rc_custom_imgs', {}),
    favHC: load('rc_fav_hc', []),
    favBD: load('rc_fav_bd', []),
    favCL: load('rc_fav_cl', []),
    recent: load('rc_recent', []),
    combo: { hc: null, bd: null, wash: false, facial: false, spa: false, barber: 'STF-1', coupon: '' },
    user: load('rc_user', null),
    appointments: load('rc_appts', [
      { id: 'APT-2026-101', date: '2026-12-28', time: '11:00', staff: 'Arjun Verma', items: 'Mid Fade Textured Crop + Fade Beard', total: 399, duration: 50, status: 'Confirmed', customer: 'Demo Customer', phone: '9876543210' }
    ]),
    spinUsed: load('rc_spin_used', false),
    spinAngle: 0,
    adminLogged: false,
    currentDetail: null
  };

  function load(k, fb) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function $(id) { return document.getElementById(id); }

  window.openSettingsModal = function () {
    syncThemeButtons(load('rc_theme', 'gold'));
    $('settings-modal').classList.add('open');
  };
  window.setTheme = function (theme, silent) {
    var allowed = ['gold', 'glass', 'rose'];
    var t = allowed.indexOf(theme) !== -1 ? theme : 'gold';
    document.body.setAttribute('data-theme', t);
    save('rc_theme', t);
    syncThemeButtons(t);
    if (!silent) {
      var names = { gold: 'Black & Gold Luxury', glass: 'Glassmorphism Aurora', rose: 'Obsidian Rose Gold' };
      toast('Theme switched: ' + names[t]);
    }
  };
  function syncThemeButtons(t) {
    document.querySelectorAll('[data-theme-btn]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-theme-btn') === t);
    });
  }

  window.toast = function (msg) {
    var w = $('toast-wrap'); if (!w) return;
    var el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg; w.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3000);
  };

  window.openWA = function (msg) {
    var url = 'https://wa.me/' + D.settings.whatsapp + '?text=' + encodeURIComponent(msg || 'Hi!');
    window.open(url, '_blank', 'noopener');
  };

  window.navigate = function (page) {
    var valid = ['home','haircuts','beards','colours','services','combo','consult','booking','offers','spin','admin'];
    if (page === 'catalogue') page = 'haircuts';
    if (valid.indexOf(page) === -1) page = 'home';
    S.page = page;
    document.querySelectorAll('.page-view').forEach(function (v) { v.classList.remove('active'); });
    var el = $('view-' + page); if (el) el.classList.add('active');
    var navKey = (['haircuts','beards','colours','services','combo','consult'].indexOf(page) !== -1) ? 'catalogue'
      : (page === 'spin') ? 'offers' : page;
    document.querySelectorAll('[data-nav]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-nav') === navKey);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (page === 'haircuts') renderHaircuts();
    if (page === 'beards') renderBeards();
    if (page === 'colours') renderColours();
    if (page === 'services') renderServices();
    if (page === 'combo') renderCombo();
    if (page === 'booking') renderBooking();
    if (page === 'offers') renderOffers();
    if (page === 'spin') drawWheel();
    if (page === 'admin') renderAdmin();
  };

  /* ---- Init ---- */
  function init() {
    // Apply saved theme
    setTheme(load('rc_theme', 'gold'), true);

    // Deep link ?page=
    var params = new URLSearchParams(window.location.search);
    var startPage = params.get('page') || 'home';

    // Fill counts
    $('stat-haircuts').textContent = D.haircuts.length;
    $('stat-beards').textContent = D.beards.length;
    $('stat-colours').textContent = D.colours.length;
    $('stat-services').textContent = D.services.length;

    // Fill category dropdown
    var hcSel = $('hc-category');
    D.haircutCats.forEach(function (c) {
      var o = document.createElement('option'); o.value = c; o.textContent = c; hcSel.appendChild(o);
    });

    // Fill barber dropdowns
    ['combo-barber', 'bk-barber'].forEach(function (id) {
      var sel = $(id); if (!sel) return;
      sel.innerHTML = D.staff.map(function (st) {
        return '<option value="' + st.id + '">' + esc(st.name) + ' — ' + esc(st.role) + '</option>';
      }).join('');
    });

    // Set default booking date to tomorrow
    var tmr = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    if ($('bk-date')) $('bk-date').value = tmr;

    renderHome();
    drawWheel();
    navigate(startPage);
  }

  /* ---- HOME ---- */
  function renderHome() {
    $('home-offers').innerHTML = D.offers.slice(0, 6).map(function (o) {
      return '<div class="offer-card">' +
        '<span class="offer-tag">' + esc(o.pct) + '</span>' +
        '<h4>' + esc(o.title) + '</h4>' +
        '<p>' + esc(o.desc) + '</p>' +
        '<div class="price-row"><span class="price-now">₹' + o.now + '</span>' + (o.old ? '<span class="price-old">₹' + o.old + '</span>' : '') + '</div>' +
        '<button class="btn btn-gold btn-sm" onclick="claimOffer(\'' + o.code + '\')">Claim: ' + o.code + '</button>' +
      '</div>';
    }).join('');

    var seenH = {};
    $('home-trending-hc').innerHTML = D.haircuts.filter(function (x) {
      if (!x.trending || seenH[x.image]) return false; seenH[x.image] = true; return true;
    }).slice(0, 4).map(hcCardHtml).join('');
    var seenB = {};
    $('home-popular-bd').innerHTML = D.beards.filter(function (x) {
      if (seenB[x.image]) return false; seenB[x.image] = true; return true;
    }).slice(0, 4).map(bdCardHtml).join('');
    var seenS = {};
    $('home-services').innerHTML = D.services.filter(function (x) {
      if (seenS[x.image]) return false; seenS[x.image] = true; return true;
    }).slice(0, 4).map(function (s) {
      return '<div class="style-card">' +
        '<div class="style-thumb"><span class="thumb-badge">' + esc(s.group) + '</span><img class="card-photo" loading="lazy" src="' + s.image + '" alt="' + esc(s.name) + '"></div>' +
        '<div class="style-body"><h4>' + esc(s.name) + '</h4><div class="style-meta">' + s.duration + ' min</div>' +
        '<div class="style-foot"><div><span class="style-price">₹' + s.discounted + '</span> <span class="price-old">₹' + s.price + '</span></div>' +
        '<button class="btn btn-gold btn-sm" onclick="navigate(\'booking\')">Book</button></div></div></div>';
    }).join('');
  }

  window.updateBASlider = function (val) {
    $('ba-after').style.clipPath = 'inset(0 ' + (100 - val) + '% 0 0)';
    $('ba-divider').style.left = val + '%';
  };

  /* ---- HAIRCUTS (102) ---- */
  function getPhoto(type, item) {
    var key = type + ':' + item.id;
    return S.customImgs[key] || item.image;
  }

  function hcCardHtml(it) {
    var saved = S.favHC.indexOf(it.id) !== -1;
    var inCmp = S.hc.cmp.indexOf(it.id) !== -1;
    return '<div class="style-card">' +
      '<div class="style-thumb">' +
        '<img class="card-photo" loading="lazy" src="' + getPhoto('hc', it) + '" alt="' + esc(it.name) + '">' +
        '<span class="thumb-badge">' + esc(it.trending ? 'Trending' : it.isNew ? 'New' : it.category) + '</span>' +
        '<button class="fav-icon-btn ' + (saved ? 'saved' : '') + '" onclick="toggleFavHC(\'' + it.id + '\')">' + (saved ? '♥' : '♡') + '</button>' +
      '</div>' +
      '<div class="style-body">' +
        '<h4>' + esc(it.name) + '</h4>' +
        '<div class="style-meta">' + it.duration + ' min · ' + it.hairLength + ' · ' + it.maintenance + '</div>' +
        '<div class="style-foot">' +
          '<span class="style-price">₹' + it.price + '</span>' +
          '<div style="display:flex;gap:4px;">' +
            '<button class="btn btn-outline btn-sm" style="padding:6px 8px;" onclick="toggleCmp(\'' + it.id + '\')">' + (inCmp ? '✓' : '⚖') + '</button>' +
            '<button class="btn btn-gold btn-sm" style="padding:6px 9px;" onclick="openDetail(\'hc\',\'' + it.id + '\')">View</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  window.toggleUniqueOnly = function () {
    S.hc.uniqueOnly = !S.hc.uniqueOnly;
    var b = $('hc-unique-btn');
    if (b) {
      b.classList.toggle('active', S.hc.uniqueOnly);
      b.textContent = S.hc.uniqueOnly ? '✨ Unique Studio Looks Only (No Repeat)' : '📋 Showing All 102 Styles (Click for Unique Only)';
    }
    renderHaircuts(true);
  };

  window.renderHaircuts = function (reset) {
    if (reset) S.hc.page = 1;
    var q = ($('hc-search').value || '').toLowerCase();
    var list = D.haircuts.filter(function (it) {
      if (q && (it.name + ' ' + it.category + ' ' + it.desc).toLowerCase().indexOf(q) === -1) return false;
      if (S.hc.cat !== 'all' && it.category !== S.hc.cat) return false;
      if (S.hc.len !== 'all' && it.hairLength !== S.hc.len) return false;
      if (S.hc.type !== 'all' && it.hairType !== S.hc.type) return false;
      if (S.hc.maint !== 'all' && it.maintenance !== S.hc.maint) return false;
      if (S.hc.price > 0 && it.price > S.hc.price) return false;
      if (S.hc.tab === 'trending' && !it.trending) return false;
      if (S.hc.tab === 'new' && !it.isNew) return false;
      if (S.hc.tab === 'favourites' && S.favHC.indexOf(it.id) === -1) return false;
      return true;
    });
    if (S.hc.uniqueOnly && !q && S.hc.cat === 'all' && S.hc.tab === 'all') {
      var seen = {};
      list = list.filter(function (it) {
        var src = getPhoto('hc', it);
        if (seen[src]) return false;
        seen[src] = true;
        return true;
      });
    }
    if (S.hc.tab === 'popular') list.sort(function (a, b) { return b.bookings - a.bookings; });
    var shown = list.slice(0, S.hc.page * S.hc.perPage);
    $('hc-total').textContent = list.length + (S.hc.uniqueOnly && !q && S.hc.cat === 'all' && S.hc.tab === 'all' ? ' Unique Looks' : ' Styles');
    $('hc-grid').innerHTML = shown.length ? shown.map(hcCardHtml).join('') : '<div class="phase-placeholder" style="grid-column:1/-1;">Koi haircut nahi mila. Filters reset karein.</div>';
    $('hc-more').style.display = shown.length < list.length ? 'inline-flex' : 'none';
  };
  window.setHcTab = function (t) {
    S.hc.tab = t;
    if (t === 'all') {
      S.hc.cat = 'all'; S.hc.len = 'all'; S.hc.type = 'all'; S.hc.maint = 'all'; S.hc.price = 0;
      if ($('hc-category')) $('hc-category').value = 'all';
      if ($('hc-length')) $('hc-length').value = 'all';
      if ($('hc-type')) $('hc-type').value = 'all';
      if ($('hc-maint')) $('hc-maint').value = 'all';
      if ($('hc-price')) $('hc-price').value = '0';
    }
    document.querySelectorAll('[data-hc-tab]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-hc-tab') === t); });
    renderHaircuts(true);
  };
  window.hcFilterChange = function () {
    S.hc.cat = $('hc-category').value; S.hc.len = $('hc-length').value;
    S.hc.type = $('hc-type').value; S.hc.maint = $('hc-maint').value; S.hc.price = Number($('hc-price').value);
    renderHaircuts(true);
  };
  window.resetHcFilters = function () {
    $('hc-search').value = ''; $('hc-category').value = 'all'; $('hc-length').value = 'all';
    $('hc-type').value = 'all'; $('hc-maint').value = 'all'; $('hc-price').value = '0';
    S.hc.cat = 'all'; S.hc.len = 'all'; S.hc.type = 'all'; S.hc.maint = 'all'; S.hc.price = 0;
    setHcTab('all');
  };
  window.toggleFavHC = function (id) {
    var i = S.favHC.indexOf(id);
    if (i === -1) { S.favHC.push(id); toast('Haircut saved!'); } else S.favHC.splice(i, 1);
    save('rc_fav_hc', S.favHC); renderHaircuts();
  };
  window.toggleCmp = function (id) {
    var i = S.hc.cmp.indexOf(id);
    if (i !== -1) S.hc.cmp.splice(i, 1);
    else if (S.hc.cmp.length < 2) S.hc.cmp.push(id);
    else return toast('Max 2 styles compare kar sakte hain.');
    $('hc-cmp-bar').style.display = S.hc.cmp.length ? 'flex' : 'none';
    $('hc-cmp-text').textContent = S.hc.cmp.length + '/2 selected for compare';
    renderHaircuts();
  };
  window.clearCmp = function () { S.hc.cmp = []; $('hc-cmp-bar').style.display = 'none'; renderHaircuts(); };
  window.openCmpModal = function () {
    if (S.hc.cmp.length < 2) return toast('2 haircuts select karein.');
    var pair = S.hc.cmp.map(function (id) { return D.haircuts.find(function (x) { return x.id === id; }); }).filter(Boolean);
    $('cmp-body').innerHTML = pair.map(function (x) {
      return '<div class="compare-col"><h5>' + esc(x.name) + '</h5>' +
        '<div>Category: <b>' + esc(x.category) + '</b></div>' +
        '<div>Price: <b>₹' + x.price + '</b></div>' +
        '<div>Duration: <b>' + x.duration + ' min</b></div>' +
        '<div>Length: <b>' + x.hairLength + '</b></div>' +
        '<div>Type: <b>' + x.hairType + '</b></div>' +
        '<div>Maint: <b>' + x.maintenance + '</b></div>' +
        '<button class="btn btn-gold btn-sm" style="margin-top:8px;width:100%;" onclick="pickForCombo(\'hc\',\'' + x.id + '\')">Book</button></div>';
    }).join('');
    $('cmp-modal').classList.add('open');
  };

  /* ---- BEARDS (52) ---- */
  function bdCardHtml(it) {
    var saved = S.favBD.indexOf(it.id) !== -1;
    return '<div class="style-card">' +
      '<div class="style-thumb">' +
        '<img class="card-photo" loading="lazy" src="' + getPhoto('bd', it) + '" alt="' + esc(it.name) + '">' +
        '<span class="thumb-badge">' + esc(it.trending ? 'Trending' : it.length) + '</span>' +
        '<button class="fav-icon-btn ' + (saved ? 'saved' : '') + '" onclick="toggleFavBD(\'' + it.id + '\')">' + (saved ? '♥' : '♡') + '</button>' +
      '</div>' +
      '<div class="style-body">' +
        '<h4>' + esc(it.name) + '</h4>' +
        '<div class="style-meta">' + it.duration + ' min · ' + it.length + ' · ' + it.maintenance + '</div>' +
        '<div class="style-foot"><span class="style-price">₹' + it.price + '</span>' +
        '<button class="btn btn-gold btn-sm" onclick="openDetail(\'bd\',\'' + it.id + '\')">View</button></div>' +
      '</div>' +
    '</div>';
  }
  window.renderBeards = function (reset) {
    if (reset) S.bd.page = 1;
    var q = ($('bd-search').value || '').toLowerCase();
    var list = D.beards.filter(function (it) {
      if (q && (it.name + ' ' + it.category + ' ' + it.desc).toLowerCase().indexOf(q) === -1) return false;
      if (S.bd.tag === 'favourites') return S.favBD.indexOf(it.id) !== -1;
      if (S.bd.tag === 'trending') return it.trending;
      if (S.bd.tag !== 'all') return it.tags.indexOf(S.bd.tag) !== -1;
      return true;
    });
    if (!q && S.bd.tag === 'all') {
      var seenBD = {};
      list = list.filter(function (it) { var src = getPhoto('bd', it); if (seenBD[src]) return false; seenBD[src] = true; return true; });
    }
    var shown = list.slice(0, S.bd.page * S.bd.perPage);
    $('bd-total').textContent = list.length + ' Styles';
    $('bd-grid').innerHTML = shown.length ? shown.map(bdCardHtml).join('') : '<div class="phase-placeholder" style="grid-column:1/-1;">Koi beard style nahi mila.</div>';
    $('bd-more').style.display = shown.length < list.length ? 'inline-flex' : 'none';
    if (S.combo.hc) {
      $('bd-pair-bar').style.display = 'flex';
      $('bd-pair-text').textContent = S.combo.hc.name + ' (₹' + S.combo.hc.price + ')';
    } else $('bd-pair-bar').style.display = 'none';
  };
  window.setBdTag = function (t) { S.bd.tag = t; document.querySelectorAll('[data-bd-tag]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-bd-tag') === t); }); renderBeards(true); };
  window.toggleFavBD = function (id) {
    var i = S.favBD.indexOf(id);
    if (i === -1) { S.favBD.push(id); toast('Beard saved!'); } else S.favBD.splice(i, 1);
    save('rc_fav_bd', S.favBD); renderBeards();
  };

  /* ---- HAIR COLOURS (51) ---- */
  window.renderColours = function (reset) {
    if (reset) S.cl.page = 1;
    var q = ($('cl-search').value || '').toLowerCase();
    var list = D.colours.filter(function (it) {
      if (q && (it.name + ' ' + it.category).toLowerCase().indexOf(q) === -1) return false;
      if (S.cl.group === 'favourites') return S.favCL.indexOf(it.id) !== -1;
      if (S.cl.group === 'trending') return it.trending;
      if (S.cl.group !== 'all') return it.group === S.cl.group;
      return true;
    });
    if (!q && S.cl.group === 'all') {
      var seenCL = {};
      list = list.filter(function (it) { var src = getPhoto('cl', it); if (seenCL[src]) return false; seenCL[src] = true; return true; });
    }
    var shown = list.slice(0, S.cl.page * S.cl.perPage);
    $('cl-total').textContent = list.length + ' Shades';
    $('cl-grid').innerHTML = shown.map(function (it) {
      var saved = S.favCL.indexOf(it.id) !== -1;
      return '<div class="style-card">' +
        '<div class="style-thumb">' +
          '<img class="card-photo" loading="lazy" src="' + getPhoto('cl', it) + '" alt="' + esc(it.name) + '">' +
          '<span class="thumb-badge">' + esc(it.trending ? 'Trending' : it.category) + '</span>' +
          '<button class="fav-icon-btn ' + (saved ? 'saved' : '') + '" onclick="toggleFavCL(\'' + it.id + '\')">' + (saved ? '♥' : '♡') + '</button>' +
          '<div class="swatch-dot" style="background:' + it.hex + ';" title="' + esc(it.name) + '"></div>' +
        '</div>' +
        '<div class="style-body">' +
          '<h4>' + esc(it.name) + '</h4>' +
          '<div class="style-meta">' + it.duration + ' min · Maint: ' + it.maintenance + '</div>' +
          '<div class="style-foot"><span class="style-price">₹' + it.price + '+</span>' +
          '<div style="display:flex;gap:4px;"><button class="btn btn-outline btn-sm" style="padding:6px 9px;" onclick="openDetail(\'cl\',\'' + it.id + '\')">View</button><button class="btn btn-gold btn-sm" onclick="toast(\'' + esc(it.name) + ' selected!\');navigate(\'booking\')">Book</button></div></div>' +
        '</div>' +
      '</div>';
    }).join('');
    $('cl-more').style.display = shown.length < list.length ? 'inline-flex' : 'none';
  };
  window.setClGroup = function (g) { S.cl.group = g; document.querySelectorAll('[data-cl-group]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-cl-group') === g); }); renderColours(true); };
  window.toggleFavCL = function (id) {
    var i = S.favCL.indexOf(id);
    if (i === -1) { S.favCL.push(id); toast('Shade saved!'); } else S.favCL.splice(i, 1);
    save('rc_fav_cl', S.favCL); renderColours();
  };

  /* ---- SERVICES (50) ---- */
  window.renderServices = function () {
    var q = ($('sr-search').value || '').toLowerCase();
    var list = D.services.filter(function (s) {
      if (S.sr.group !== 'all' && s.group !== S.sr.group) return false;
      if (q && (s.name + ' ' + s.group).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    $('sr-total').textContent = list.length + ' Services';
    $('sr-grid').innerHTML = list.map(function (s) {
      return '<div class="style-card">' +
        '<div class="style-thumb"><img class="card-photo" loading="lazy" src="' + getPhoto('sr', s) + '" alt="' + esc(s.name) + '"><span class="thumb-badge">' + s.group + '</span></div>' +
        '<div class="style-body"><h4>' + esc(s.name) + '</h4><div class="style-meta">' + esc(s.desc) + '</div>' +
        '<div class="style-foot"><div><span class="style-price">₹' + s.discounted + '</span> <span class="price-old">₹' + s.price + '</span></div>' +
        '<button class="btn btn-gold btn-sm" onclick="toast(\'' + esc(s.name) + ' added!\');navigate(\'booking\')">Book</button></div></div></div>';
    }).join('');
  };
  window.setSrGroup = function (g) { S.sr.group = g; document.querySelectorAll('[data-sr-group]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-sr-group') === g); }); renderServices(); };

  /* ---- DETAIL MODAL (Same Style Front / Side / Back) ---- */
  function getAnglePhoto(type, it, angle) {
    var customAngle = S.customImgs[type + ':' + it.id + ':' + angle];
    if (customAngle) return customAngle;
    if (angle === 'side' && it.sideImage) return it.sideImage;
    if (angle === 'back' && it.backImage) return it.backImage;
    return getPhoto(type, it);
  }
  function hasRealAngle(type, it, angle) {
    if (angle === 'front') return true;
    if (S.customImgs[type + ':' + it.id + ':' + angle]) return true;
    if (angle === 'side' && it.sideImage) return true;
    if (angle === 'back' && it.backImage) return true;
    return false;
  }

  function applyAngleFraming(img, angle, hasCustom) {
    if (!img) return;
    img.style.transition = 'transform 0.35s ease, transform-origin 0.35s ease';
    if (hasCustom || angle === 'front') {
      img.style.transformOrigin = '50% 15%';
      img.style.transform = 'scale(1)';
    } else if (angle === 'side') {
      img.style.transformOrigin = '10% 24%';
      img.style.transform = 'scale(1.68)';
    } else {
      img.style.transformOrigin = '90% 18%';
      img.style.transform = 'scale(1.68)';
    }
    var stage = img.parentNode;
    if (stage) {
      var tag = stage.querySelector('.angle-pill');
      if (!tag) {
        tag = document.createElement('span');
        tag.className = 'thumb-badge angle-pill';
        stage.appendChild(tag);
      }
      tag.textContent = angle === 'front' ? 'Front View' : angle === 'side' ? 'Side Detail' : 'Back / Crown Detail';
    }
  }

  window.openDetail = function (type, id) {
    var list = type === 'hc' ? D.haircuts : type === 'bd' ? D.beards : type === 'cl' ? D.colours : D.services;
    var it = list.find(function (x) { return x.id === id; });
    if (!it) return;
    S.currentDetail = { type: type, item: it };
    $('det-title').textContent = it.name;
    var stage = $('det-modal').querySelector('.preview-stage');
    stage.innerHTML = '<img src="' + getAnglePhoto(type, it, 'front') + '" alt="' + esc(it.name) + '">';
    applyAngleFraming(stage.querySelector('img'), 'front', false);
    $('det-desc').textContent = it.desc;
    $('det-meta').innerHTML = '<span class="meta-pill">₹' + (it.price || it.discounted) + '</span><span class="meta-pill">' + it.duration + ' min</span>' +
      ((it.hairLength || it.length) ? '<span class="meta-pill">' + (it.hairLength || it.length) + '</span>' : '') +
      (it.maintenance ? '<span class="meta-pill">Maint: ' + it.maintenance + '</span>' : '');
    $('det-views').innerHTML =
      '<button class="chip active" onclick="switchDetView(this,\'front\')">Front</button>' +
      '<button class="chip" onclick="switchDetView(this,\'side\')">Side</button>' +
      '<button class="chip" onclick="switchDetView(this,\'back\')">Back</button>';
    $('det-modal').classList.add('open');
  };
  window.switchDetView = function (btn, angle) {
    btn.parentNode.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('active'); });
    btn.classList.add('active');
    if (!S.currentDetail) return;
    var t = S.currentDetail.type, it = S.currentDetail.item;
    var hasReal = hasRealAngle(t, it, angle);
    var img = $('det-modal').querySelector('.preview-stage img');
    if (img) {
      img.src = getAnglePhoto(t, it, angle);
      applyAngleFraming(img, angle, hasReal);
    }
  };
  window.pickForCombo = function (type, id) {
    if (type === 'hc') S.combo.hc = D.haircuts.find(function (x) { return x.id === id; });
    if (type === 'bd') S.combo.bd = D.beards.find(function (x) { return x.id === id; });
    $('det-modal').classList.remove('open');
    $('cmp-modal').classList.remove('open');
    toast('Style combo mein add ho gaya!');
    navigate('combo');
  };
  window.bookFromDetail = function () {
    if (!S.currentDetail) return;
    pickForCombo(S.currentDetail.type, S.currentDetail.item.id);
  };
  window.shareFromDetail = function () {
    if (!S.currentDetail) return;
    var it = S.currentDetail.item;
    openWA('Dekhiye ye salon style: ' + it.name + ' (₹' + it.price + ', ' + it.duration + ' min).');
  };

  /* ---- COMBO BUILDER ---- */
  window.renderCombo = function () {
    var hcSel = $('combo-hc'), bdSel = $('combo-bd');
    if (hcSel.options.length <= 1) {
      D.haircuts.forEach(function (h) { var o = document.createElement('option'); o.value = h.id; o.textContent = h.name + ' — ₹' + h.price; hcSel.appendChild(o); });
      D.beards.forEach(function (b) { var o = document.createElement('option'); o.value = b.id; o.textContent = b.name + ' — ₹' + b.price; bdSel.appendChild(o); });
    }
    hcSel.value = S.combo.hc ? S.combo.hc.id : D.haircuts[1].id;
    bdSel.value = S.combo.bd ? S.combo.bd.id : D.beards[10].id;
    calcCombo();
  };
  window.calcCombo = function () {
    var hc = D.haircuts.find(function (x) { return x.id === $('combo-hc').value; });
    var bd = D.beards.find(function (x) { return x.id === $('combo-bd').value; });
    S.combo.hc = hc || null; S.combo.bd = bd || null;
    S.combo.wash = $('combo-wash').checked; S.combo.facial = $('combo-facial').checked; S.combo.spa = $('combo-spa').checked;
    var subtotal = (hc ? hc.price : 0) + (bd ? bd.price : 0) + (S.combo.wash ? 99 : 0) + (S.combo.facial ? 499 : 0) + (S.combo.spa ? 499 : 0);
    var dur = (hc ? hc.duration : 0) + (bd ? bd.duration : 0) + (S.combo.wash ? 15 : 0) + (S.combo.facial ? 35 : 0) + (S.combo.spa ? 45 : 0);
    var comboDisc = (hc && bd) ? 47 : 0;
    var code = ($('combo-coupon').value || '').trim().toUpperCase();
    var cDisc = 0;
    if (D.coupons[code]) {
      var c = D.coupons[code];
      cDisc = c.type === 'flat' ? c.val : Math.min(c.max || 999, Math.round(subtotal * c.val / 100));
    }
    var final = Math.max(0, subtotal - comboDisc - cDisc);
    $('sum-sub').textContent = '₹' + subtotal;
    $('sum-combo').textContent = '-₹' + comboDisc;
    $('sum-coupon').textContent = '-₹' + cDisc;
    $('sum-dur').textContent = dur + ' min';
    $('sum-final').textContent = '₹' + final;
    S.combo.calc = { subtotal: subtotal, comboDisc: comboDisc, cDisc: cDisc, final: final, dur: dur, code: code };
  };
  window.confirmComboToBooking = function () {
    calcCombo();
    navigate('booking');
  };

  /* ---- CONSULTATION ---- */
  window.runConsultation = function () {
    var face = $('con-face').value;
    var recs = {
      Round: ['High Fade Quiff', 'Faux Hawk', 'Sharp Boxed Beard'],
      Oval: ['Mid Fade Textured Crop', 'Two Block Haircut', 'Fade Beard'],
      Square: ['Classic Side Part Fade', 'Crew Cut', 'Heavy Stubble'],
      Long: ['Textured Crop', 'Curtains Haircut', 'Short Beard'],
      Heart: ['Pompadour', 'French Crop Fade', 'Full Beard'],
      Diamond: ['Modern Mullet', 'Quiff', 'Goatee']
    };
    var r = recs[face] || recs.Oval;
    $('con-result').innerHTML = '<div class="info-card" style="border-color:var(--gold);margin-top:12px;">' +
      '<h4>✨ ' + face + ' Face Shape Ke Liye Best Picks</h4>' +
      '<p>Recommended Haircuts: <strong style="color:#fff;">' + r[0] + '</strong>, <strong style="color:#fff;">' + r[1] + '</strong><br>' +
      'Recommended Beard: <strong style="color:#fff;">' + r[2] + '</strong></p>' +
      '<div style="display:flex;gap:8px;margin-top:10px;">' +
        '<button class="btn btn-gold btn-sm" onclick="navigate(\'booking\')">Book This Look</button>' +
        '<button class="btn btn-outline btn-sm" onclick="toast(\'Recommendations saved!\')">♡ Save</button>' +
      '</div></div>';
  };

  /* ---- BOOKING (Quick Name + Phone Only) ---- */
  window.renderBooking = function () {
    if (S.user) {
      if ($('bk-name') && !$('bk-name').value) $('bk-name').value = S.user.name || '';
      if ($('bk-phone') && !$('bk-phone').value) $('bk-phone').value = S.user.phone || '';
    }
  };
  window.submitBooking = function () {
    var name = ($('bk-name').value || '').trim();
    var phone = ($('bk-phone').value || '').replace(/\D/g, '');
    if (!name || phone.length < 10) return toast('Naam aur valid 10-digit mobile number dalein.');
    var id = 'APT-' + Math.floor(100000 + Math.random() * 900000);
    var today = new Date().toISOString().slice(0, 10);
    var items = (S.combo.hc ? S.combo.hc.name : 'Haircut / Callback Request') + (S.combo.bd ? ' + ' + S.combo.bd.name : '');
    var total = S.combo.calc ? S.combo.calc.final : 299;
    var appt = { id: id, date: today, time: 'Callback', staff: 'Assigned on Call', items: items, total: total, duration: S.combo.calc ? S.combo.calc.dur : 30, status: 'Confirmed', customer: name, phone: phone };
    S.appointments.unshift(appt);
    save('rc_appts', S.appointments);
    $('bk-name').value = '';
    $('bk-phone').value = '';
    toast('Booking Confirmed! ID: ' + id + ' — Jald hi call aayega.');
  };

  /* ---- OFFERS & SPIN ---- */
  window.renderOffers = function () {
    $('offers-grid').innerHTML = D.offers.map(function (o) {
      return '<div class="offer-card" style="flex:auto;min-width:0;">' +
        '<span class="offer-tag">' + esc(o.cat) + '</span>' +
        '<h4>' + esc(o.title) + '</h4><p>' + esc(o.desc) + '</p>' +
        '<div class="price-row"><span class="price-now">' + (o.now ? '₹' + o.now : 'FREE') + '</span>' + (o.old ? '<span class="price-old">₹' + o.old + '</span>' : '') + '</div>' +
        '<div style="display:flex;gap:8px;">' +
          '<button class="btn btn-gold btn-sm" onclick="claimOffer(\'' + o.code + '\')">Apply ' + o.code + '</button>' +
          '<button class="btn btn-outline btn-sm" onclick="navigate(\'booking\')">Book</button>' +
        '</div></div>';
    }).join('');
  };
  window.claimOffer = function (code) {
    $('combo-coupon').value = code;
    toast('Coupon ' + code + ' copy & apply ho gaya!');
    navigate('combo');
  };
  function drawWheel() {
    var c = $('spin-canvas'); if (!c) return;
    var ctx = c.getContext('2d'), R = c.width / 2, seg = (2 * Math.PI) / D.spinRewards.length;
    ctx.clearRect(0, 0, c.width, c.height);
    D.spinRewards.forEach(function (rw, i) {
      ctx.beginPath(); ctx.moveTo(R, R);
      ctx.arc(R, R, R - 4, i * seg, (i + 1) * seg);
      ctx.fillStyle = rw.color; ctx.fill();
      ctx.strokeStyle = '#D4AF37'; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); ctx.translate(R, R); ctx.rotate(i * seg + seg / 2);
      ctx.textAlign = 'right'; ctx.fillStyle = rw.dark ? '#0B0B0D' : '#F3D982';
      ctx.font = 'bold 13px sans-serif'; ctx.fillText(rw.title, R - 16, 5);
      ctx.restore();
    });
  }
  window.spinNow = function () {
    if (S.spinUsed) return toast('Demo visit ka spin already use ho chuka hai!');
    var idx = Math.floor(Math.random() * D.spinRewards.length);
    var segDeg = 360 / D.spinRewards.length;
    var target = 360 * 5 + (360 - (idx * segDeg + segDeg / 2) - 90);
    S.spinAngle += target;
    $('spin-canvas').style.transform = 'rotate(' + S.spinAngle + 'deg)';
    S.spinUsed = true; save('rc_spin_used', true);
    setTimeout(function () {
      var rw = D.spinRewards[idx];
      $('spin-result').innerHTML = '<div class="info-card" style="border-color:var(--gold);text-align:center;"><h4>🎉 You Won: ' + rw.title + '</h4><p>' + (rw.code === 'NONE' ? 'Agli visit par dobara try karein!' : 'Coupon Code: <strong style="color:var(--gold-light)">' + rw.code + '</strong>') + '</p></div>';
    }, 4300);
  };

  /* ---- PROFILE ---- */
  window.registerDemoUser = function () {
    var name = ($('reg-name').value || '').trim();
    var phone = ($('reg-phone').value || '').trim();
    var pin = ($('reg-pin').value || '').trim();
    if (!name || phone.replace(/\D/g,'').length < 10 || pin.length < 4) return toast('Name, 10-digit phone aur 4-digit PIN dalein.');
    S.user = { name: name, phone: phone, refCode: 'RC' + phone.slice(-4), visits: 2, points: 140, tier: 'Silver' };
    save('rc_user', S.user);
    toast('Welcome ' + name + '! Profile ready hai.');
    renderProfile();
  };
  window.logoutDemoUser = function () { S.user = null; save('rc_user', null); renderProfile(); };
  window.renderProfile = function () {
    if (!S.user) { $('prof-auth').style.display = 'block'; $('prof-dash').style.display = 'none'; }
    else {
      $('prof-auth').style.display = 'none'; $('prof-dash').style.display = 'block';
      $('pf-name').textContent = S.user.name;
      $('pf-phone').textContent = S.user.phone;
      $('pf-ref').textContent = S.user.refCode;
      $('pf-fav-count').textContent = S.favHC.length + S.favBD.length + S.favCL.length;
      $('pf-visits').textContent = S.user.visits;
      $('pf-points').textContent = S.user.points;
    }
    $('pf-appts').innerHTML = S.appointments.map(function (a) {
      return '<div class="info-card" style="margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>' + esc(a.id) + '</strong><span class="status-pill ' + a.status.toLowerCase() + '">' + a.status + '</span></div>' +
        '<p style="margin:6px 0;">' + esc(a.items) + '<br>' + a.date + ' · ' + a.time + ' · ' + esc(a.staff) + ' · <strong style="color:var(--gold-light)">₹' + a.total + '</strong></p>' +
        (a.status === 'Confirmed' ? '<button class="btn btn-danger btn-sm" onclick="cancelAppt(\'' + a.id + '\')">Cancel</button>' : '') +
      '</div>';
    }).join('');
  };
  window.cancelAppt = function (id) {
    S.appointments.forEach(function (a) { if (a.id === id) a.status = 'Cancelled'; });
    save('rc_appts', S.appointments); toast('Appointment cancelled.'); renderProfile();
  };

  /* ---- ADMIN ---- */
  window.adminLogin = function () {
    if ($('adm-pin').value === '1234') { S.adminLogged = true; renderAdmin(); toast('Admin Dashboard unlocked!'); }
    else toast('Demo PIN galat hai (Try: 1234)');
  };
  window.fillUploadItems = function () {
    var t = $('up-type').value;
    var arr = t === 'hc' ? D.haircuts : t === 'bd' ? D.beards : t === 'cl' ? D.colours : D.services;
    $('up-item').innerHTML = arr.map(function (x) {
      return '<option value="' + x.id + '">' + esc(x.name) + '</option>';
    }).join('');
  };
  window.uploadCustomPhoto = function () {
    var t = $('up-type').value;
    var id = $('up-item').value;
    var f = $('up-file').files[0];
    if (!f) return toast('Pehle photo file select karein.');
    if (f.size > 2 * 1024 * 1024) return toast('Local preview ke liye 2 MB se chhoti photo chunein.');
    var reader = new FileReader();
    reader.onload = function (e) {
      S.customImgs[t + ':' + id] = e.target.result;
      save('rc_custom_imgs', S.customImgs);
      toast('Photo saved! Catalogue mein ab ye unique photo dikhegi.');
    };
    reader.readAsDataURL(f);
  };
  window.renderAdmin = function () {
    $('adm-gate').style.display = S.adminLogged ? 'none' : 'block';
    $('adm-panel').style.display = S.adminLogged ? 'block' : 'none';
    if (!S.adminLogged) return;
    fillUploadItems();
    var days = [['Mon',4200],['Tue',0],['Wed',5800],['Thu',6100],['Fri',8900],['Sat',12400],['Sun',11200]];
    $('adm-chart').innerHTML = days.map(function (d) {
      var h = Math.round((d[1] / 12400) * 100);
      return '<div class="bar-col"><span class="bar-val">₹' + (d[1]/1000).toFixed(1) + 'k</span><div class="bar-fill" style="height:' + Math.max(4, h) + '%;"></div><span class="bar-lbl">' + d[0] + '</span></div>';
    }).join('');
    $('adm-appts').innerHTML = S.appointments.map(function (a) {
      return '<tr><td>' + a.id + '</td><td>' + esc(a.customer) + '</td><td>' + a.date + ' ' + a.time + '</td><td>₹' + a.total + '</td><td><span class="status-pill ' + a.status.toLowerCase() + '">' + a.status + '</span></td>' +
        '<td><button class="btn btn-gold btn-sm" onclick="markApptDone(\'' + a.id + '\')">Complete</button> <button class="btn btn-outline btn-sm" onclick="openReceipt(\'' + a.id + '\')">Bill</button></td></tr>';
    }).join('');
    $('adm-retention').innerHTML = D.demoCustomers.map(function (c) {
      var msg = 'Hi ' + c.name + '! Aapki last salon visit ko ' + c.daysAgo + ' days ho gaye hain. Is week special Haircut + Beard combo sirf ₹399 mein available hai!';
      return '<tr><td>' + esc(c.name) + '</td><td>' + c.daysAgo + ' days</td><td>' + esc(c.lastService) + '</td><td>' + (c.consent ? '✅ Yes' : '❌ Opt-Out') + '</td>' +
        '<td>' + (c.consent ? '<button class="btn btn-whatsapp btn-sm" onclick="openWA(\'' + esc(msg) + '\')">WhatsApp</button>' : 'No consent') + '</td></tr>';
    }).join('');
  };
  window.markApptDone = function (id) {
    S.appointments.forEach(function (a) { if (a.id === id) a.status = 'Completed'; });
    save('rc_appts', S.appointments); toast('Visit marked Completed!'); renderAdmin();
  };
  window.openReceipt = function (id) {
    var a = S.appointments.find(function (x) { return x.id === id; }); if (!a) return;
    $('rc-body').innerHTML = '<h3>ROYAL CROWN SALON</h3><div style="text-align:center;font-size:11px;margin-bottom:10px;">' + esc(D.settings.address) + '</div>' +
      '<div class="rc-row"><span>Bill No:</span><b>BIL-' + a.id.slice(-4) + '</b></div>' +
      '<div class="rc-row"><span>Date:</span><span>' + a.date + '</span></div>' +
      '<div class="rc-row"><span>Customer:</span><span>' + esc(a.customer) + '</span></div>' +
      '<div class="rc-row"><span>Services:</span><span>' + esc(a.items) + '</span></div>' +
      '<div class="rc-row"><span>Payment:</span><span>Cash / UPI (Manual)</span></div>' +
      '<div class="rc-row" style="font-size:16px;"><b>TOTAL PAID</b><b>₹' + a.total + '</b></div>' +
      '<div style="text-align:center;margin-top:10px;font-size:11px;">Thank you for visiting! Dobara zaroor aayein.</div>';
    $('rc-modal').classList.add('open');
  };
  window.copyQRLink = function (page) {
    var url = window.location.origin + window.location.pathname + '?page=' + page;
    if (navigator.clipboard) navigator.clipboard.writeText(url);
    toast('Copied: ?page=' + page);
  };

  document.addEventListener('DOMContentLoaded', init);
})();

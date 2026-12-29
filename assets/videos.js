/*
  投資基礎學堂 — video playlist (#/videos; #/videos/<module id> starts at one video, #/videos/l2 at one CFA level).
  Every module with an entry in content/videos.js is in the list, in curriculum order. One <video>
  element plays them all (small pictures: videos/<level>/thumb/, 240 px wide copies of the posters), so full screen, volume and speed carry over from one video to the next.
  Saved in this browser only, under 'if-vid-v1': the last video and position, which videos were
  watched, the autoplay setting and the speed.
*/
(function () {
  'use strict';

  const IF = window.IF;
  let L, B, T, tag, onLang, A, LIST; // from app.js, which loads after this file: set by init()
  const KEY = 'if-vid-v1';
  const V = { last: '', t: 0, seen: {}, auto: true, rate: 1 };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && typeof s === 'object') {
      if (typeof s.last === 'string') V.last = s.last;
      if (s.t > 0) V.t = +s.t;
      if (s.seen && typeof s.seen === 'object') V.seen = s.seen;
      if (typeof s.auto === 'boolean') V.auto = s.auto;
      if (s.rate >= 0.25 && s.rate <= 4) V.rate = +s.rate;
    }
  } catch (err) { /* storage unavailable: start fresh */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(V)); } catch (err) { /* ignore */ } };

  const LEN = window.IF_VIDEOS || {};
  function init() {
    if (A) return;
    ({ L, B, T, tag, onLang } = IF.h);
    A = IF.app;
    LIST = A.flat().filter(({ m }) => LEN[m.id]);
  }
  const secs = (s) => s.split(':').reduce((a, x) => a * 60 + +x, 0);
  const file = (id) => IF.videoFile(id);
  const LV = [['l1', 'Level I'], ['l2', 'Level II'], ['l3', 'Level III']];
  const lvOf = (id) => file(id).split('/')[1];
  const inLv = (l) => LIST.filter(({ m }) => lvOf(m.id) === l);
  const icon = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
  const PREV = icon('M6 5h2.500v14H6zM20 5v14l-10-7z');
  const NEXT = icon('M15.500 5H18v14h-2.500zM4 5v14l10-7z');

  function total(list) {
    const min = Math.round(list.reduce((a, { m }) => a + secs(LEN[m.id]), 0) / 60);
    const h = Math.floor(min / 60);
    return h ? [`${h} 小時 ${min % 60} 分鐘`, `${h} h ${min % 60} min`] : [`${min} 分鐘`, `${min} min`];
  }

  function rows() {
    let n = 0;
    let lv = '';
    return A.COURSES.map((c) => {
      const mine = LIST.filter((x) => x.c === c);
      if (!mine.length) return '';
      const l = lvOf(mine[0].m.id);
      if (l !== lv) { lv = l; n = 0; }
      return `<section data-topic="${c.id}" data-lv="${l}"><h3>${L(c.title)}<small>${L([`${mine.length} 條 · ${total(mine)[0]}`, `${mine.length} videos · ${total(mine)[1]}`])}</small></h3><ol>${mine.map(({ m }) => {
        n += 1;
        return `<li><a href="#/videos/${m.id}" data-vid="${m.id}"><span class="vn">${n}</span><span class="vt"><img src="videos/${l}/thumb/${m.id}.jpg" alt="" width="120" height="68" loading="lazy"><i>${LEN[m.id]}</i></span><span class="vm"><b>${L(m.title)}</b><small class="vs">${L(['✓ 已看', '✓ Watched'])}</small></span></a></li>`;
      }).join('')}</ol></section>`;
    }).join('');
  }

  IF.videosPage = function (parts) {
    init();
    const has = (id) => LIST.some(({ m }) => m.id === id);
    const levels = LV.filter(([l]) => inLv(l).length);
    const want = levels.some(([l]) => l === parts[1]) ? parts[1] : '';
    if (!LIST.length || (parts[1] && !want && !has(parts[1]))) return { html: A.notFound() };
    // one level asked for: the last video if it is in that level, else the first one not watched yet
    const pick = (l) => (has(V.last) && lvOf(V.last) === l ? V.last : (inLv(l).find(({ m }) => !V.seen[m.id]) || inLv(l)[0]).m.id);
    const first = want ? pick(want) : parts[1] || (has(V.last) ? V.last : LIST[0].m.id);
    const names = levels.map(([, x]) => x);
    const html = A.crumbs([[null, ['影片', 'Videos']]]) + `<h1>${L(['影片播放清單', 'Video playlist'])}</h1>
      ${B(`CFA ${names.join('、')} 共 ${LIST.length} 條影片，合共約 ${total(LIST)[0]}。播完一條會自動播下一條。`, `${LIST.length} videos for CFA ${names.join(', ')}, about ${total(LIST)[1]} in total. When one ends, the next one starts.`)}
      <div class="vp">
        <div class="vmain">
          <video id="vv" controls playsinline preload="none"></video>
          <p class="vst" id="vst" role="status"></p>
          <div id="vinfo"></div>
          <div class="vctl">
            <button type="button" class="btn ghost" data-go="-1">${PREV}<span>${L(['上一條', 'Previous'])}</span></button>
            <button type="button" class="btn" data-go="1"><span>${L(['下一條', 'Next'])}</span>${NEXT}</button>
            <label><input type="checkbox" id="vauto"${V.auto ? ' checked' : ''}><span>${L(['自動播放下一條', 'Autoplay next'])}</span></label>
          </div>
          <p class="muted vnote">${L(['英語旁白（AI 語音），中英字幕。', 'English narration (AI voice) with Chinese and English subtitles.'])}</p>
        </div>
        <section class="vlist" aria-label="播放清單 Playlist">
          <div class="vhead">${levels.length > 1 ? `<div class="lv" role="group" aria-label="CFA Level">${levels.map(([l, x]) => `<button type="button" data-l="${l}">${x}</button>`).join('')}</div>` : ''}<p><b id="vpos"></b><span id="vseen"></span></p><select id="vjump" aria-label="跳到科目 Jump to topic"></select></div>
          <div class="vscroll" id="vscroll" tabindex="-1">${rows()}</div>
        </section>
      </div>`;
    return { html, after: (main) => start(main, first) };
  };

  function start(main, first) {
    const $ = (s) => main.querySelector(s);
    const v = $('#vv');
    const box = $('#vscroll');
    let i = -1;
    let lv = ''; // the level shown in the list
    let saved = 0;

    const marks = () => {
      main.querySelectorAll('[data-vid]').forEach((a) => a.classList.toggle('seen', !!V.seen[a.dataset.vid]));
      const k = inLv(lv).filter(({ m }) => V.seen[m.id]).length;
      $('#vseen').innerHTML = L([`已看 ${k} 條`, `${k} watched`]);
      tag($('#vseen'));
    };
    const say = (p) => { $('#vst').innerHTML = p ? L(p) : ''; tag($('#vst')); };
    const scrollTo = (el, gap) => { box.scrollTop += el.getBoundingClientRect().top - box.getBoundingClientRect().top - gap; };
    const jump = () => {
      const had = $('#vjump').value;
      $('#vjump').innerHTML = `<option value="">${T(['跳到科目…', 'Jump to topic…'])}</option>` + A.COURSES.filter((c) => inLv(lv).some((x) => x.c === c)).map((c) => `<option value="${c.id}">${T(c.title)}</option>`).join('');
      $('#vjump').value = had;
      if ($('#vjump').selectedIndex < 0) $('#vjump').value = '';
    };
    // List one level; the video that is playing stays as it is
    function level(l) {
      lv = l;
      main.querySelectorAll('[data-lv]').forEach((s) => { s.hidden = s.dataset.lv !== l; });
      main.querySelectorAll('[data-l]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === l));
      box.scrollTop = 0;
      jump();
      marks();
    }
    const play = () => { const r = v.play(); if (r) r.catch(() => { /* blocked or failed: the player's own button, or the message below, takes over */ }); };

    // Show video k; at = start position in seconds
    function show(k, go, at) {
      i = k;
      const { c, m } = LIST[i];
      const id = m.id;
      say(null);
      v.poster = file(id) + '.jpg';
      v.setAttribute('aria-label', m.title[1]);
      v.src = file(id) + '.mp4' + (at > 0 ? '#t=' + Math.floor(at) : ''); // resets the speed to defaultPlaybackRate
      V.last = id;
      V.t = at || 0;
      save();
      $('#vinfo').innerHTML = `<p class="tag">${A.mLabel(c, m)} · ${L(c.title)}</p><h2>${L(m.title)}</h2><p><a href="${A.base(c, m)}">${L(['閱讀這個單元', 'Read this module'])} →</a></p>`;
      tag($('#vinfo'));
      if (lvOf(id) !== lv) level(lvOf(id));
      const mine = inLv(lv);
      $('#vpos').textContent = `${mine.indexOf(LIST[i]) + 1} / ${mine.length}`;
      $('[data-go="-1"]').disabled = i === 0;
      $('[data-go="1"]').disabled = i === LIST.length - 1;
      main.querySelectorAll('[data-vid]').forEach((a) => {
        if (a.dataset.vid === id) { a.setAttribute('aria-current', 'true'); scrollTo(a, 60); } else a.removeAttribute('aria-current');
      });
      // the address follows the video without a new page load, so full screen and playback go on
      history.replaceState(null, '', '#/videos/' + id);
      if ('mediaSession' in navigator && window.MediaMetadata) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: T(m.title), artist: `CFA ${LV.find(([l]) => l === lv)[1]} · ` + T(c.title), artwork: [{ src: new URL(file(id) + '.jpg', location.href.split('#')[0]).href, type: 'image/jpeg' }] });
      }
      if (go) play();
    }
    const step = (d, go) => { if (LIST[i + d]) show(i + d, go); };

    v.defaultPlaybackRate = V.rate;
    v.playbackRate = V.rate;
    v.addEventListener('ratechange', () => {
      if (!v.isConnected) return;
      V.rate = v.defaultPlaybackRate = v.playbackRate;
      save();
    });
    v.addEventListener('timeupdate', () => {
      if (!v.isConnected || v.ended || Math.abs(v.currentTime - saved) < 5) return;
      saved = V.t = v.currentTime;
      save();
    });
    v.addEventListener('pause', () => { if (v.isConnected && !v.ended && v.currentTime) { V.t = v.currentTime; save(); } });
    v.addEventListener('playing', () => say(null));
    v.addEventListener('ended', () => {
      V.seen[LIST[i].m.id] = 1;
      V.t = 0;
      save();
      marks();
      if (i === LIST.length - 1) say(['全部影片播完。', 'That was the last video.']);
      else if (V.auto) step(1, true);
    });
    v.addEventListener('error', () => { if (v.isConnected) say(['這條影片載入不到。請檢查網絡後再試，或播放下一條。', 'This video could not be loaded. Check your connection and try again, or play the next one.']); });

    main.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => step(+b.dataset.go, true)));
    box.addEventListener('click', (e) => {
      const a = e.target.closest('[data-vid]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      show(LIST.findIndex(({ m }) => m.id === a.dataset.vid), true);
      if (v.getBoundingClientRect().top < 0) v.scrollIntoView({ block: 'center' });
    });
    main.querySelectorAll('[data-l]').forEach((b) => b.addEventListener('click', () => {
      level(b.dataset.l);
      const a = $('.vscroll [aria-current]');
      if (a && lvOf(a.dataset.vid) === lv) scrollTo(a, 60);
    }));
    $('#vauto').addEventListener('change', (e) => { V.auto = e.target.checked; save(); });
    $('#vjump').addEventListener('change', (e) => { const s = $(`[data-topic="${e.target.value}"]`); if (s) scrollTo(s, 0); });
    if ('mediaSession' in navigator) {
      const set = (n, d) => { try { navigator.mediaSession.setActionHandler(n, () => { if (v.isConnected) step(d, true); }); } catch (err) { /* not supported */ } };
      set('previoustrack', -1);
      set('nexttrack', 1);
    }

    onLang(jump);
    show(LIST.findIndex(({ m }) => m.id === first), false, first === V.last ? V.t : 0);
  }
})();

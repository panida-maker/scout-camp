/*!
 * scout-avatar.js — layered avatar renderer for "The Night of the Scout Camp"
 * No dependencies. Works with <script src>, file:// and any static host.
 *
 *   ScoutAvatar.render(el, state)          -> draws stacked <img> layers into el (responsive)
 *   ScoutAvatar.toCanvas(state, scale)     -> Promise<HTMLCanvasElement> flattened avatar (for game sprites)
 *   ScoutAvatar.toBlob(state, scale)       -> Promise<Blob> PNG
 *   ScoutAvatar.avatarSrc(state)           -> path of the body image for this state
 *   ScoutAvatar.layersFor(state)           -> ordered list of {src,x,y,w,h,z} in canvas px
 *   ScoutAvatar.preload(state)             -> Promise, warms the browser cache
 *
 * state = { gender:'male'|'female', hair:'short', hairColor:'black'|'darkbrown'|'brown',
 *           skin:1..5, outfit:'scout', accessories:['beret','backpack','compass','lantern'], name:'' }
 */
(function (global) {
  'use strict';
  var M = null, BASE = '';

  function init(manifest, basePath) {
    M = manifest || global.SCOUT_MANIFEST;
    BASE = basePath == null ? '' : String(basePath).replace(/\/?$/, '/');
    if (BASE === '/') BASE = '';
    return api;
  }
  function need() { if (!M) init(); if (!M) throw new Error('ScoutAvatar: manifest not loaded'); return M; }

  function normalize(state) {
    var m = need(), d = m.default, s = Object.assign({}, d, state || {});
    var hs = m.hairstyles[s.gender] || m.hairstyles[d.gender];
    if (!hs.some(function (h) { return h.id === s.hair; })) s.hair = hs[0].id;
    s.skin = Math.min(5, Math.max(1, parseInt(s.skin, 10) || d.skin));
    if (!m.hairColors.some(function (c) { return c.id === s.hairColor; })) s.hairColor = d.hairColor;
    s.accessories = (s.accessories || []).filter(function (a) { return m.accessories.some(function (x) { return x.id === a; }); });
    return s;
  }

  function avatarSrc(state) {
    var s = normalize(state);
    return BASE + need().avatarPath.replace('{gender}', s.gender).replace('{hair}', s.hair)
      .replace('{skin}', s.skin).replace('{hairColor}', s.hairColor);
  }

  function layersFor(state) {
    var m = need(), s = normalize(state), key = s.gender + '/' + s.hair, L = m.layers[key], out = [];
    out.push({ id: 'body', src: avatarSrc(s), x: 0, y: 0, w: m.canvas.w, h: m.canvas.h, z: 0 });
    s.accessories.forEach(function (id) {
      var acc = m.accessories.filter(function (a) { return a.id === id; })[0];
      [id].concat(acc.with || []).forEach(function (lid) {
        var b = L[lid]; if (b) out.push({ id: lid, src: BASE + b.src, x: b.x, y: b.y, w: b.w, h: b.h, z: b.z });
      });
    });
    return out.sort(function (a, b) { return a.z - b.z; });
  }

  // Responsive DOM render: layers are absolutely positioned in % of the canvas, so the
  // container can be any size (keep aspect-ratio 640/1200 via CSS).
  function render(el, state) {
    var m = need(), W = m.canvas.w, H = m.canvas.h, layers = layersFor(state);
    el.classList.add('scout-avatar');
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    if (!el.style.aspectRatio) el.style.aspectRatio = W + ' / ' + H;
    var existing = {};
    Array.prototype.forEach.call(el.querySelectorAll(':scope > img[data-layer]'), function (img) { existing[img.dataset.layer] = img; });
    layers.forEach(function (l, i) {
      var img = existing[l.id] || document.createElement('img');
      delete existing[l.id];
      img.dataset.layer = l.id; img.alt = ''; img.decoding = 'async'; img.draggable = false;
      if (img.getAttribute('src') !== l.src) img.src = l.src;
      img.style.cssText = 'position:absolute;pointer-events:none;user-select:none;' +
        'left:' + (l.x / W * 100) + '%;top:' + (l.y / H * 100) + '%;' +
        'width:' + (l.w / W * 100) + '%;height:' + (l.h / H * 100) + '%;z-index:' + (10 + l.z) + ';';
      if (!img.parentNode) el.appendChild(img);
    });
    Object.keys(existing).forEach(function (k) { existing[k].remove(); });
    var body = el.querySelector('img[data-layer="body"]');
    if (body) body.alt = (state && state.name) ? state.name : 'avatar';
    return el;
  }

  function loadImg(src) {
    return new Promise(function (res, rej) {
      var i = new Image(); i.crossOrigin = 'anonymous';
      i.onload = function () { res(i); }; i.onerror = function () { rej(new Error('ScoutAvatar: failed to load ' + src)); };
      i.src = src;
    });
  }
  function preload(state) { return Promise.all(layersFor(state).map(function (l) { return loadImg(l.src); })); }

  // Flatten to a canvas (use for in-game sprites, profile pictures, or saving).
  function toCanvas(state, scale) {
    var m = need(), k = scale || 1, layers = layersFor(state);
    return Promise.all(layers.map(function (l) { return loadImg(l.src); })).then(function (imgs) {
      var c = document.createElement('canvas');
      c.width = Math.round(m.canvas.w * k); c.height = Math.round(m.canvas.h * k);
      var g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
      imgs.forEach(function (img, i) { var l = layers[i]; g.drawImage(img, l.x * k, l.y * k, l.w * k, l.h * k); });
      return c;
    });
  }
  function toBlob(state, scale) {
    return toCanvas(state, scale).then(function (c) { return new Promise(function (r) { c.toBlob(r, 'image/png'); }); });
  }

  var api = { init: init, normalize: normalize, avatarSrc: avatarSrc, layersFor: layersFor, render: render,
              preload: preload, toCanvas: toCanvas, toBlob: toBlob, get manifest() { return need(); } };
  global.ScoutAvatar = api;
})(typeof window !== 'undefined' ? window : this);

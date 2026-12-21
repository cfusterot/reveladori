// Scanner profiles in the "reveladori-perfil" format. Files in profiles/ register
// the built-in ones; profiles loaded in the editor are kept in this browser.
const profiles = (() => {
  const storageKey = 'reveladori:profiles';
  const builtIn = new Map();
  const loaded = new Map();
  let revision = 0;

  class ProfileError extends Error {
    constructor(key, values = {}) {
      super(key);
      this.key = key;
      this.values = values;
    }
  }

  function validate(data) {
    if (!data || typeof data !== 'object' || data.formato !== 'reveladori-perfil') throw new ProfileError('profileWrongType');
    if (data.version_formato !== 1) throw new ProfileError('profileVersion');
    const check = (field, ok) => { if (!ok) throw new ProfileError('profileField', { field }); };
    const text = v => typeof v === 'string' && v.trim() !== '';
    const numbers = (v, length) => Array.isArray(v) && v.length === length && v.every(Number.isFinite);
    const curves = v => Array.isArray(v) && v.length === 3 && Array.isArray(v[0]) && v[0].length > 1 && v.every(c => numbers(c, v[0].length));
    const matrix = v => Array.isArray(v) && v.length === 3 && v.every(row => numbers(row, 3));
    const fraction = v => Number.isFinite(v) && v >= 0 && v <= 1;
    const rgb = v => numbers(v, 3);
    const fields = {
      color: {
        R: v => rgb(v) && v.every(n => n > 0), kx: v => numbers(v, 2) && v[1] > v[0], C: curves, mat: matrix,
        ae: rgb, aeMax: Number.isFinite, ae_medios: v => rgb(v) && v[2] >= 0, xo: rgb,
        levantar_medios: v => typeof v === 'boolean', sat: Number.isFinite, sh: rgb, hi: rgb
      },
      bw: { cLo: Number.isFinite, cHi: Number.isFinite, oLo: Number.isFinite, oHi: Number.isFinite },
      slide: { balance: fraction, negro: fraction, curva: curves, mat: matrix, sat: Number.isFinite, sh: rgb, hi: rgb }
    };
    for (const field of ['id', 'version', 'escaner', 'objetivo']) check(field, text(data[field]));
    check('gamma_escaneo', Number.isFinite(data.gamma_escaneo) && data.gamma_escaneo > 0);
    check('auto', [undefined, 'tiff', 'raw'].includes(data.auto));
    check('pelicula', [undefined, 'color', 'bw', 'slide'].includes(data.pelicula));
    check('alias', data.alias === undefined || (Array.isArray(data.alias) && data.alias.every(text)));
    // Hand the color pipeline only the fields it knows.
    const look = {};
    for (const film of Object.keys(fields)) {
      const section = data[film];
      look[film] = {};
      if (section === undefined) continue;
      check(film, section && typeof section === 'object');
      check(film + '.texto', section.texto === undefined || typeof section.texto === 'string');
      for (const [field, valid] of Object.entries(fields[film])) {
        if (section[field] === undefined) continue;
        check(film + '.' + field, valid(section[field]));
        look[film][field] = section[field];
      }
    }
    if (['R', 'kx', 'C'].some(field => look.color[field])) {
      for (const field of ['R', 'kx', 'C']) check('color.' + field, look.color[field]);
    }
    return look;
  }

  function build(data, custom) {
    const look = validate(data);
    return {
      id: data.id, name: `${data.escaner} · ${data.objetivo}`, gamma: data.gamma_escaneo,
      film: data.pelicula, look, data, custom, revision: ++revision
    };
  }

  const register = data => { builtIn.set(data.id, build(data, false)); };
  const list = () => [
    ...[...builtIn.values()].map(p => loaded.get(p.id) ?? p),
    ...[...loaded.values()].filter(p => !builtIn.has(p.id))
  ];
  const newestFirst = () => [...[...loaded.values()].reverse(), ...builtIn.values()];

  // Profile that opens a kind of file by default: 'tiff' or 'raw'.
  const auto = kind => newestFirst().find(p => p.data.auto === kind)?.id;

  // Current id for a saved one, which may be an alias. Unknown ids give undefined.
  function resolve(id) {
    if (loaded.has(id) || builtIn.has(id)) return id;
    return newestFirst().find(p => p.data.alias?.includes(id))?.id;
  }

  function get(id) {
    const known = resolve(id) ?? auto('tiff');
    return loaded.get(known) ?? builtIn.get(known);
  }

  function serialize(profile) {
    // Keep each plain list on one line, so curves are easy to edit.
    return JSON.stringify(profile.data, null, 2)
      .replace(/\[[^[\]{}]*\]/g, items => items.replace(/\s*\n\s*/g, ' ').replace(/^\[ | \]$/g, m => m.trim())) + '\n';
  }

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...loaded.values()].map(p => p.data)));
      return true;
    } catch { return false; }
  }

  // The id identifies a profile: loading it again replaces the earlier version.
  function load(text) {
    let data;
    try { data = JSON.parse(text); } catch { throw new ProfileError('profileNotJson'); }
    const profile = build(data, true);
    loaded.set(profile.id, profile);
    return { id: profile.id, stored: persist() };
  }

  function remove(id) {
    loaded.delete(id);
    persist();
  }

  function restore() {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch {}
    if (!Array.isArray(saved)) return;
    for (const data of saved) {
      try { loaded.set(data.id, build(data, true)); } catch {}
    }
  }

  return { register, list, auto, resolve, get, load, remove, restore, serialize };
})();

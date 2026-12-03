/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Wi = { ROTATE: 0, DOLLY: 1, PAN: 2 }, Vi = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 }, lh = 0, il = 1, ch = 2, Mr = 1, uh = 2, us = 3, ii = 0, Ct = 1, Qt = 2, Xt = 0, ds = 1, sl = 2, rl = 3, al = 4, hh = 5, ki = 100, fh = 101, dh = 102, ph = 103, mh = 104, gh = 200, _h = 201, vh = 202, xh = 203, zc = 204, Hc = 205, Sh = 206, Mh = 207, Eh = 208, yh = 209, Th = 210, bh = 211, Ah = 212, wh = 213, Rh = 214, Da = 0, Pr = 1, La = 2, Ss = 3, Ia = 4, Ua = 5, Na = 6, Fa = 7, Gc = 0, Ch = 1, Ph = 2, Gn = 0, kc = 1, Vc = 2, Wc = 3, Xc = 4, qc = 5, Yc = 6, Zc = 7, Kc = 300, qi = 301, Ms = 302, Xr = 303, qr = 304, Oa = 1e3, zn = 1001, Ba = 1002, Ot = 1003, Dh = 1004, Os = 1005, Pt = 1006, Yr = 1007, ti = 1008, ut = 1009, Jc = 1010, $c = 1011, Es = 1012, bo = 1013, An = 1014, on = 1015, wn = 1016, Ao = 1017, wo = 1018, mi = 1020, Qc = 35902, jc = 35899, eu = 1021, tu = 1022, Tn = 1023, si = 1026, Hn = 1027, Ro = 1028, Co = 1029, gi = 1030, Po = 1031, Do = 1033, Er = 33776, yr = 33777, Tr = 33778, br = 33779, za = 35840, Ha = 35841, Ga = 35842, ka = 35843, Va = 36196, Wa = 37492, Xa = 37496, qa = 37488, Ya = 37489, Dr = 37490, Za = 37491, Ka = 37808, Ja = 37809, $a = 37810, Qa = 37811, ja = 37812, eo = 37813, to = 37814, no = 37815, io = 37816, so = 37817, ro = 37818, ao = 37819, oo = 37820, lo = 37821, co = 36492, uo = 36494, ho = 36495, fo = 36283, po = 36284, Lr = 36285, mo = 36286, vi = 3200, ux = 3201, go = 0, Lh = 1, En = "", qe = "srgb", Yi = "srgb-linear", Ir = "linear", it = "srgb", Zr = 7680, Ih = 519, Uh = 512, Nh = 513, Fh = 514, nu = 515, Oh = 516, Bh = 517, iu = 518, su = 519, ru = 35044, ol = "300 es", pn = 2e3, ys = 2001;
function zh(n) {
  for (let e = n.length - 1; e >= 0; --e) if (n[e] >= 65535) return true;
  return false;
}
function Ts(n) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", n);
}
function Hh() {
  const n = Ts("canvas");
  return n.style.display = "block", n;
}
const ll = {};
function Ur(...n) {
  const e = "THREE." + n.shift();
  console.log(e, ...n);
}
function au(n) {
  const e = n[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = n[1];
    t && t.isStackTrace ? n[0] += " " + t.getLocation() : n[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return n;
}
function De(...n) {
  n = au(n);
  const e = "THREE." + n.shift();
  {
    const t = n[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...n);
  }
}
function Ke(...n) {
  n = au(n);
  const e = "THREE." + n.shift();
  {
    const t = n[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...n);
  }
}
function Ar(...n) {
  const e = n.join(" ");
  e in ll || (ll[e] = true, De(...n));
}
function Gh(n, e, t) {
  return new Promise(function(i, s) {
    function r() {
      switch (n.clientWaitSync(e, n.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case n.WAIT_FAILED:
          s();
          break;
        case n.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          i();
      }
    }
    setTimeout(r, t);
  });
}
const kh = { [Da]: Da, [La]: Na, [Ia]: Ia, [Ss]: Ua, [Pr]: Pr, [Na]: La, [Fa]: Fa, [Ua]: Ss };
class gn {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const i = this._listeners;
    i[e] === void 0 && (i[e] = []), i[e].indexOf(t) === -1 && i[e].push(t);
  }
  hasEventListener(e, t) {
    const i = this._listeners;
    return i === void 0 ? false : i[e] !== void 0 && i[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    const i = this._listeners;
    if (i === void 0) return;
    const s = i[e];
    if (s !== void 0) {
      const r = s.indexOf(t);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const i = t[e.type];
    if (i !== void 0) {
      e.target = this;
      const s = i.slice(0);
      for (let r = 0, a = s.length; r < a; r++) s[r].call(this, e);
      e.target = null;
    }
  }
}
const Ht = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
let cl = 1234567;
const ps = Math.PI / 180, bs = 180 / Math.PI;
function Xn() {
  const n = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0;
  return (Ht[n & 255] + Ht[n >> 8 & 255] + Ht[n >> 16 & 255] + Ht[n >> 24 & 255] + "-" + Ht[e & 255] + Ht[e >> 8 & 255] + "-" + Ht[e >> 16 & 15 | 64] + Ht[e >> 24 & 255] + "-" + Ht[t & 63 | 128] + Ht[t >> 8 & 255] + "-" + Ht[t >> 16 & 255] + Ht[t >> 24 & 255] + Ht[i & 255] + Ht[i >> 8 & 255] + Ht[i >> 16 & 255] + Ht[i >> 24 & 255]).toLowerCase();
}
function Ie(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Lo(n, e) {
  return (n % e + e) % e;
}
function Vh(n, e, t, i, s) {
  return i + (n - e) * (s - i) / (t - e);
}
function Wh(n, e, t) {
  return n !== e ? (t - n) / (e - n) : 0;
}
function ms(n, e, t) {
  return (1 - t) * n + t * e;
}
function Xh(n, e, t, i) {
  return ms(n, e, 1 - Math.exp(-t * i));
}
function qh(n, e = 1) {
  return e - Math.abs(Lo(n, e * 2) - e);
}
function Yh(n, e, t) {
  return n <= e ? 0 : n >= t ? 1 : (n = (n - e) / (t - e), n * n * (3 - 2 * n));
}
function Zh(n, e, t) {
  return n <= e ? 0 : n >= t ? 1 : (n = (n - e) / (t - e), n * n * n * (n * (n * 6 - 15) + 10));
}
function Kh(n, e) {
  return n + Math.floor(Math.random() * (e - n + 1));
}
function Jh(n, e) {
  return n + Math.random() * (e - n);
}
function $h(n) {
  return n * (0.5 - Math.random());
}
function Qh(n) {
  n !== void 0 && (cl = n);
  let e = cl += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function jh(n) {
  return n * ps;
}
function ef(n) {
  return n * bs;
}
function tf(n) {
  return n > 0 && Number.isInteger(n) && 2 ** Math.round(Math.log2(n)) === n;
}
function nf(n) {
  return Math.pow(2, Math.ceil(Math.log(n) / Math.LN2));
}
function ou(n) {
  return Math.pow(2, Math.floor(Math.log(n) / Math.LN2));
}
function sf(n, e, t, i, s) {
  const r = Math.cos, a = Math.sin, o = r(t / 2), c = a(t / 2), l = r((e + i) / 2), u = a((e + i) / 2), h = r((e - i) / 2), f = a((e - i) / 2), d = r((i - e) / 2), g = a((i - e) / 2);
  switch (s) {
    case "XYX":
      n.set(o * u, c * h, c * f, o * l);
      break;
    case "YZY":
      n.set(c * f, o * u, c * h, o * l);
      break;
    case "ZXZ":
      n.set(c * h, c * f, o * u, o * l);
      break;
    case "XZX":
      n.set(o * u, c * g, c * d, o * l);
      break;
    case "YXY":
      n.set(c * d, o * u, c * g, o * l);
      break;
    case "ZYZ":
      n.set(c * g, c * d, o * u, o * l);
      break;
    default:
      De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
  }
}
function Br(n) {
  switch (n.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function Io(n, e) {
  if (e.constructor === Float32Array) return n;
  const t = Br(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.max(n / t, -1);
}
function Uo(n, e) {
  if (e.constructor === Float32Array) return n;
  const t = Br(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.round(n * t);
}
const lu = { DEG2RAD: ps, RAD2DEG: bs, generateUUID: Xn, clamp: Ie, euclideanModulo: Lo, mapLinear: Vh, inverseLerp: Wh, lerp: ms, damp: Xh, pingpong: qh, smoothstep: Yh, smootherstep: Zh, randInt: Kh, randFloat: Jh, randFloatSpread: $h, seededRandom: Qh, degToRad: jh, radToDeg: ef, isPowerOfTwo: tf, ceilPowerOfTwo: nf, floorPowerOfTwo: ou, setQuaternionFromProperEuler: sf, normalize: Uo, denormalize: Io };
const _te = class _te {
  constructor(e = 0, t = 0) {
    this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    const t = this.x, i = this.y, s = e.elements;
    return this.x = s[0] * t + s[3] * i + s[6], this.y = s[1] * t + s[4] * i + s[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Ie(this.x, e.x, t.x), this.y = Ie(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = Ie(this.x, e, t), this.y = Ie(this.y, e, t), this;
  }
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Ie(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const i = this.dot(e) / t;
    return Math.acos(Ie(i, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, i = this.y - e.y;
    return t * t + i * i;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    const i = Math.cos(t), s = Math.sin(t), r = this.x - e.x, a = this.y - e.y;
    return this.x = r * i - a * s + e.x, this.y = r * s + a * i + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
_te.prototype.isVector2 = true;
let te = _te;
class ri {
  constructor(e = 0, t = 0, i = 0, s = 1) {
    this.isQuaternion = true, this._x = e, this._y = t, this._z = i, this._w = s;
  }
  static slerpFlat(e, t, i, s, r, a, o) {
    let c = i[s + 0], l = i[s + 1], u = i[s + 2], h = i[s + 3], f = r[a + 0], d = r[a + 1], g = r[a + 2], x = r[a + 3];
    if (h !== x || c !== f || l !== d || u !== g) {
      let p = c * f + l * d + u * g + h * x;
      p < 0 && (f = -f, d = -d, g = -g, x = -x, p = -p);
      let m = 1 - o;
      if (p < 0.9995) {
        const M = Math.acos(p), T = Math.sin(M);
        m = Math.sin(m * M) / T, o = Math.sin(o * M) / T, c = c * m + f * o, l = l * m + d * o, u = u * m + g * o, h = h * m + x * o;
      } else {
        c = c * m + f * o, l = l * m + d * o, u = u * m + g * o, h = h * m + x * o;
        const M = 1 / Math.sqrt(c * c + l * l + u * u + h * h);
        c *= M, l *= M, u *= M, h *= M;
      }
    }
    e[t] = c, e[t + 1] = l, e[t + 2] = u, e[t + 3] = h;
  }
  static multiplyQuaternionsFlat(e, t, i, s, r, a) {
    const o = i[s], c = i[s + 1], l = i[s + 2], u = i[s + 3], h = r[a], f = r[a + 1], d = r[a + 2], g = r[a + 3];
    return e[t] = o * g + u * h + c * d - l * f, e[t + 1] = c * g + u * f + l * h - o * d, e[t + 2] = l * g + u * d + o * f - c * h, e[t + 3] = u * g - o * h - c * f - l * d, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, i, s) {
    return this._x = e, this._y = t, this._z = i, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = true) {
    const i = e._x, s = e._y, r = e._z, a = e._order, o = Math.cos, c = Math.sin, l = o(i / 2), u = o(s / 2), h = o(r / 2), f = c(i / 2), d = c(s / 2), g = c(r / 2);
    switch (a) {
      case "XYZ":
        this._x = f * u * h + l * d * g, this._y = l * d * h - f * u * g, this._z = l * u * g + f * d * h, this._w = l * u * h - f * d * g;
        break;
      case "YXZ":
        this._x = f * u * h + l * d * g, this._y = l * d * h - f * u * g, this._z = l * u * g - f * d * h, this._w = l * u * h + f * d * g;
        break;
      case "ZXY":
        this._x = f * u * h - l * d * g, this._y = l * d * h + f * u * g, this._z = l * u * g + f * d * h, this._w = l * u * h - f * d * g;
        break;
      case "ZYX":
        this._x = f * u * h - l * d * g, this._y = l * d * h + f * u * g, this._z = l * u * g - f * d * h, this._w = l * u * h + f * d * g;
        break;
      case "YZX":
        this._x = f * u * h + l * d * g, this._y = l * d * h + f * u * g, this._z = l * u * g - f * d * h, this._w = l * u * h - f * d * g;
        break;
      case "XZY":
        this._x = f * u * h - l * d * g, this._y = l * d * h - f * u * g, this._z = l * u * g + f * d * h, this._w = l * u * h + f * d * g;
        break;
      default:
        De("Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return t === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    const i = t / 2, s = Math.sin(i);
    return this._x = e.x * s, this._y = e.y * s, this._z = e.z * s, this._w = Math.cos(i), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const t = e.elements, i = t[0], s = t[4], r = t[8], a = t[1], o = t[5], c = t[9], l = t[2], u = t[6], h = t[10], f = i + o + h;
    if (f > 0) {
      const d = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / d, this._x = (u - c) * d, this._y = (r - l) * d, this._z = (a - s) * d;
    } else if (i > o && i > h) {
      const d = 2 * Math.sqrt(1 + i - o - h);
      this._w = (u - c) / d, this._x = 0.25 * d, this._y = (s + a) / d, this._z = (r + l) / d;
    } else if (o > h) {
      const d = 2 * Math.sqrt(1 + o - i - h);
      this._w = (r - l) / d, this._x = (s + a) / d, this._y = 0.25 * d, this._z = (c + u) / d;
    } else {
      const d = 2 * Math.sqrt(1 + h - i - o);
      this._w = (a - s) / d, this._x = (r + l) / d, this._y = (c + u) / d, this._z = 0.25 * d;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let i = e.dot(t) + 1;
    return i < 1e-8 ? (i = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = i)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = i), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Ie(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const i = this.angleTo(e);
    if (i === 0) return this;
    const s = Math.min(1, t / i);
    return this.slerp(e, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    const i = e._x, s = e._y, r = e._z, a = e._w, o = t._x, c = t._y, l = t._z, u = t._w;
    return this._x = i * u + a * o + s * l - r * c, this._y = s * u + a * c + r * o - i * l, this._z = r * u + a * l + i * c - s * o, this._w = a * u - i * o - s * c - r * l, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    let i = e._x, s = e._y, r = e._z, a = e._w, o = this.dot(e);
    o < 0 && (i = -i, s = -s, r = -r, a = -a, o = -o);
    let c = 1 - t;
    if (o < 0.9995) {
      const l = Math.acos(o), u = Math.sin(l);
      c = Math.sin(c * l) / u, t = Math.sin(t * l) / u, this._x = this._x * c + i * t, this._y = this._y * c + s * t, this._z = this._z * c + r * t, this._w = this._w * c + a * t, this._onChangeCallback();
    } else this._x = this._x * c + i * t, this._y = this._y * c + s * t, this._z = this._z * c + r * t, this._w = this._w * c + a * t, this.normalize();
    return this;
  }
  slerpQuaternions(e, t, i) {
    return this.copy(e).slerp(t, i);
  }
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), i = Math.random(), s = Math.sqrt(1 - i), r = Math.sqrt(i);
    return this.set(s * Math.sin(e), s * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
const _P = class _P {
  constructor(e = 0, t = 0, i = 0) {
    this.x = e, this.y = t, this.z = i;
  }
  set(e, t, i) {
    return i === void 0 && (i = this.z), this.x = e, this.y = t, this.z = i, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(ul.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(ul.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x, i = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[3] * i + r[6] * s, this.y = r[1] * t + r[4] * i + r[7] * s, this.z = r[2] * t + r[5] * i + r[8] * s, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x, i = this.y, s = this.z, r = e.elements, a = 1 / (r[3] * t + r[7] * i + r[11] * s + r[15]);
    return this.x = (r[0] * t + r[4] * i + r[8] * s + r[12]) * a, this.y = (r[1] * t + r[5] * i + r[9] * s + r[13]) * a, this.z = (r[2] * t + r[6] * i + r[10] * s + r[14]) * a, this;
  }
  applyQuaternion(e) {
    const t = this.x, i = this.y, s = this.z, r = e.x, a = e.y, o = e.z, c = e.w, l = 2 * (a * s - o * i), u = 2 * (o * t - r * s), h = 2 * (r * i - a * t);
    return this.x = t + c * l + a * h - o * u, this.y = i + c * u + o * l - r * h, this.z = s + c * h + r * u - a * l, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const t = this.x, i = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[4] * i + r[8] * s, this.y = r[1] * t + r[5] * i + r[9] * s, this.z = r[2] * t + r[6] * i + r[10] * s, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = Ie(this.x, e.x, t.x), this.y = Ie(this.y, e.y, t.y), this.z = Ie(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = Ie(this.x, e, t), this.y = Ie(this.y, e, t), this.z = Ie(this.z, e, t), this;
  }
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Ie(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    const i = e.x, s = e.y, r = e.z, a = t.x, o = t.y, c = t.z;
    return this.x = s * c - r * o, this.y = r * a - i * c, this.z = i * o - s * a, this;
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const i = e.dot(this) / t;
    return this.copy(e).multiplyScalar(i);
  }
  projectOnPlane(e) {
    return Kr.copy(this).projectOnVector(e), this.sub(Kr);
  }
  reflect(e) {
    return this.sub(Kr.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const i = this.dot(e) / t;
    return Math.acos(Ie(i, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, i = this.y - e.y, s = this.z - e.z;
    return t * t + i * i + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, i) {
    const s = Math.sin(t) * e;
    return this.x = s * Math.sin(i), this.y = Math.cos(t) * e, this.z = s * Math.cos(i), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, i) {
    return this.x = e * Math.sin(t), this.y = i, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), i = this.setFromMatrixColumn(e, 1).length(), s = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = i, this.z = s, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, i = Math.sqrt(1 - t * t);
    return this.x = i * Math.cos(e), this.y = t, this.z = i * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
};
_P.prototype.isVector3 = true;
let P = _P;
const Kr = new P(), ul = new ri();
const _Fe = class _Fe {
  constructor(e, t, i, s, r, a, o, c, l) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, i, s, r, a, o, c, l);
  }
  set(e, t, i, s, r, a, o, c, l) {
    const u = this.elements;
    return u[0] = e, u[1] = s, u[2] = o, u[3] = t, u[4] = r, u[5] = c, u[6] = i, u[7] = a, u[8] = l, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    const t = this.elements, i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], this;
  }
  extractBasis(e, t, i) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const i = e.elements, s = t.elements, r = this.elements, a = i[0], o = i[3], c = i[6], l = i[1], u = i[4], h = i[7], f = i[2], d = i[5], g = i[8], x = s[0], p = s[3], m = s[6], M = s[1], T = s[4], E = s[7], w = s[2], A = s[5], _ = s[8];
    return r[0] = a * x + o * M + c * w, r[3] = a * p + o * T + c * A, r[6] = a * m + o * E + c * _, r[1] = l * x + u * M + h * w, r[4] = l * p + u * T + h * A, r[7] = l * m + u * E + h * _, r[2] = f * x + d * M + g * w, r[5] = f * p + d * T + g * A, r[8] = f * m + d * E + g * _, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], i = e[1], s = e[2], r = e[3], a = e[4], o = e[5], c = e[6], l = e[7], u = e[8];
    return t * a * u - t * o * l - i * r * u + i * o * c + s * r * l - s * a * c;
  }
  invert() {
    const e = this.elements, t = e[0], i = e[1], s = e[2], r = e[3], a = e[4], o = e[5], c = e[6], l = e[7], u = e[8], h = u * a - o * l, f = o * c - u * r, d = l * r - a * c, g = t * h + i * f + s * d;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const x = 1 / g;
    return e[0] = h * x, e[1] = (s * l - u * i) * x, e[2] = (o * i - s * a) * x, e[3] = f * x, e[4] = (u * t - s * c) * x, e[5] = (s * r - o * t) * x, e[6] = d * x, e[7] = (i * c - l * t) * x, e[8] = (a * t - i * r) * x, this;
  }
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, i, s, r, a, o) {
    const c = Math.cos(r), l = Math.sin(r);
    return this.set(i * c, i * l, -i * (c * a + l * o) + a + e, -s * l, s * c, -s * (-l * a + c * o) + o + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Jr.makeScale(e, t)), this;
  }
  rotate(e) {
    return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Jr.makeRotation(-e)), this;
  }
  translate(e, t) {
    return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Jr.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(t, -i, 0, i, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    const t = this.elements, i = e.elements;
    for (let s = 0; s < 9; s++) if (t[s] !== i[s]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 9; i++) this.elements[i] = e[i + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
_Fe.prototype.isMatrix3 = true;
let Fe = _Fe;
const Jr = new Fe(), hl = new Fe().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), fl = new Fe().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function rf() {
  const n = { enabled: true, workingColorSpace: Yi, spaces: {}, convert: function(s, r, a) {
    return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === it && (s.r = kn(s.r), s.g = kn(s.g), s.b = kn(s.b)), this.spaces[r].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === it && (s.r = Xi(s.r), s.g = Xi(s.g), s.b = Xi(s.b))), s;
  }, workingToColorSpace: function(s, r) {
    return this.convert(s, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(s, r) {
    return this.convert(s, r, this.workingColorSpace);
  }, getPrimaries: function(s) {
    return this.spaces[s].primaries;
  }, getTransfer: function(s) {
    return s === En ? Ir : this.spaces[s].transfer;
  }, getToneMappingMode: function(s) {
    return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
    return s.fromArray(this.spaces[r].luminanceCoefficients);
  }, define: function(s) {
    Object.assign(this.spaces, s);
  }, _getMatrix: function(s, r, a) {
    return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ);
  }, _getDrawingBufferColorSpace: function(s) {
    return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(s = this.workingColorSpace) {
    return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], i = [0.3127, 0.329];
  return n.define({ [Yi]: { primaries: e, whitePoint: i, transfer: Ir, toXYZ: hl, fromXYZ: fl, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: qe }, outputColorSpaceConfig: { drawingBufferColorSpace: qe } }, [qe]: { primaries: e, whitePoint: i, transfer: it, toXYZ: hl, fromXYZ: fl, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: qe } } }), n;
}
const Xe = rf();
function kn(n) {
  return n < 0.04045 ? n * 0.0773993808 : Math.pow(n * 0.9478672986 + 0.0521327014, 2.4);
}
function Xi(n) {
  return n < 31308e-7 ? n * 12.92 : 1.055 * Math.pow(n, 0.41666) - 0.055;
}
let xi;
class af {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let i;
    if (e instanceof HTMLCanvasElement) i = e;
    else {
      xi === void 0 && (xi = Ts("canvas")), xi.width = e.width, xi.height = e.height;
      const s = xi.getContext("2d");
      e instanceof ImageData ? s.putImageData(e, 0, 0) : s.drawImage(e, 0, 0, e.width, e.height), i = xi;
    }
    return i.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = Ts("canvas");
      t.width = e.width, t.height = e.height;
      const i = t.getContext("2d");
      i.drawImage(e, 0, 0, e.width, e.height);
      const s = i.getImageData(0, 0, e.width, e.height), r = s.data;
      for (let a = 0; a < r.length; a++) r[a] = kn(r[a] / 255) * 255;
      return i.putImageData(s, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let i = 0; i < t.length; i++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[i] = Math.floor(kn(t[i] / 255) * 255) : t[i] = kn(t[i]);
      return { data: t, width: e.width, height: e.height };
    } else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let of = 0;
class No {
  constructor(e = null) {
    this.isTextureSource = true, Object.defineProperty(this, "id", { value: of++ }), this.uuid = Xn(), this.data = e, this.dataReady = true, this.version = 0;
  }
  getSize(e) {
    const t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width || 0, t.height || 0, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    const i = { uuid: this.uuid, url: "" }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push($r(s[a].image)) : r.push($r(s[a]));
      } else r = $r(s);
      i.url = r;
    }
    return t || (e.images[this.uuid] = i), i;
  }
}
function $r(n) {
  return typeof HTMLImageElement < "u" && n instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && n instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && n instanceof ImageBitmap ? af.getDataURL(n) : n.data ? { data: Array.from(n.data), width: n.width, height: n.height, type: n.data.constructor.name } : (De("Texture: Unable to serialize Texture."), {});
}
let lf = 0;
const Qr = new P();
class Et extends gn {
  constructor(e = Et.DEFAULT_IMAGE, t = Et.DEFAULT_MAPPING, i = zn, s = zn, r = Pt, a = ti, o = Tn, c = ut, l = Et.DEFAULT_ANISOTROPY, u = En) {
    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: lf++ }), this.uuid = Xn(), this.name = "", this.source = new No(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = i, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = l, this.format = o, this.internalFormat = null, this.type = c, this.offset = new te(0, 0), this.repeat = new te(1, 1), this.center = new te(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Fe(), this.generateMipmaps = true, this.mipmapsAutoUpdate = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = false, this.normalized = false;
  }
  get width() {
    return this.source.getSize(Qr).x;
  }
  get height() {
    return this.source.getSize(Qr).y;
  }
  get depth() {
    return this.source.getSize(Qr).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = true, this;
  }
  setValues(e) {
    for (const t in e) {
      const i = e[t];
      if (i === void 0) {
        De(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const s = this[t];
      if (s === void 0) {
        De(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      s && i && s.isVector2 && i.isVector2 || s && i && s.isVector3 && i.isVector3 || s && i && s.isMatrix3 && i.isMatrix3 ? s.copy(i) : this[t] = i;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    const i = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, mipmapsAutoUpdate: this.mipmapsAutoUpdate, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (i.userData = this.userData), t || (e.textures[this.uuid] = i), i;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== Kc) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case Oa:
        e.x = e.x - Math.floor(e.x);
        break;
      case zn:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case Ba:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case Oa:
        e.y = e.y - Math.floor(e.y);
        break;
      case zn:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case Ba:
        Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
        break;
    }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(e) {
    e === true && this.pmremVersion++;
  }
}
Et.DEFAULT_IMAGE = null;
Et.DEFAULT_MAPPING = Kc;
Et.DEFAULT_ANISOTROPY = 1;
const _st = class _st {
  constructor(e = 0, t = 0, i = 0, s = 1) {
    this.x = e, this.y = t, this.z = i, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, i, s) {
    return this.x = e, this.y = t, this.z = i, this.w = s, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    const t = this.x, i = this.y, s = this.z, r = this.w, a = e.elements;
    return this.x = a[0] * t + a[4] * i + a[8] * s + a[12] * r, this.y = a[1] * t + a[5] * i + a[9] * s + a[13] * r, this.z = a[2] * t + a[6] * i + a[10] * s + a[14] * r, this.w = a[3] * t + a[7] * i + a[11] * s + a[15] * r, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, i, s, r;
    const c = e.elements, l = c[0], u = c[4], h = c[8], f = c[1], d = c[5], g = c[9], x = c[2], p = c[6], m = c[10];
    if (Math.abs(u - f) < 0.01 && Math.abs(h - x) < 0.01 && Math.abs(g - p) < 0.01) {
      if (Math.abs(u + f) < 0.1 && Math.abs(h + x) < 0.1 && Math.abs(g + p) < 0.1 && Math.abs(l + d + m - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const T = (l + 1) / 2, E = (d + 1) / 2, w = (m + 1) / 2, A = (u + f) / 4, _ = (h + x) / 4, y = (g + p) / 4;
      return T > E && T > w ? T < 0.01 ? (i = 0, s = 0.707106781, r = 0.707106781) : (i = Math.sqrt(T), s = A / i, r = _ / i) : E > w ? E < 0.01 ? (i = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(E), i = A / s, r = y / s) : w < 0.01 ? (i = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(w), i = _ / r, s = y / r), this.set(i, s, r, t), this;
    }
    let M = Math.sqrt((p - g) * (p - g) + (h - x) * (h - x) + (f - u) * (f - u));
    return Math.abs(M) < 1e-3 && (M = 1), this.x = (p - g) / M, this.y = (h - x) / M, this.z = (f - u) / M, this.w = Math.acos((l + d + m - 1) / 2), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = Ie(this.x, e.x, t.x), this.y = Ie(this.y, e.y, t.y), this.z = Ie(this.z, e.z, t.z), this.w = Ie(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = Ie(this.x, e, t), this.y = Ie(this.y, e, t), this.z = Ie(this.z, e, t), this.w = Ie(this.w, e, t), this;
  }
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Ie(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this.w = e.w + (t.w - e.w) * i, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
};
_st.prototype.isVector4 = true;
let st = _st;
class cf extends gn {
  constructor(e = 1, t = 1, i = {}) {
    super(), i = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: Pt, depthBuffer: true, stencilBuffer: false, resolveColorBuffer: true, resolveDepthBuffer: true, resolveStencilBuffer: true, storeMultisampledColorBuffer: true, storeMultisampledDepthBuffer: true, storeMultisampledStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false, useArrayDepthTexture: false }, i), this.isRenderTarget = true, this.width = e, this.height = t, this.depth = i.depth, this.scissor = new st(0, 0, e, t), this.scissorTest = false, this.viewport = new st(0, 0, e, t), this.textures = [];
    const s = i.count;
    for (let r = 0; r < s; r++) this.textures[r] = new Et({ width: e, height: t, depth: i.depth }), this.textures[r].isRenderTargetTexture = true, this.textures[r].renderTarget = this;
    this._setTextureOptions(i), this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveColorBuffer = i.resolveColorBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this.storeMultisampledColorBuffer = i.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = i.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = i.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = i.depthTexture, this.samples = i.samples, this.multiview = i.multiview, this.useArrayDepthTexture = i.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    const t = { minFilter: Pt, generateMipmaps: false, flipY: false, internalFormat: null };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let i = 0; i < this.textures.length; i++) this.textures[i].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, i = 1) {
    if (this.width !== e || this.height !== t || this.depth !== i) {
      this.width = e, this.height = t, this.depth = i;
      for (let s = 0, r = this.textures.length; s < r; s++) this.textures[s].image.width = e, this.textures[s].image.height = t, this.textures[s].image.depth = i, this.textures[s].isData3DTexture !== true && (this.textures[s].isArrayTexture = this.textures[s].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, i = e.textures.length; t < i; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
      const s = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new No(s);
    }
    if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null) if (e.depthTexture.renderTarget === e) {
      const t = e.depthTexture.clone();
      t.renderTarget = null, this.depthTexture = t;
    } else this.depthTexture = e.depthTexture;
    else this.depthTexture = null;
    return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class gt extends cf {
  constructor(e = 1, t = 1, i = {}) {
    super(e, t, i), this.isWebGLRenderTarget = true;
  }
}
class cu extends Et {
  constructor(e = null, t = 1, i = 1, s = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: i, depth: s }, this.magFilter = Ot, this.minFilter = Ot, this.wrapR = zn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class uf extends Et {
  constructor(e = null, t = 1, i = 1, s = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: i, depth: s }, this.magFilter = Ot, this.minFilter = Ot, this.wrapR = zn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
}
const _Je = class _Je {
  constructor(e, t, i, s, r, a, o, c, l, u, h, f, d, g, x, p) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, i, s, r, a, o, c, l, u, h, f, d, g, x, p);
  }
  set(e, t, i, s, r, a, o, c, l, u, h, f, d, g, x, p) {
    const m = this.elements;
    return m[0] = e, m[4] = t, m[8] = i, m[12] = s, m[1] = r, m[5] = a, m[9] = o, m[13] = c, m[2] = l, m[6] = u, m[10] = h, m[14] = f, m[3] = d, m[7] = g, m[11] = x, m[15] = p, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new _Je().fromArray(this.elements);
  }
  copy(e) {
    const t = this.elements, i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], t[9] = i[9], t[10] = i[10], t[11] = i[11], t[12] = i[12], t[13] = i[13], t[14] = i[14], t[15] = i[15], this;
  }
  copyPosition(e) {
    const t = this.elements, i = e.elements;
    return t[12] = i[12], t[13] = i[13], t[14] = i[14], this;
  }
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, i) {
    return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), i.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e, t, i) {
    return this.set(e.x, t.x, i.x, 0, e.y, t.y, i.y, 0, e.z, t.z, i.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    if (e.determinantAffine() === 0) return this.identity();
    const t = this.elements, i = e.elements, s = 1 / Si.setFromMatrixColumn(e, 0).length(), r = 1 / Si.setFromMatrixColumn(e, 1).length(), a = 1 / Si.setFromMatrixColumn(e, 2).length();
    return t[0] = i[0] * s, t[1] = i[1] * s, t[2] = i[2] * s, t[3] = 0, t[4] = i[4] * r, t[5] = i[5] * r, t[6] = i[6] * r, t[7] = 0, t[8] = i[8] * a, t[9] = i[9] * a, t[10] = i[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const t = this.elements, i = e.x, s = e.y, r = e.z, a = Math.cos(i), o = Math.sin(i), c = Math.cos(s), l = Math.sin(s), u = Math.cos(r), h = Math.sin(r);
    if (e.order === "XYZ") {
      const f = a * u, d = a * h, g = o * u, x = o * h;
      t[0] = c * u, t[4] = -c * h, t[8] = l, t[1] = d + g * l, t[5] = f - x * l, t[9] = -o * c, t[2] = x - f * l, t[6] = g + d * l, t[10] = a * c;
    } else if (e.order === "YXZ") {
      const f = c * u, d = c * h, g = l * u, x = l * h;
      t[0] = f + x * o, t[4] = g * o - d, t[8] = a * l, t[1] = a * h, t[5] = a * u, t[9] = -o, t[2] = d * o - g, t[6] = x + f * o, t[10] = a * c;
    } else if (e.order === "ZXY") {
      const f = c * u, d = c * h, g = l * u, x = l * h;
      t[0] = f - x * o, t[4] = -a * h, t[8] = g + d * o, t[1] = d + g * o, t[5] = a * u, t[9] = x - f * o, t[2] = -a * l, t[6] = o, t[10] = a * c;
    } else if (e.order === "ZYX") {
      const f = a * u, d = a * h, g = o * u, x = o * h;
      t[0] = c * u, t[4] = g * l - d, t[8] = f * l + x, t[1] = c * h, t[5] = x * l + f, t[9] = d * l - g, t[2] = -l, t[6] = o * c, t[10] = a * c;
    } else if (e.order === "YZX") {
      const f = a * c, d = a * l, g = o * c, x = o * l;
      t[0] = c * u, t[4] = x - f * h, t[8] = g * h + d, t[1] = h, t[5] = a * u, t[9] = -o * u, t[2] = -l * u, t[6] = d * h + g, t[10] = f - x * h;
    } else if (e.order === "XZY") {
      const f = a * c, d = a * l, g = o * c, x = o * l;
      t[0] = c * u, t[4] = -h, t[8] = l * u, t[1] = f * h + x, t[5] = a * u, t[9] = d * h - g, t[2] = g * h - d, t[6] = o * u, t[10] = x * h + f;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(hf, e, ff);
  }
  lookAt(e, t, i) {
    const s = this.elements;
    return Kt.subVectors(e, t), Kt.lengthSq() === 0 && (Kt.z = 1), Kt.normalize(), Kn.crossVectors(i, Kt), Kn.lengthSq() === 0 && (Math.abs(i.z) === 1 ? Kt.x += 1e-4 : Kt.z += 1e-4, Kt.normalize(), Kn.crossVectors(i, Kt)), Kn.normalize(), Bs.crossVectors(Kt, Kn), s[0] = Kn.x, s[4] = Bs.x, s[8] = Kt.x, s[1] = Kn.y, s[5] = Bs.y, s[9] = Kt.y, s[2] = Kn.z, s[6] = Bs.z, s[10] = Kt.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const i = e.elements, s = t.elements, r = this.elements, a = i[0], o = i[4], c = i[8], l = i[12], u = i[1], h = i[5], f = i[9], d = i[13], g = i[2], x = i[6], p = i[10], m = i[14], M = i[3], T = i[7], E = i[11], w = i[15], A = s[0], _ = s[4], y = s[8], N = s[12], D = s[1], I = s[5], F = s[9], G = s[13], C = s[2], W = s[6], k = s[10], H = s[14], ee = s[3], X = s[7], Q = s[11], j = s[15];
    return r[0] = a * A + o * D + c * C + l * ee, r[4] = a * _ + o * I + c * W + l * X, r[8] = a * y + o * F + c * k + l * Q, r[12] = a * N + o * G + c * H + l * j, r[1] = u * A + h * D + f * C + d * ee, r[5] = u * _ + h * I + f * W + d * X, r[9] = u * y + h * F + f * k + d * Q, r[13] = u * N + h * G + f * H + d * j, r[2] = g * A + x * D + p * C + m * ee, r[6] = g * _ + x * I + p * W + m * X, r[10] = g * y + x * F + p * k + m * Q, r[14] = g * N + x * G + p * H + m * j, r[3] = M * A + T * D + E * C + w * ee, r[7] = M * _ + T * I + E * W + w * X, r[11] = M * y + T * F + E * k + w * Q, r[15] = M * N + T * G + E * H + w * j, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], i = e[4], s = e[8], r = e[12], a = e[1], o = e[5], c = e[9], l = e[13], u = e[2], h = e[6], f = e[10], d = e[14], g = e[3], x = e[7], p = e[11], m = e[15], M = c * d - l * f, T = o * d - l * h, E = o * f - c * h, w = a * d - l * u, A = a * f - c * u, _ = a * h - o * u;
    return t * (x * M - p * T + m * E) - i * (g * M - p * w + m * A) + s * (g * T - x * w + m * _) - r * (g * E - x * A + p * _);
  }
  determinantAffine() {
    const e = this.elements, t = e[0], i = e[4], s = e[8], r = e[1], a = e[5], o = e[9], c = e[2], l = e[6], u = e[10];
    return t * (a * u - o * l) - i * (r * u - o * c) + s * (r * l - a * c);
  }
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, i) {
    const s = this.elements;
    return e.isVector3 ? (s[12] = e.x, s[13] = e.y, s[14] = e.z) : (s[12] = e, s[13] = t, s[14] = i), this;
  }
  invert() {
    const e = this.elements, t = e[0], i = e[1], s = e[2], r = e[3], a = e[4], o = e[5], c = e[6], l = e[7], u = e[8], h = e[9], f = e[10], d = e[11], g = e[12], x = e[13], p = e[14], m = e[15], M = t * o - i * a, T = t * c - s * a, E = t * l - r * a, w = i * c - s * o, A = i * l - r * o, _ = s * l - r * c, y = u * x - h * g, N = u * p - f * g, D = u * m - d * g, I = h * p - f * x, F = h * m - d * x, G = f * m - d * p, C = M * G - T * F + E * I + w * D - A * N + _ * y;
    if (C === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const W = 1 / C;
    return e[0] = (o * G - c * F + l * I) * W, e[1] = (s * F - i * G - r * I) * W, e[2] = (x * _ - p * A + m * w) * W, e[3] = (f * A - h * _ - d * w) * W, e[4] = (c * D - a * G - l * N) * W, e[5] = (t * G - s * D + r * N) * W, e[6] = (p * E - g * _ - m * T) * W, e[7] = (u * _ - f * E + d * T) * W, e[8] = (a * F - o * D + l * y) * W, e[9] = (i * D - t * F - r * y) * W, e[10] = (g * A - x * E + m * M) * W, e[11] = (h * E - u * A - d * M) * W, e[12] = (o * N - a * I - c * y) * W, e[13] = (t * I - i * N + s * y) * W, e[14] = (x * T - g * w - p * M) * W, e[15] = (u * w - h * T + f * M) * W, this;
  }
  scale(e) {
    const t = this.elements, i = e.x, s = e.y, r = e.z;
    return t[0] *= i, t[4] *= s, t[8] *= r, t[1] *= i, t[5] *= s, t[9] *= r, t[2] *= i, t[6] *= s, t[10] *= r, t[3] *= i, t[7] *= s, t[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], i = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, i, s));
  }
  makeTranslation(e, t, i) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, i, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -i, 0, 0, i, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(t, 0, i, 0, 0, 1, 0, 0, -i, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    const t = Math.cos(e), i = Math.sin(e);
    return this.set(t, -i, 0, 0, i, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    const i = Math.cos(t), s = Math.sin(t), r = 1 - i, a = e.x, o = e.y, c = e.z, l = r * a, u = r * o;
    return this.set(l * a + i, l * o - s * c, l * c + s * o, 0, l * o + s * c, u * o + i, u * c - s * a, 0, l * c - s * o, u * c + s * a, r * c * c + i, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, i) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, i, s, r, a) {
    return this.set(1, i, r, 0, e, 1, a, 0, t, s, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, i) {
    const s = this.elements, r = t._x, a = t._y, o = t._z, c = t._w, l = r + r, u = a + a, h = o + o, f = r * l, d = r * u, g = r * h, x = a * u, p = a * h, m = o * h, M = c * l, T = c * u, E = c * h, w = i.x, A = i.y, _ = i.z;
    return s[0] = (1 - (x + m)) * w, s[1] = (d + E) * w, s[2] = (g - T) * w, s[3] = 0, s[4] = (d - E) * A, s[5] = (1 - (f + m)) * A, s[6] = (p + M) * A, s[7] = 0, s[8] = (g + T) * _, s[9] = (p - M) * _, s[10] = (1 - (f + x)) * _, s[11] = 0, s[12] = e.x, s[13] = e.y, s[14] = e.z, s[15] = 1, this;
  }
  decompose(e, t, i) {
    const s = this.elements;
    e.x = s[12], e.y = s[13], e.z = s[14];
    const r = this.determinantAffine();
    if (r === 0) return i.set(1, 1, 1), t.identity(), this;
    let a = Si.set(s[0], s[1], s[2]).length();
    const o = Si.set(s[4], s[5], s[6]).length(), c = Si.set(s[8], s[9], s[10]).length();
    r < 0 && (a = -a), hn.copy(this);
    const l = 1 / a, u = 1 / o, h = 1 / c;
    return hn.elements[0] *= l, hn.elements[1] *= l, hn.elements[2] *= l, hn.elements[4] *= u, hn.elements[5] *= u, hn.elements[6] *= u, hn.elements[8] *= h, hn.elements[9] *= h, hn.elements[10] *= h, t.setFromRotationMatrix(hn), i.x = a, i.y = o, i.z = c, this;
  }
  makePerspective(e, t, i, s, r, a, o = pn, c = false) {
    const l = this.elements, u = 2 * r / (t - e), h = 2 * r / (i - s), f = (t + e) / (t - e), d = (i + s) / (i - s);
    let g, x;
    if (c) g = r / (a - r), x = a * r / (a - r);
    else if (o === pn) g = -(a + r) / (a - r), x = -2 * a * r / (a - r);
    else if (o === ys) g = -a / (a - r), x = -a * r / (a - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = u, l[4] = 0, l[8] = f, l[12] = 0, l[1] = 0, l[5] = h, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = g, l[14] = x, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(e, t, i, s, r, a, o = pn, c = false) {
    const l = this.elements, u = 2 / (t - e), h = 2 / (i - s), f = -(t + e) / (t - e), d = -(i + s) / (i - s);
    let g, x;
    if (c) g = 1 / (a - r), x = a / (a - r);
    else if (o === pn) g = -2 / (a - r), x = -(a + r) / (a - r);
    else if (o === ys) g = -1 / (a - r), x = -r / (a - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = u, l[4] = 0, l[8] = 0, l[12] = f, l[1] = 0, l[5] = h, l[9] = 0, l[13] = d, l[2] = 0, l[6] = 0, l[10] = g, l[14] = x, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(e) {
    const t = this.elements, i = e.elements;
    for (let s = 0; s < 16; s++) if (t[s] !== i[s]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 16; i++) this.elements[i] = e[i + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e[t + 9] = i[9], e[t + 10] = i[10], e[t + 11] = i[11], e[t + 12] = i[12], e[t + 13] = i[13], e[t + 14] = i[14], e[t + 15] = i[15], e;
  }
};
_Je.prototype.isMatrix4 = true;
let Je = _Je;
const Si = new P(), hn = new Je(), hf = new P(0, 0, 0), ff = new P(1, 1, 1), Kn = new P(), Bs = new P(), Kt = new P(), dl = new Je(), pl = new ri();
class Wn {
  constructor(e = 0, t = 0, i = 0, s = Wn.DEFAULT_ORDER) {
    this.isEuler = true, this._x = e, this._y = t, this._z = i, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, i, s = this._order) {
    return this._x = e, this._y = t, this._z = i, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, i = true) {
    const s = e.elements, r = s[0], a = s[4], o = s[8], c = s[1], l = s[5], u = s[9], h = s[2], f = s[6], d = s[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Ie(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-u, d), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(f, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Ie(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(o, d), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-h, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Ie(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-h, d), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(c, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Ie(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(f, d), this._z = Math.atan2(c, r)) : (this._x = 0, this._z = Math.atan2(-a, l));
        break;
      case "YZX":
        this._z = Math.asin(Ie(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-u, l), this._y = Math.atan2(-h, r)) : (this._x = 0, this._y = Math.atan2(o, d));
        break;
      case "XZY":
        this._z = Math.asin(-Ie(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(f, l), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-u, d), this._y = 0);
        break;
      default:
        De("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, i === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, i) {
    return dl.makeRotationFromQuaternion(e), this.setFromRotationMatrix(dl, t, i);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return pl.setFromEuler(this), this.setFromQuaternion(pl, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
Wn.DEFAULT_ORDER = "XYZ";
class Fo {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let df = 0;
const ml = new P(), Mi = new ri(), Ln = new Je(), zs = new P(), Qi = new P(), pf = new P(), mf = new ri(), gl = new P(1, 0, 0), _l = new P(0, 1, 0), vl = new P(0, 0, 1), xl = { type: "added" }, gf = { type: "removed" }, Ei = { type: "childadded", child: null }, jr = { type: "childremoved", child: null };
class _t extends gn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: df++ }), this.uuid = Xn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = _t.DEFAULT_UP.clone();
    const e = new P(), t = new Wn(), i = new ri(), s = new P(1, 1, 1);
    function r() {
      i.setFromEuler(t, false);
    }
    function a() {
      t.setFromQuaternion(i, void 0, false);
    }
    t._onChange(r), i._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: { configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: i }, scale: { configurable: true, enumerable: true, value: s }, modelViewMatrix: { value: new Je() }, normalMatrix: { value: new Fe() } }), this.matrix = new Je(), this.matrixWorld = new Je(), this.matrixAutoUpdate = _t.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = _t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new Fo(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = false, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, true);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return Mi.setFromAxisAngle(e, t), this.quaternion.multiply(Mi), this;
  }
  rotateOnWorldAxis(e, t) {
    return Mi.setFromAxisAngle(e, t), this.quaternion.premultiply(Mi), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(gl, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(_l, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(vl, e);
  }
  translateOnAxis(e, t) {
    return ml.copy(e).applyQuaternion(this.quaternion), this.position.add(ml.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(gl, e);
  }
  translateY(e) {
    return this.translateOnAxis(_l, e);
  }
  translateZ(e) {
    return this.translateOnAxis(vl, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(Ln.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, i) {
    e.isVector3 ? zs.copy(e) : zs.set(e, t, i);
    const s = this.parent;
    this.updateWorldMatrix(true, false), Qi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Ln.lookAt(Qi, zs, this.up) : Ln.lookAt(zs, Qi, this.up), this.quaternion.setFromRotationMatrix(Ln), s && (Ln.extractRotation(s.matrixWorld), Mi.setFromRotationMatrix(Ln), this.quaternion.premultiply(Mi.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (Ke("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(xl), Ei.child = e, this.dispatchEvent(Ei), Ei.child = null) : Ke("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(gf), jr.child = e, this.dispatchEvent(jr), jr.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(true, false), Ln.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), Ln.multiply(e.parent.matrixWorld)), e.applyMatrix4(Ln), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false, true), e.dispatchEvent(xl), Ei.child = e, this.dispatchEvent(Ei), Ei.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let i = 0, s = this.children.length; i < s; i++) {
      const a = this.children[i].getObjectByProperty(e, t);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(e, t, i = []) {
    this[e] === t && i.push(this);
    const s = this.children;
    for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(e, t, i);
    return i;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Qi, e, pf), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Qi, mf, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(true, false);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  intersectsFrustum() {
    return true;
  }
  traverse(e) {
    e(this);
    const t = this.children;
    for (let i = 0, s = t.length; i < s; i++) t[i].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === false) return;
    e(this);
    const t = this.children;
    for (let i = 0, s = t.length; i < s; i++) t[i].traverseVisible(e);
  }
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const t = e.x, i = e.y, s = e.z, r = this.matrix.elements;
      r[12] += t - r[0] * t - r[4] * i - r[8] * s, r[13] += i - r[1] * t - r[5] * i - r[9] * s, r[14] += s - r[2] * t - r[6] * i - r[10] * s;
    }
    this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
    const t = this.children;
    for (let i = 0, s = t.length; i < s; i++) t[i].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t, i = false) {
    const s = this.parent;
    if (e === true && s !== null && s.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || i) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, i = true), t === true) {
      const r = this.children;
      for (let a = 0, o = r.length; a < o; a++) r[a].updateWorldMatrix(false, true, i);
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", i = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, i.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    const s = {};
    s.uuid = this.uuid, s.type = this.type, s.name = this.name, s.castShadow = this.castShadow, s.receiveShadow = this.receiveShadow, s.visible = this.visible, s.frustumCulled = this.frustumCulled, s.renderOrder = this.renderOrder, s.static = this.static, s.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.pivot !== null && (s.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (s.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (s.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map((o) => ({ ...o, boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })), s.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(), s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(e), s.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
    function r(o, c) {
      return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(e)), c.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(e.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const c = o.shapes;
        if (Array.isArray(c)) for (let l = 0, u = c.length; l < u; l++) {
          const h = c[l];
          r(e.shapes, h);
        }
        else r(e.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      const o = [];
      for (let c = 0, l = this.material.length; c < l; c++) o.push(r(e.materials, this.material[c]));
      s.material = o;
    } else s.material = r(e.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const c = this.animations[o];
        s.animations.push(r(e.animations, c));
      }
    }
    if (t) {
      const o = a(e.geometries), c = a(e.materials), l = a(e.textures), u = a(e.images), h = a(e.shapes), f = a(e.skeletons), d = a(e.animations), g = a(e.nodes);
      o.length > 0 && (i.geometries = o), c.length > 0 && (i.materials = c), l.length > 0 && (i.textures = l), u.length > 0 && (i.images = u), h.length > 0 && (i.shapes = h), f.length > 0 && (i.skeletons = f), d.length > 0 && (i.animations = d), g.length > 0 && (i.nodes = g);
    }
    return i.object = s, i;
    function a(o) {
      const c = [];
      for (const l in o) {
        const u = o[l];
        delete u.metadata, c.push(u);
      }
      return c;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = true) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let i = 0; i < e.children.length; i++) {
      const s = e.children[i];
      this.add(s.clone());
    }
    return this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
_t.DEFAULT_UP = new P(0, 1, 0);
_t.DEFAULT_MATRIX_AUTO_UPDATE = true;
_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
class di extends _t {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}
const _f = { type: "move" };
class ea {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new di(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new di(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new P(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new P()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new di(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new P(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new P(), this._grip.eventsEnabled = false), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t) for (const i of e.hand.values()) this._getHandJoint(t, i);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
  }
  update(e, t, i) {
    let s = null, r = null, a = null;
    const o = this._targetRay, c = this._grip, l = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (l && e.hand) {
        a = true;
        for (const x of e.hand.values()) {
          const p = t.getJointPose(x, i), m = this._getHandJoint(l, x);
          p !== null && (m.matrix.fromArray(p.transform.matrix), m.matrix.decompose(m.position, m.quaternion, m.scale), m.matrixWorldNeedsUpdate = true, m.jointRadius = p.radius), m.visible = p !== null;
        }
        const u = l.joints["index-finger-tip"], h = l.joints["thumb-tip"], f = u.position.distanceTo(h.position), d = 0.02, g = 5e-3;
        l.inputState.pinching && f > d + g ? (l.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !l.inputState.pinching && f <= d - g && (l.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else c !== null && e.gripSpace && (r = t.getPose(e.gripSpace, i), r !== null && (c.matrix.fromArray(r.transform.matrix), c.matrix.decompose(c.position, c.quaternion, c.scale), c.matrixWorldNeedsUpdate = true, r.linearVelocity ? (c.hasLinearVelocity = true, c.linearVelocity.copy(r.linearVelocity)) : c.hasLinearVelocity = false, r.angularVelocity ? (c.hasAngularVelocity = true, c.angularVelocity.copy(r.angularVelocity)) : c.hasAngularVelocity = false, c.eventsEnabled && c.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
      o !== null && (s = t.getPose(e.targetRaySpace, i), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.matrixWorldNeedsUpdate = true, s.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = false, s.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(_f)));
    }
    return o !== null && (o.visible = s !== null), c !== null && (c.visible = r !== null), l !== null && (l.visible = a !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const i = new di();
      i.matrixAutoUpdate = false, i.visible = false, e.joints[t.jointName] = i, e.add(i);
    }
    return e.joints[t.jointName];
  }
}
const uu = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, Jn = { h: 0, s: 0, l: 0 }, Hs = { h: 0, s: 0, l: 0 };
function ta(n, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? n + (e - n) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? n + (e - n) * 6 * (2 / 3 - t) : n;
}
class He {
  constructor(e, t, i) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, i);
  }
  set(e, t, i) {
    if (t === void 0 && i === void 0) {
      const s = e;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(e, t, i);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = qe) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Xe.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, i, s = Xe.workingColorSpace) {
    return this.r = e, this.g = t, this.b = i, Xe.colorSpaceToWorking(this, s), this;
  }
  setHSL(e, t, i, s = Xe.workingColorSpace) {
    if (e = Lo(e, 1), t = Ie(t, 0, 1), i = Ie(i, 0, 1), t === 0) this.r = this.g = this.b = i;
    else {
      const r = i <= 0.5 ? i * (1 + t) : i + t - i * t, a = 2 * i - r;
      this.r = ta(a, r, e + 1 / 3), this.g = ta(a, r, e), this.b = ta(a, r, e - 1 / 3);
    }
    return Xe.colorSpaceToWorking(this, s), this;
  }
  setStyle(e, t = qe) {
    function i(r) {
      r !== void 0 && parseFloat(r) < 1 && De("Color: Alpha component of " + e + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let r;
      const a = s[1], o = s[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return i(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
          if (r = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return i(r[4]), this.setRGB(Math.min(100, parseFloat(r[1])) / 100, Math.min(100, parseFloat(r[2])) / 100, Math.min(100, parseFloat(r[3])) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return i(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
          break;
        default:
          De("Color: Unknown color model " + e);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const r = s[1], a = r.length;
      if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
      if (a === 6) return this.setHex(parseInt(r, 16), t);
      De("Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = qe) {
    const i = uu[e.toLowerCase()];
    return i !== void 0 ? this.setHex(i, t) : De("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = kn(e.r), this.g = kn(e.g), this.b = kn(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = Xi(e.r), this.g = Xi(e.g), this.b = Xi(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = qe) {
    return Xe.workingToColorSpace(Gt.copy(this), e), Math.round(Ie(Gt.r * 255, 0, 255)) * 65536 + Math.round(Ie(Gt.g * 255, 0, 255)) * 256 + Math.round(Ie(Gt.b * 255, 0, 255));
  }
  getHexString(e = qe) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = Xe.workingColorSpace) {
    Xe.workingToColorSpace(Gt.copy(this), t);
    const i = Gt.r, s = Gt.g, r = Gt.b, a = Math.max(i, s, r), o = Math.min(i, s, r);
    let c, l;
    const u = (o + a) / 2;
    if (o === a) c = 0, l = 0;
    else {
      const h = a - o;
      switch (l = u <= 0.5 ? h / (a + o) : h / (2 - a - o), a) {
        case i:
          c = (s - r) / h + (s < r ? 6 : 0);
          break;
        case s:
          c = (r - i) / h + 2;
          break;
        case r:
          c = (i - s) / h + 4;
          break;
      }
      c /= 6;
    }
    return e.h = c, e.s = l, e.l = u, e;
  }
  getRGB(e, t = Xe.workingColorSpace) {
    return Xe.workingToColorSpace(Gt.copy(this), t), e.r = Gt.r, e.g = Gt.g, e.b = Gt.b, e;
  }
  getStyle(e = qe) {
    Xe.workingToColorSpace(Gt.copy(this), e);
    const t = Gt.r, i = Gt.g, s = Gt.b;
    return e !== qe ? `color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(i * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(e, t, i) {
    return this.getHSL(Jn), this.setHSL(Jn.h + e, Jn.s + t, Jn.l + i);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, i) {
    return this.r = e.r + (t.r - e.r) * i, this.g = e.g + (t.g - e.g) * i, this.b = e.b + (t.b - e.b) * i, this;
  }
  lerpHSL(e, t) {
    this.getHSL(Jn), e.getHSL(Hs);
    const i = ms(Jn.h, Hs.h, t), s = ms(Jn.s, Hs.s, t), r = ms(Jn.l, Hs.l, t);
    return this.setHSL(i, s, r), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const t = this.r, i = this.g, s = this.b, r = e.elements;
    return this.r = r[0] * t + r[3] * i + r[6] * s, this.g = r[1] * t + r[4] * i + r[7] * s, this.b = r[2] * t + r[5] * i + r[8] * s, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Gt = new He();
He.NAMES = uu;
class Sl extends _t {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Wn(), this.environmentIntensity = 1, this.environmentRotation = new Wn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), this.background = e.background !== null ? e.background.clone() : null, this.environment = e.environment !== null ? e.environment.clone() : null, this.fog = e.fog !== null ? e.fog.clone() : null, this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), this.overrideMaterial = e.overrideMaterial !== null ? e.overrideMaterial.clone() : null, this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), t.object.backgroundBlurriness = this.backgroundBlurriness, t.object.backgroundIntensity = this.backgroundIntensity, t.object.backgroundRotation = this.backgroundRotation.toArray(), t.object.environmentIntensity = this.environmentIntensity, t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
const fn = new P(), In = new P(), na = new P(), Un = new P(), yi = new P(), Ti = new P(), Ml = new P(), ia = new P(), sa = new P(), ra = new P(), aa = new st(), oa = new st(), la = new st();
class an {
  constructor(e = new P(), t = new P(), i = new P()) {
    this.a = e, this.b = t, this.c = i;
  }
  static getNormal(e, t, i, s) {
    s.subVectors(i, t), fn.subVectors(e, t), s.cross(fn);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(e, t, i, s, r) {
    fn.subVectors(s, t), In.subVectors(i, t), na.subVectors(e, t);
    const a = fn.dot(fn), o = fn.dot(In), c = fn.dot(na), l = In.dot(In), u = In.dot(na), h = a * l - o * o;
    if (h === 0) return r.set(0, 0, 0), null;
    const f = 1 / h, d = (l * c - o * u) * f, g = (a * u - o * c) * f;
    return r.set(1 - d - g, g, d);
  }
  static containsPoint(e, t, i, s) {
    return this.getBarycoord(e, t, i, s, Un) === null ? false : Un.x >= 0 && Un.y >= 0 && Un.x + Un.y <= 1;
  }
  static getInterpolation(e, t, i, s, r, a, o, c) {
    return this.getBarycoord(e, t, i, s, Un) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(r, Un.x), c.addScaledVector(a, Un.y), c.addScaledVector(o, Un.z), c);
  }
  static getInterpolatedAttribute(e, t, i, s, r, a) {
    return aa.setScalar(0), oa.setScalar(0), la.setScalar(0), aa.fromBufferAttribute(e, t), oa.fromBufferAttribute(e, i), la.fromBufferAttribute(e, s), a.setScalar(0), a.addScaledVector(aa, r.x), a.addScaledVector(oa, r.y), a.addScaledVector(la, r.z), a;
  }
  static isFrontFacing(e, t, i, s) {
    return fn.subVectors(i, t), In.subVectors(e, t), fn.cross(In).dot(s) < 0;
  }
  set(e, t, i) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(i), this;
  }
  setFromPointsAndIndices(e, t, i, s) {
    return this.a.copy(e[t]), this.b.copy(e[i]), this.c.copy(e[s]), this;
  }
  setFromAttributeAndIndices(e, t, i, s) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, i), this.c.fromBufferAttribute(e, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return fn.subVectors(this.c, this.b), In.subVectors(this.a, this.b), fn.cross(In).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return an.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return an.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, i, s, r) {
    return an.getInterpolation(e, this.a, this.b, this.c, t, i, s, r);
  }
  containsPoint(e) {
    return an.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return an.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const i = this.a, s = this.b, r = this.c;
    let a, o;
    yi.subVectors(s, i), Ti.subVectors(r, i), ia.subVectors(e, i);
    const c = yi.dot(ia), l = Ti.dot(ia);
    if (c <= 0 && l <= 0) return t.copy(i);
    sa.subVectors(e, s);
    const u = yi.dot(sa), h = Ti.dot(sa);
    if (u >= 0 && h <= u) return t.copy(s);
    const f = c * h - u * l;
    if (f <= 0 && c >= 0 && u <= 0 && c - u > 0) return a = c / (c - u), t.copy(i).addScaledVector(yi, a);
    ra.subVectors(e, r);
    const d = yi.dot(ra), g = Ti.dot(ra);
    if (g >= 0 && d <= g) return t.copy(r);
    const x = d * l - c * g;
    if (x <= 0 && l >= 0 && g <= 0) return o = l / (l - g), t.copy(i).addScaledVector(Ti, o);
    const p = u * g - d * h;
    if (p <= 0 && h - u >= 0 && d - g >= 0) return Ml.subVectors(r, s), o = (h - u) / (h - u + (d - g)), t.copy(s).addScaledVector(Ml, o);
    const m = 1 / (p + x + f);
    return a = x * m, o = f * m, t.copy(i).addScaledVector(yi, a).addScaledVector(Ti, o);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
class Rn {
  constructor(e = new P(1 / 0, 1 / 0, 1 / 0), t = new P(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t += 3) this.expandByPoint(dn.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, i = e.count; t < i; t++) this.expandByPoint(dn.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const i = dn.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(i), this.max.copy(e).add(i), this;
  }
  setFromObject(e, t = false) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = false) {
    e.updateWorldMatrix(false, false);
    const i = e.geometry;
    if (i !== void 0) {
      const r = i.getAttribute("position");
      if (t === true && r !== void 0 && e.isInstancedMesh !== true && e.isBatchedMesh !== true) for (let a = 0, o = r.count; a < o; a++) e.isMesh === true ? e.getVertexPosition(a, dn) : dn.fromBufferAttribute(r, a), dn.applyMatrix4(e.matrixWorld), this.expandByPoint(dn);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Gs.copy(e.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), Gs.copy(i.boundingBox)), Gs.applyMatrix4(e.matrixWorld), this.union(Gs);
    }
    const s = e.children;
    for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, dn), dn.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, i;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, i = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, i = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, i += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, i += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, i += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, i += e.normal.z * this.min.z), t <= -e.constant && i >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return false;
    this.getCenter(ji), ks.subVectors(this.max, ji), bi.subVectors(e.a, ji), Ai.subVectors(e.b, ji), wi.subVectors(e.c, ji), $n.subVectors(Ai, bi), Qn.subVectors(wi, Ai), ci.subVectors(bi, wi);
    let t = [0, -$n.z, $n.y, 0, -Qn.z, Qn.y, 0, -ci.z, ci.y, $n.z, 0, -$n.x, Qn.z, 0, -Qn.x, ci.z, 0, -ci.x, -$n.y, $n.x, 0, -Qn.y, Qn.x, 0, -ci.y, ci.x, 0];
    return !ca(t, bi, Ai, wi, ks) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !ca(t, bi, Ai, wi, ks)) ? false : (Vs.crossVectors($n, Qn), t = [Vs.x, Vs.y, Vs.z], ca(t, bi, Ai, wi, ks));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, dn).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(dn).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Nn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Nn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Nn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Nn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Nn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Nn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Nn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Nn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Nn), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}
const Nn = [new P(), new P(), new P(), new P(), new P(), new P(), new P(), new P()], dn = new P(), Gs = new Rn(), bi = new P(), Ai = new P(), wi = new P(), $n = new P(), Qn = new P(), ci = new P(), ji = new P(), ks = new P(), Vs = new P(), ui = new P();
function ca(n, e, t, i, s) {
  for (let r = 0, a = n.length - 3; r <= a; r += 3) {
    ui.fromArray(n, r);
    const o = s.x * Math.abs(ui.x) + s.y * Math.abs(ui.y) + s.z * Math.abs(ui.z), c = e.dot(ui), l = t.dot(ui), u = i.dot(ui);
    if (Math.max(-Math.max(c, l, u), Math.min(c, l, u)) > o) return false;
  }
  return true;
}
const mt = new P(), Ws = new te();
let vf = 0;
class mn extends gn {
  constructor(e, t, i = false) {
    if (super(), Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: vf++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = i, this.usage = ru, this.updateRanges = [], this.gpuType = on, this.version = 0, this._normalizationScale = e !== void 0 ? Br(e) : void 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this;
  }
  copyAt(e, t, i) {
    e *= this.itemSize, i *= t.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++) this.array[e + s] = t.array[i + s];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, i = this.count; t < i; t++) Ws.fromBufferAttribute(this, t), Ws.applyMatrix3(e), this.setXY(t, Ws.x, Ws.y);
    else if (this.itemSize === 3) for (let t = 0, i = this.count; t < i; t++) mt.fromBufferAttribute(this, t), mt.applyMatrix3(e), this.setXYZ(t, mt.x, mt.y, mt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, i = this.count; t < i; t++) mt.fromBufferAttribute(this, t), mt.applyMatrix4(e), this.setXYZ(t, mt.x, mt.y, mt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, i = this.count; t < i; t++) mt.fromBufferAttribute(this, t), mt.applyNormalMatrix(e), this.setXYZ(t, mt.x, mt.y, mt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, i = this.count; t < i; t++) mt.fromBufferAttribute(this, t), mt.transformDirection(e), this.setXYZ(t, mt.x, mt.y, mt.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let i = this.array[e * this.itemSize + t];
    return this.normalized && (i = this._denormalize(i)), i;
  }
  setComponent(e, t, i) {
    return this.normalized && (i = this._normalize(i)), this.array[e * this.itemSize + t] = i, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setX(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setY(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setW(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, i) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), i = this._normalize(i)), this.array[e + 0] = t, this.array[e + 1] = i, this;
  }
  setXYZ(e, t, i, s) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), i = this._normalize(i), s = this._normalize(s)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = s, this;
  }
  setXYZW(e, t, i, s, r) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), i = this._normalize(i), s = this._normalize(s), r = this._normalize(r)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = s, this.array[e + 3] = r, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  _denormalize(e) {
    const t = this._normalizationScale;
    return t !== void 0 ? Math.max(e / t, -1) : Io(e, this.array);
  }
  _normalize(e) {
    const t = this._normalizationScale;
    return t !== void 0 ? Math.round(e * t) : Uo(e, this.array);
  }
}
class hu extends mn {
  constructor(e, t, i) {
    super(new Uint16Array(e), t, i);
  }
}
class fu extends mn {
  constructor(e, t, i) {
    super(new Uint32Array(e), t, i);
  }
}
class Ye extends mn {
  constructor(e, t, i) {
    super(new Float32Array(e), t, i);
  }
}
const xf = new Rn(), es = new P(), ua = new P();
class qn {
  constructor(e = new P(), t = -1) {
    this.isSphere = true, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    const i = this.center;
    t !== void 0 ? i.copy(t) : xf.setFromPoints(e).getCenter(i);
    let s = 0;
    for (let r = 0, a = e.length; r < a; r++) s = Math.max(s, i.distanceToSquared(e[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    const i = this.center.distanceToSquared(e);
    return t.copy(e), i > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
    es.subVectors(e, this.center);
    const t = es.lengthSq();
    if (t > this.radius * this.radius) {
      const i = Math.sqrt(t), s = (i - this.radius) * 0.5;
      this.center.addScaledVector(es, s / i), this.radius += s;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius, e.radius) : (ua.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(es.copy(e.center).add(ua)), this.expandByPoint(es.copy(e.center).sub(ua))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}
let Sf = 0;
const rn = new Je(), ha = new _t(), Ri = new P(), Jt = new Rn(), ts = new Rn(), Rt = new P();
class vt extends gn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: Sf++ }), this.uuid = Xn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = false;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (zh(e) ? fu : hu)(e, 1) : this.index = e, this;
  }
  setIndirect(e, t = 0) {
    return this.indirect = e, this.indirectOffset = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, i = 0) {
    this.groups.push({ start: e, count: t, materialIndex: i });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
    const i = this.attributes.normal;
    if (i !== void 0) {
      const r = new Fe().getNormalMatrix(e);
      i.applyNormalMatrix(r), i.needsUpdate = true;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(e), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = true, this;
  }
  applyQuaternion(e) {
    return rn.makeRotationFromQuaternion(e), this.applyMatrix4(rn), this;
  }
  rotateX(e) {
    return rn.makeRotationX(e), this.applyMatrix4(rn), this;
  }
  rotateY(e) {
    return rn.makeRotationY(e), this.applyMatrix4(rn), this;
  }
  rotateZ(e) {
    return rn.makeRotationZ(e), this.applyMatrix4(rn), this;
  }
  translate(e, t, i) {
    return rn.makeTranslation(e, t, i), this.applyMatrix4(rn), this;
  }
  scale(e, t, i) {
    return rn.makeScale(e, t, i), this.applyMatrix4(rn), this;
  }
  lookAt(e) {
    return ha.lookAt(e), ha.updateMatrix(), this.applyMatrix4(ha.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Ri).negate(), this.translate(Ri.x, Ri.y, Ri.z), this;
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const i = [];
      for (let s = 0, r = e.length; s < r; s++) {
        const a = e[s];
        i.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new Ye(i, 3));
    } else {
      const i = Math.min(e.length, t.count);
      for (let s = 0; s < i; s++) {
        const r = e[s];
        t.setXYZ(s, r.x, r.y, r.z || 0);
      }
      e.length > t.count && De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Rn());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new P(-1 / 0, -1 / 0, -1 / 0), new P(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let i = 0, s = t.length; i < s; i++) {
        const r = t[i];
        Jt.setFromBufferAttribute(r), this.morphTargetsRelative ? (Rt.addVectors(this.boundingBox.min, Jt.min), this.boundingBox.expandByPoint(Rt), Rt.addVectors(this.boundingBox.max, Jt.max), this.boundingBox.expandByPoint(Rt)) : (this.boundingBox.expandByPoint(Jt.min), this.boundingBox.expandByPoint(Jt.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new qn());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new P(), 1 / 0);
      return;
    }
    if (e) {
      const i = this.boundingSphere.center;
      if (Jt.setFromBufferAttribute(e), t) for (let r = 0, a = t.length; r < a; r++) {
        const o = t[r];
        ts.setFromBufferAttribute(o), this.morphTargetsRelative ? (Rt.addVectors(Jt.min, ts.min), Jt.expandByPoint(Rt), Rt.addVectors(Jt.max, ts.max), Jt.expandByPoint(Rt)) : (Jt.expandByPoint(ts.min), Jt.expandByPoint(ts.max));
      }
      Jt.getCenter(i);
      let s = 0;
      for (let r = 0, a = e.count; r < a; r++) Rt.fromBufferAttribute(e, r), s = Math.max(s, i.distanceToSquared(Rt));
      if (t) for (let r = 0, a = t.length; r < a; r++) {
        const o = t[r], c = this.morphTargetsRelative;
        for (let l = 0, u = o.count; l < u; l++) Rt.fromBufferAttribute(o, l), c && (Ri.fromBufferAttribute(e, l), Rt.add(Ri)), s = Math.max(s, i.distanceToSquared(Rt));
      }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const i = t.position, s = t.normal, r = t.uv;
    let a = this.getAttribute("tangent");
    (a === void 0 || a.count !== i.count) && (a = new mn(new Float32Array(4 * i.count), 4), this.setAttribute("tangent", a));
    const o = [], c = [], l = new Uint8Array(i.count);
    for (let N = 0; N < i.count; N++) o[N] = new P(), c[N] = new P();
    const u = new P(), h = new P(), f = new P(), d = new te(), g = new te(), x = new te(), p = new P(), m = new P();
    function M(N, D, I) {
      l[N] = l[D] = l[I] = 1, u.fromBufferAttribute(i, N), h.fromBufferAttribute(i, D), f.fromBufferAttribute(i, I), d.fromBufferAttribute(r, N), g.fromBufferAttribute(r, D), x.fromBufferAttribute(r, I), h.sub(u), f.sub(u), g.sub(d), x.sub(d);
      const F = 1 / (g.x * x.y - x.x * g.y);
      isFinite(F) && (p.copy(h).multiplyScalar(x.y).addScaledVector(f, -g.y).multiplyScalar(F), m.copy(f).multiplyScalar(g.x).addScaledVector(h, -x.x).multiplyScalar(F), o[N].add(p), o[D].add(p), o[I].add(p), c[N].add(m), c[D].add(m), c[I].add(m));
    }
    let T = this.groups;
    T.length === 0 && (T = [{ start: 0, count: e.count }]);
    for (let N = 0, D = T.length; N < D; ++N) {
      const I = T[N], F = I.start, G = I.count;
      for (let C = F, W = F + G; C < W; C += 3) M(e.getX(C + 0), e.getX(C + 1), e.getX(C + 2));
    }
    const E = new P(), w = new P(), A = new P(), _ = new P();
    function y(N) {
      A.fromBufferAttribute(s, N), _.copy(A);
      const D = o[N];
      E.copy(D), E.sub(A.multiplyScalar(A.dot(D))).normalize(), w.crossVectors(_, D);
      const F = w.dot(c[N]) < 0 ? -1 : 1;
      a.setXYZW(N, E.x, E.y, E.z, F);
    }
    for (let N = 0, D = i.count; N < D; ++N) l[N] && y(N);
    this._transformed = true;
  }
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let i = this.getAttribute("normal");
      if (i === void 0 || i.count !== t.count) i = new mn(new Float32Array(t.count * 3), 3), this.setAttribute("normal", i);
      else for (let f = 0, d = i.count; f < d; f++) i.setXYZ(f, 0, 0, 0);
      const s = new P(), r = new P(), a = new P(), o = new P(), c = new P(), l = new P(), u = new P(), h = new P();
      if (e) for (let f = 0, d = e.count; f < d; f += 3) {
        const g = e.getX(f + 0), x = e.getX(f + 1), p = e.getX(f + 2);
        s.fromBufferAttribute(t, g), r.fromBufferAttribute(t, x), a.fromBufferAttribute(t, p), u.subVectors(a, r), h.subVectors(s, r), u.cross(h), o.fromBufferAttribute(i, g), c.fromBufferAttribute(i, x), l.fromBufferAttribute(i, p), o.add(u), c.add(u), l.add(u), i.setXYZ(g, o.x, o.y, o.z), i.setXYZ(x, c.x, c.y, c.z), i.setXYZ(p, l.x, l.y, l.z);
      }
      else for (let f = 0, d = t.count; f < d; f += 3) s.fromBufferAttribute(t, f + 0), r.fromBufferAttribute(t, f + 1), a.fromBufferAttribute(t, f + 2), u.subVectors(a, r), h.subVectors(s, r), u.cross(h), i.setXYZ(f + 0, u.x, u.y, u.z), i.setXYZ(f + 1, u.x, u.y, u.z), i.setXYZ(f + 2, u.x, u.y, u.z);
      this.normalizeNormals(), i.needsUpdate = true;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, i = e.count; t < i; t++) Rt.fromBufferAttribute(e, t), Rt.normalize(), e.setXYZ(t, Rt.x, Rt.y, Rt.z);
  }
  toNonIndexed() {
    function e(o, c) {
      const l = o.array, u = o.itemSize, h = o.normalized, f = new l.constructor(c.length * u);
      let d = 0, g = 0;
      for (let x = 0, p = c.length; x < p; x++) {
        o.isInterleavedBufferAttribute ? d = c[x] * o.data.stride + o.offset : d = c[x] * u;
        for (let m = 0; m < u; m++) f[g++] = l[d++];
      }
      return new mn(f, u, h);
    }
    if (this.index === null) return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new vt(), i = this.index.array, s = this.attributes;
    for (const o in s) {
      const c = s[o], l = e(c, i);
      t.setAttribute(o, l);
    }
    const r = this.morphAttributes;
    for (const o in r) {
      const c = [], l = r[o];
      for (let u = 0, h = l.length; u < h; u++) {
        const f = l[u], d = e(f, i);
        c.push(d);
      }
      t.morphAttributes[o] = c;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, c = a.length; o < c; o++) {
      const l = a[o];
      t.addGroup(l.start, l.count, l.materialIndex);
    }
    return t;
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === true ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== true) {
      const c = this.parameters;
      for (const l in c) c[l] !== void 0 && (e[l] = c[l]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    const i = this.attributes;
    for (const c in i) {
      const l = i[c];
      e.data.attributes[c] = l.toJSON(e.data);
    }
    const s = {};
    let r = false;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], u = [];
      for (let h = 0, f = l.length; h < f; h++) {
        const d = l[h];
        u.push(d.toJSON(e.data));
      }
      u.length > 0 && (s[c] = u, r = true);
    }
    r && (e.data.morphAttributes = s, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return o !== null && (e.data.boundingSphere = o.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const i = e.index;
    i !== null && this.setIndex(i.clone());
    const s = e.attributes;
    for (const l in s) {
      const u = s[l];
      this.setAttribute(l, u.clone(t));
    }
    const r = e.morphAttributes;
    for (const l in r) {
      const u = [], h = r[l];
      for (let f = 0, d = h.length; f < d; f++) u.push(h[f].clone(t));
      this.morphAttributes[l] = u;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const a = e.groups;
    for (let l = 0, u = a.length; l < u; l++) {
      const h = a[l];
      this.addGroup(h.start, h.count, h.materialIndex);
    }
    const o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const c = e.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class du {
  constructor(e, t) {
    this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = ru, this.updateRanges = [], this.version = 0, this.uuid = Xn();
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
  }
  copyAt(e, t, i) {
    e *= this.stride, i *= t.stride;
    for (let s = 0, r = this.stride; s < r; s++) this.array[e + s] = t.array[i + s];
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  clone(e) {
    e.arrayBuffers === void 0 && (e.arrayBuffers = {});
    const t = El(this.array);
    e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = this.array.slice(0).buffer);
    const i = new this.array.constructor(e.arrayBuffers[t]), s = new this.constructor(i, this.stride);
    return s.setUsage(this.usage), s;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  toJSON(e) {
    e.arrayBuffers === void 0 && (e.arrayBuffers = {});
    const t = El(this.array);
    e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
    const i = { uuid: this.uuid, buffer: t, type: this.array.constructor.name, stride: this.stride };
    return i.usage = this.usage, i;
  }
}
function El(n) {
  return n.buffer._uuid === void 0 && (n.buffer._uuid = Xn()), n.byteOffset === 0 && n.byteLength === n.buffer.byteLength ? n.buffer._uuid : n.buffer._uuid + ":" + n.byteOffset + ":" + n.byteLength;
}
const Vt = new P();
class bn {
  constructor(e, t, i, s = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = i, this.normalized = s, this._normalizationScale = e !== void 0 ? Br(e.array) : void 0;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(e) {
    this.data.needsUpdate = e;
  }
  applyMatrix4(e) {
    for (let t = 0, i = this.data.count; t < i; t++) Vt.fromBufferAttribute(this, t), Vt.applyMatrix4(e), this.setXYZ(t, Vt.x, Vt.y, Vt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, i = this.count; t < i; t++) Vt.fromBufferAttribute(this, t), Vt.applyNormalMatrix(e), this.setXYZ(t, Vt.x, Vt.y, Vt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, i = this.count; t < i; t++) Vt.fromBufferAttribute(this, t), Vt.transformDirection(e), this.setXYZ(t, Vt.x, Vt.y, Vt.z);
    return this;
  }
  getComponent(e, t) {
    let i = this.array[e * this.data.stride + this.offset + t];
    return this.normalized && (i = this._denormalize(i)), i;
  }
  setComponent(e, t, i) {
    return this.normalized && (i = this._normalize(i)), this.data.array[e * this.data.stride + this.offset + t] = i, this;
  }
  setX(e, t) {
    return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset] = t, this;
  }
  setY(e, t) {
    return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
  }
  setZ(e, t) {
    return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
  }
  setW(e, t) {
    return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
  }
  getX(e) {
    let t = this.data.array[e * this.data.stride + this.offset];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  getY(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 1];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  getZ(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 2];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  getW(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 3];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setXY(e, t, i) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), i = this._normalize(i)), this.data.array[e + 0] = t, this.data.array[e + 1] = i, this;
  }
  setXYZ(e, t, i, s) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), i = this._normalize(i), s = this._normalize(s)), this.data.array[e + 0] = t, this.data.array[e + 1] = i, this.data.array[e + 2] = s, this;
  }
  setXYZW(e, t, i, s, r) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), i = this._normalize(i), s = this._normalize(s), r = this._normalize(r)), this.data.array[e + 0] = t, this.data.array[e + 1] = i, this.data.array[e + 2] = s, this.data.array[e + 3] = r, this;
  }
  clone(e) {
    if (e === void 0) {
      Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      const t = [];
      for (let i = 0; i < this.count; i++) {
        const s = i * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
      }
      return new mn(new this.array.constructor(t), this.itemSize, this.normalized);
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)), new bn(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(e) {
    if (e === void 0) {
      Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      const t = [];
      for (let i = 0; i < this.count; i++) {
        const s = i * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: t, normalized: this.normalized };
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
  _denormalize(e) {
    const t = this._normalizationScale;
    return t !== void 0 ? Math.max(e / t, -1) : Io(e, this.data.array);
  }
  _normalize(e) {
    const t = this._normalizationScale;
    return t !== void 0 ? Math.round(e * t) : Uo(e, this.data.array);
  }
}
const fa = new P(), Mf = new P(), Ef = new Fe();
class Bn {
  constructor(e = new P(1, 0, 0), t = 0) {
    this.isPlane = true, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, i, s) {
    return this.normal.set(e, t, i), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, i) {
    const s = fa.subVectors(i, t).cross(Mf.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t, i = true) {
    const s = e.delta(fa), r = this.normal.dot(s);
    if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const a = -(e.start.dot(this.normal) + this.constant) / r;
    return i === true && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(s, a);
  }
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), i = this.distanceToPoint(e.end);
    return t < 0 && i > 0 || i < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    const i = t || Ef.getNormalMatrix(e), s = this.coplanarPoint(fa).applyMatrix4(e), r = this.normal.applyMatrix3(i).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { normal: this.normal.toArray(), constant: this.constant };
  }
  fromJSON(e) {
    return this.normal.fromArray(e.normal), this.constant = e.constant, this;
  }
}
let yf = 0;
class Cn extends gn {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: yf++ }), this.uuid = Xn(), this.name = "", this.type = "Material", this.blending = ds, this.side = ii, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = zc, this.blendDst = Hc, this.blendEquation = ki, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new He(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Ss, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = Ih, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Zr, this.stencilZFail = Zr, this.stencilZPass = Zr, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0) for (const t in e) {
      const i = e[t];
      if (i === void 0) {
        De(`Material: parameter '${t}' has value of undefined.`);
        continue;
      }
      const s = this[t];
      if (s === void 0) {
        De(`Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      s && s.isColor ? s.set(i) : s && s.isVector2 && i && i.isVector2 || s && s.isEuler && i && i.isEuler || s && s.isVector3 && i && i.isVector3 ? s.copy(i) : this[t] = i;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    const i = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    i.uuid = this.uuid, i.type = this.type, i.blending = this.blending, i.side = this.side, i.shadowSide = this.shadowSide, i.vertexColors = this.vertexColors, i.opacity = this.opacity, i.transparent = this.transparent, i.blendSrc = this.blendSrc, i.blendDst = this.blendDst, i.blendEquation = this.blendEquation, i.blendSrcAlpha = this.blendSrcAlpha, i.blendDstAlpha = this.blendDstAlpha, i.blendEquationAlpha = this.blendEquationAlpha, i.blendColor = this.blendColor.getHex(), i.blendAlpha = this.blendAlpha, i.depthFunc = this.depthFunc, i.depthTest = this.depthTest, i.depthWrite = this.depthWrite, i.colorWrite = this.colorWrite, i.clipIntersection = this.clipIntersection, i.clipShadows = this.clipShadows, i.stencilWriteMask = this.stencilWriteMask, i.stencilFunc = this.stencilFunc, i.stencilRef = this.stencilRef, i.stencilFuncMask = this.stencilFuncMask, i.stencilFail = this.stencilFail, i.stencilZFail = this.stencilZFail, i.stencilZPass = this.stencilZPass, i.stencilWrite = this.stencilWrite, i.polygonOffset = this.polygonOffset, i.polygonOffsetFactor = this.polygonOffsetFactor, i.polygonOffsetUnits = this.polygonOffsetUnits, i.dithering = this.dithering, i.alphaTest = this.alphaTest, i.alphaHash = this.alphaHash, i.alphaToCoverage = this.alphaToCoverage, i.premultipliedAlpha = this.premultipliedAlpha, i.forceSinglePass = this.forceSinglePass, i.allowOverride = this.allowOverride, i.visible = this.visible, i.toneMapped = this.toneMapped, i.name = this.name, this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (i.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (i.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (i.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (i.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (i.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (i.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (i.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(e).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(e).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(e).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(e).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(e).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (i.clippingPlanes = this.clippingPlanes.map((r) => r.toJSON())), this.rotation !== void 0 && (i.rotation = this.rotation), this.depthPacking !== void 0 && (i.depthPacking = this.depthPacking), this.linewidth !== void 0 && (i.linewidth = this.linewidth), this.linecap !== void 0 && (i.linecap = this.linecap), this.linejoin !== void 0 && (i.linejoin = this.linejoin), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.wireframe !== void 0 && (i.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (i.flatShading = this.flatShading), this.fog !== void 0 && (i.fog = this.fog), Object.keys(this.userData).length > 0 && (i.userData = this.userData);
    function s(r) {
      const a = [];
      for (const o in r) {
        const c = r[o];
        delete c.metadata, a.push(c);
      }
      return a;
    }
    if (t) {
      const r = s(e.textures), a = s(e.images);
      r.length > 0 && (i.textures = r), a.length > 0 && (i.images = a);
    }
    return i;
  }
  fromJSON(e, t) {
    if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new He().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((i) => new Bn().fromJSON(i))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
      let i = e.normalScale;
      Array.isArray(i) === false && (i = [i, i]), this.normalScale = new te().fromArray(i);
    }
    return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new te().fromArray(e.clearcoatNormalScale)), e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let i = null;
    if (t !== null) {
      const s = t.length;
      i = new Array(s);
      for (let r = 0; r !== s; ++r) i[r] = t[r].clone();
    }
    return this.clippingPlanes = i, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
}
class Tf extends Cn {
  constructor(e) {
    super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new He(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
}
let Ci;
const ns = new P(), Pi = new P(), Di = new P(), Li = new te(), is = new te(), pu = new Je(), Xs = new P(), ss = new P(), qs = new P(), yl = new te(), da = new te(), Tl = new te();
class hx extends _t {
  constructor(e = new Tf()) {
    if (super(), this.isSprite = true, this.type = "Sprite", Ci === void 0) {
      Ci = new vt();
      const t = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), i = new du(t, 5);
      Ci.setIndex([0, 1, 2, 0, 2, 3]), Ci.setAttribute("position", new bn(i, 3, 0, false)), Ci.setAttribute("uv", new bn(i, 2, 3, false));
    }
    this.geometry = Ci, this.material = e, this.center = new te(0.5, 0.5), this.count = 1;
  }
  intersectsFrustum(e) {
    return e.intersectsSprite(this);
  }
  raycast(e, t) {
    e.camera === null && Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Pi.setFromMatrixScale(this.matrixWorld), pu.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), Di.setFromMatrixPosition(this.modelViewMatrix), e.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && Pi.multiplyScalar(-Di.z);
    const i = this.material.rotation;
    let s, r;
    i !== 0 && (r = Math.cos(i), s = Math.sin(i));
    const a = this.center;
    Ys(Xs.set(-0.5, -0.5, 0), Di, a, Pi, s, r), Ys(ss.set(0.5, -0.5, 0), Di, a, Pi, s, r), Ys(qs.set(0.5, 0.5, 0), Di, a, Pi, s, r), yl.set(0, 0), da.set(1, 0), Tl.set(1, 1);
    let o = e.ray.intersectTriangle(Xs, ss, qs, false, ns);
    if (o === null && (Ys(ss.set(-0.5, 0.5, 0), Di, a, Pi, s, r), da.set(0, 1), o = e.ray.intersectTriangle(Xs, qs, ss, false, ns), o === null)) return;
    const c = e.ray.origin.distanceTo(ns);
    c < e.near || c > e.far || t.push({ distance: c, point: ns.clone(), uv: an.getInterpolation(ns, Xs, ss, qs, yl, da, Tl, new te()), face: null, object: this });
  }
  copy(e, t) {
    return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.center = this.center.toArray(), t;
  }
}
function Ys(n, e, t, i, s, r) {
  Li.subVectors(n, t).addScalar(0.5).multiply(i), s !== void 0 ? (is.x = r * Li.x - s * Li.y, is.y = s * Li.x + r * Li.y) : is.copy(Li), n.copy(e), n.x += is.x, n.y += is.y, n.applyMatrix4(pu);
}
const Fn = new P(), pa = new P(), Zs = new P(), Ks = new P();
class Ps {
  constructor(e = new P(), t = new P(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, Fn)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const i = t.dot(this.direction);
    return i < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, i);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const t = Fn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Fn.copy(this.origin).addScaledVector(this.direction, t), Fn.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, i, s) {
    pa.copy(e).add(t).multiplyScalar(0.5), Zs.copy(t).sub(e).normalize(), Ks.copy(this.origin).sub(pa);
    const r = e.distanceTo(t) * 0.5, a = -this.direction.dot(Zs), o = Ks.dot(this.direction), c = -Ks.dot(Zs), l = Ks.lengthSq(), u = Math.abs(1 - a * a);
    let h, f, d, g;
    if (u > 0) if (h = a * c - o, f = a * o - c, g = r * u, h >= 0) if (f >= -g) if (f <= g) {
      const x = 1 / u;
      h *= x, f *= x, d = h * (h + a * f + 2 * o) + f * (a * h + f + 2 * c) + l;
    } else f = r, h = Math.max(0, -(a * f + o)), d = -h * h + f * (f + 2 * c) + l;
    else f = -r, h = Math.max(0, -(a * f + o)), d = -h * h + f * (f + 2 * c) + l;
    else f <= -g ? (h = Math.max(0, -(-a * r + o)), f = h > 0 ? -r : Math.min(Math.max(-r, -c), r), d = -h * h + f * (f + 2 * c) + l) : f <= g ? (h = 0, f = Math.min(Math.max(-r, -c), r), d = f * (f + 2 * c) + l) : (h = Math.max(0, -(a * r + o)), f = h > 0 ? r : Math.min(Math.max(-r, -c), r), d = -h * h + f * (f + 2 * c) + l);
    else f = a > 0 ? -r : r, h = Math.max(0, -(a * f + o)), d = -h * h + f * (f + 2 * c) + l;
    return i && i.copy(this.origin).addScaledVector(this.direction, h), s && s.copy(pa).addScaledVector(Zs, f), d;
  }
  intersectSphere(e, t) {
    if (e.radius < 0) return null;
    Fn.subVectors(e.center, this.origin);
    const i = Fn.dot(this.direction), s = Fn.dot(Fn) - i * i, r = e.radius * e.radius;
    if (s > r) return null;
    const a = Math.sqrt(r - s), o = i - a, c = i + a;
    return c < 0 ? null : o < 0 ? this.at(c, t) : this.at(o, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? false : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const i = -(this.origin.dot(e.normal) + e.constant) / t;
    return i >= 0 ? i : null;
  }
  intersectPlane(e, t) {
    const i = this.distanceToPlane(e);
    return i === null ? null : this.at(i, t);
  }
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let i, s, r, a, o, c;
    const l = 1 / this.direction.x, u = 1 / this.direction.y, h = 1 / this.direction.z, f = this.origin;
    return l >= 0 ? (i = (e.min.x - f.x) * l, s = (e.max.x - f.x) * l) : (i = (e.max.x - f.x) * l, s = (e.min.x - f.x) * l), u >= 0 ? (r = (e.min.y - f.y) * u, a = (e.max.y - f.y) * u) : (r = (e.max.y - f.y) * u, a = (e.min.y - f.y) * u), i > a || r > s || ((r > i || isNaN(i)) && (i = r), (a < s || isNaN(s)) && (s = a), h >= 0 ? (o = (e.min.z - f.z) * h, c = (e.max.z - f.z) * h) : (o = (e.max.z - f.z) * h, c = (e.min.z - f.z) * h), i > c || o > s) || ((o > i || i !== i) && (i = o), (c < s || s !== s) && (s = c), s < 0) ? null : this.at(i >= 0 ? i : s, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Fn) !== null;
  }
  intersectTriangle(e, t, i, s, r) {
    const a = this.origin, o = this.direction, c = o.x, l = o.y, u = o.z, h = e.x - a.x, f = e.y - a.y, d = e.z - a.z, g = t.x - a.x, x = t.y - a.y, p = t.z - a.z, m = i.x - a.x, M = i.y - a.y, T = i.z - a.z, E = Math.abs(c), w = Math.abs(l), A = Math.abs(u);
    let _, y, N, D, I, F, G, C, W, k, H, ee;
    if (E >= w && E >= A ? (N = c, F = h, W = g, ee = m, c >= 0 ? (_ = l, y = u, D = f, I = d, G = x, C = p, k = M, H = T) : (_ = u, y = l, D = d, I = f, G = p, C = x, k = T, H = M)) : w >= A ? (N = l, F = f, W = x, ee = M, l >= 0 ? (_ = u, y = c, D = d, I = h, G = p, C = g, k = T, H = m) : (_ = c, y = u, D = h, I = d, G = g, C = p, k = m, H = T)) : (N = u, F = d, W = p, ee = T, u >= 0 ? (_ = c, y = l, D = h, I = f, G = g, C = x, k = m, H = M) : (_ = l, y = c, D = f, I = h, G = x, C = g, k = M, H = m)), N === 0) return null;
    const X = _ / N, Q = y / N, j = 1 / N, Se = D - X * F, Le = I - Q * F, Y = G - X * W, pe = C - Q * W, ve = k - X * ee, Ae = H - Q * ee, me = ve * pe - Ae * Y, be = Se * Ae - Le * ve, $e = Y * Le - pe * Se;
    if (s) {
      if (me < 0 || be < 0 || $e < 0) return null;
    } else if ((me < 0 || be < 0 || $e < 0) && (me > 0 || be > 0 || $e > 0)) return null;
    const Re = me + be + $e;
    if (Re === 0) return null;
    const tt = j * (me * F + be * W + $e * ee);
    return (Re > 0 ? tt < 0 : tt > 0) ? null : this.at(tt / Re, r);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class bf extends Cn {
  constructor(e) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new He(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Wn(), this.combine = Gc, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const bl = new Je(), hi = new Ps(), Js = new qn(), Al = new P(), $s = new P(), Qs = new P(), js = new P(), ma = new P(), er = new P(), wl = new P(), tr = new P();
class ln extends _t {
  constructor(e = new vt(), t = new bf()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, i = Object.keys(t);
    if (i.length > 0) {
      const s = t[i[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    const i = this.geometry, s = i.attributes.position, r = i.morphAttributes.position, a = i.morphTargetsRelative;
    t.fromBufferAttribute(s, e);
    const o = this.morphTargetInfluences;
    if (r && o) {
      er.set(0, 0, 0);
      for (let c = 0, l = r.length; c < l; c++) {
        const u = o[c], h = r[c];
        u !== 0 && (ma.fromBufferAttribute(h, e), a ? er.addScaledVector(ma, u) : er.addScaledVector(ma.sub(t), u));
      }
      t.add(er);
    }
    return t;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    const i = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), Js.copy(i.boundingSphere), Js.applyMatrix4(r), hi.copy(e.ray).recast(e.near), !(Js.containsPoint(hi.origin) === false && (hi.intersectSphere(Js, Al) === null || hi.origin.distanceToSquared(Al) > (e.far - e.near) ** 2)) && (bl.copy(r).invert(), hi.copy(e.ray).applyMatrix4(bl), !(i.boundingBox !== null && hi.intersectsBox(i.boundingBox) === false) && this._computeIntersections(e, t, hi)));
  }
  _computeIntersections(e, t, i) {
    let s;
    const r = this.geometry, a = this.material, o = r.index, c = r.attributes.position, l = r.attributes.uv, u = r.attributes.uv1, h = r.attributes.normal, f = r.groups, d = r.drawRange;
    if (o !== null) if (Array.isArray(a)) for (let g = 0, x = f.length; g < x; g++) {
      const p = f[g], m = a[p.materialIndex], M = Math.max(p.start, d.start), T = Math.min(o.count, Math.min(p.start + p.count, d.start + d.count));
      for (let E = M, w = T; E < w; E += 3) {
        const A = o.getX(E), _ = o.getX(E + 1), y = o.getX(E + 2);
        s = nr(this, m, e, i, l, u, h, A, _, y), s && (s.faceIndex = Math.floor(E / 3), s.face.materialIndex = p.materialIndex, t.push(s));
      }
    }
    else {
      const g = Math.max(0, d.start), x = Math.min(o.count, d.start + d.count);
      for (let p = g, m = x; p < m; p += 3) {
        const M = o.getX(p), T = o.getX(p + 1), E = o.getX(p + 2);
        s = nr(this, a, e, i, l, u, h, M, T, E), s && (s.faceIndex = Math.floor(p / 3), t.push(s));
      }
    }
    else if (c !== void 0) if (Array.isArray(a)) for (let g = 0, x = f.length; g < x; g++) {
      const p = f[g], m = a[p.materialIndex], M = Math.max(p.start, d.start), T = Math.min(c.count, Math.min(p.start + p.count, d.start + d.count));
      for (let E = M, w = T; E < w; E += 3) {
        const A = E, _ = E + 1, y = E + 2;
        s = nr(this, m, e, i, l, u, h, A, _, y), s && (s.faceIndex = Math.floor(E / 3), s.face.materialIndex = p.materialIndex, t.push(s));
      }
    }
    else {
      const g = Math.max(0, d.start), x = Math.min(c.count, d.start + d.count);
      for (let p = g, m = x; p < m; p += 3) {
        const M = p, T = p + 1, E = p + 2;
        s = nr(this, a, e, i, l, u, h, M, T, E), s && (s.faceIndex = Math.floor(p / 3), t.push(s));
      }
    }
  }
}
function Af(n, e, t, i, s, r, a, o) {
  let c;
  if (e.side === Ct ? c = i.intersectTriangle(a, r, s, true, o) : c = i.intersectTriangle(s, r, a, e.side === ii, o), c === null) return null;
  tr.copy(o), tr.applyMatrix4(n.matrixWorld);
  const l = t.ray.origin.distanceTo(tr);
  return l < t.near || l > t.far ? null : { distance: l, point: tr.clone(), object: n };
}
function nr(n, e, t, i, s, r, a, o, c, l) {
  n.getVertexPosition(o, $s), n.getVertexPosition(c, Qs), n.getVertexPosition(l, js);
  const u = Af(n, e, t, i, $s, Qs, js, wl);
  if (u) {
    const h = new P();
    an.getBarycoord(wl, $s, Qs, js, h), s && (u.uv = an.getInterpolatedAttribute(s, o, c, l, h, new te())), r && (u.uv1 = an.getInterpolatedAttribute(r, o, c, l, h, new te())), a && (u.normal = an.getInterpolatedAttribute(a, o, c, l, h, new P()), u.normal.dot(i.direction) > 0 && u.normal.multiplyScalar(-1));
    const f = { a: o, b: c, c: l, normal: new P(), materialIndex: 0 };
    an.getNormal($s, Qs, js, f.normal), u.face = f, u.barycoord = h;
  }
  return u;
}
class mu extends Et {
  constructor(e = null, t = 1, i = 1, s, r, a, o, c, l = Ot, u = Ot, h, f) {
    super(null, a, o, c, l, u, s, r, h, f), this.isDataTexture = true, this.image = { data: e, width: t, height: i }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
}
class Rl extends mn {
  constructor(e, t, i, s = 1) {
    super(e, t, i), this.isInstancedBufferAttribute = true, this.meshPerAttribute = s;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
  }
}
const Ii = new Je(), Cl = new Je(), ir = [], Pl = new Rn(), wf = new Je(), rs = new ln(), as = new qn();
class fx extends ln {
  constructor(e, t, i) {
    super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new Rl(new Float32Array(i * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = i, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < i; s++) this.setMatrixAt(s, wf);
  }
  computeBoundingBox() {
    const e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new Rn()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let i = 0; i < t; i++) this.getMatrixAt(i, Ii), Pl.copy(e.boundingBox).applyMatrix4(Ii), this.boundingBox.union(Pl);
  }
  computeBoundingSphere() {
    const e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new qn()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let i = 0; i < t; i++) this.getMatrixAt(i, Ii), as.copy(e.boundingSphere).applyMatrix4(Ii), this.boundingSphere.union(as);
  }
  copy(e, t) {
    return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), this.morphTexture = e.morphTexture !== null ? e.morphTexture.clone() : null, this.instanceColor = e.instanceColor !== null ? e.instanceColor.clone() : null, this.count = e.count, this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this;
  }
  getColorAt(e, t) {
    return this.instanceColor === null ? t.setRGB(1, 1, 1) : t.fromArray(this.instanceColor.array, e * 3);
  }
  getMatrixAt(e, t) {
    return t.fromArray(this.instanceMatrix.array, e * 16);
  }
  getMorphAt(e, t) {
    const i = t.morphTargetInfluences, s = this.morphTexture.source.data.data, r = i.length + 1, a = e * r + 1;
    for (let o = 0; o < i.length; o++) i[o] = s[a + o];
  }
  raycast(e, t) {
    const i = this.matrixWorld, s = this.count;
    if (rs.geometry = this.geometry, rs.material = this.material, rs.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), as.copy(this.boundingSphere), as.applyMatrix4(i), e.ray.intersectsSphere(as) !== false)) for (let r = 0; r < s; r++) {
      this.getMatrixAt(r, Ii), Cl.multiplyMatrices(i, Ii), rs.matrixWorld = Cl, rs.raycast(e, ir);
      for (let a = 0, o = ir.length; a < o; a++) {
        const c = ir[a];
        c.instanceId = r, c.object = this, t.push(c);
      }
      ir.length = 0;
    }
  }
  setColorAt(e, t) {
    return this.instanceColor === null && (this.instanceColor = new Rl(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3), this;
  }
  setMatrixAt(e, t) {
    return t.toArray(this.instanceMatrix.array, e * 16), this;
  }
  setMorphAt(e, t) {
    const i = t.morphTargetInfluences, s = i.length + 1;
    this.morphTexture === null && (this.morphTexture = new mu(new Float32Array(s * this.count), s, this.count, Ro, on));
    const r = this.morphTexture.source.data.data;
    let a = 0;
    for (let l = 0; l < i.length; l++) a += i[l];
    const o = this.geometry.morphTargetsRelative ? 1 : 1 - a, c = s * e;
    return r[c] = o, r.set(i, c + 1), this;
  }
  updateMorphTargets() {
  }
  dispose() {
    super.dispose(), this.instanceMatrix.dispose(), this.instanceColor !== null && this.instanceColor.dispose(), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}
const fi = new qn(), Rf = new te(0.5, 0.5), sr = new P();
class As {
  constructor(e = new Bn(), t = new Bn(), i = new Bn(), s = new Bn(), r = new Bn(), a = new Bn()) {
    this.planes = [e, t, i, s, r, a];
  }
  set(e, t, i, s, r, a) {
    const o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(i), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++) t[i].copy(e.planes[i]);
    return this;
  }
  setFromProjectionMatrix(e, t = pn, i = false) {
    const s = this.planes, r = e.elements, a = r[0], o = r[1], c = r[2], l = r[3], u = r[4], h = r[5], f = r[6], d = r[7], g = r[8], x = r[9], p = r[10], m = r[11], M = r[12], T = r[13], E = r[14], w = r[15];
    if (s[0].setComponents(l - a, d - u, m - g, w - M).normalize(), s[1].setComponents(l + a, d + u, m + g, w + M).normalize(), s[2].setComponents(l + o, d + h, m + x, w + T).normalize(), s[3].setComponents(l - o, d - h, m - x, w - T).normalize(), i) s[4].setComponents(c, f, p, E).normalize(), s[5].setComponents(l - c, d - f, m - p, w - E).normalize();
    else if (s[4].setComponents(l - c, d - f, m - p, w - E).normalize(), t === pn) s[5].setComponents(l + c, d + f, m + p, w + E).normalize();
    else if (t === ys) s[5].setComponents(c, f, p, E).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(fi);
  }
  intersectsSprite(e) {
    fi.center.set(0, 0, 0);
    const t = Rf.distanceTo(e.center);
    return fi.radius = 0.7071067811865476 + t, fi.applyMatrix4(e.matrixWorld), this.intersectsSphere(fi);
  }
  intersectsSphere(e) {
    const t = this.planes, i = e.center, s = -e.radius;
    for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(i) < s) return false;
    return true;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++) {
      const s = t[i];
      if (sr.x = s.normal.x > 0 ? e.max.x : e.min.x, sr.y = s.normal.y > 0 ? e.max.y : e.min.y, sr.z = s.normal.z > 0 ? e.max.z : e.min.z, s.distanceToPoint(sr) < 0) return false;
    }
    return true;
  }
  containsPoint(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++) if (t[i].distanceToPoint(e) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Dl = new Je();
class Oo {
  constructor() {
    this.coordinateSystem = pn, this._frustums = [], this._count = 0;
  }
  setFromArrayCamera(e) {
    const t = e.cameras, i = this._frustums;
    for (let s = 0; s < t.length; s++) {
      const r = t[s];
      Dl.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse), i[s] === void 0 && (i[s] = new As()), i[s].setFromProjectionMatrix(Dl, r.coordinateSystem, r.reversedDepth);
    }
    return this._count = t.length, this;
  }
  getFrustum(e) {
    return this._frustums[e];
  }
  intersectsObject(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsObject(e)) return true;
    return false;
  }
  intersectsSprite(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsSprite(e)) return true;
    return false;
  }
  intersectsSphere(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsSphere(e)) return true;
    return false;
  }
  intersectsBox(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsBox(e)) return true;
    return false;
  }
  containsPoint(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].containsPoint(e)) return true;
    return false;
  }
  copy(e) {
    this.coordinateSystem = e.coordinateSystem;
    const t = this._frustums, i = e._frustums;
    for (let s = 0; s < e._count; s++) t[s] === void 0 && (t[s] = new As()), t[s].copy(i[s]);
    return this._count = e._count, this;
  }
  clone() {
    return new Oo().copy(this);
  }
}
class Cf extends Cn {
  constructor(e) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new He(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
}
const Nr = new P(), Fr = new P(), Ll = new Je(), os = new Ps(), rr = new qn(), ga = new P(), Il = new P();
class Pf extends _t {
  constructor(e = new vt(), t = new Cf()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, i = [0];
      for (let s = 1, r = t.count; s < r; s++) Nr.fromBufferAttribute(t, s - 1), Fr.fromBufferAttribute(t, s), i[s] = i[s - 1], i[s] += Nr.distanceTo(Fr);
      e.setAttribute("lineDistance", new Ye(i, 1));
    } else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    const i = this.geometry, s = this.matrixWorld, r = e.params.Line.threshold, a = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), rr.copy(i.boundingSphere), rr.applyMatrix4(s), rr.radius += r, e.ray.intersectsSphere(rr) === false) return;
    Ll.copy(s).invert(), os.copy(e.ray).applyMatrix4(Ll);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = o * o, l = this.isLineSegments ? 2 : 1, u = i.index, f = i.attributes.position;
    if (u !== null) {
      const d = Math.max(0, a.start), g = Math.min(u.count, a.start + a.count);
      for (let x = d, p = g - 1; x < p; x += l) {
        const m = u.getX(x), M = u.getX(x + 1), T = ar(this, e, os, c, m, M, x);
        T && t.push(T);
      }
      if (this.isLineLoop) {
        const x = u.getX(g - 1), p = u.getX(d), m = ar(this, e, os, c, x, p, g - 1);
        m && t.push(m);
      }
    } else {
      const d = Math.max(0, a.start), g = Math.min(f.count, a.start + a.count);
      for (let x = d, p = g - 1; x < p; x += l) {
        const m = ar(this, e, os, c, x, x + 1, x);
        m && t.push(m);
      }
      if (this.isLineLoop) {
        const x = ar(this, e, os, c, g - 1, d, g - 1);
        x && t.push(x);
      }
    }
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, i = Object.keys(t);
    if (i.length > 0) {
      const s = t[i[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
}
function ar(n, e, t, i, s, r, a) {
  const o = n.geometry.attributes.position;
  if (Nr.fromBufferAttribute(o, s), Fr.fromBufferAttribute(o, r), t.distanceSqToSegment(Nr, Fr, ga, Il) > i) return;
  ga.applyMatrix4(n.matrixWorld);
  const l = e.ray.origin.distanceTo(ga);
  if (!(l < e.near || l > e.far)) return { distance: l, point: Il.clone().applyMatrix4(n.matrixWorld), index: a, face: null, faceIndex: null, barycoord: null, object: n };
}
const Ul = new P(), Nl = new P();
class dx extends Pf {
  constructor(e, t) {
    super(e, t), this.isLineSegments = true, this.type = "LineSegments";
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, i = [];
      for (let s = 0, r = t.count; s < r; s += 2) Ul.fromBufferAttribute(t, s), Nl.fromBufferAttribute(t, s + 1), i[s] = s === 0 ? 0 : i[s - 1], i[s + 1] = i[s] + Ul.distanceTo(Nl);
      e.setAttribute("lineDistance", new Ye(i, 1));
    } else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Df extends Cn {
  constructor(e) {
    super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new He(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
}
const Fl = new Je(), _o = new Ps(), or = new qn(), lr = new P();
class px extends _t {
  constructor(e = new vt(), t = new Df()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    const i = this.geometry, s = this.matrixWorld, r = e.params.Points.threshold, a = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), or.copy(i.boundingSphere), or.applyMatrix4(s), or.radius += r, e.ray.intersectsSphere(or) === false) return;
    Fl.copy(s).invert(), _o.copy(e.ray).applyMatrix4(Fl);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = o * o, l = i.index, h = i.attributes.position;
    if (l !== null) {
      const f = Math.max(0, a.start), d = Math.min(l.count, a.start + a.count);
      for (let g = f, x = d; g < x; g++) {
        const p = l.getX(g);
        lr.fromBufferAttribute(h, p), Ol(lr, p, c, s, e, t, this);
      }
    } else {
      const f = Math.max(0, a.start), d = Math.min(h.count, a.start + a.count);
      for (let g = f, x = d; g < x; g++) lr.fromBufferAttribute(h, g), Ol(lr, g, c, s, e, t, this);
    }
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, i = Object.keys(t);
    if (i.length > 0) {
      const s = t[i[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
}
function Ol(n, e, t, i, s, r, a) {
  const o = _o.distanceSqToPoint(n);
  if (o < t) {
    const c = new P();
    _o.closestPointToPoint(n, c), c.applyMatrix4(i);
    const l = s.ray.origin.distanceTo(c);
    if (l < s.near || l > s.far) return;
    r.push({ distance: l, distanceToRay: Math.sqrt(o), point: c, index: e, face: null, faceIndex: null, barycoord: null, object: a });
  }
}
class gu extends Et {
  constructor(e = [], t = qi, i, s, r, a, o, c, l, u) {
    super(e, t, i, s, r, a, o, c, l, u), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class mx extends Et {
  constructor(e, t, i, s, r, a, o, c, l) {
    super(e, t, i, s, r, a, o, c, l), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}
class Vn extends Et {
  constructor(e, t, i = An, s, r, a, o = Ot, c = Ot, l, u = si, h = 1) {
    if (u !== si && u !== Hn) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const f = { width: e, height: t, depth: h };
    super(f, s, r, a, o, c, u, i, l), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new No(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.compareFunction = this.compareFunction, t;
  }
}
class _u extends Vn {
  constructor(e, t = An, i = qi, s, r, a = Ot, o = Ot, c, l = si) {
    const u = { width: e, height: e, depth: 1 }, h = [u, u, u, u, u, u];
    super(e, e, t, i, s, r, a, o, c, l), this.image = h, this.isCubeDepthTexture = true, this.isCubeTexture = true;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class vu extends Et {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = true;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
class Ds extends vt {
  constructor(e = 1, t = 1, i = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: i, widthSegments: s, heightSegments: r, depthSegments: a };
    const o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    const c = [], l = [], u = [], h = [];
    let f = 0, d = 0;
    g("z", "y", "x", -1, -1, i, t, e, a, r, 0), g("z", "y", "x", 1, -1, i, t, -e, a, r, 1), g("x", "z", "y", 1, 1, e, i, t, s, a, 2), g("x", "z", "y", 1, -1, e, i, -t, s, a, 3), g("x", "y", "z", 1, -1, e, t, i, s, r, 4), g("x", "y", "z", -1, -1, e, t, -i, s, r, 5), this.setIndex(c), this.setAttribute("position", new Ye(l, 3)), this.setAttribute("normal", new Ye(u, 3)), this.setAttribute("uv", new Ye(h, 2));
    function g(x, p, m, M, T, E, w, A, _, y, N) {
      const D = E / _, I = w / y, F = E / 2, G = w / 2, C = A / 2, W = _ + 1, k = y + 1;
      let H = 0, ee = 0;
      const X = new P();
      for (let Q = 0; Q < k; Q++) {
        const j = Q * I - G;
        for (let Se = 0; Se < W; Se++) {
          const Le = Se * D - F;
          X[x] = Le * M, X[p] = j * T, X[m] = C, l.push(X.x, X.y, X.z), X[x] = 0, X[p] = 0, X[m] = A > 0 ? 1 : -1, u.push(X.x, X.y, X.z), h.push(Se / _), h.push(1 - Q / y), H += 1;
        }
      }
      for (let Q = 0; Q < y; Q++) for (let j = 0; j < _; j++) {
        const Se = f + j + W * Q, Le = f + j + W * (Q + 1), Y = f + (j + 1) + W * (Q + 1), pe = f + (j + 1) + W * Q;
        c.push(Se, Le, pe), c.push(Le, Y, pe), ee += 6;
      }
      o.addGroup(d, ee, N), d += ee, f += H;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Ds(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
class xu extends vt {
  constructor(e = 1, t = 32, i = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = { radius: e, segments: t, thetaStart: i, thetaLength: s }, t = Math.max(3, t);
    const r = [], a = [], o = [], c = [], l = new P(), u = new te();
    a.push(0, 0, 0), o.push(0, 0, 1), c.push(0.5, 0.5);
    for (let h = 0, f = 3; h <= t; h++, f += 3) {
      const d = i + h / t * s;
      l.x = e * Math.cos(d), l.y = e * Math.sin(d), a.push(l.x, l.y, l.z), o.push(0, 0, 1), u.x = (a[f] / e + 1) / 2, u.y = (a[f + 1] / e + 1) / 2, c.push(u.x, u.y);
    }
    for (let h = 1; h <= t; h++) r.push(h, h + 1, 0);
    this.setIndex(r), this.setAttribute("position", new Ye(a, 3)), this.setAttribute("normal", new Ye(o, 3)), this.setAttribute("uv", new Ye(c, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new xu(e.radius, e.segments, e.thetaStart, e.thetaLength);
  }
}
class Bo extends vt {
  constructor(e = 1, t = 1, i = 1, s = 32, r = 1, a = false, o = 0, c = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: i, radialSegments: s, heightSegments: r, openEnded: a, thetaStart: o, thetaLength: c };
    const l = this;
    s = Math.floor(s), r = Math.floor(r);
    const u = [], h = [], f = [], d = [];
    let g = 0;
    const x = [], p = i / 2;
    let m = 0;
    M(), a === false && (e > 0 && T(true), t > 0 && T(false)), this.setIndex(u), this.setAttribute("position", new Ye(h, 3)), this.setAttribute("normal", new Ye(f, 3)), this.setAttribute("uv", new Ye(d, 2));
    function M() {
      const E = new P(), w = new P();
      let A = 0;
      const _ = (t - e) / i;
      for (let y = 0; y <= r; y++) {
        const N = [], D = y / r, I = D * (t - e) + e;
        for (let F = 0; F <= s; F++) {
          const G = F / s, C = G * c + o, W = Math.sin(C), k = Math.cos(C);
          w.x = I * W, w.y = -D * i + p, w.z = I * k, h.push(w.x, w.y, w.z), E.set(W, _, k).normalize(), f.push(E.x, E.y, E.z), d.push(G, 1 - D), N.push(g++);
        }
        x.push(N);
      }
      for (let y = 0; y < s; y++) for (let N = 0; N < r; N++) {
        const D = x[N][y], I = x[N + 1][y], F = x[N + 1][y + 1], G = x[N][y + 1];
        (e > 0 || N !== 0) && (u.push(D, I, G), A += 3), (t > 0 || N !== r - 1) && (u.push(I, F, G), A += 3);
      }
      l.addGroup(m, A, 0), m += A;
    }
    function T(E) {
      const w = g, A = new te(), _ = new P();
      let y = 0;
      const N = E === true ? e : t, D = E === true ? 1 : -1;
      for (let F = 1; F <= s; F++) h.push(0, p * D, 0), f.push(0, D, 0), d.push(0.5, 0.5), g++;
      const I = g;
      for (let F = 0; F <= s; F++) {
        const C = F / s * c + o, W = Math.cos(C), k = Math.sin(C);
        _.x = N * k, _.y = p * D, _.z = N * W, h.push(_.x, _.y, _.z), f.push(0, D, 0), A.x = W * 0.5 + 0.5, A.y = k * 0.5 * D + 0.5, d.push(A.x, A.y), g++;
      }
      for (let F = 0; F < s; F++) {
        const G = w + F, C = I + F;
        E === true ? u.push(C, C + 1, G) : u.push(C + 1, C, G), y += 3;
      }
      l.addGroup(m, y, E === true ? 1 : 2), m += y;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Bo(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}
class Su extends Bo {
  constructor(e = 1, t = 1, i = 32, s = 1, r = false, a = 0, o = Math.PI * 2) {
    super(0, e, t, i, s, r, a, o), this.type = "ConeGeometry", this.parameters = { radius: e, height: t, radialSegments: i, heightSegments: s, openEnded: r, thetaStart: a, thetaLength: o };
  }
  static fromJSON(e) {
    return new Su(e.radius, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}
class Pn {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = false, this.cacheArcLengths = null;
  }
  getPoint() {
    De("Curve: .getPoint() not implemented.");
  }
  getPointAt(e, t) {
    const i = this.getUtoTmapping(e);
    return this.getPoint(i, t);
  }
  getPoints(e = 5) {
    const t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPoint(i / e));
    return t;
  }
  getSpacedPoints(e = 5) {
    const t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPointAt(i / e));
    return t;
  }
  getLength() {
    const e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    const t = [];
    let i, s = this.getPoint(0), r = 0;
    t.push(0);
    for (let a = 1; a <= e; a++) i = this.getPoint(a / e), r += i.distanceTo(s), t.push(r), s = i;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    const i = this.getLengths();
    let s = 0;
    const r = i.length;
    let a;
    t ? a = t : a = e * i[r - 1];
    let o = 0, c = r - 1, l;
    for (; o <= c; ) if (s = Math.floor(o + (c - o) / 2), l = i[s] - a, l < 0) o = s + 1;
    else if (l > 0) c = s - 1;
    else {
      c = s;
      break;
    }
    if (s = c, i[s] === a) return s / (r - 1);
    const u = i[s], f = i[s + 1] - u, d = (a - u) / f;
    return (s + d) / (r - 1);
  }
  getTangent(e, t) {
    let s = e - 1e-4, r = e + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    const a = this.getPoint(s), o = this.getPoint(r), c = t || (a.isVector2 ? new te() : new P());
    return c.copy(o).sub(a).normalize(), c;
  }
  getTangentAt(e, t) {
    const i = this.getUtoTmapping(e);
    return this.getTangent(i, t);
  }
  computeFrenetFrames(e, t = false) {
    const i = new P(), s = [], r = [], a = [], o = new P(), c = new Je();
    for (let d = 0; d <= e; d++) {
      const g = d / e;
      s[d] = this.getTangentAt(g, new P());
    }
    r[0] = new P(), a[0] = new P();
    let l = Number.MAX_VALUE;
    const u = Math.abs(s[0].x), h = Math.abs(s[0].y), f = Math.abs(s[0].z);
    u <= l && (l = u, i.set(1, 0, 0)), h <= l && (l = h, i.set(0, 1, 0)), f <= l && i.set(0, 0, 1), o.crossVectors(s[0], i).normalize(), r[0].crossVectors(s[0], o), a[0].crossVectors(s[0], r[0]);
    for (let d = 1; d <= e; d++) {
      if (r[d] = r[d - 1].clone(), a[d] = a[d - 1].clone(), o.crossVectors(s[d - 1], s[d]), o.length() > Number.EPSILON) {
        o.normalize();
        const g = Math.acos(Ie(s[d - 1].dot(s[d]), -1, 1));
        r[d].applyMatrix4(c.makeRotationAxis(o, g));
      }
      a[d].crossVectors(s[d], r[d]);
    }
    if (t === true) {
      let d = Math.acos(Ie(r[0].dot(r[e]), -1, 1));
      d /= e, s[0].dot(o.crossVectors(r[0], r[e])) > 0 && (d = -d);
      for (let g = 1; g <= e; g++) r[g].applyMatrix4(c.makeRotationAxis(s[g], d * g)), a[g].crossVectors(s[g], r[g]);
    }
    return { tangents: s, normals: r, binormals: a };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
}
class zo extends Pn {
  constructor(e = 0, t = 0, i = 1, s = 1, r = 0, a = Math.PI * 2, o = false, c = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = i, this.yRadius = s, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = c;
  }
  getPoint(e, t = new te()) {
    const i = t, s = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (a ? r = 0 : r = s), this.aClockwise === true && !a && (r === s ? r = -s : r = r - s);
    const o = this.aStartAngle + e * r;
    let c = this.aX + this.xRadius * Math.cos(o), l = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const u = Math.cos(this.aRotation), h = Math.sin(this.aRotation), f = c - this.aX, d = l - this.aY;
      c = f * u - d * h + this.aX, l = f * h + d * u + this.aY;
    }
    return i.set(c, l);
  }
  copy(e) {
    return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
}
class Lf extends zo {
  constructor(e, t, i, s, r, a) {
    super(e, t, i, i, s, r, a), this.isArcCurve = true, this.type = "ArcCurve";
  }
}
function Ho() {
  let n = 0, e = 0, t = 0, i = 0;
  function s(r, a, o, c) {
    n = r, e = o, t = -3 * r + 3 * a - 2 * o - c, i = 2 * r - 2 * a + o + c;
  }
  return { initCatmullRom: function(r, a, o, c, l) {
    s(a, o, l * (o - r), l * (c - a));
  }, initNonuniformCatmullRom: function(r, a, o, c, l, u, h) {
    let f = (a - r) / l - (o - r) / (l + u) + (o - a) / u, d = (o - a) / u - (c - a) / (u + h) + (c - o) / h;
    f *= u, d *= u, s(a, o, f, d);
  }, calc: function(r) {
    const a = r * r, o = a * r;
    return n + e * r + t * a + i * o;
  } };
}
const Bl = new P(), zl = new P(), _a = new Ho(), va = new Ho(), xa = new Ho();
class If extends Pn {
  constructor(e = [], t = false, i = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = i, this.tension = s;
  }
  getPoint(e, t = new P()) {
    const i = t, s = this.points, r = s.length, a = (r - (this.closed ? 0 : 1)) * e;
    let o = Math.floor(a), c = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : c === 0 && o === r - 1 && (o = r - 2, c = 1);
    let l, u;
    this.closed || o > 0 ? l = s[(o - 1) % r] : (zl.subVectors(s[0], s[1]).add(s[0]), l = zl);
    const h = s[o % r], f = s[(o + 1) % r];
    if (this.closed || o + 2 < r ? u = s[(o + 2) % r] : (Bl.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), u = Bl), this.curveType === "centripetal" || this.curveType === "chordal") {
      const d = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(l.distanceToSquared(h), d), x = Math.pow(h.distanceToSquared(f), d), p = Math.pow(f.distanceToSquared(u), d);
      x < 1e-4 && (x = 1), g < 1e-4 && (g = x), p < 1e-4 && (p = x), _a.initNonuniformCatmullRom(l.x, h.x, f.x, u.x, g, x, p), va.initNonuniformCatmullRom(l.y, h.y, f.y, u.y, g, x, p), xa.initNonuniformCatmullRom(l.z, h.z, f.z, u.z, g, x, p);
    } else this.curveType === "catmullrom" && (_a.initCatmullRom(l.x, h.x, f.x, u.x, this.tension), va.initCatmullRom(l.y, h.y, f.y, u.y, this.tension), xa.initCatmullRom(l.z, h.z, f.z, u.z, this.tension));
    return i.set(_a.calc(c), va.calc(c), xa.calc(c)), i;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const s = e.points[t];
      this.points.push(s.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      const s = this.points[t];
      e.points.push(s.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const s = e.points[t];
      this.points.push(new P().fromArray(s));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
}
function Hl(n, e, t, i, s) {
  const r = (i - e) * 0.5, a = (s - t) * 0.5, o = n * n, c = n * o;
  return (2 * t - 2 * i + r + a) * c + (-3 * t + 3 * i - 2 * r - a) * o + r * n + t;
}
function Uf(n, e) {
  const t = 1 - n;
  return t * t * e;
}
function Nf(n, e) {
  return 2 * (1 - n) * n * e;
}
function Ff(n, e) {
  return n * n * e;
}
function gs(n, e, t, i) {
  return Uf(n, e) + Nf(n, t) + Ff(n, i);
}
function Of(n, e) {
  const t = 1 - n;
  return t * t * t * e;
}
function Bf(n, e) {
  const t = 1 - n;
  return 3 * t * t * n * e;
}
function zf(n, e) {
  return 3 * (1 - n) * n * n * e;
}
function Hf(n, e) {
  return n * n * n * e;
}
function _s(n, e, t, i, s) {
  return Of(n, e) + Bf(n, t) + zf(n, i) + Hf(n, s);
}
class Mu extends Pn {
  constructor(e = new te(), t = new te(), i = new te(), s = new te()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i, this.v3 = s;
  }
  getPoint(e, t = new te()) {
    const i = t, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return i.set(_s(e, s.x, r.x, a.x, o.x), _s(e, s.y, r.y, a.y, o.y)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class Gf extends Pn {
  constructor(e = new P(), t = new P(), i = new P(), s = new P()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = i, this.v3 = s;
  }
  getPoint(e, t = new P()) {
    const i = t, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return i.set(_s(e, s.x, r.x, a.x, o.x), _s(e, s.y, r.y, a.y, o.y), _s(e, s.z, r.z, a.z, o.z)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class Eu extends Pn {
  constructor(e = new te(), t = new te()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new te()) {
    const i = t;
    return e === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(e).add(this.v1)), i;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new te()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class kf extends Pn {
  constructor(e = new P(), t = new P()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new P()) {
    const i = t;
    return e === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(e).add(this.v1)), i;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new P()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class yu extends Pn {
  constructor(e = new te(), t = new te(), i = new te()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i;
  }
  getPoint(e, t = new te()) {
    const i = t, s = this.v0, r = this.v1, a = this.v2;
    return i.set(gs(e, s.x, r.x, a.x), gs(e, s.y, r.y, a.y)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class Vf extends Pn {
  constructor(e = new P(), t = new P(), i = new P()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = i;
  }
  getPoint(e, t = new P()) {
    const i = t, s = this.v0, r = this.v1, a = this.v2;
    return i.set(gs(e, s.x, r.x, a.x), gs(e, s.y, r.y, a.y), gs(e, s.z, r.z, a.z)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class Tu extends Pn {
  constructor(e = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new te()) {
    const i = t, s = this.points, r = (s.length - 1) * e, a = Math.floor(r), o = r - a, c = s[a === 0 ? a : a - 1], l = s[a], u = s[a > s.length - 2 ? s.length - 1 : a + 1], h = s[a > s.length - 3 ? s.length - 1 : a + 2];
    return i.set(Hl(o, c.x, l.x, u.x, h.x), Hl(o, c.y, l.y, u.y, h.y)), i;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const s = e.points[t];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      const s = this.points[t];
      e.points.push(s.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      const s = e.points[t];
      this.points.push(new te().fromArray(s));
    }
    return this;
  }
}
var Gl = Object.freeze({ __proto__: null, ArcCurve: Lf, CatmullRomCurve3: If, CubicBezierCurve: Mu, CubicBezierCurve3: Gf, EllipseCurve: zo, LineCurve: Eu, LineCurve3: kf, QuadraticBezierCurve: yu, QuadraticBezierCurve3: Vf, SplineCurve: Tu });
class Wf extends Pn {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = false, this.cacheLengths = null;
  }
  add(e) {
    this.curves.push(e);
  }
  closePath() {
    const e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
    if (!e.equals(t)) {
      const i = e.isVector2 === true ? "LineCurve" : "LineCurve3";
      this.curves.push(new Gl[i](t, e));
    }
    return this;
  }
  getPoint(e, t) {
    const i = e * this.getLength(), s = this.getCurveLengths();
    let r = 0;
    for (; r < s.length; ) {
      if (s[r] >= i) {
        const a = s[r] - i, o = this.curves[r], c = o.getLength(), l = c === 0 ? 0 : 1 - a / c;
        return o.getPointAt(l, t);
      }
      r++;
    }
    return null;
  }
  getLength() {
    const e = this.getCurveLengths();
    return e[e.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    const e = [];
    let t = 0;
    for (let i = 0, s = this.curves.length; i < s; i++) t += this.curves[i].getLength(), e.push(t);
    return this.cacheLengths = e, e;
  }
  getSpacedPoints(e = 40) {
    const t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPoint(i / e));
    return this.autoClose && t.push(t[0]), t;
  }
  getPoints(e = 12) {
    const t = [];
    let i;
    for (let s = 0, r = this.curves; s < r.length; s++) {
      const a = r[s], o = a.isEllipseCurve ? e * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? e * a.points.length : e, c = a.getPoints(o);
      for (let l = 0; l < c.length; l++) {
        const u = c[l];
        i && i.equals(u) || (t.push(u), i = u);
      }
    }
    return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
  }
  copy(e) {
    super.copy(e), this.curves = [];
    for (let t = 0, i = e.curves.length; t < i; t++) {
      const s = e.curves[t];
      this.curves.push(s.clone());
    }
    return this.autoClose = e.autoClose, this.cacheLengths = null, this;
  }
  toJSON() {
    const e = super.toJSON();
    e.autoClose = this.autoClose, e.curves = [];
    for (let t = 0, i = this.curves.length; t < i; t++) {
      const s = this.curves[t];
      e.curves.push(s.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
    for (let t = 0, i = e.curves.length; t < i; t++) {
      const s = e.curves[t];
      this.curves.push(new Gl[s.type]().fromJSON(s));
    }
    return this.cacheLengths = null, this;
  }
}
class kl extends Wf {
  constructor(e) {
    super(), this.type = "Path", this.currentPoint = new te(), e && this.setFromPoints(e);
  }
  setFromPoints(e) {
    this.moveTo(e[0].x, e[0].y);
    for (let t = 1, i = e.length; t < i; t++) this.lineTo(e[t].x, e[t].y);
    return this;
  }
  moveTo(e, t) {
    return this.currentPoint.set(e, t), this;
  }
  lineTo(e, t) {
    const i = new Eu(this.currentPoint.clone(), new te(e, t));
    return this.curves.push(i), this.currentPoint.set(e, t), this;
  }
  quadraticCurveTo(e, t, i, s) {
    const r = new yu(this.currentPoint.clone(), new te(e, t), new te(i, s));
    return this.curves.push(r), this.currentPoint.set(i, s), this;
  }
  bezierCurveTo(e, t, i, s, r, a) {
    const o = new Mu(this.currentPoint.clone(), new te(e, t), new te(i, s), new te(r, a));
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(e) {
    const t = [this.currentPoint.clone()].concat(e), i = new Tu(t);
    return this.curves.push(i), this.currentPoint.copy(e[e.length - 1]), this;
  }
  arc(e, t, i, s, r, a) {
    const o = this.currentPoint.x, c = this.currentPoint.y;
    return this.absarc(e + o, t + c, i, s, r, a), this;
  }
  absarc(e, t, i, s, r, a) {
    return this.absellipse(e, t, i, i, s, r, a), this;
  }
  ellipse(e, t, i, s, r, a, o, c) {
    const l = this.currentPoint.x, u = this.currentPoint.y;
    return this.absellipse(e + l, t + u, i, s, r, a, o, c), this;
  }
  absellipse(e, t, i, s, r, a, o, c) {
    const l = new zo(e, t, i, s, r, a, o, c);
    if (this.curves.length > 0) {
      const h = l.getPoint(0);
      h.equals(this.currentPoint) || this.lineTo(h.x, h.y);
    }
    this.curves.push(l);
    const u = l.getPoint(1);
    return this.currentPoint.copy(u), this;
  }
  copy(e) {
    return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.currentPoint = this.currentPoint.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
  }
}
class Xf extends kl {
  constructor(e) {
    super(e), this.uuid = Xn(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(e) {
    const t = [];
    for (let i = 0, s = this.holes.length; i < s; i++) t[i] = this.holes[i].getPoints(e);
    return t;
  }
  extractPoints(e) {
    return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
  }
  copy(e) {
    super.copy(e), this.holes = [];
    for (let t = 0, i = e.holes.length; t < i; t++) {
      const s = e.holes[t];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.uuid = this.uuid, e.holes = [];
    for (let t = 0, i = this.holes.length; t < i; t++) {
      const s = this.holes[t];
      e.holes.push(s.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
    for (let t = 0, i = e.holes.length; t < i; t++) {
      const s = e.holes[t];
      this.holes.push(new kl().fromJSON(s));
    }
    return this;
  }
}
function qf(n, e, t = 2) {
  const i = e && e.length, s = i ? e[0] * t : n.length;
  let r = bu(n, 0, s, t, true);
  const a = [];
  if (!r || r.next === r.prev) return a;
  let o, c, l;
  if (i && (r = $f(n, e, r, t)), n.length > 80 * t) {
    o = n[0], c = n[1];
    let u = o, h = c;
    for (let f = t; f < s; f += t) {
      const d = n[f], g = n[f + 1];
      d < o && (o = d), g < c && (c = g), d > u && (u = d), g > h && (h = g);
    }
    l = Math.max(u - o, h - c), l = l !== 0 ? 32767 / l : 0;
  }
  return ws(r, a, t, o, c, l, 0), a;
}
function bu(n, e, t, i, s) {
  let r;
  if (s === ld(n, e, t, i) > 0) for (let a = e; a < t; a += i) r = Vl(a / i | 0, n[a], n[a + 1], r);
  else for (let a = t - i; a >= e; a -= i) r = Vl(a / i | 0, n[a], n[a + 1], r);
  return r && Zi(r, r.next) && (Cs(r), r = r.next), r;
}
function _i(n, e) {
  if (!n) return n;
  e || (e = n);
  let t = n, i;
  do
    if (i = false, !t.steiner && (Zi(t, t.next) || dt(t.prev, t, t.next) === 0)) {
      if (Cs(t), t = e = t.prev, t === t.next) break;
      i = true;
    } else t = t.next;
  while (i || t !== e);
  return e;
}
function ws(n, e, t, i, s, r, a) {
  if (!n) return;
  !a && r && nd(n, i, s, r);
  let o = n;
  for (; n.prev !== n.next; ) {
    const c = n.prev, l = n.next;
    if (r ? Zf(n, i, s, r) : Yf(n)) {
      e.push(c.i, n.i, l.i), Cs(n), n = l.next, o = l.next;
      continue;
    }
    if (n = l, n === o) {
      a ? a === 1 ? (n = Kf(_i(n), e), ws(n, e, t, i, s, r, 2)) : a === 2 && Jf(n, e, t, i, s, r) : ws(_i(n), e, t, i, s, r, 1);
      break;
    }
  }
}
function Yf(n) {
  const e = n.prev, t = n, i = n.next;
  if (dt(e, t, i) >= 0) return false;
  const s = e.x, r = t.x, a = i.x, o = e.y, c = t.y, l = i.y, u = Math.min(s, r, a), h = Math.min(o, c, l), f = Math.max(s, r, a), d = Math.max(o, c, l);
  let g = i.next;
  for (; g !== e; ) {
    if (g.x >= u && g.x <= f && g.y >= h && g.y <= d && hs(s, o, r, c, a, l, g.x, g.y) && dt(g.prev, g, g.next) >= 0) return false;
    g = g.next;
  }
  return true;
}
function Zf(n, e, t, i) {
  const s = n.prev, r = n, a = n.next;
  if (dt(s, r, a) >= 0) return false;
  const o = s.x, c = r.x, l = a.x, u = s.y, h = r.y, f = a.y, d = Math.min(o, c, l), g = Math.min(u, h, f), x = Math.max(o, c, l), p = Math.max(u, h, f), m = vo(d, g, e, t, i), M = vo(x, p, e, t, i);
  let T = n.prevZ, E = n.nextZ;
  for (; T && T.z >= m && E && E.z <= M; ) {
    if (T.x >= d && T.x <= x && T.y >= g && T.y <= p && T !== s && T !== a && hs(o, u, c, h, l, f, T.x, T.y) && dt(T.prev, T, T.next) >= 0 || (T = T.prevZ, E.x >= d && E.x <= x && E.y >= g && E.y <= p && E !== s && E !== a && hs(o, u, c, h, l, f, E.x, E.y) && dt(E.prev, E, E.next) >= 0)) return false;
    E = E.nextZ;
  }
  for (; T && T.z >= m; ) {
    if (T.x >= d && T.x <= x && T.y >= g && T.y <= p && T !== s && T !== a && hs(o, u, c, h, l, f, T.x, T.y) && dt(T.prev, T, T.next) >= 0) return false;
    T = T.prevZ;
  }
  for (; E && E.z <= M; ) {
    if (E.x >= d && E.x <= x && E.y >= g && E.y <= p && E !== s && E !== a && hs(o, u, c, h, l, f, E.x, E.y) && dt(E.prev, E, E.next) >= 0) return false;
    E = E.nextZ;
  }
  return true;
}
function Kf(n, e) {
  let t = n;
  do {
    const i = t.prev, s = t.next.next;
    !Zi(i, s) && wu(i, t, t.next, s) && Rs(i, s) && Rs(s, i) && (e.push(i.i, t.i, s.i), Cs(t), Cs(t.next), t = n = s), t = t.next;
  } while (t !== n);
  return _i(t);
}
function Jf(n, e, t, i, s, r) {
  let a = n;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && rd(a, o)) {
        let c = Ru(a, o);
        a = _i(a, a.next), c = _i(c, c.next), ws(a, e, t, i, s, r, 0), ws(c, e, t, i, s, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== n);
}
function $f(n, e, t, i) {
  const s = [];
  for (let r = 0, a = e.length; r < a; r++) {
    const o = e[r] * i, c = r < a - 1 ? e[r + 1] * i : n.length, l = bu(n, o, c, i, false);
    l === l.next && (l.steiner = true), s.push(sd(l));
  }
  s.sort(Qf);
  for (let r = 0; r < s.length; r++) t = jf(s[r], t);
  return t;
}
function Qf(n, e) {
  let t = n.x - e.x;
  if (t === 0 && (t = n.y - e.y, t === 0)) {
    const i = (n.next.y - n.y) / (n.next.x - n.x), s = (e.next.y - e.y) / (e.next.x - e.x);
    t = i - s;
  }
  return t;
}
function jf(n, e) {
  const t = ed(n, e);
  if (!t) return e;
  const i = Ru(t, n);
  return _i(i, i.next), _i(t, t.next);
}
function ed(n, e) {
  let t = e;
  const i = n.x, s = n.y;
  let r = -1 / 0, a;
  if (Zi(n, t)) return t;
  do {
    if (Zi(n, t.next)) return t.next;
    if (s <= t.y && s >= t.next.y && t.next.y !== t.y) {
      const h = t.x + (s - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
      if (h <= i && h > r && (r = h, a = t.x < t.next.x ? t : t.next, h === i)) return a;
    }
    t = t.next;
  } while (t !== e);
  if (!a) return null;
  const o = a, c = a.x, l = a.y;
  let u = 1 / 0;
  t = a;
  do {
    if (i >= t.x && t.x >= c && i !== t.x && Au(s < l ? i : r, s, c, l, s < l ? r : i, s, t.x, t.y)) {
      const h = Math.abs(s - t.y) / (i - t.x);
      Rs(t, n) && (h < u || h === u && (t.x > a.x || t.x === a.x && td(a, t))) && (a = t, u = h);
    }
    t = t.next;
  } while (t !== o);
  return a;
}
function td(n, e) {
  return dt(n.prev, n, e.prev) < 0 && dt(e.next, n, n.next) < 0;
}
function nd(n, e, t, i) {
  let s = n;
  do
    s.z === 0 && (s.z = vo(s.x, s.y, e, t, i)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== n);
  s.prevZ.nextZ = null, s.prevZ = null, id(s);
}
function id(n) {
  let e, t = 1;
  do {
    let i = n, s;
    n = null;
    let r = null;
    for (e = 0; i; ) {
      e++;
      let a = i, o = 0;
      for (let l = 0; l < t && (o++, a = a.nextZ, !!a); l++) ;
      let c = t;
      for (; o > 0 || c > 0 && a; ) o !== 0 && (c === 0 || !a || i.z <= a.z) ? (s = i, i = i.nextZ, o--) : (s = a, a = a.nextZ, c--), r ? r.nextZ = s : n = s, s.prevZ = r, r = s;
      i = a;
    }
    r.nextZ = null, t *= 2;
  } while (e > 1);
  return n;
}
function vo(n, e, t, i, s) {
  return n = (n - t) * s | 0, e = (e - i) * s | 0, n = (n | n << 8) & 16711935, n = (n | n << 4) & 252645135, n = (n | n << 2) & 858993459, n = (n | n << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, n | e << 1;
}
function sd(n) {
  let e = n, t = n;
  do
    (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
  while (e !== n);
  return t;
}
function Au(n, e, t, i, s, r, a, o) {
  return (s - a) * (e - o) >= (n - a) * (r - o) && (n - a) * (i - o) >= (t - a) * (e - o) && (t - a) * (r - o) >= (s - a) * (i - o);
}
function hs(n, e, t, i, s, r, a, o) {
  return !(n === a && e === o) && Au(n, e, t, i, s, r, a, o);
}
function rd(n, e) {
  return n.next.i !== e.i && n.prev.i !== e.i && !ad(n, e) && (Rs(n, e) && Rs(e, n) && od(n, e) && (dt(n.prev, n, e.prev) || dt(n, e.prev, e)) || Zi(n, e) && dt(n.prev, n, n.next) > 0 && dt(e.prev, e, e.next) > 0);
}
function dt(n, e, t) {
  return (e.y - n.y) * (t.x - e.x) - (e.x - n.x) * (t.y - e.y);
}
function Zi(n, e) {
  return n.x === e.x && n.y === e.y;
}
function wu(n, e, t, i) {
  const s = ur(dt(n, e, t)), r = ur(dt(n, e, i)), a = ur(dt(t, i, n)), o = ur(dt(t, i, e));
  return !!(s !== r && a !== o || s === 0 && cr(n, t, e) || r === 0 && cr(n, i, e) || a === 0 && cr(t, n, i) || o === 0 && cr(t, e, i));
}
function cr(n, e, t) {
  return e.x <= Math.max(n.x, t.x) && e.x >= Math.min(n.x, t.x) && e.y <= Math.max(n.y, t.y) && e.y >= Math.min(n.y, t.y);
}
function ur(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}
function ad(n, e) {
  let t = n;
  do {
    if (t.i !== n.i && t.next.i !== n.i && t.i !== e.i && t.next.i !== e.i && wu(t, t.next, n, e)) return true;
    t = t.next;
  } while (t !== n);
  return false;
}
function Rs(n, e) {
  return dt(n.prev, n, n.next) < 0 ? dt(n, e, n.next) >= 0 && dt(n, n.prev, e) >= 0 : dt(n, e, n.prev) < 0 || dt(n, n.next, e) < 0;
}
function od(n, e) {
  let t = n, i = false;
  const s = (n.x + e.x) / 2, r = (n.y + e.y) / 2;
  do
    t.y > r != t.next.y > r && t.next.y !== t.y && s < (t.next.x - t.x) * (r - t.y) / (t.next.y - t.y) + t.x && (i = !i), t = t.next;
  while (t !== n);
  return i;
}
function Ru(n, e) {
  const t = xo(n.i, n.x, n.y), i = xo(e.i, e.x, e.y), s = n.next, r = e.prev;
  return n.next = e, e.prev = n, t.next = s, s.prev = t, i.next = t, t.prev = i, r.next = i, i.prev = r, i;
}
function Vl(n, e, t, i) {
  const s = xo(n, e, t);
  return i ? (s.next = i.next, s.prev = i, i.next.prev = s, i.next = s) : (s.prev = s, s.next = s), s;
}
function Cs(n) {
  n.next.prev = n.prev, n.prev.next = n.next, n.prevZ && (n.prevZ.nextZ = n.nextZ), n.nextZ && (n.nextZ.prevZ = n.prevZ);
}
function xo(n, e, t) {
  return { i: n, x: e, y: t, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function ld(n, e, t, i) {
  let s = 0;
  for (let r = e, a = t - i; r < t; r += i) s += (n[a] - n[r]) * (n[r + 1] + n[a + 1]), a = r;
  return s;
}
class cd {
  static triangulate(e, t, i = 2) {
    return qf(e, t, i);
  }
}
class vs {
  static area(e) {
    const t = e.length;
    let i = 0;
    for (let s = t - 1, r = 0; r < t; s = r++) i += e[s].x * e[r].y - e[r].x * e[s].y;
    return i * 0.5;
  }
  static isClockWise(e) {
    return vs.area(e) < 0;
  }
  static triangulateShape(e, t) {
    const i = [], s = [], r = [];
    Wl(e), Xl(i, e);
    let a = e.length;
    t.forEach(Wl);
    for (let c = 0; c < t.length; c++) s.push(a), a += t[c].length, Xl(i, t[c]);
    const o = cd.triangulate(i, s);
    for (let c = 0; c < o.length; c += 3) r.push(o.slice(c, c + 3));
    return r;
  }
}
function Wl(n) {
  const e = n.length;
  e > 2 && n[e - 1].equals(n[0]) && n.pop();
}
function Xl(n, e) {
  for (let t = 0; t < e.length; t++) n.push(e[t].x), n.push(e[t].y);
}
class zr extends vt {
  constructor(e = 1, t = 1, i = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: i, heightSegments: s };
    const r = e / 2, a = t / 2, o = Math.floor(i), c = Math.floor(s), l = o + 1, u = c + 1, h = e / o, f = t / c, d = [], g = [], x = [], p = [];
    for (let m = 0; m < u; m++) {
      const M = m * f - a;
      for (let T = 0; T < l; T++) {
        const E = T * h - r;
        g.push(E, -M, 0), x.push(0, 0, 1), p.push(T / o), p.push(1 - m / c);
      }
    }
    for (let m = 0; m < c; m++) for (let M = 0; M < o; M++) {
      const T = M + l * m, E = M + l * (m + 1), w = M + 1 + l * (m + 1), A = M + 1 + l * m;
      d.push(T, E, A), d.push(E, w, A);
    }
    this.setIndex(d), this.setAttribute("position", new Ye(g, 3)), this.setAttribute("normal", new Ye(x, 3)), this.setAttribute("uv", new Ye(p, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new zr(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
class Cu extends vt {
  constructor(e = 0.5, t = 1, i = 32, s = 1, r = 0, a = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = { innerRadius: e, outerRadius: t, thetaSegments: i, phiSegments: s, thetaStart: r, thetaLength: a }, i = Math.max(3, i), s = Math.max(1, s);
    const o = [], c = [], l = [], u = [];
    let h = e;
    const f = (t - e) / s, d = new P(), g = new te();
    for (let x = 0; x <= s; x++) {
      for (let p = 0; p <= i; p++) {
        const m = r + p / i * a;
        d.x = h * Math.cos(m), d.y = h * Math.sin(m), c.push(d.x, d.y, d.z), l.push(0, 0, 1), g.x = (d.x / t + 1) / 2, g.y = (d.y / t + 1) / 2, u.push(g.x, g.y);
      }
      h += f;
    }
    for (let x = 0; x < s; x++) {
      const p = x * (i + 1);
      for (let m = 0; m < i; m++) {
        const M = m + p, T = M, E = M + i + 1, w = M + i + 2, A = M + 1;
        o.push(T, E, A), o.push(E, w, A);
      }
    }
    this.setIndex(o), this.setAttribute("position", new Ye(c, 3)), this.setAttribute("normal", new Ye(l, 3)), this.setAttribute("uv", new Ye(u, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Cu(e.innerRadius, e.outerRadius, e.thetaSegments, e.phiSegments, e.thetaStart, e.thetaLength);
  }
}
class Pu extends vt {
  constructor(e = new Xf([new te(0, 0.5), new te(-0.5, -0.5), new te(0.5, -0.5)]), t = 12) {
    super(), this.type = "ShapeGeometry", this.parameters = { shapes: e, curveSegments: t };
    const i = [], s = [], r = [], a = [];
    let o = 0, c = 0;
    if (Array.isArray(e) === false) l(e);
    else for (let u = 0; u < e.length; u++) l(e[u]), this.addGroup(o, c, u), o += c, c = 0;
    this.setIndex(i), this.setAttribute("position", new Ye(s, 3)), this.setAttribute("normal", new Ye(r, 3)), this.setAttribute("uv", new Ye(a, 2));
    function l(u) {
      const h = s.length / 3, f = u.extractPoints(t);
      let d = f.shape;
      const g = f.holes;
      vs.isClockWise(d) === false && (d = d.reverse());
      for (let p = 0, m = g.length; p < m; p++) {
        const M = g[p];
        vs.isClockWise(M) === true && (g[p] = M.reverse());
      }
      const x = vs.triangulateShape(d, g);
      for (let p = 0, m = g.length; p < m; p++) {
        const M = g[p];
        d = d.concat(M);
      }
      for (let p = 0, m = d.length; p < m; p++) {
        const M = d[p];
        s.push(M.x, M.y, 0), r.push(0, 0, 1), a.push(M.x, M.y);
      }
      for (let p = 0, m = x.length; p < m; p++) {
        const M = x[p], T = M[0] + h, E = M[1] + h, w = M[2] + h;
        i.push(T, E, w), c += 3;
      }
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    const e = super.toJSON(), t = this.parameters.shapes;
    return ud(t, e);
  }
  static fromJSON(e, t) {
    const i = [];
    for (let s = 0, r = e.shapes.length; s < r; s++) {
      const a = t[e.shapes[s]];
      i.push(a);
    }
    return new Pu(i, e.curveSegments);
  }
}
function ud(n, e) {
  if (e.shapes = [], Array.isArray(n)) for (let t = 0, i = n.length; t < i; t++) {
    const s = n[t];
    e.shapes.push(s.uuid);
  }
  else e.shapes.push(n.uuid);
  return e;
}
class Du extends vt {
  constructor(e = 1, t = 32, i = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: i, phiStart: s, phiLength: r, thetaStart: a, thetaLength: o }, t = Math.max(3, Math.floor(t)), i = Math.max(2, Math.floor(i));
    const c = Math.min(a + o, Math.PI);
    let l = 0;
    const u = [], h = new P(), f = new P(), d = [], g = [], x = [], p = [];
    for (let m = 0; m <= i; m++) {
      const M = [], T = m / i, E = a + T * o, w = e * Math.cos(E), A = Math.sqrt(e * e - w * w);
      let _ = 0;
      m === 0 && a === 0 ? _ = 0.5 / t : m === i && c === Math.PI && (_ = -0.5 / t);
      for (let y = 0; y <= t; y++) {
        const N = y / t, D = s + N * r;
        h.x = -A * Math.cos(D), h.y = w, h.z = A * Math.sin(D), g.push(h.x, h.y, h.z), f.copy(h).normalize(), x.push(f.x, f.y, f.z), p.push(N + _, 1 - T), M.push(l++);
      }
      u.push(M);
    }
    for (let m = 0; m < i; m++) for (let M = 0; M < t; M++) {
      const T = u[m][M + 1], E = u[m][M], w = u[m + 1][M], A = u[m + 1][M + 1];
      (m !== 0 || a > 0) && d.push(T, E, A), (m !== i - 1 || c < Math.PI) && d.push(E, w, A);
    }
    this.setIndex(d), this.setAttribute("position", new Ye(g, 3)), this.setAttribute("normal", new Ye(x, 3)), this.setAttribute("uv", new Ye(p, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Du(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
}
class Lu extends vt {
  constructor(e = 1, t = 0.4, i = 12, s = 48, r = Math.PI * 2, a = 0, o = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: e, tube: t, radialSegments: i, tubularSegments: s, arc: r, thetaStart: a, thetaLength: o }, i = Math.floor(i), s = Math.floor(s);
    const c = [], l = [], u = [], h = [], f = new P(), d = new P(), g = new P();
    for (let x = 0; x <= i; x++) {
      const p = a + x / i * o;
      for (let m = 0; m <= s; m++) {
        const M = m / s * r;
        d.x = (e + t * Math.cos(p)) * Math.cos(M), d.y = (e + t * Math.cos(p)) * Math.sin(M), d.z = t * Math.sin(p), l.push(d.x, d.y, d.z), f.x = e * Math.cos(M), f.y = e * Math.sin(M), g.subVectors(d, f).normalize(), u.push(g.x, g.y, g.z), h.push(m / s), h.push(x / i);
      }
    }
    for (let x = 1; x <= i; x++) for (let p = 1; p <= s; p++) {
      const m = (s + 1) * x + p - 1, M = (s + 1) * (x - 1) + p - 1, T = (s + 1) * (x - 1) + p, E = (s + 1) * x + p;
      c.push(m, M, E), c.push(M, T, E);
    }
    this.setIndex(c), this.setAttribute("position", new Ye(l, 3)), this.setAttribute("normal", new Ye(u, 3)), this.setAttribute("uv", new Ye(h, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Lu(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc, e.thetaStart, e.thetaLength);
  }
}
class hd extends vt {
  constructor(e = null) {
    if (super(), this.type = "WireframeGeometry", this.parameters = { geometry: e }, e !== null) {
      const t = [], i = /* @__PURE__ */ new Set(), s = new P(), r = new P();
      if (e.index !== null) {
        const a = e.attributes.position, o = e.index;
        let c = e.groups;
        c.length === 0 && (c = [{ start: 0, count: o.count, materialIndex: 0 }]);
        for (let l = 0, u = c.length; l < u; ++l) {
          const h = c[l], f = h.start, d = h.count;
          for (let g = f, x = f + d; g < x; g += 3) for (let p = 0; p < 3; p++) {
            const m = o.getX(g + p), M = o.getX(g + (p + 1) % 3);
            s.fromBufferAttribute(a, m), r.fromBufferAttribute(a, M), ql(s, r, i) === true && (t.push(s.x, s.y, s.z), t.push(r.x, r.y, r.z));
          }
        }
      } else {
        const a = e.attributes.position;
        for (let o = 0, c = a.count / 3; o < c; o++) for (let l = 0; l < 3; l++) {
          const u = 3 * o + l, h = 3 * o + (l + 1) % 3;
          s.fromBufferAttribute(a, u), r.fromBufferAttribute(a, h), ql(s, r, i) === true && (t.push(s.x, s.y, s.z), t.push(r.x, r.y, r.z));
        }
      }
      this.setAttribute("position", new Ye(t, 3));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
}
function ql(n, e, t) {
  const i = `${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`, s = `${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;
  return t.has(i) === true || t.has(s) === true ? false : (t.add(i), t.add(s), true);
}
function Ki(n) {
  const e = {};
  for (const t in n) {
    e[t] = {};
    for (const i in n[t]) {
      const s = n[t][i];
      if (Yl(s)) s.isRenderTargetTexture ? (De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][i] = null) : e[t][i] = s.clone();
      else if (Array.isArray(s)) if (Yl(s[0])) {
        const r = [];
        for (let a = 0, o = s.length; a < o; a++) r[a] = s[a].clone();
        e[t][i] = r;
      } else e[t][i] = s.slice();
      else e[t][i] = s;
    }
  }
  return e;
}
function Wt(n) {
  const e = {};
  for (let t = 0; t < n.length; t++) {
    const i = Ki(n[t]);
    for (const s in i) e[s] = i[s];
  }
  return e;
}
function Yl(n) {
  return n && (n.isColor || n.isMatrix3 || n.isMatrix4 || n.isVector2 || n.isVector3 || n.isVector4 || n.isTexture || n.isQuaternion);
}
function fd(n) {
  const e = [];
  for (let t = 0; t < n.length; t++) e.push(n[t].clone());
  return e;
}
function Iu(n) {
  const e = n.getRenderTarget();
  return e === null ? n.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : Xe.workingColorSpace;
}
const Go = { clone: Ki, merge: Wt };
var dd = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, pd = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Dt extends Cn {
  constructor(e) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = dd, this.fragmentShader = pd, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Ki(e.uniforms), this.uniformsGroups = fd(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const s in this.uniforms) {
      const a = this.uniforms[s].value;
      a && a.isTexture ? t.uniforms[s] = { type: "t", value: a.toJSON(e).uuid } : a && a.isColor ? t.uniforms[s] = { type: "c", value: a.getHex() } : a && a.isVector2 ? t.uniforms[s] = { type: "v2", value: a.toArray() } : a && a.isVector3 ? t.uniforms[s] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? t.uniforms[s] = { type: "v4", value: a.toArray() } : a && a.isMatrix3 ? t.uniforms[s] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? t.uniforms[s] = { type: "m4", value: a.toArray() } : t.uniforms[s] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const i = {};
    for (const s in this.extensions) this.extensions[s] === true && (i[s] = true);
    return Object.keys(i).length > 0 && (t.extensions = i), t;
  }
  fromJSON(e, t) {
    if (super.fromJSON(e, t), e.uniforms !== void 0) for (const i in e.uniforms) {
      const s = e.uniforms[i];
      switch (this.uniforms[i] = {}, s.type) {
        case "t":
          this.uniforms[i].value = t[s.value] || null;
          break;
        case "c":
          this.uniforms[i].value = new He().setHex(s.value);
          break;
        case "v2":
          this.uniforms[i].value = new te().fromArray(s.value);
          break;
        case "v3":
          this.uniforms[i].value = new P().fromArray(s.value);
          break;
        case "v4":
          this.uniforms[i].value = new st().fromArray(s.value);
          break;
        case "m3":
          this.uniforms[i].value = new Fe().fromArray(s.value);
          break;
        case "m4":
          this.uniforms[i].value = new Je().fromArray(s.value);
          break;
        default:
          this.uniforms[i].value = s.value;
      }
    }
    if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0) for (const i in e.extensions) this.extensions[i] = e.extensions[i];
    return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
  }
}
class md extends Dt {
  constructor(e) {
    super(e), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
}
class gd extends Cn {
  constructor(e) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new He(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new He(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = go, this.normalScale = new te(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Wn(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
class _d extends Cn {
  constructor(e) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = vi, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class vd extends Cn {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const xs = { enabled: false, files: {}, add: function(n, e) {
  this.enabled !== false && (Zl(n) || (this.files[n] = e));
}, get: function(n) {
  if (this.enabled !== false && !Zl(n)) return this.files[n];
}, remove: function(n) {
  delete this.files[n];
}, clear: function() {
  this.files = {};
} };
function Zl(n) {
  try {
    const e = n.slice(n.indexOf(":") + 1);
    return new URL(e).protocol === "blob:";
  } catch {
    return false;
  }
}
class xd {
  constructor(e, t, i) {
    const s = this;
    let r = false, a = 0, o = 0, c;
    const l = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = i, this._abortController = null, this.itemStart = function(u) {
      o++, r === false && s.onStart !== void 0 && s.onStart(u, a, o), r = true;
    }, this.itemEnd = function(u) {
      a++, s.onProgress !== void 0 && s.onProgress(u, a, o), a === o && (r = false, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(u) {
      s.onError !== void 0 && s.onError(u);
    }, this.resolveURL = function(u) {
      return u = u.normalize("NFC"), c ? c(u) : u;
    }, this.setURLModifier = function(u) {
      return c = u, this;
    }, this.addHandler = function(u, h) {
      return l.push(u, h), this;
    }, this.removeHandler = function(u) {
      const h = l.indexOf(u);
      return h !== -1 && l.splice(h, 2), this;
    }, this.getHandler = function(u) {
      for (let h = 0, f = l.length; h < f; h += 2) {
        const d = l[h], g = l[h + 1];
        if (d.global && (d.lastIndex = 0), d.test(u)) return g;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this._abortController = null, this;
    };
  }
  get abortController() {
    return this._abortController || (this._abortController = new AbortController()), this._abortController;
  }
}
const Sd = new xd();
class Ls {
  constructor(e) {
    this.manager = e !== void 0 ? e : Sd, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {}, this.priority = "auto", this.cache = "default", typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  load() {
  }
  loadAsync(e, t) {
    const i = this;
    return new Promise(function(s, r) {
      i.load(e, s, t, r);
    });
  }
  parse() {
  }
  setCrossOrigin(e) {
    return this.crossOrigin = e, this;
  }
  setWithCredentials(e) {
    return this.withCredentials = e, this;
  }
  setPath(e) {
    return this.path = e, this;
  }
  setResourcePath(e) {
    return this.resourcePath = e, this;
  }
  setRequestHeader(e) {
    return this.requestHeader = e, this;
  }
  setPriority(e) {
    return this.priority = e, this;
  }
  setCache(e) {
    return this.cache = e, this;
  }
  abort() {
    return this;
  }
}
Ls.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const On = {};
class Md extends Error {
  constructor(e, t) {
    super(e), this.response = t;
  }
}
class Ed extends Ls {
  constructor(e) {
    super(e), this.mimeType = "", this.responseType = "", this._abortController = new AbortController();
  }
  load(e, t, i, s) {
    e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    const r = xs.get(`file:${e}`);
    if (r !== void 0) {
      this.manager.itemStart(e), setTimeout(() => {
        t && t(r), this.manager.itemEnd(e);
      }, 0);
      return;
    }
    if (On[e] !== void 0) {
      On[e].push({ onLoad: t, onProgress: i, onError: s });
      return;
    }
    On[e] = [], On[e].push({ onLoad: t, onProgress: i, onError: s });
    const a = new Request(e, { headers: new Headers(this.requestHeader), credentials: this.withCredentials ? "include" : "same-origin", priority: this.priority, cache: this.cache, signal: typeof AbortSignal.any == "function" ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal }), o = this.mimeType, c = this.responseType;
    fetch(a).then((l) => {
      if (l.status === 200 || l.status === 0) {
        if (l.status === 0 && De("FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || l.body === void 0 || l.body.getReader === void 0) return l;
        const u = On[e], h = l.body.getReader(), f = l.headers.get("X-File-Size") || l.headers.get("Content-Length"), d = f ? parseInt(f) : 0, g = d !== 0;
        let x = 0;
        const p = new ReadableStream({ start(m) {
          M();
          function M() {
            h.read().then(({ done: T, value: E }) => {
              if (T) m.close();
              else {
                x += E.byteLength;
                const w = new ProgressEvent("progress", { lengthComputable: g, loaded: x, total: d });
                for (let A = 0, _ = u.length; A < _; A++) {
                  const y = u[A];
                  y.onProgress && y.onProgress(w);
                }
                m.enqueue(E), M();
              }
            }, (T) => {
              m.error(T);
            });
          }
        } });
        return new Response(p);
      } else throw new Md(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`, l);
    }).then((l) => {
      switch (c) {
        case "arraybuffer":
          return l.arrayBuffer();
        case "blob":
          return l.blob();
        case "document":
          return l.text().then((u) => new DOMParser().parseFromString(u, o));
        case "json":
          return l.json();
        default:
          if (o === "") return l.text();
          {
            const h = /charset="?([^;"\s]*)"?/i.exec(o), f = h && h[1] ? h[1].toLowerCase() : void 0, d = new TextDecoder(f);
            return l.arrayBuffer().then((g) => d.decode(g));
          }
      }
    }).then((l) => {
      xs.add(`file:${e}`, l);
      const u = On[e];
      delete On[e];
      for (let h = 0, f = u.length; h < f; h++) {
        const d = u[h];
        d.onLoad && d.onLoad(l);
      }
    }).catch((l) => {
      const u = On[e];
      if (u === void 0) throw this.manager.itemError(e), l;
      delete On[e];
      for (let h = 0, f = u.length; h < f; h++) {
        const d = u[h];
        d.onError && d.onError(l);
      }
      this.manager.itemError(e);
    }).finally(() => {
      this.manager.itemEnd(e);
    }), this.manager.itemStart(e);
  }
  setResponseType(e) {
    return this.responseType = e, this;
  }
  setMimeType(e) {
    return this.mimeType = e, this;
  }
  abort() {
    return this._abortController.abort(), this._abortController = new AbortController(), this;
  }
}
const Ui = /* @__PURE__ */ new WeakMap();
class yd extends Ls {
  constructor(e) {
    super(e);
  }
  load(e, t, i, s) {
    this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    const r = this, a = xs.get(`image:${e}`);
    if (a !== void 0) {
      if (a.complete === true) r.manager.itemStart(e), setTimeout(function() {
        t && t(a), r.manager.itemEnd(e);
      }, 0);
      else {
        let h = Ui.get(a);
        h === void 0 && (h = [], Ui.set(a, h)), h.push({ onLoad: t, onError: s });
      }
      return a;
    }
    const o = Ts("img");
    function c() {
      u(), t && t(this);
      const h = Ui.get(this) || [];
      for (let f = 0; f < h.length; f++) {
        const d = h[f];
        d.onLoad && d.onLoad(this);
      }
      Ui.delete(this), r.manager.itemEnd(e);
    }
    function l(h) {
      u(), s && s(h), xs.remove(`image:${e}`);
      const f = Ui.get(this) || [];
      for (let d = 0; d < f.length; d++) {
        const g = f[d];
        g.onError && g.onError(h);
      }
      Ui.delete(this), r.manager.itemError(e), r.manager.itemEnd(e);
    }
    function u() {
      o.removeEventListener("load", c, false), o.removeEventListener("error", l, false);
    }
    return o.addEventListener("load", c, false), o.addEventListener("error", l, false), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), xs.add(`image:${e}`, o), r.manager.itemStart(e), o.fetchPriority = this.priority, o.src = e, o;
  }
}
class gx extends Ls {
  constructor(e) {
    super(e);
  }
  load(e, t, i, s) {
    const r = new Et(), a = new yd(this.manager);
    return a.setPriority(this.priority), a.setCache(this.cache), a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(e, function(o) {
      r.image = o, r.needsUpdate = true, t !== void 0 && t(r);
    }, i, s), r;
  }
}
class ko extends _t {
  static registerNode(e) {
    this.prototype._lightNode = e;
  }
  constructor(e, t = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new He(e), this.intensity = t;
  }
  copy(e, t) {
    return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, t;
  }
}
class _x extends ko {
  constructor(e, t, i) {
    super(e, i), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(_t.DEFAULT_UP), this.updateMatrix(), this.groundColor = new He(t);
  }
  copy(e, t) {
    return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.groundColor = this.groundColor.getHex(), t;
  }
}
const Sa = new Je(), Kl = new P(), Jl = new P();
class Uu {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new te(512, 512), this.mapType = ut, this.map = null, this.mapPass = null, this.matrix = new Je(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new As(), this._frameExtents = new te(1, 1), this._viewportCount = 1, this._viewports = [new st(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getCamera() {
    return this.camera;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    const t = this.camera;
    Kl.setFromMatrixPosition(e.matrixWorld), t.position.copy(Kl), Jl.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Jl), t.updateMatrixWorld(), this._updateMatrix(t, this.matrix, this._frustum);
  }
  _updateMatrix(e, t, i, s) {
    Sa.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), i.setFromProjectionMatrix(Sa, e.coordinateSystem, e.reversedDepth);
    const r = this._frameExtents, a = s ? s.z / r.x : 1, o = s ? s.w / r.y : 1, c = s ? s.x / r.x : 0, l = s ? s.y / r.y : 0;
    e.coordinateSystem === ys || e.reversedDepth ? t.set(0.5 * a, 0, 0, 0.5 * a + c, 0, 0.5 * o, 0, 0.5 * o + l, 0, 0, 1, 0, 0, 0, 0, 1) : t.set(0.5 * a, 0, 0, 0.5 * a + c, 0, 0.5 * o, 0, 0.5 * o + l, 0, 0, 0.5, 0.5, 0, 0, 0, 1), t.multiply(Sa);
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e) {
    return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this.mapType = e.mapType, this.biasNode = e.biasNode, this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const e = {};
    return e.intensity = this.intensity, e.bias = this.bias, e.normalBias = this.normalBias, e.radius = this.radius, e.blurSamples = this.blurSamples, e.mapSize = this.mapSize.toArray(), e.mapType = this.mapType, e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
  }
}
const hr = new P(), fr = new ri(), vn = new P();
class Nu extends _t {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new Je(), this.projectionMatrix = new Je(), this.projectionMatrixInverse = new Je(), this.coordinateSystem = pn, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorld.decompose(hr, fr, vn), vn.x === 1 && vn.y === 1 && vn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(hr, fr, vn.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, i = false) {
    super.updateWorldMatrix(e, t, i), this.matrixWorld.decompose(hr, fr, vn), vn.x === 1 && vn.y === 1 && vn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(hr, fr, vn.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const jn = new P(), $l = new te(), Ql = new te();
class $t extends Nu {
  constructor(e = 50, t = 1, i = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = i, this.far = s, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = bs * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    const e = Math.tan(ps * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return bs * 2 * Math.atan(Math.tan(ps * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, i) {
    jn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(jn.x, jn.y).multiplyScalar(-e / jn.z), jn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), i.set(jn.x, jn.y).multiplyScalar(-e / jn.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, $l, Ql), t.subVectors(Ql, $l);
  }
  setViewOffset(e, t, i, s, r, a) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(ps * 0.5 * this.fov) / this.zoom, i = 2 * t, s = this.aspect * i, r = -0.5 * s;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = a.fullWidth, l = a.fullHeight;
      r += a.offsetX * s / c, t -= a.offsetY * i / l, s *= a.width / c, i *= a.height / l;
    }
    const o = this.filmOffset;
    o !== 0 && (r += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, t, t - i, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
class Td extends Uu {
  constructor() {
    super(new $t(90, 1, 0.5, 500)), this.isPointLightShadow = true;
  }
}
class vx extends ko {
  constructor(e, t, i = 0, s = 2) {
    super(e, t), this.isPointLight = true, this.type = "PointLight", this.distance = i, this.decay = s, this.shadow = new Td();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(e) {
    this.intensity = e / (4 * Math.PI);
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.distance = this.distance, t.object.decay = this.decay, t.object.shadow = this.shadow.toJSON(), t;
  }
}
class Vo extends Nu {
  constructor(e = -1, t = 1, i = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = i, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, i, s, r, a) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), i = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = i - e, a = i + e, o = s + t, c = s - t;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += l * this.view.offsetX, a = r + l * this.view.width, o -= u * this.view.offsetY, c = o - u * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, c, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
class bd extends Uu {
  constructor() {
    super(new Vo(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}
class xx extends ko {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(_t.DEFAULT_UP), this.updateMatrix(), this.target = new _t(), this.shadow = new bd();
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.shadow = this.shadow.toJSON(), t.object.target = this.target.uuid, t;
  }
}
class Ad extends vt {
  constructor() {
    super(), this.isInstancedBufferGeometry = true, this.type = "InstancedBufferGeometry", this.instanceCount = 1 / 0;
  }
  copy(e) {
    return super.copy(e), this.instanceCount = e.instanceCount, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.instanceCount = this.instanceCount, e.isInstancedBufferGeometry = true, e;
  }
}
const Ni = -90, Fi = 1;
class So extends _t {
  constructor(e, t, i) {
    super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new $t(Ni, Fi, e, t);
    s.layers = this.layers, this.add(s);
    const r = new $t(Ni, Fi, e, t);
    r.layers = this.layers, this.add(r);
    const a = new $t(Ni, Fi, e, t);
    a.layers = this.layers, this.add(a);
    const o = new $t(Ni, Fi, e, t);
    o.layers = this.layers, this.add(o);
    const c = new $t(Ni, Fi, e, t);
    c.layers = this.layers, this.add(c);
    const l = new $t(Ni, Fi, e, t);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [i, s, r, a, o, c] = t;
    for (const l of t) this.remove(l);
    if (e === pn) i.up.set(0, 1, 0), i.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (e === ys) i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const l of t) this.add(l), l.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: i, activeMipmapLevel: s } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [r, a, o, c, l, u] = this.children, h = e.getRenderTarget(), f = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = false;
    const x = i.texture.mipmapsAutoUpdate;
    i.texture.mipmapsAutoUpdate = false;
    let p = false;
    e.isWebGLRenderer === true ? p = e.state.buffers.depth.getReversed() : p = e.reversedDepthBuffer, e.setRenderTarget(i, 0, s), p && e.autoClear === false && e.clearDepth(), e.render(t, r), e.setRenderTarget(i, 1, s), p && e.autoClear === false && e.clearDepth(), e.render(t, a), e.setRenderTarget(i, 2, s), p && e.autoClear === false && e.clearDepth(), e.render(t, o), e.setRenderTarget(i, 3, s), p && e.autoClear === false && e.clearDepth(), e.render(t, c), e.setRenderTarget(i, 4, s), p && e.autoClear === false && e.clearDepth(), e.render(t, l), i.texture.mipmapsAutoUpdate = x, e.setRenderTarget(i, 5, s), p && e.autoClear === false && e.clearDepth(), e.render(t, u), e.setRenderTarget(h, f, d), e.xr.enabled = g, i.texture.needsPMREMUpdate = true;
  }
}
class wd extends $t {
  constructor(e = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e, this.perCameraFrustumCulled = false;
  }
}
let Sx = class {
  constructor() {
    this._previousTime = 0, this._currentTime = 0, this._startTime = performance.now(), this._delta = 0, this._elapsed = 0, this._timescale = 1, this._document = null, this._pageVisibilityHandler = null;
  }
  connect(e) {
    this._document = e, e.hidden !== void 0 && (this._pageVisibilityHandler = Rd.bind(this), e.addEventListener("visibilitychange", this._pageVisibilityHandler, false));
  }
  disconnect() {
    this._pageVisibilityHandler !== null && (this._document.removeEventListener("visibilitychange", this._pageVisibilityHandler), this._pageVisibilityHandler = null), this._document = null;
  }
  getDelta() {
    return this._delta / 1e3;
  }
  getElapsed() {
    return this._elapsed / 1e3;
  }
  getTimescale() {
    return this._timescale;
  }
  setTimescale(e) {
    return this._timescale = e, this;
  }
  reset() {
    return this._currentTime = performance.now() - this._startTime, this;
  }
  dispose() {
    this.disconnect();
  }
  update(e) {
    return this._pageVisibilityHandler !== null && this._document.hidden === true ? this._delta = 0 : (this._previousTime = this._currentTime, this._currentTime = (e !== void 0 ? e : performance.now()) - this._startTime, this._delta = (this._currentTime - this._previousTime) * this._timescale, this._elapsed += this._delta), this;
  }
};
function Rd() {
  this._document.hidden === false && this.reset();
}
class Ce {
  constructor(e) {
    this.value = e;
  }
  clone() {
    return new Ce(this.value.clone === void 0 ? this.value : this.value.clone());
  }
}
class Mo extends du {
  constructor(e, t, i = 1) {
    super(e, t), this.isInstancedInterleavedBuffer = true, this.meshPerAttribute = i;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  clone(e) {
    const t = super.clone(e);
    return t.meshPerAttribute = this.meshPerAttribute, t;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.isInstancedInterleavedBuffer = true, t.meshPerAttribute = this.meshPerAttribute, t;
  }
}
const jl = new Je();
class Ex {
  constructor(e, t, i = 0, s = 1 / 0) {
    this.ray = new Ps(e, t), this.near = i, this.far = s, this.camera = null, this.layers = new Fo(), this.params = { Mesh: {}, Line: { threshold: 1 }, LOD: {}, Points: { threshold: 1 }, Sprite: {} };
  }
  set(e, t) {
    this.ray.set(e, t);
  }
  setFromCamera(e, t) {
    t.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(e.x, e.y, 0.5).unproject(t).sub(this.ray.origin).normalize(), this.camera = t) : t.isOrthographicCamera ? (this.ray.origin.set(e.x, e.y, t.projectionMatrix.elements[14]).unproject(t), this.ray.direction.set(0, 0, -1).transformDirection(t.matrixWorld), this.camera = t) : Ke("Raycaster: Unsupported camera type: " + t.type);
  }
  setFromXRController(e) {
    return jl.identity().extractRotation(e.matrixWorld), this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(jl), this;
  }
  intersectObject(e, t = true, i = []) {
    return Eo(e, this, i, t), i.sort(ec), i;
  }
  intersectObjects(e, t = true, i = []) {
    for (let s = 0, r = e.length; s < r; s++) Eo(e[s], this, i, t);
    return i.sort(ec), i;
  }
}
function ec(n, e) {
  return n.distance - e.distance;
}
function Eo(n, e, t, i) {
  let s = true;
  if (n.layers.test(e.layers) && n.raycast(e, t) === false && (s = false), s === true && i === true) {
    const r = n.children;
    for (let a = 0, o = r.length; a < o; a++) Eo(r[a], e, t, true);
  }
}
class tc {
  constructor(e = 1, t = 0, i = 0) {
    this.radius = e, this.phi = t, this.theta = i;
  }
  set(e, t, i) {
    return this.radius = e, this.phi = t, this.theta = i, this;
  }
  copy(e) {
    return this.radius = e.radius, this.phi = e.phi, this.theta = e.theta, this;
  }
  makeSafe() {
    return this.phi = Ie(this.phi, 1e-6, Math.PI - 1e-6), this;
  }
  setFromVector3(e) {
    return this.setFromCartesianCoords(e.x, e.y, e.z);
  }
  setFromCartesianCoords(e, t, i) {
    return this.radius = Math.sqrt(e * e + t * t + i * i), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(e, i), this.phi = Math.acos(Ie(t / this.radius, -1, 1))), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const nc = new P(), dr = new P(), Oi = new P(), Bi = new P(), Ma = new P(), Cd = new P(), Pd = new P();
class Dd {
  constructor(e = new P(), t = new P()) {
    this.start = e, this.end = t;
  }
  set(e, t) {
    return this.start.copy(e), this.end.copy(t), this;
  }
  copy(e) {
    return this.start.copy(e.start), this.end.copy(e.end), this;
  }
  getCenter(e) {
    return e.addVectors(this.start, this.end).multiplyScalar(0.5);
  }
  delta(e) {
    return e.subVectors(this.end, this.start);
  }
  distanceSq() {
    return this.start.distanceToSquared(this.end);
  }
  distance() {
    return this.start.distanceTo(this.end);
  }
  at(e, t) {
    return this.delta(t).multiplyScalar(e).add(this.start);
  }
  closestPointToPointParameter(e, t) {
    nc.subVectors(e, this.start), dr.subVectors(this.end, this.start);
    const i = dr.dot(dr);
    if (i === 0) return 0;
    let r = dr.dot(nc) / i;
    return t && (r = Ie(r, 0, 1)), r;
  }
  closestPointToPoint(e, t, i) {
    const s = this.closestPointToPointParameter(e, t);
    return this.delta(i).multiplyScalar(s).add(this.start);
  }
  distanceSqToLine3(e, t = Cd, i = Pd) {
    const s = 10000000000000001e-32;
    let r, a;
    const o = this.start, c = e.start, l = this.end, u = e.end;
    Oi.subVectors(l, o), Bi.subVectors(u, c), Ma.subVectors(o, c);
    const h = Oi.dot(Oi), f = Bi.dot(Bi), d = Bi.dot(Ma);
    if (h <= s && f <= s) return t.copy(o), i.copy(c), t.distanceToSquared(i);
    if (h <= s) r = 0, a = d / f, a = Ie(a, 0, 1);
    else {
      const g = Oi.dot(Ma);
      if (f <= s) a = 0, r = Ie(-g / h, 0, 1);
      else {
        const x = Oi.dot(Bi), p = h * f - x * x;
        p !== 0 ? r = Ie((x * d - g * f) / p, 0, 1) : r = 0, a = (x * r + d) / f, a < 0 ? (a = 0, r = Ie(-g / h, 0, 1)) : a > 1 && (a = 1, r = Ie((x - g) / h, 0, 1));
      }
    }
    return t.copy(o).addScaledVector(Oi, r), i.copy(c).addScaledVector(Bi, a), t.distanceToSquared(i);
  }
  applyMatrix4(e) {
    return this.start.applyMatrix4(e), this.end.applyMatrix4(e), this;
  }
  equals(e) {
    return e.start.equals(this.start) && e.end.equals(this.end);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Fu extends gn {
  constructor(e, t = null) {
    super(), this.object = e, this.domElement = t, this.enabled = true, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
  }
  connect(e) {
    this.domElement !== null && this.disconnect(), this.domElement = e;
  }
  disconnect() {
  }
  dispose() {
  }
  update() {
  }
}
function ic(n, e, t, i) {
  const s = Ld(i);
  switch (t) {
    case eu:
      return n * e;
    case Ro:
      return n * e / s.components * s.byteLength;
    case Co:
      return n * e / s.components * s.byteLength;
    case gi:
      return n * e * 2 / s.components * s.byteLength;
    case Po:
      return n * e * 2 / s.components * s.byteLength;
    case tu:
      return n * e * 3 / s.components * s.byteLength;
    case Tn:
      return n * e * 4 / s.components * s.byteLength;
    case Do:
      return n * e * 4 / s.components * s.byteLength;
    case Er:
    case yr:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Tr:
    case br:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Ha:
    case ka:
      return Math.max(n, 16) * Math.max(e, 8) / 4;
    case za:
    case Ga:
      return Math.max(n, 8) * Math.max(e, 8) / 2;
    case Va:
    case Wa:
    case qa:
    case Ya:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Xa:
    case Dr:
    case Za:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Ka:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Ja:
      return Math.floor((n + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case $a:
      return Math.floor((n + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Qa:
      return Math.floor((n + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case ja:
      return Math.floor((n + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case eo:
      return Math.floor((n + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case to:
      return Math.floor((n + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case no:
      return Math.floor((n + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case io:
      return Math.floor((n + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case so:
      return Math.floor((n + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case ro:
      return Math.floor((n + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case ao:
      return Math.floor((n + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case oo:
      return Math.floor((n + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case lo:
      return Math.floor((n + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case co:
    case uo:
    case ho:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
    case fo:
    case po:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 8;
    case Lr:
    case mo:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function Ld(n) {
  switch (n) {
    case ut:
    case Jc:
      return { byteLength: 1, components: 1 };
    case Es:
    case $c:
    case wn:
      return { byteLength: 2, components: 1 };
    case Ao:
    case wo:
      return { byteLength: 2, components: 4 };
    case An:
    case bo:
    case on:
      return { byteLength: 4, components: 1 };
    case Qc:
    case jc:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "187" } }));
typeof window < "u" && (window.__THREE__ ? De("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "187");
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function Ou() {
  let n = null, e = false, t = null, i = null;
  function s(r, a) {
    i = n.requestAnimationFrame(s), t(r, a);
  }
  return { start: function() {
    e !== true && t !== null && n !== null && (i = n.requestAnimationFrame(s), e = true);
  }, stop: function() {
    n !== null && n.cancelAnimationFrame(i), e = false;
  }, setAnimationLoop: function(r) {
    t = r;
  }, setContext: function(r) {
    n = r;
  } };
}
function Id(n) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(o, c) {
    const l = o.array, u = o.usage, h = l.byteLength, f = n.createBuffer();
    n.bindBuffer(c, f), n.bufferData(c, l, u), o.onUploadCallback();
    let d;
    if (l instanceof Float32Array) d = n.FLOAT;
    else if (typeof Float16Array < "u" && l instanceof Float16Array) d = n.HALF_FLOAT;
    else if (l instanceof Uint16Array) o.isFloat16BufferAttribute ? d = n.HALF_FLOAT : d = n.UNSIGNED_SHORT;
    else if (l instanceof Int16Array) d = n.SHORT;
    else if (l instanceof Uint32Array) d = n.UNSIGNED_INT;
    else if (l instanceof Int32Array) d = n.INT;
    else if (l instanceof Int8Array) d = n.BYTE;
    else if (l instanceof Uint8Array) d = n.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray) d = n.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return { buffer: f, type: d, bytesPerElement: l.BYTES_PER_ELEMENT, version: o.version, size: h };
  }
  function i(o, c, l) {
    const u = c.array, h = c.updateRanges;
    if (n.bindBuffer(l, o), h.length === 0) n.bufferSubData(l, 0, u);
    else {
      h.sort((d, g) => d.start - g.start);
      let f = 0;
      for (let d = 1; d < h.length; d++) {
        const g = h[f], x = h[d];
        x.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, x.start + x.count - g.start) : (++f, h[f] = x);
      }
      h.length = f + 1;
      for (let d = 0, g = h.length; d < g; d++) {
        const x = h[d];
        n.bufferSubData(l, x.start * u.BYTES_PER_ELEMENT, u, x.start, x.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const c = e.get(o);
    c && (n.deleteBuffer(c.buffer), e.delete(o));
  }
  function a(o, c) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      const u = e.get(o);
      (!u || u.version < o.version) && e.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    const l = e.get(o);
    if (l === void 0) e.set(o, t(o, c));
    else if (l.version < o.version) {
      if (l.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      i(l.buffer, o, c), l.version = o.version;
    }
  }
  return { get: s, remove: r, update: a };
}
var Ud = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Nd = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Fd = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Od = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Bd = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, zd = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Hd = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Gd = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, kd = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`, Vd = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Wd = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Xd = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, qd = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Yd = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Zd = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Kd = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Jd = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, $d = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Qd = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, jd = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, ep = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, tp = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, np = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`, ip = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, sp = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`, rp = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, ap = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, op = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, lp = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, cp = "gl_FragColor = linearToOutputTexel( gl_FragColor );", up = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, hp = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`, fp = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`, dp = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, pp = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, mp = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, gp = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, _p = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, vp = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, xp = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Sp = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Mp = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Ep = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, yp = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Tp = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`, bp = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`, Ap = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, wp = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Rp = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Cp = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Pp = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, Dp = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Lp = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Ip = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Up = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Np = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`, Fp = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Op = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Bp = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, zp = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Hp = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Gp = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, kp = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Vp = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Wp = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Xp = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, qp = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Yp = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Zp = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Kp = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Jp = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, $p = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Qp = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, jp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, em = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, tm = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, nm = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, im = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, sm = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, rm = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, am = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, om = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, lm = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`, cm = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, um = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, hm = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, fm = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, dm = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, pm = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, mm = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`, gm = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, _m = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, vm = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, xm = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Sm = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Mm = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Em = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, ym = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Tm = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, bm = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Am = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, wm = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, Rm = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, Cm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Pm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Dm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Lm = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Im = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Um = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Nm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Fm = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Om = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Bm = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, zm = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Hm = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Gm = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, km = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`, Vm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Wm = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Xm = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, qm = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Ym = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Zm = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Km = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Jm = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, $m = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Qm = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, jm = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, eg = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, tg = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, ng = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, ig = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, sg = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, rg = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, ag = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, og = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, lg = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, cg = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, ug = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, hg = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, fg = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, ze = { alphahash_fragment: Ud, alphahash_pars_fragment: Nd, alphamap_fragment: Fd, alphamap_pars_fragment: Od, alphatest_fragment: Bd, alphatest_pars_fragment: zd, aomap_fragment: Hd, aomap_pars_fragment: Gd, batching_pars_vertex: kd, batching_vertex: Vd, begin_vertex: Wd, beginnormal_vertex: Xd, bsdfs: qd, iridescence_fragment: Yd, bumpmap_pars_fragment: Zd, clipping_planes_fragment: Kd, clipping_planes_pars_fragment: Jd, clipping_planes_pars_vertex: $d, clipping_planes_vertex: Qd, color_fragment: jd, color_pars_fragment: ep, color_pars_vertex: tp, color_vertex: np, common: ip, defaultnormal_vertex: sp, displacementmap_pars_vertex: rp, displacementmap_vertex: ap, emissivemap_fragment: op, emissivemap_pars_fragment: lp, colorspace_fragment: cp, colorspace_pars_fragment: up, envmap_fragment: hp, envmap_common_pars_fragment: fp, envmap_pars_fragment: dp, envmap_pars_vertex: pp, envmap_physical_pars_fragment: bp, envmap_vertex: mp, fog_vertex: gp, fog_pars_vertex: _p, fog_fragment: vp, fog_pars_fragment: xp, gradientmap_pars_fragment: Sp, lightmap_pars_fragment: Mp, lights_lambert_fragment: Ep, lights_lambert_pars_fragment: yp, lights_pars_begin: Tp, lights_toon_fragment: Ap, lights_toon_pars_fragment: wp, lights_phong_fragment: Rp, lights_phong_pars_fragment: Cp, lights_physical_fragment: Pp, lights_physical_pars_fragment: Dp, lights_fragment_begin: Lp, lights_fragment_maps: Ip, lights_fragment_end: Up, lightprobes_pars_fragment: Np, logdepthbuf_fragment: Fp, logdepthbuf_pars_fragment: Op, logdepthbuf_pars_vertex: Bp, logdepthbuf_vertex: zp, map_fragment: Hp, map_pars_fragment: Gp, map_particle_fragment: kp, map_particle_pars_fragment: Vp, metalnessmap_fragment: Wp, metalnessmap_pars_fragment: Xp, morphinstance_vertex: qp, morphcolor_vertex: Yp, morphnormal_vertex: Zp, morphtarget_pars_vertex: Kp, morphtarget_vertex: Jp, normal_fragment_begin: $p, normal_fragment_maps: Qp, normal_pars_fragment: jp, normal_pars_vertex: em, normal_vertex: tm, normalmap_pars_fragment: nm, clearcoat_normal_fragment_begin: im, clearcoat_normal_fragment_maps: sm, clearcoat_pars_fragment: rm, iridescence_pars_fragment: am, opaque_fragment: om, packing: lm, premultiplied_alpha_fragment: cm, project_vertex: um, dithering_fragment: hm, dithering_pars_fragment: fm, roughnessmap_fragment: dm, roughnessmap_pars_fragment: pm, shadowmap_pars_fragment: mm, shadowmap_pars_vertex: gm, shadowmap_vertex: _m, shadowmask_pars_fragment: vm, skinbase_vertex: xm, skinning_pars_vertex: Sm, skinning_vertex: Mm, skinnormal_vertex: Em, specularmap_fragment: ym, specularmap_pars_fragment: Tm, tonemapping_fragment: bm, tonemapping_pars_fragment: Am, transmission_fragment: wm, transmission_pars_fragment: Rm, uv_pars_fragment: Cm, uv_pars_vertex: Pm, uv_vertex: Dm, worldpos_vertex: Lm, background_vert: Im, background_frag: Um, backgroundCube_vert: Nm, backgroundCube_frag: Fm, cube_vert: Om, cube_frag: Bm, depth_vert: zm, depth_frag: Hm, distance_vert: Gm, distance_frag: km, equirect_vert: Vm, equirect_frag: Wm, linedashed_vert: Xm, linedashed_frag: qm, meshbasic_vert: Ym, meshbasic_frag: Zm, meshlambert_vert: Km, meshlambert_frag: Jm, meshmatcap_vert: $m, meshmatcap_frag: Qm, meshnormal_vert: jm, meshnormal_frag: eg, meshphong_vert: tg, meshphong_frag: ng, meshphysical_vert: ig, meshphysical_frag: sg, meshtoon_vert: rg, meshtoon_frag: ag, points_vert: og, points_frag: lg, shadow_vert: cg, shadow_frag: ug, sprite_vert: hg, sprite_frag: fg }, fe = { common: { diffuse: { value: new He(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Fe() }, alphaMap: { value: null }, alphaMapTransform: { value: new Fe() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Fe() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Fe() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Fe() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Fe() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Fe() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Fe() }, normalScale: { value: new te(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Fe() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Fe() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Fe() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Fe() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new He(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, sunLights: { value: [], properties: { direction: {}, color: {} } }, sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, sunShadowMatrix: { value: [] }, sunShadowCascade: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: [] }, probesMin: { value: [] }, probesMax: { value: [] }, probesResolution: { value: [] } }, points: { diffuse: { value: new He(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Fe() }, alphaTest: { value: 0 }, uvTransform: { value: new Fe() } }, sprite: { diffuse: { value: new He(16777215) }, opacity: { value: 1 }, center: { value: new te(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Fe() }, alphaMap: { value: null }, alphaMapTransform: { value: new Fe() }, alphaTest: { value: 0 } } }, Zt = { basic: { uniforms: Wt([fe.common, fe.specularmap, fe.envmap, fe.aomap, fe.lightmap, fe.fog]), vertexShader: ze.meshbasic_vert, fragmentShader: ze.meshbasic_frag }, lambert: { uniforms: Wt([fe.common, fe.specularmap, fe.envmap, fe.aomap, fe.lightmap, fe.emissivemap, fe.bumpmap, fe.normalmap, fe.displacementmap, fe.fog, fe.lights, { emissive: { value: new He(0) }, envMapIntensity: { value: 1 } }]), vertexShader: ze.meshlambert_vert, fragmentShader: ze.meshlambert_frag }, phong: { uniforms: Wt([fe.common, fe.specularmap, fe.envmap, fe.aomap, fe.lightmap, fe.emissivemap, fe.bumpmap, fe.normalmap, fe.displacementmap, fe.fog, fe.lights, { emissive: { value: new He(0) }, specular: { value: new He(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: ze.meshphong_vert, fragmentShader: ze.meshphong_frag }, standard: { uniforms: Wt([fe.common, fe.envmap, fe.aomap, fe.lightmap, fe.emissivemap, fe.bumpmap, fe.normalmap, fe.displacementmap, fe.roughnessmap, fe.metalnessmap, fe.fog, fe.lights, { emissive: { value: new He(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: ze.meshphysical_vert, fragmentShader: ze.meshphysical_frag }, toon: { uniforms: Wt([fe.common, fe.aomap, fe.lightmap, fe.emissivemap, fe.bumpmap, fe.normalmap, fe.displacementmap, fe.gradientmap, fe.fog, fe.lights, { emissive: { value: new He(0) } }]), vertexShader: ze.meshtoon_vert, fragmentShader: ze.meshtoon_frag }, matcap: { uniforms: Wt([fe.common, fe.bumpmap, fe.normalmap, fe.displacementmap, fe.fog, { matcap: { value: null } }]), vertexShader: ze.meshmatcap_vert, fragmentShader: ze.meshmatcap_frag }, points: { uniforms: Wt([fe.points, fe.fog]), vertexShader: ze.points_vert, fragmentShader: ze.points_frag }, dashed: { uniforms: Wt([fe.common, fe.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: ze.linedashed_vert, fragmentShader: ze.linedashed_frag }, depth: { uniforms: Wt([fe.common, fe.displacementmap]), vertexShader: ze.depth_vert, fragmentShader: ze.depth_frag }, normal: { uniforms: Wt([fe.common, fe.bumpmap, fe.normalmap, fe.displacementmap, { opacity: { value: 1 } }]), vertexShader: ze.meshnormal_vert, fragmentShader: ze.meshnormal_frag }, sprite: { uniforms: Wt([fe.sprite, fe.fog]), vertexShader: ze.sprite_vert, fragmentShader: ze.sprite_frag }, background: { uniforms: { uvTransform: { value: new Fe() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: ze.background_vert, fragmentShader: ze.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Fe() } }, vertexShader: ze.backgroundCube_vert, fragmentShader: ze.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: ze.cube_vert, fragmentShader: ze.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: ze.equirect_vert, fragmentShader: ze.equirect_frag }, distance: { uniforms: Wt([fe.common, fe.displacementmap, { referencePosition: { value: new P() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: ze.distance_vert, fragmentShader: ze.distance_frag }, shadow: { uniforms: Wt([fe.lights, fe.fog, { color: { value: new He(0) }, opacity: { value: 1 } }]), vertexShader: ze.shadow_vert, fragmentShader: ze.shadow_frag } };
Zt.physical = { uniforms: Wt([Zt.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Fe() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Fe() }, clearcoatNormalScale: { value: new te(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Fe() }, diffuseRoughness: { value: 0 }, diffuseRoughnessMap: { value: null }, diffuseRoughnessMapTransform: { value: new Fe() }, dispersion: { value: 0 }, retroreflectivity: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Fe() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Fe() }, sheen: { value: 0 }, sheenColor: { value: new He(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Fe() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Fe() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Fe() }, transmissionSamplerSize: { value: new te() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Fe() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new He(0) }, specularColor: { value: new He(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Fe() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Fe() }, anisotropyVector: { value: new te() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Fe() } }]), vertexShader: ze.meshphysical_vert, fragmentShader: ze.meshphysical_frag };
const pr = { r: 0, b: 0, g: 0 }, dg = new Je(), Bu = new Fe();
Bu.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function pg(n, e, t, i, s, r) {
  const a = new He(0);
  let o = s === true ? 0 : 1, c, l, u = null, h = 0, f = null;
  function d(M) {
    let T = M.isScene === true ? M.background : null;
    if (T && T.isTexture) {
      const E = M.backgroundBlurriness > 0;
      T = e.get(T, E);
    }
    return T;
  }
  function g(M) {
    let T = false;
    const E = d(M);
    E === null ? p(a, o) : E && E.isColor && (p(E, 1), T = true);
    const w = n.xr.getEnvironmentBlendMode();
    w === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, r) : w === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, r), (n.autoClear || T) && (t.buffers.depth.setTest(true), t.buffers.depth.setMask(true), t.buffers.color.setMask(true), n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil));
  }
  function x(M, T) {
    const E = d(T);
    E && E.isCubeTexture ? (l === void 0 && (l = new ln(new Ds(1, 1, 1), new Dt({ name: "BackgroundCubeMaterial", uniforms: Ki(Zt.backgroundCube.uniforms), vertexShader: Zt.backgroundCube.vertexShader, fragmentShader: Zt.backgroundCube.fragmentShader, side: Ct, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(w, A, _) {
      this.matrixWorld.copyPosition(_.matrixWorld);
    }, Object.defineProperty(l.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), i.update(l)), l.material.uniforms.envMap.value = E, l.material.uniforms.backgroundBlurriness.value = T.backgroundBlurriness, l.material.uniforms.backgroundIntensity.value = T.backgroundIntensity, l.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(T.backgroundRotation)).transpose(), E.isRenderTargetTexture === false && l.material.uniforms.backgroundRotation.value.premultiply(Bu), l.material.toneMapped = Xe.getTransfer(E.colorSpace) !== it, (u !== E || h !== E.version || f !== n.toneMapping) && (l.material.needsUpdate = true, u = E, h = E.version, f = n.toneMapping), l.layers.enableAll(), M.unshift(l, l.geometry, l.material, 0, 0, null)) : E && E.isTexture && (c === void 0 && (c = new ln(new zr(2, 2), new Dt({ name: "BackgroundMaterial", uniforms: Ki(Zt.background.uniforms), vertexShader: Zt.background.vertexShader, fragmentShader: Zt.background.fragmentShader, side: ii, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), i.update(c)), c.material.uniforms.t2D.value = E, c.material.uniforms.backgroundIntensity.value = T.backgroundIntensity, c.material.toneMapped = Xe.getTransfer(E.colorSpace) !== it, E.matrixAutoUpdate === true && E.updateMatrix(), c.material.uniforms.uvTransform.value.copy(E.matrix), (u !== E || h !== E.version || f !== n.toneMapping) && (c.material.needsUpdate = true, u = E, h = E.version, f = n.toneMapping), c.layers.enableAll(), M.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(M, T) {
    M.getRGB(pr, Iu(n)), t.buffers.color.setClear(pr.r, pr.g, pr.b, T, r);
  }
  function m() {
    l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return { getClearColor: function() {
    return a;
  }, setClearColor: function(M, T = 1) {
    a.set(M), o = T, p(a, o);
  }, getClearAlpha: function() {
    return o;
  }, setClearAlpha: function(M) {
    o = M, p(a, o);
  }, render: g, addToRenderList: x, dispose: m };
}
function mg(n, e) {
  const t = n.getParameter(n.MAX_VERTEX_ATTRIBS), i = {}, s = f(null);
  let r = s, a = false;
  function o(I, F, G, C, W) {
    let k = false;
    const H = h(I, C, G, F);
    r !== H && (r = H, l(r.object)), k = d(I, C, G, W), k && g(I, C, G, W), W !== null && e.update(W, n.ELEMENT_ARRAY_BUFFER), (k || a) && (a = false, E(I, F, G, C), W !== null && n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, e.get(W).buffer));
  }
  function c() {
    return n.createVertexArray();
  }
  function l(I) {
    return n.bindVertexArray(I);
  }
  function u(I) {
    return n.deleteVertexArray(I);
  }
  function h(I, F, G, C) {
    const W = C.wireframe === true;
    let k = i[F.id];
    k === void 0 && (k = {}, i[F.id] = k);
    const H = I.isInstancedMesh === true ? I.id : 0;
    let ee = k[H];
    ee === void 0 && (ee = {}, k[H] = ee);
    let X = ee[G.id];
    X === void 0 && (X = {}, ee[G.id] = X);
    let Q = X[W];
    return Q === void 0 && (Q = f(c()), X[W] = Q), Q;
  }
  function f(I) {
    const F = [], G = [], C = [];
    for (let W = 0; W < t; W++) F[W] = 0, G[W] = 0, C[W] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: F, enabledAttributes: G, attributeDivisors: C, object: I, attributes: {}, index: null };
  }
  function d(I, F, G, C) {
    const W = r.attributes, k = F.attributes;
    let H = 0;
    const ee = G.getAttributes();
    for (const X in ee) if (ee[X].location >= 0) {
      const j = W[X];
      let Se = k[X];
      if (Se === void 0 && (X === "instanceMatrix" && I.instanceMatrix && (Se = I.instanceMatrix), X === "instanceColor" && I.instanceColor && (Se = I.instanceColor)), j === void 0 || j.attribute !== Se || Se && j.data !== Se.data) return true;
      H++;
    }
    return r.attributesNum !== H || r.index !== C;
  }
  function g(I, F, G, C) {
    const W = {}, k = F.attributes;
    let H = 0;
    const ee = G.getAttributes();
    for (const X in ee) if (ee[X].location >= 0) {
      let j = k[X];
      j === void 0 && (X === "instanceMatrix" && I.instanceMatrix && (j = I.instanceMatrix), X === "instanceColor" && I.instanceColor && (j = I.instanceColor));
      const Se = {};
      Se.attribute = j, j && j.data && (Se.data = j.data), W[X] = Se, H++;
    }
    r.attributes = W, r.attributesNum = H, r.index = C;
  }
  function x() {
    const I = r.newAttributes;
    for (let F = 0, G = I.length; F < G; F++) I[F] = 0;
  }
  function p(I) {
    m(I, 0);
  }
  function m(I, F) {
    const G = r.newAttributes, C = r.enabledAttributes, W = r.attributeDivisors;
    G[I] = 1, C[I] === 0 && (n.enableVertexAttribArray(I), C[I] = 1), W[I] !== F && (n.vertexAttribDivisor(I, F), W[I] = F);
  }
  function M() {
    const I = r.newAttributes, F = r.enabledAttributes;
    for (let G = 0, C = F.length; G < C; G++) F[G] !== I[G] && (n.disableVertexAttribArray(G), F[G] = 0);
  }
  function T(I, F, G, C, W, k, H) {
    H === true ? n.vertexAttribIPointer(I, F, G, W, k) : n.vertexAttribPointer(I, F, G, C, W, k);
  }
  function E(I, F, G, C) {
    x();
    const W = C.attributes, k = G.getAttributes(), H = F.defaultAttributeValues;
    for (const ee in k) {
      const X = k[ee];
      if (X.location >= 0) {
        let Q = W[ee];
        if (Q === void 0 && (ee === "instanceMatrix" && I.instanceMatrix && (Q = I.instanceMatrix), ee === "instanceColor" && I.instanceColor && (Q = I.instanceColor)), Q !== void 0) {
          const j = Q.normalized, Se = Q.itemSize, Le = e.get(Q);
          if (Le === void 0) continue;
          const Y = Le.buffer, pe = Le.type, ve = Le.bytesPerElement, Ae = pe === n.INT || pe === n.UNSIGNED_INT || Q.gpuType === bo;
          if (Q.isInterleavedBufferAttribute) {
            const me = Q.data, be = me.isInterleavedBuffer === true ? me.stride : me.itemSize, $e = Q.offset;
            if (me.isInstancedInterleavedBuffer || me.isInstancedBufferAttribute) {
              for (let Re = 0; Re < X.locationSize; Re++) m(X.location + Re, me.meshPerAttribute);
              I.isInstancedMesh !== true && C._maxInstanceCount === void 0 && (C._maxInstanceCount = me.meshPerAttribute * me.count);
            } else for (let Re = 0; Re < X.locationSize; Re++) p(X.location + Re);
            n.bindBuffer(n.ARRAY_BUFFER, Y);
            for (let Re = 0; Re < X.locationSize; Re++) T(X.location + Re, Se / X.locationSize, pe, j, be * ve, ($e + Se / X.locationSize * Re) * ve, Ae);
          } else {
            if (Q.isInstancedBufferAttribute) {
              for (let me = 0; me < X.locationSize; me++) m(X.location + me, Q.meshPerAttribute);
              I.isInstancedMesh !== true && C._maxInstanceCount === void 0 && (C._maxInstanceCount = Q.meshPerAttribute * Q.count);
            } else for (let me = 0; me < X.locationSize; me++) p(X.location + me);
            n.bindBuffer(n.ARRAY_BUFFER, Y);
            for (let me = 0; me < X.locationSize; me++) T(X.location + me, Se / X.locationSize, pe, j, Se * ve, Se / X.locationSize * me * ve, Ae);
          }
        } else if (H !== void 0) {
          const j = H[ee];
          if (j !== void 0) switch (j.length) {
            case 2:
              n.vertexAttrib2fv(X.location, j);
              break;
            case 3:
              n.vertexAttrib3fv(X.location, j);
              break;
            case 4:
              n.vertexAttrib4fv(X.location, j);
              break;
            default:
              n.vertexAttrib1fv(X.location, j);
          }
        }
      }
    }
    M();
  }
  function w() {
    N();
    for (const I in i) {
      const F = i[I];
      for (const G in F) {
        const C = F[G];
        for (const W in C) {
          const k = C[W];
          for (const H in k) u(k[H].object), delete k[H];
          delete C[W];
        }
      }
      delete i[I];
    }
  }
  function A(I) {
    if (i[I.id] === void 0) return;
    const F = i[I.id];
    for (const G in F) {
      const C = F[G];
      for (const W in C) {
        const k = C[W];
        for (const H in k) u(k[H].object), delete k[H];
        delete C[W];
      }
    }
    delete i[I.id];
  }
  function _(I) {
    for (const F in i) {
      const G = i[F];
      for (const C in G) {
        const W = G[C];
        if (W[I.id] === void 0) continue;
        const k = W[I.id];
        for (const H in k) u(k[H].object), delete k[H];
        delete W[I.id];
      }
    }
  }
  function y(I) {
    for (const F in i) {
      const G = i[F], C = I.isInstancedMesh === true ? I.id : 0, W = G[C];
      if (W !== void 0) {
        for (const k in W) {
          const H = W[k];
          for (const ee in H) u(H[ee].object), delete H[ee];
          delete W[k];
        }
        delete G[C], Object.keys(G).length === 0 && delete i[F];
      }
    }
  }
  function N() {
    D(), a = true, r !== s && (r = s, l(r.object));
  }
  function D() {
    s.geometry = null, s.program = null, s.wireframe = false;
  }
  return { setup: o, reset: N, resetDefaultState: D, dispose: w, releaseStatesOfGeometry: A, releaseStatesOfObject: y, releaseStatesOfProgram: _, initAttributes: x, enableAttribute: p, disableUnusedAttributes: M };
}
function gg(n, e, t) {
  let i;
  function s(c) {
    i = c;
  }
  function r(c, l) {
    n.drawArrays(i, c, l), t.update(l, i, 1);
  }
  function a(c, l, u) {
    u !== 0 && (n.drawArraysInstanced(i, c, l, u), t.update(l, i, u));
  }
  function o(c, l, u) {
    if (u === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, c, 0, l, 0, u);
    let f = 0;
    for (let d = 0; d < u; d++) f += l[d];
    t.update(f, i, 1);
  }
  this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o;
}
function _g(n, e, t, i) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === true) {
      const _ = e.get("EXT_texture_filter_anisotropic");
      s = n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(_) {
    return !(_ !== Tn && i.convert(_) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(_) {
    const y = _ === wn && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(_ !== ut && _ !== on && !y && i.convert(_) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function c(_) {
    if (_ === "highp") {
      if (n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.HIGH_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.HIGH_FLOAT).precision > 0) return "highp";
      _ = "mediump";
    }
    return _ === "mediump" && n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.MEDIUM_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = t.precision !== void 0 ? t.precision : "highp";
  const u = c(l);
  u !== l && (De("WebGLRenderer:", l, "not supported, using", u, "instead."), l = u);
  const h = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), f = t.logarithmicDepthBuffer === true && h === false;
  t.reversedDepthBuffer === true && h === false && De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), t.logarithmicDepthBuffer === true && h === true && De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
  const d = n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS), g = n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS), x = n.getParameter(n.MAX_TEXTURE_SIZE), p = n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE), m = n.getParameter(n.MAX_VERTEX_ATTRIBS), M = n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS), T = n.getParameter(n.MAX_VARYING_VECTORS), E = n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS), w = n.getParameter(n.MAX_SAMPLES), A = n.getParameter(n.SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: c, textureFormatReadable: a, textureTypeReadable: o, precision: l, logarithmicDepthBuffer: f, reversedDepthBuffer: h, maxTextures: d, maxVertexTextures: g, maxTextureSize: x, maxCubemapSize: p, maxAttributes: m, maxVertexUniforms: M, maxVaryings: T, maxFragmentUniforms: E, maxSamples: w, samples: A };
}
function vg(n) {
  const e = this;
  let t = null, i = 0, s = false, r = false;
  const a = new Bn(), o = new Fe(), c = { value: null, needsUpdate: false };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(h, f) {
    const d = h.length !== 0 || f || i !== 0 || s;
    return s = f, i = h.length, d;
  }, this.beginShadows = function() {
    r = true, u(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(h, f) {
    t = u(h, f, 0);
  }, this.setState = function(h, f, d) {
    const g = h.clippingPlanes, x = h.clipIntersection, p = h.clipShadows, m = n.get(h);
    if (!s || g === null || g.length === 0 || r && !p) r ? u(null) : l();
    else {
      const M = r ? 0 : i, T = M * 4;
      let E = m.clippingState || null;
      c.value = E, E = u(g, f, T, d);
      for (let w = 0; w !== T; ++w) E[w] = t[w];
      m.clippingState = E, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += M;
    }
  };
  function l() {
    c.value !== t && (c.value = t, c.needsUpdate = i > 0), e.numPlanes = i, e.numIntersection = 0;
  }
  function u(h, f, d, g) {
    const x = h !== null ? h.length : 0;
    let p = null;
    if (x !== 0) {
      if (p = c.value, g !== true || p === null) {
        const m = d + x * 4, M = f.matrixWorldInverse;
        o.getNormalMatrix(M), (p === null || p.length < m) && (p = new Float32Array(m));
        for (let T = 0, E = d; T !== x; ++T, E += 4) a.copy(h[T]).applyMatrix4(M, o), a.normal.toArray(p, E), p[E + 3] = a.constant;
      }
      c.value = p, c.needsUpdate = true;
    }
    return e.numPlanes = x, e.numIntersection = 0, p;
  }
}
class Wo extends gt {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = true;
    const i = { width: e, height: e, depth: 1 }, s = [i, i, i, i, i, i];
    this.texture = new gu(s), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const i = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, s = new Ds(5, 5, 5), r = new Dt({ name: "CubemapFromEquirect", uniforms: Ki(i.uniforms), vertexShader: i.vertexShader, fragmentShader: i.fragmentShader, side: Ct, blending: Xt });
    r.uniforms.tEquirect.value = t;
    const a = new ln(s, r), o = t.minFilter;
    return t.minFilter === ti && (t.minFilter = Pt), new So(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(e, t = true, i = true, s = true) {
    const r = e.getRenderTarget();
    for (let a = 0; a < 6; a++) e.setRenderTarget(this, a), e.clear(t, i, s);
    e.setRenderTarget(r);
  }
}
const sc = 256, xg = 3, Sg = 20, zu = 256, Hu = 16, Mg = 3, Eg = new P(), yg = new He();
class Or {
  constructor(e) {
    this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeCamera = new So(1, 10, null), this._boxMesh = new ln(new Ds(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
  }
  fromScene(e, t = 0, i = 0.1, s = 100, r = {}) {
    const { size: a = 256, position: o = Eg } = r, c = this._renderer;
    this._setSize(a);
    const l = this._allocateTarget(), u = this._getSourceTarget(true);
    t > 0 && (u.texture.mipmapsAutoUpdate = false);
    const h = c.autoClear, f = c.autoClearColor, d = c.autoClearDepth, g = c.autoClearStencil, x = e.background;
    c.autoClear = true, c.autoClearColor = true, c.autoClearDepth = true, c.autoClearStencil = true, x === null && (e.background = c.getClearColor(yg));
    const p = new So(i, s, u);
    return p.position.copy(o), p.update(c, e), c.autoClear = h, c.autoClearColor = f, c.autoClearDepth = d, c.autoClearStencil = g, e.background = x, t > 0 && (u.texture.mipmapsAutoUpdate = true, this._blur(l, t)), this._applyPMREM(l), l;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = oc(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = ac(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._boxMesh.geometry.dispose();
  }
  static lodToRoughness(e, t) {
    return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
  }
  _setSize(e) {
    this._cubeSize = Math.max(sc, ou(e));
  }
  _fromTexture(e, t) {
    e.mapping === qi || e.mapping === Ms ? this._setSize(e.image.length === 0 ? sc : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
    const i = t || this._allocateTarget();
    return this._textureToCubemap(e), this._applyPMREM(i), i;
  }
  _allocateTarget() {
    const e = this._cubeSize, t = rc(e, false, false), i = Math.log2(e) - xg;
    for (let s = 0; s <= i; s++) t.texture.mipmaps.push({ width: e >> s, height: e >> s });
    return t.texture.name = "PMREM", t.texture.isPMREMTexture = true, t;
  }
  _getSourceTarget(e = false) {
    const t = this._cubeSize, i = this._sourceTarget;
    return (i === null || i.width !== t || e && i.depthBuffer === false) && (i !== null && i.dispose(), this._sourceTarget = rc(t, true, e)), this._sourceTarget;
  }
  _compileMaterial(e) {
    this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
  }
  _renderCube(e, t, i) {
    const s = this._boxMesh, r = this._cubeCamera;
    s.material = i, r.renderTarget = e, r.activeMipmapLevel = t;
    const a = e.width >> t;
    e.viewport.set(0, 0, a, a), r.update(this._renderer, s), e.viewport.set(0, 0, e.width, e.height);
  }
  _textureToCubemap(e) {
    let t;
    e.mapping === qi || e.mapping === Ms ? (this._cubemapMaterial === null && (this._cubemapMaterial = oc()), t = this._cubemapMaterial, t.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = ac()), t = this._equirectMaterial), t.uniforms.envMap.value = e, this._renderCube(this._getSourceTarget(), 0, t);
  }
  _applyPMREM(e) {
    this._ggxMaterial === null && (this._ggxMaterial = Tg(), this._integrationMaterial = bg());
    const t = this._cubeSize, i = e.texture.mipmaps.length - 1, s = this._ggxMaterial.uniforms;
    s.envMap.value = this._sourceTarget.texture;
    const r = this._integrationMaterial.uniforms;
    r.envMap.value = this._sourceTarget.texture, r.sourceLod.value = Math.log2(t / Hu);
    for (let a = 0; a <= i; a++) {
      const o = Or.lodToRoughness(a, i);
      if (a > i - Mg) r.roughness.value = o, this._renderCube(e, a, this._integrationMaterial);
      else {
        const c = o > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (zu * Math.pow(o, 4))) + 0.5 : 0;
        s.roughness.value = o, s.lodBias.value = c, this._renderCube(e, a, this._ggxMaterial);
      }
    }
  }
  _blur(e, t) {
    this._blurMaterial === null && (this._blurMaterial = Ag());
    const i = this._blurMaterial, s = i.uniforms, r = this._sourceTarget;
    s.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, s.envMap.value = r.texture, this._renderCube(e, 0, i), s.envMap.value = e.texture, this._renderCube(r, 0, i);
  }
}
function rc(n, e, t) {
  return new Wo(n, { minFilter: ti, generateMipmaps: e, type: wn, colorSpace: Yi, depthBuffer: t });
}
function Is(n, e, t) {
  return new Dt({ name: n, uniforms: e, vertexShader: ze.cube_vert, fragmentShader: t, side: Ct, blending: Xt, depthTest: false, depthWrite: false });
}
function Tg() {
  return Is("PMREMGGXConvolution", { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } }, `

		#define GGX_SAMPLES ${zu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function bg() {
  return Is("PMREMGGXIntegration", { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: Hu } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Ag() {
  return Is("PMREMSphericalGaussianBlur", { envMap: { value: null }, sigma: { value: 0 } }, `

		#define SAMPLES ${Sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
}
function ac() {
  return Is("PMREMEquirectangularToCubemap", { envMap: { value: null } }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
}
function oc() {
  return Is("PMREMCubemapToCubemap", { envMap: { value: null }, flipEnvMap: { value: -1 } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`);
}
function wg(n) {
  let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), i = null;
  function s(f, d = false) {
    return f == null ? null : d ? a(f) : r(f);
  }
  function r(f) {
    if (f && f.isTexture) {
      const d = f.mapping;
      if (d === Xr || d === qr) if (e.has(f)) {
        const g = e.get(f).texture;
        return o(g, f.mapping);
      } else {
        const g = f.image;
        if (g && g.height > 0) {
          const x = new Wo(g.height);
          return x.fromEquirectangularTexture(n, f), e.set(f, x), f.addEventListener("dispose", l), o(x.texture, f.mapping);
        } else return null;
      }
    }
    return f;
  }
  function a(f) {
    if (f && f.isTexture && f.isPMREMTexture !== true) {
      const d = f.mapping, g = d === Xr || d === qr, x = d === qi || d === Ms;
      if (g || x) {
        let p = t.get(f);
        const m = p !== void 0 ? p.texture.pmremVersion : 0;
        if (f.isRenderTargetTexture && f.pmremVersion !== m) return i === null && (i = new Or(n)), p = g ? i.fromEquirectangular(f, p) : i.fromCubemap(f, p), p.texture.pmremVersion = f.pmremVersion, t.set(f, p), p.texture;
        if (p !== void 0) return p.texture;
        {
          const M = f.image;
          return g && M && M.height > 0 || x && M && c(M) ? (i === null && (i = new Or(n)), p = g ? i.fromEquirectangular(f) : i.fromCubemap(f), p.texture.pmremVersion = f.pmremVersion, t.set(f, p), f.addEventListener("dispose", u), p.texture) : null;
        }
      }
    }
    return f;
  }
  function o(f, d) {
    return d === Xr ? f.mapping = qi : d === qr && (f.mapping = Ms), f;
  }
  function c(f) {
    let d = 0;
    const g = 6;
    for (let x = 0; x < g; x++) f[x] !== void 0 && d++;
    return d === g;
  }
  function l(f) {
    const d = f.target;
    d.removeEventListener("dispose", l);
    const g = e.get(d);
    g !== void 0 && (e.delete(d), g.dispose());
  }
  function u(f) {
    const d = f.target;
    d.removeEventListener("dispose", u);
    const g = t.get(d);
    g !== void 0 && (t.delete(d), g.dispose());
  }
  function h() {
    e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), i !== null && (i.dispose(), i = null);
  }
  return { get: s, dispose: h };
}
function Rg(n) {
  const e = {};
  function t(i) {
    if (e[i] !== void 0) return e[i];
    const s = n.getExtension(i);
    return e[i] = s, s;
  }
  return { has: function(i) {
    return t(i) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
  }, get: function(i) {
    const s = t(i);
    return s === null && Ar("WebGLRenderer: " + i + " extension not supported."), s;
  } };
}
function Cg(n, e, t, i) {
  const s = {}, r = /* @__PURE__ */ new WeakMap(), a = new FinalizationRegistry((g) => delete s[g]);
  function o(g) {
    c(g.target);
  }
  function c(g) {
    g.index !== null && e.remove(g.index);
    for (const p in g.attributes) e.remove(g.attributes[p]);
    g.removeEventListener("dispose", o), delete s[g.id], a.unregister(g);
    const x = r.get(g);
    x && (e.remove(x), r.delete(g)), i.releaseStatesOfGeometry(g), g.isInstancedBufferGeometry === true && delete g._maxInstanceCount, t.memory.geometries--;
  }
  function l(g, x) {
    return s[x.id] !== void 0 || (x.addEventListener("dispose", o), s[x.id] = new WeakRef(x), a.register(x, x.id, x), t.memory.geometries++), x;
  }
  function u(g) {
    const x = g.attributes;
    for (const p in x) e.update(x[p], n.ARRAY_BUFFER);
  }
  function h(g) {
    const x = g.index, p = g.attributes.position;
    let m = 0;
    if (p === void 0) return;
    const M = x !== null ? x.array.length : p.array.length / 3 - 1, T = p.count >= 65535 ? fu : hu, E = new T(Math.ceil(M / 3) * 6, 1), w = E.array;
    if (x !== null) {
      const _ = x.array;
      m = x.version;
      for (let y = 0, N = 0; y < M; y += 3) {
        const D = _[y + 0], I = _[y + 1], F = _[y + 2];
        w[N++] = D, w[N++] = I, w[N++] = I, w[N++] = F, w[N++] = F, w[N++] = D;
      }
    } else {
      m = p.version;
      for (let _ = 0, y = 0; _ < M; _ += 3) {
        const N = _ + 0, D = _ + 1, I = _ + 2;
        w[y++] = N, w[y++] = D, w[y++] = D, w[y++] = I, w[y++] = I, w[y++] = N;
      }
    }
    E.version = m;
    const A = r.get(g);
    A && e.remove(A), r.set(g, E);
  }
  function f(g) {
    const x = r.get(g);
    if (x) {
      const p = g.index;
      p !== null && x.version < p.version && h(g);
    } else h(g);
    return r.get(g);
  }
  function d() {
    for (const g in s) {
      const x = s[g].deref();
      x !== void 0 && c(x);
    }
  }
  return { get: l, update: u, getWireframeAttribute: f, dispose: d };
}
function Pg(n, e, t) {
  let i;
  function s(h) {
    i = h;
  }
  let r, a;
  function o(h) {
    r = h.type, a = h.bytesPerElement;
  }
  function c(h, f) {
    n.drawElements(i, f, r, h * a), t.update(f, i, 1);
  }
  function l(h, f, d) {
    d !== 0 && (n.drawElementsInstanced(i, f, r, h * a, d), t.update(f, i, d));
  }
  function u(h, f, d) {
    if (d === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, f, 0, r, h, 0, d);
    let x = 0;
    for (let p = 0; p < d; p++) x += f[p];
    t.update(x, i, 1);
  }
  this.setMode = s, this.setIndex = o, this.render = c, this.renderInstances = l, this.renderMultiDraw = u;
}
function Dg(n) {
  const e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function i(r, a, o) {
    switch (t.calls++, a) {
      case n.TRIANGLES:
        t.triangles += o * (r / 3);
        break;
      case n.LINES:
        t.lines += o * (r / 2);
        break;
      case n.LINE_STRIP:
        t.lines += o * (r - 1);
        break;
      case n.LINE_LOOP:
        t.lines += o * r;
        break;
      case n.POINTS:
        t.points += o * r;
        break;
      default:
        Ke("WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: true, reset: s, update: i };
}
function Lg(n, e, t) {
  const i = /* @__PURE__ */ new WeakMap(), s = new st();
  function r(a, o, c) {
    const l = a.morphTargetInfluences, u = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, h = u !== void 0 ? u.length : 0;
    let f = i.get(o);
    if (f === void 0 || f.count !== h) {
      let N = function() {
        _.dispose(), i.delete(o), o.removeEventListener("dispose", N);
      };
      f !== void 0 && f.texture.dispose();
      const d = o.morphAttributes.position !== void 0, g = o.morphAttributes.normal !== void 0, x = o.morphAttributes.color !== void 0, p = o.morphAttributes.position || [], m = o.morphAttributes.normal || [], M = o.morphAttributes.color || [];
      let T = 0;
      d === true && (T = 1), g === true && (T = 2), x === true && (T = 3);
      let E = o.attributes.position.count * T, w = 1;
      E > e.maxTextureSize && (w = Math.ceil(E / e.maxTextureSize), E = e.maxTextureSize);
      const A = new Float32Array(E * w * 4 * h), _ = new cu(A, E, w, h);
      _.type = on, _.needsUpdate = true;
      const y = T * 4;
      for (let D = 0; D < h; D++) {
        const I = p[D], F = m[D], G = M[D], C = E * w * 4 * D;
        for (let W = 0; W < I.count; W++) {
          const k = W * y;
          d === true && (s.fromBufferAttribute(I, W), A[C + k + 0] = s.x, A[C + k + 1] = s.y, A[C + k + 2] = s.z, A[C + k + 3] = 0), g === true && (s.fromBufferAttribute(F, W), A[C + k + 4] = s.x, A[C + k + 5] = s.y, A[C + k + 6] = s.z, A[C + k + 7] = 0), x === true && (s.fromBufferAttribute(G, W), A[C + k + 8] = s.x, A[C + k + 9] = s.y, A[C + k + 10] = s.z, A[C + k + 11] = G.itemSize === 4 ? s.w : 1);
        }
      }
      f = { count: h, texture: _, size: new te(E, w) }, i.set(o, f), o.addEventListener("dispose", N);
    }
    if (a.isInstancedMesh === true && a.morphTexture !== null) c.getUniforms().setValue(n, "morphTexture", a.morphTexture, t);
    else {
      let d = 0;
      for (let x = 0; x < l.length; x++) d += l[x];
      const g = o.morphTargetsRelative ? 1 : 1 - d;
      c.getUniforms().setValue(n, "morphTargetBaseInfluence", g), c.getUniforms().setValue(n, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(n, "morphTargetsTexture", f.texture, t), c.getUniforms().setValue(n, "morphTargetsTextureSize", f.size);
  }
  return { update: r };
}
function Ig(n, e, t, i, s) {
  let r = /* @__PURE__ */ new WeakMap();
  function a(l) {
    const u = s.render.frame, h = l.geometry, f = e.get(l, h);
    if (r.get(f) !== u && (e.update(f), r.set(f, u)), l.isInstancedMesh && (l.hasEventListener("dispose", c) === false && l.addEventListener("dispose", c), r.get(l) !== u && (t.update(l.instanceMatrix, n.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, n.ARRAY_BUFFER), r.set(l, u))), l.isSkinnedMesh) {
      const d = l.skeleton;
      r.get(d) !== u && (d.update(), r.set(d, u));
    }
    return f;
  }
  function o() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function c(l) {
    const u = l.target;
    u.removeEventListener("dispose", c), i.releaseStatesOfObject(u), t.remove(u.instanceMatrix), u.instanceColor !== null && t.remove(u.instanceColor);
  }
  return { update: a, dispose: o };
}
const Ug = { [kc]: "LINEAR_TONE_MAPPING", [Vc]: "REINHARD_TONE_MAPPING", [Wc]: "CINEON_TONE_MAPPING", [Xc]: "ACES_FILMIC_TONE_MAPPING", [Yc]: "AGX_TONE_MAPPING", [Zc]: "NEUTRAL_TONE_MAPPING", [qc]: "CUSTOM_TONE_MAPPING" };
function Ng(n, e, t, i, s, r) {
  const a = new gt(e, t, { type: n, depthBuffer: s, stencilBuffer: r, samples: i ? 4 : 0, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, resolveDepthBuffer: false, resolveStencilBuffer: false });
  let o = null, c = null, l = null;
  const u = new vt();
  u.setAttribute("position", new Ye([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), u.setAttribute("uv", new Ye([0, 2, 0, 0, 2, 0], 2));
  const h = new md({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: false, depthWrite: false }), f = new ln(u, h), d = new Vo(-1, 1, 1, -1, 0, 1);
  let g = null, x = null, p = false, m, M = null, T = [], E = false;
  this.setSize = function(w, A) {
    a.setSize(w, A), o !== null && o.setSize(w, A), c !== null && c.setSize(w, A);
    for (let _ = 0; _ < T.length; _++) {
      const y = T[_];
      y.setSize && y.setSize(w, A);
    }
  }, this.setEffects = function(w) {
    T = w, E = T.length > 0 && T[0].isRenderPass === true;
    const A = a.width, _ = a.height;
    T.length > 0 && o === null && (o = new gt(A, _, { type: wn, depthBuffer: false, stencilBuffer: false }), c = new gt(A, _, { type: wn, depthBuffer: false, stencilBuffer: false }));
    const y = s === true && T.some((N) => N.needsDepthTexture === true);
    y !== (a.depthTexture !== null) && (y === true && l === null && (l = new Vn(A, _), r === true && (l.format = Hn, l.type = mi)), a.dispose(), a.depthTexture = y ? l : null, a.resolveDepthBuffer = y, a.storeMultisampledDepthBuffer = y);
    for (let N = 0; N < T.length; N++) {
      const D = T[N];
      D.setSize && D.setSize(A, _), y && D.needsDepthTexture === true && D.setDepthTexture && D.setDepthTexture(l);
    }
  }, this.begin = function(w, A) {
    if (p || w.toneMapping === Gn && T.length === 0) return false;
    if (M = A, A !== null) {
      const _ = A.width, y = A.height;
      (a.width !== _ || a.height !== y) && this.setSize(_, y);
    }
    return E === false && w.setRenderTarget(a), m = w.toneMapping, w.toneMapping = Gn, true;
  }, this.hasRenderPass = function() {
    return E;
  }, this.end = function(w, A) {
    w.toneMapping = m, p = true;
    let _ = a, y = o;
    for (let N = 0; N < T.length; N++) {
      const D = T[N];
      D.enabled !== false && (D.render(w, y, _, A), D.needsSwap !== false && (_ = y, y = y === o ? c : o));
    }
    if (g !== w.outputColorSpace || x !== w.toneMapping) {
      g = w.outputColorSpace, x = w.toneMapping, h.defines = {}, Xe.getTransfer(g) === it && (h.defines.SRGB_TRANSFER = "");
      const N = Ug[x];
      N && (h.defines[N] = ""), h.needsUpdate = true;
    }
    h.uniforms.tDiffuse.value = _.texture, w.setRenderTarget(M), w.render(f, d), M = null, p = false;
  }, this.isCompositing = function() {
    return p;
  }, this.dispose = function() {
    a.dispose(), o !== null && o.dispose(), c !== null && c.dispose(), u.dispose(), h.dispose();
  };
}
const Gu = new Et(), ku = new Vn(1, 1), Vu = new _u(1), Wu = new cu(), Xu = new uf(), qu = new gu(), lc = [], cc = [], uc = new Float32Array(16), hc = new Float32Array(9), fc = new Float32Array(4);
function Ji(n, e, t) {
  const i = n[0];
  if (i <= 0 || i > 0) return n;
  const s = e * t;
  let r = lc[s];
  if (r === void 0 && (r = new Float32Array(s), lc[s] = r), e !== 0) {
    i.toArray(r, 0);
    for (let a = 1, o = 0; a !== e; ++a) o += t, n[a].toArray(r, o);
  }
  return r;
}
function yt(n, e) {
  if (n.length !== e.length) return false;
  for (let t = 0, i = n.length; t < i; t++) if (n[t] !== e[t]) return false;
  return true;
}
function Tt(n, e) {
  for (let t = 0, i = e.length; t < i; t++) n[t] = e[t];
}
function Hr(n, e) {
  let t = cc[e];
  t === void 0 && (t = new Int32Array(e), cc[e] = t);
  for (let i = 0; i !== e; ++i) t[i] = n.allocateTextureUnit();
  return t;
}
function Fg(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1f(this.addr, e), t[0] = e);
}
function Og(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (yt(t, e)) return;
    n.uniform2fv(this.addr, e), Tt(t, e);
  }
}
function Bg(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (n.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (yt(t, e)) return;
    n.uniform3fv(this.addr, e), Tt(t, e);
  }
}
function zg(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (yt(t, e)) return;
    n.uniform4fv(this.addr, e), Tt(t, e);
  }
}
function Hg(n, e) {
  const t = this.cache, i = e.elements;
  if (i === void 0) {
    if (yt(t, e)) return;
    n.uniformMatrix2fv(this.addr, false, e), Tt(t, e);
  } else {
    if (yt(t, i)) return;
    fc.set(i), n.uniformMatrix2fv(this.addr, false, fc), Tt(t, i);
  }
}
function Gg(n, e) {
  const t = this.cache, i = e.elements;
  if (i === void 0) {
    if (yt(t, e)) return;
    n.uniformMatrix3fv(this.addr, false, e), Tt(t, e);
  } else {
    if (yt(t, i)) return;
    hc.set(i), n.uniformMatrix3fv(this.addr, false, hc), Tt(t, i);
  }
}
function kg(n, e) {
  const t = this.cache, i = e.elements;
  if (i === void 0) {
    if (yt(t, e)) return;
    n.uniformMatrix4fv(this.addr, false, e), Tt(t, e);
  } else {
    if (yt(t, i)) return;
    uc.set(i), n.uniformMatrix4fv(this.addr, false, uc), Tt(t, i);
  }
}
function Vg(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1i(this.addr, e), t[0] = e);
}
function Wg(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (yt(t, e)) return;
    n.uniform2iv(this.addr, e), Tt(t, e);
  }
}
function Xg(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (yt(t, e)) return;
    n.uniform3iv(this.addr, e), Tt(t, e);
  }
}
function qg(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (yt(t, e)) return;
    n.uniform4iv(this.addr, e), Tt(t, e);
  }
}
function Yg(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1ui(this.addr, e), t[0] = e);
}
function Zg(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (yt(t, e)) return;
    n.uniform2uiv(this.addr, e), Tt(t, e);
  }
}
function Kg(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (yt(t, e)) return;
    n.uniform3uiv(this.addr, e), Tt(t, e);
  }
}
function Jg(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (yt(t, e)) return;
    n.uniform4uiv(this.addr, e), Tt(t, e);
  }
}
function Gr(n) {
  return n.version === 0 && (n.compareFunction = su, n.needsUpdate = true), n;
}
function $g(n, e, t) {
  const i = this.cache, s = t.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s);
  let r;
  this.type === n.SAMPLER_2D_SHADOW ? r = Gr(ku) : r = Gu, t.setTexture2D(e || r, s);
}
function Qg(n, e, t) {
  const i = this.cache, s = t.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s), t.setTexture3D(e || Xu, s);
}
function jg(n, e, t) {
  const i = this.cache, s = t.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s);
  let r;
  this.type === n.SAMPLER_CUBE_SHADOW ? r = Gr(Vu) : r = qu, t.setTextureCube(e || r, s);
}
function e0(n, e, t) {
  const i = this.cache, s = t.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), i[0] = s), t.setTexture2DArray(e || Wu, s);
}
function t0(n) {
  switch (n) {
    case 5126:
      return Fg;
    case 35664:
      return Og;
    case 35665:
      return Bg;
    case 35666:
      return zg;
    case 35674:
      return Hg;
    case 35675:
      return Gg;
    case 35676:
      return kg;
    case 5124:
    case 35670:
      return Vg;
    case 35667:
    case 35671:
      return Wg;
    case 35668:
    case 35672:
      return Xg;
    case 35669:
    case 35673:
      return qg;
    case 5125:
      return Yg;
    case 36294:
      return Zg;
    case 36295:
      return Kg;
    case 36296:
      return Jg;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return $g;
    case 35679:
    case 36299:
    case 36307:
      return Qg;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return jg;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return e0;
  }
}
function n0(n, e) {
  n.uniform1fv(this.addr, e);
}
function i0(n, e) {
  const t = Ji(e, this.size, 2);
  n.uniform2fv(this.addr, t);
}
function s0(n, e) {
  const t = Ji(e, this.size, 3);
  n.uniform3fv(this.addr, t);
}
function r0(n, e) {
  const t = Ji(e, this.size, 4);
  n.uniform4fv(this.addr, t);
}
function a0(n, e) {
  const t = Ji(e, this.size, 4);
  n.uniformMatrix2fv(this.addr, false, t);
}
function o0(n, e) {
  const t = Ji(e, this.size, 9);
  n.uniformMatrix3fv(this.addr, false, t);
}
function l0(n, e) {
  const t = Ji(e, this.size, 16);
  n.uniformMatrix4fv(this.addr, false, t);
}
function c0(n, e) {
  n.uniform1iv(this.addr, e);
}
function u0(n, e) {
  n.uniform2iv(this.addr, e);
}
function h0(n, e) {
  n.uniform3iv(this.addr, e);
}
function f0(n, e) {
  n.uniform4iv(this.addr, e);
}
function d0(n, e) {
  n.uniform1uiv(this.addr, e);
}
function p0(n, e) {
  n.uniform2uiv(this.addr, e);
}
function m0(n, e) {
  n.uniform3uiv(this.addr, e);
}
function g0(n, e) {
  n.uniform4uiv(this.addr, e);
}
function _0(n, e, t) {
  const i = this.cache, s = e.length, r = Hr(t, s);
  yt(i, r) || (n.uniform1iv(this.addr, r), Tt(i, r));
  let a;
  this.type === n.SAMPLER_2D_SHADOW ? a = Gr(ku) : a = Gu;
  for (let o = 0; o !== s; ++o) t.setTexture2D(e[o] || a, r[o]);
}
function v0(n, e, t) {
  const i = this.cache, s = e.length, r = Hr(t, s);
  yt(i, r) || (n.uniform1iv(this.addr, r), Tt(i, r));
  for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || Xu, r[a]);
}
function x0(n, e, t) {
  const i = this.cache, s = e.length, r = Hr(t, s);
  yt(i, r) || (n.uniform1iv(this.addr, r), Tt(i, r));
  let a;
  this.type === n.SAMPLER_CUBE_SHADOW ? a = Gr(Vu) : a = qu;
  for (let o = 0; o !== s; ++o) t.setTextureCube(e[o] || a, r[o]);
}
function S0(n, e, t) {
  const i = this.cache, s = e.length, r = Hr(t, s);
  yt(i, r) || (n.uniform1iv(this.addr, r), Tt(i, r));
  for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || Wu, r[a]);
}
function M0(n) {
  switch (n) {
    case 5126:
      return n0;
    case 35664:
      return i0;
    case 35665:
      return s0;
    case 35666:
      return r0;
    case 35674:
      return a0;
    case 35675:
      return o0;
    case 35676:
      return l0;
    case 5124:
    case 35670:
      return c0;
    case 35667:
    case 35671:
      return u0;
    case 35668:
    case 35672:
      return h0;
    case 35669:
    case 35673:
      return f0;
    case 5125:
      return d0;
    case 36294:
      return p0;
    case 36295:
      return m0;
    case 36296:
      return g0;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return _0;
    case 35679:
    case 36299:
    case 36307:
      return v0;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return x0;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return S0;
  }
}
class E0 {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.setValue = t0(t.type);
  }
}
class y0 {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = M0(t.type);
  }
}
class T0 {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, i) {
    const s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      const o = s[r];
      o.setValue(e, t[o.id], i);
    }
  }
}
const Ea = /(\w+)(\])?(\[|\.)?/g;
function dc(n, e) {
  n.seq.push(e), n.map[e.id] = e;
}
function b0(n, e, t) {
  const i = n.name, s = i.length;
  for (Ea.lastIndex = 0; ; ) {
    const r = Ea.exec(i), a = Ea.lastIndex;
    let o = r[1];
    const c = r[2] === "]", l = r[3];
    if (c && (o = o | 0), l === void 0 || l === "[" && a + 2 === s) {
      dc(t, l === void 0 ? new E0(o, n, e) : new y0(o, n, e));
      break;
    } else {
      let h = t.map[o];
      h === void 0 && (h = new T0(o), dc(t, h)), t = h;
    }
  }
}
class wr {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const i = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let a = 0; a < i; ++a) {
      const o = e.getActiveUniform(t, a), c = e.getUniformLocation(t, o.name);
      b0(o, c, this);
    }
    const s = [], r = [];
    for (const a of this.seq) a.type === e.SAMPLER_2D_SHADOW || a.type === e.SAMPLER_CUBE_SHADOW || a.type === e.SAMPLER_2D_ARRAY_SHADOW ? s.push(a) : r.push(a);
    s.length > 0 && (this.seq = s.concat(r));
  }
  setValue(e, t, i, s) {
    const r = this.map[t];
    r !== void 0 && r.setValue(e, i, s);
  }
  setOptional(e, t, i) {
    const s = t[i];
    s !== void 0 && this.setValue(e, i, s);
  }
  static upload(e, t, i, s) {
    for (let r = 0, a = t.length; r !== a; ++r) {
      const o = t[r], c = i[o.id];
      c.needsUpdate !== false && o.setValue(e, c.value, s);
    }
  }
  static seqWithValue(e, t) {
    const i = [];
    for (let s = 0, r = e.length; s !== r; ++s) {
      const a = e[s];
      a.id in t && i.push(a);
    }
    return i;
  }
}
function pc(n, e, t) {
  const i = n.createShader(e);
  return n.shaderSource(i, t), n.compileShader(i), i;
}
const A0 = 37297;
let w0 = 0;
function R0(n, e) {
  const t = n.split(`
`), i = [], s = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
  for (let a = s; a < r; a++) {
    const o = a + 1;
    i.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return i.join(`
`);
}
const mc = new Fe();
function C0(n) {
  Xe._getMatrix(mc, Xe.workingColorSpace, n);
  const e = `mat3( ${mc.elements.map((t) => t.toFixed(4))} )`;
  switch (Xe.getTransfer(n)) {
    case Ir:
      return [e, "LinearTransferOETF"];
    case it:
      return [e, "sRGBTransferOETF"];
    default:
      return De("WebGLProgram: Unsupported color space: ", n), [e, "LinearTransferOETF"];
  }
}
function gc(n, e, t) {
  const i = n.getShaderParameter(e, n.COMPILE_STATUS), r = (n.getShaderInfoLog(e) || "").trim();
  if (i && r === "") return "";
  const a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    const o = parseInt(a[1]);
    return t.toUpperCase() + `

` + r + `

` + R0(n.getShaderSource(e), o);
  } else return r;
}
function P0(n, e) {
  const t = C0(e);
  return [`vec4 ${n}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
}
const D0 = { [kc]: "Linear", [Vc]: "Reinhard", [Wc]: "Cineon", [Xc]: "ACESFilmic", [Yc]: "AgX", [Zc]: "Neutral", [qc]: "Custom" };
function L0(n, e) {
  const t = D0[e];
  return t === void 0 ? (De("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + n + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + n + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const mr = new P();
function I0() {
  Xe.getLuminanceCoefficients(mr);
  const n = mr.x.toFixed(4), e = mr.y.toFixed(4), t = mr.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${n}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function U0(n) {
  return [n.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", n.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(fs).join(`
`);
}
function N0(n) {
  const e = [];
  for (const t in n) {
    const i = n[t];
    i !== false && e.push("#define " + t + " " + i);
  }
  return e.join(`
`);
}
function F0(n, e) {
  const t = {}, i = n.getProgramParameter(e, n.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < i; s++) {
    const r = n.getActiveAttrib(e, s), a = r.name;
    let o = 1;
    r.type === n.FLOAT_MAT2 && (o = 2), r.type === n.FLOAT_MAT3 && (o = 3), r.type === n.FLOAT_MAT4 && (o = 4), t[a] = { type: r.type, location: n.getAttribLocation(e, a), locationSize: o };
  }
  return t;
}
function fs(n) {
  return n !== "";
}
function _c(n, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return n.replace(/NUM_SUN_LIGHTS/g, e.numSunLights).replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids);
}
function vc(n, e) {
  return n.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const O0 = /^[ \t]*#include +<([\w\d./]+)>/gm;
function yo(n) {
  return n.replace(O0, B0);
}
function B0(n, e) {
  const t = ze[e];
  if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  return yo(t);
}
const z0 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function xc(n) {
  return n.replace(z0, H0);
}
function H0(n, e, t, i) {
  let s = "";
  for (let r = parseInt(e); r < parseInt(t); r++) s += i.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Sc(n) {
  let e = `precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;
  return n.precision === "highp" ? e += `
#define HIGH_PRECISION` : n.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : n.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
const G0 = { [Mr]: "SHADOWMAP_TYPE_PCF", [us]: "SHADOWMAP_TYPE_VSM" };
function k0(n) {
  return G0[n.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
const V0 = { [Ms]: "ENVMAP_MODE_REFRACTION" };
function W0(n) {
  return n.envMap === false ? "ENVMAP_MODE_REFLECTION" : V0[n.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
const X0 = { [Gc]: "ENVMAP_BLENDING_MULTIPLY", [Ch]: "ENVMAP_BLENDING_MIX", [Ph]: "ENVMAP_BLENDING_ADD" };
function q0(n) {
  return n.envMap === false ? "ENVMAP_BLENDING_NONE" : X0[n.combine] || "ENVMAP_BLENDING_NONE";
}
function Y0(n, e, t, i) {
  const s = n.getContext(), r = t.defines;
  let a = t.vertexShader, o = t.fragmentShader;
  const c = k0(t), l = t.envMapPMREM === true ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", u = W0(t), h = q0(t), f = U0(t), d = N0(r), g = s.createProgram();
  let x, p, m = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (x = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, d].filter(fs).join(`
`), x.length > 0 && (x += `
`), p = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, d].filter(fs).join(`
`), p.length > 0 && (p += `
`)) : (x = [Sc(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, d, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + u : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + c : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(fs).join(`
`), p = [Sc(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, d, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + l : "", t.envMap ? "#define " + u : "", t.envMap ? "#define " + h : "", t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "", t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.retroreflection ? "#define USE_RETROREFLECTION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + c : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Gn ? "#define TONE_MAPPING" : "", t.toneMapping !== Gn ? ze.tonemapping_pars_fragment : "", t.toneMapping !== Gn ? L0("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", ze.colorspace_pars_fragment, P0("linearToOutputTexel", t.outputColorSpace), I0(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(fs).join(`
`)), a = yo(a), a = _c(a, t), a = vc(a, t), o = yo(o), o = _c(o, t), o = vc(o, t), a = xc(a), o = xc(o), t.isRawShaderMaterial !== true && (m = `#version 300 es
`, x = [f, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + x, p = ["#define varying in", t.glslVersion === ol ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === ol ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + p);
  const M = m + x + a, T = m + p + o, E = pc(s, s.VERTEX_SHADER, M), w = pc(s, s.FRAGMENT_SHADER, T);
  s.attachShader(g, E), s.attachShader(g, w), t.index0AttributeName !== void 0 ? s.bindAttribLocation(g, 0, t.index0AttributeName) : t.hasPositionAttribute === true && s.bindAttribLocation(g, 0, "position"), s.linkProgram(g);
  function A(D) {
    if (n.debug.checkShaderErrors) {
      const I = s.getProgramInfoLog(g) || "", F = s.getShaderInfoLog(E) || "", G = s.getShaderInfoLog(w) || "", C = I.trim(), W = F.trim(), k = G.trim();
      let H = true, ee = true;
      if (s.getProgramParameter(g, s.LINK_STATUS) === false) if (H = false, typeof n.debug.onShaderError == "function") n.debug.onShaderError(s, g, E, w);
      else {
        const X = gc(s, E, "vertex"), Q = gc(s, w, "fragment");
        Ke("WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(g, s.VALIDATE_STATUS) + `

Material Name: ` + D.name + `
Material Type: ` + D.type + `

Program Info Log: ` + C + `
` + X + `
` + Q);
      }
      else C !== "" ? De("WebGLProgram: Program Info Log:", C) : (W === "" || k === "") && (ee = false);
      ee && (D.diagnostics = { runnable: H, programLog: C, vertexShader: { log: W, prefix: x }, fragmentShader: { log: k, prefix: p } });
    }
    s.deleteShader(E), s.deleteShader(w), _ = new wr(s, g), y = F0(s, g);
  }
  let _;
  this.getUniforms = function() {
    return _ === void 0 && A(this), _;
  };
  let y;
  this.getAttributes = function() {
    return y === void 0 && A(this), y;
  };
  let N = t.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return N === false && (N = s.getProgramParameter(g, A0)), N;
  }, this.destroy = function() {
    i.releaseStatesOfProgram(this), s.deleteProgram(g), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = w0++, this.cacheKey = e, this.usedTimes = 1, this.program = g, this.vertexShader = E, this.fragmentShader = w, this;
}
let Z0 = 0;
class K0 {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e, t, i) {
    const s = this._getShaderCacheForMaterial(e);
    return s.has(t) === false && (s.add(t), t.usedTimes++), s.has(i) === false && (s.add(i), i.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const i of t) i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderStage(e) {
    return this._getShaderStage(e.vertexShader);
  }
  getFragmentShaderStage(e) {
    return this._getShaderStage(e.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let i = t.get(e);
    return i === void 0 && (i = /* @__PURE__ */ new Set(), t.set(e, i)), i;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let i = t.get(e);
    return i === void 0 && (i = new J0(e), t.set(e, i)), i;
  }
}
class J0 {
  constructor(e) {
    this.id = Z0++, this.code = e, this.usedTimes = 0;
  }
}
function $0(n) {
  return n === gi || n === Dr || n === Lr;
}
function Q0(n, e, t, i, s, r) {
  const a = new Fo(), o = new K0(), c = /* @__PURE__ */ new Set(), l = [], u = /* @__PURE__ */ new Map(), h = i.logarithmicDepthBuffer, f = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function d(_) {
    return c.add(_), _ === 0 ? "uv" : `uv${_}`;
  }
  function g(_, y, N, D, I, F) {
    const G = D.fog, C = I.geometry, W = _.isMeshStandardMaterial || _.isMeshLambertMaterial || _.isMeshPhongMaterial ? D.environment : null, k = _.isMeshStandardMaterial || _.isMeshLambertMaterial && !_.envMap || _.isMeshPhongMaterial && !_.envMap, H = e.get(_.envMap || W, k), ee = f[_.type];
    let X = i.precision;
    _.precision !== null && (X = i.getMaxPrecision(_.precision), X !== _.precision && De("WebGLProgram.getParameters:", _.precision, "not supported, using", X, "instead."));
    const Q = C.morphAttributes.position || C.morphAttributes.normal || C.morphAttributes.color, j = Q !== void 0 ? Q.length : 0;
    let Se = 0;
    C.morphAttributes.position !== void 0 && (Se = 1), C.morphAttributes.normal !== void 0 && (Se = 2), C.morphAttributes.color !== void 0 && (Se = 3);
    let Le, Y, pe, ve;
    if (ee) {
      const ge = Zt[ee];
      Le = ge.vertexShader, Y = ge.fragmentShader;
    } else {
      Le = _.vertexShader, Y = _.fragmentShader;
      const ge = o.getVertexShaderStage(_), nt = o.getFragmentShaderStage(_);
      o.update(_, ge, nt), pe = ge.id, ve = nt.id;
    }
    const Ae = n.getRenderTarget(), me = n.state.buffers.depth.getReversed(), be = I.isInstancedMesh === true, $e = I.isBatchedMesh === true, Re = !!_.map, tt = !!_.matcap, rt = !!H, Ge = rt && H.isPMREMTexture === true, Lt = !!_.aoMap, xt = !!_.lightMap, qt = !!_.bumpMap && _.wireframe === false, ht = !!_.normalMap, _n = !!_.displacementMap, bt = !!_.emissiveMap, en = !!_.metalnessMap, tn = !!_.roughnessMap, nn = _.anisotropy > 0, U = _.clearcoat > 0, sn = _.diffuseRoughness > 0, lt = _.dispersion > 0, ct = _.retroreflectivity > 0, de = _.iridescence > 0, St = _.sheen > 0, Pe = _.transmission > 0, Ue = nn && !!_.anisotropyMap, b = U && !!_.clearcoatMap, v = U && !!_.clearcoatNormalMap, B = U && !!_.clearcoatRoughnessMap, ne = sn && !!_.diffuseRoughnessMap, $ = de && !!_.iridescenceMap, re = de && !!_.iridescenceThicknessMap, ue = St && !!_.sheenColorMap, Z = St && !!_.sheenRoughnessMap, K = !!_.specularMap, oe = !!_.specularColorMap, R = !!_.specularIntensityMap, J = Pe && !!_.transmissionMap, q = Pe && !!_.thicknessMap, le = !!_.gradientMap, se = !!_.alphaMap, ae = _.alphaTest > 0, Te = !!_.alphaHash, Be = !!_.extensions;
    let ie = Gn;
    _.toneMapped && (Ae === null || Ae.isXRRenderTarget === true) && (ie = n.toneMapping);
    const we = Ge ? H.isCompressedCubeTexture ? H.image[0].mipmaps : H.mipmaps : null, Oe = { shaderID: ee, shaderType: _.type, shaderName: _.name, vertexShader: Le, fragmentShader: Y, defines: _.defines, customVertexShaderID: pe, customFragmentShaderID: ve, isRawShaderMaterial: _.isRawShaderMaterial === true, glslVersion: _.glslVersion, precision: X, batching: $e, batchingColor: $e && I._colorsTexture !== null, instancing: be, instancingColor: be && I.instanceColor !== null, instancingMorph: be && I.morphTexture !== null, outputColorSpace: Ae === null ? n.outputColorSpace : Ae.isXRRenderTarget === true ? Ae.texture.colorSpace : Xe.workingColorSpace, alphaToCoverage: !!_.alphaToCoverage, map: Re, matcap: tt, envMap: rt, envMapMode: rt && H.mapping, envMapPMREM: Ge, envMapMaxLod: Ge ? we.length - 1 : null, envMapSize: Ge ? we[0].width : null, aoMap: Lt, lightMap: xt, bumpMap: qt, normalMap: ht, displacementMap: _n, emissiveMap: bt, normalMapObjectSpace: ht && _.normalMapType === Lh, normalMapTangentSpace: ht && _.normalMapType === go, packedNormalMap: ht && _.normalMapType === go && $0(_.normalMap.format), metalnessMap: en, roughnessMap: tn, anisotropy: nn, anisotropyMap: Ue, clearcoat: U, clearcoatMap: b, clearcoatNormalMap: v, clearcoatRoughnessMap: B, diffuseRoughness: sn, diffuseRoughnessMap: ne, dispersion: lt, retroreflection: ct, iridescence: de, iridescenceMap: $, iridescenceThicknessMap: re, sheen: St, sheenColorMap: ue, sheenRoughnessMap: Z, specularMap: K, specularColorMap: oe, specularIntensityMap: R, transmission: Pe, transmissionMap: J, thicknessMap: q, gradientMap: le, opaque: _.transparent === false && _.blending === ds && _.alphaToCoverage === false, alphaMap: se, alphaTest: ae, alphaHash: Te, combine: _.combine, mapUv: Re && d(_.map.channel), aoMapUv: Lt && d(_.aoMap.channel), lightMapUv: xt && d(_.lightMap.channel), bumpMapUv: qt && d(_.bumpMap.channel), normalMapUv: ht && d(_.normalMap.channel), displacementMapUv: _n && d(_.displacementMap.channel), emissiveMapUv: bt && d(_.emissiveMap.channel), metalnessMapUv: en && d(_.metalnessMap.channel), roughnessMapUv: tn && d(_.roughnessMap.channel), anisotropyMapUv: Ue && d(_.anisotropyMap.channel), clearcoatMapUv: b && d(_.clearcoatMap.channel), clearcoatNormalMapUv: v && d(_.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: B && d(_.clearcoatRoughnessMap.channel), diffuseRoughnessMapUv: ne && d(_.diffuseRoughnessMap.channel), iridescenceMapUv: $ && d(_.iridescenceMap.channel), iridescenceThicknessMapUv: re && d(_.iridescenceThicknessMap.channel), sheenColorMapUv: ue && d(_.sheenColorMap.channel), sheenRoughnessMapUv: Z && d(_.sheenRoughnessMap.channel), specularMapUv: K && d(_.specularMap.channel), specularColorMapUv: oe && d(_.specularColorMap.channel), specularIntensityMapUv: R && d(_.specularIntensityMap.channel), transmissionMapUv: J && d(_.transmissionMap.channel), thicknessMapUv: q && d(_.thicknessMap.channel), alphaMapUv: se && d(_.alphaMap.channel), vertexTangents: !!C.attributes.tangent && (ht || nn), vertexNormals: !!C.attributes.normal, vertexColors: _.vertexColors, vertexAlphas: _.vertexColors === true && !!C.attributes.color && C.attributes.color.itemSize === 4, pointsUvs: I.isPoints === true && !!C.attributes.uv && (Re || se), fog: !!G, useFog: _.fog === true, fogExp2: !!G && G.isFogExp2, flatShading: _.wireframe === false && (_.flatShading === true || C.attributes.normal === void 0 && ht === false && (_.isMeshLambertMaterial || _.isMeshPhongMaterial || _.isMeshStandardMaterial || _.isMeshPhysicalMaterial)), sizeAttenuation: _.sizeAttenuation === true, logarithmicDepthBuffer: h, reversedDepthBuffer: me, skinning: I.isSkinnedMesh === true, hasPositionAttribute: C.attributes.position !== void 0, morphTargets: C.morphAttributes.position !== void 0, morphNormals: C.morphAttributes.normal !== void 0, morphColors: C.morphAttributes.color !== void 0, morphTargetsCount: j, morphTextureStride: Se, numSunLights: y.sun.length, numDirLights: y.directional.length, numPointLights: y.point.length, numSpotLights: y.spot.length, numSpotLightMaps: y.spotLightMap.length, numRectAreaLights: y.rectArea.length, numHemiLights: y.hemi.length, numSunLightShadows: y.sunShadowMap.length, numDirLightShadows: y.directionalShadowMap.length, numPointLightShadows: y.pointShadowMap.length, numSpotLightShadows: y.spotShadowMap.length, numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps, numLightProbes: y.numLightProbes, numLightProbeGrids: F.filter((ge) => ge.texture !== null).length, numClippingPlanes: r.numPlanes, numClipIntersection: r.numIntersection, dithering: _.dithering, shadowMapEnabled: n.shadowMap.enabled && N.length > 0, shadowMapType: n.shadowMap.type, toneMapping: ie, decodeVideoTexture: Re && _.map.isVideoTexture === true && Xe.getTransfer(_.map.colorSpace) === it, decodeVideoTextureEmissive: bt && _.emissiveMap.isVideoTexture === true && Xe.getTransfer(_.emissiveMap.colorSpace) === it, premultipliedAlpha: _.premultipliedAlpha, doubleSided: _.side === Qt, flipSided: _.side === Ct, useDepthPacking: _.depthPacking >= 0, depthPacking: _.depthPacking || 0, index0AttributeName: _.index0AttributeName, extensionClipCullDistance: Be && _.extensions.clipCullDistance === true && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Be && _.extensions.multiDraw === true || $e) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: _.customProgramCacheKey() };
    return Oe.vertexUv1s = c.has(1), Oe.vertexUv2s = c.has(2), Oe.vertexUv3s = c.has(3), c.clear(), Oe;
  }
  function x(_) {
    const y = [];
    if (_.shaderID ? y.push(_.shaderID) : (y.push(_.customVertexShaderID), y.push(_.customFragmentShaderID)), _.defines !== void 0) for (const N in _.defines) y.push(N), y.push(_.defines[N]);
    return _.isRawShaderMaterial === false && (p(y, _), m(y, _), y.push(n.outputColorSpace)), y.push(_.customProgramCacheKey), y.join();
  }
  function p(_, y) {
    _.push(y.precision), _.push(y.outputColorSpace), _.push(y.envMapMode), _.push(y.envMapPMREM), _.push(y.envMapMaxLod), _.push(y.envMapSize), _.push(y.mapUv), _.push(y.alphaMapUv), _.push(y.lightMapUv), _.push(y.aoMapUv), _.push(y.bumpMapUv), _.push(y.normalMapUv), _.push(y.displacementMapUv), _.push(y.emissiveMapUv), _.push(y.metalnessMapUv), _.push(y.roughnessMapUv), _.push(y.anisotropyMapUv), _.push(y.clearcoatMapUv), _.push(y.clearcoatNormalMapUv), _.push(y.clearcoatRoughnessMapUv), _.push(y.diffuseRoughnessMapUv), _.push(y.iridescenceMapUv), _.push(y.iridescenceThicknessMapUv), _.push(y.sheenColorMapUv), _.push(y.sheenRoughnessMapUv), _.push(y.specularMapUv), _.push(y.specularColorMapUv), _.push(y.specularIntensityMapUv), _.push(y.transmissionMapUv), _.push(y.thicknessMapUv), _.push(y.combine), _.push(y.fogExp2), _.push(y.sizeAttenuation), _.push(y.morphTargetsCount), _.push(y.numSunLights), _.push(y.numDirLights), _.push(y.numPointLights), _.push(y.numSpotLights), _.push(y.numSpotLightMaps), _.push(y.numHemiLights), _.push(y.numRectAreaLights), _.push(y.numSunLightShadows), _.push(y.numDirLightShadows), _.push(y.numPointLightShadows), _.push(y.numSpotLightShadows), _.push(y.numSpotLightShadowsWithMaps), _.push(y.numLightProbes), _.push(y.numLightProbeGrids), _.push(y.shadowMapType), _.push(y.toneMapping), _.push(y.numClippingPlanes), _.push(y.numClipIntersection), _.push(y.depthPacking);
  }
  function m(_, y) {
    a.disableAll(), y.instancing && a.enable(0), y.instancingColor && a.enable(1), y.instancingMorph && a.enable(2), y.matcap && a.enable(3), y.envMap && a.enable(4), y.normalMapObjectSpace && a.enable(5), y.normalMapTangentSpace && a.enable(6), y.clearcoat && a.enable(7), y.iridescence && a.enable(8), y.alphaTest && a.enable(9), y.vertexColors && a.enable(10), y.vertexAlphas && a.enable(11), y.vertexUv1s && a.enable(12), y.vertexUv2s && a.enable(13), y.vertexUv3s && a.enable(14), y.vertexTangents && a.enable(15), y.anisotropy && a.enable(16), y.alphaHash && a.enable(17), y.batching && a.enable(18), y.dispersion && a.enable(19), y.retroreflection && a.enable(24), y.diffuseRoughness && a.enable(25), y.batchingColor && a.enable(20), y.gradientMap && a.enable(21), y.packedNormalMap && a.enable(22), y.vertexNormals && a.enable(23), _.push(a.mask), a.disableAll(), y.fog && a.enable(0), y.useFog && a.enable(1), y.flatShading && a.enable(2), y.logarithmicDepthBuffer && a.enable(3), y.reversedDepthBuffer && a.enable(4), y.skinning && a.enable(5), y.morphTargets && a.enable(6), y.morphNormals && a.enable(7), y.morphColors && a.enable(8), y.premultipliedAlpha && a.enable(9), y.shadowMapEnabled && a.enable(10), y.doubleSided && a.enable(11), y.flipSided && a.enable(12), y.useDepthPacking && a.enable(13), y.dithering && a.enable(14), y.transmission && a.enable(15), y.sheen && a.enable(16), y.opaque && a.enable(17), y.pointsUvs && a.enable(18), y.decodeVideoTexture && a.enable(19), y.decodeVideoTextureEmissive && a.enable(20), y.alphaToCoverage && a.enable(21), y.numLightProbeGrids > 0 && a.enable(22), y.hasPositionAttribute && a.enable(23), _.push(a.mask);
  }
  function M(_) {
    const y = f[_.type];
    let N;
    if (y) {
      const D = Zt[y];
      N = Go.clone(D.uniforms);
    } else N = _.uniforms;
    return N;
  }
  function T(_, y) {
    let N = u.get(y);
    return N !== void 0 ? ++N.usedTimes : (N = new Y0(n, y, _, s), l.push(N), u.set(y, N)), N;
  }
  function E(_) {
    if (--_.usedTimes === 0) {
      const y = l.indexOf(_);
      l[y] = l[l.length - 1], l.pop(), u.delete(_.cacheKey), _.destroy();
    }
  }
  function w(_) {
    o.remove(_);
  }
  function A() {
    o.dispose();
  }
  return { getParameters: g, getProgramCacheKey: x, getUniforms: M, acquireProgram: T, releaseProgram: E, releaseShaderCache: w, programs: l, dispose: A };
}
function j0() {
  let n = /* @__PURE__ */ new WeakMap();
  function e(a) {
    return n.has(a);
  }
  function t(a) {
    let o = n.get(a);
    return o === void 0 && (o = {}, n.set(a, o)), o;
  }
  function i(a) {
    n.delete(a);
  }
  function s(a, o, c) {
    n.get(a)[o] = c;
  }
  function r() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: i, update: s, dispose: r };
}
function e_(n, e) {
  return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.material.id !== e.material.id ? n.material.id - e.material.id : n.materialVariant !== e.materialVariant ? n.materialVariant - e.materialVariant : n.z !== e.z ? n.z - e.z : n.id - e.id;
}
function Mc(n, e) {
  return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.z !== e.z ? e.z - n.z : n.id - e.id;
}
function Ec() {
  const n = [];
  let e = 0;
  const t = [], i = [], s = [];
  function r() {
    e = 0, t.length = 0, i.length = 0, s.length = 0;
  }
  function a(f) {
    let d = 0;
    return f.isInstancedMesh && (d += 2), f.isSkinnedMesh && (d += 1), d;
  }
  function o(f, d, g, x, p, m) {
    let M = n[e];
    return M === void 0 ? (M = { id: f.id, object: f, geometry: d, material: g, materialVariant: a(f), groupOrder: x, renderOrder: f.renderOrder, z: p, group: m }, n[e] = M) : (M.id = f.id, M.object = f, M.geometry = d, M.material = g, M.materialVariant = a(f), M.groupOrder = x, M.renderOrder = f.renderOrder, M.z = p, M.group = m), e++, M;
  }
  function c(f, d, g, x, p, m, M) {
    M.reversedDepth === true && (p = -p);
    const T = o(f, d, g, x, p, m);
    g.transmission > 0 ? i.push(T) : g.transparent === true ? s.push(T) : t.push(T);
  }
  function l(f, d, g, x, p, m) {
    const M = o(f, d, g, x, p, m);
    g.transmission > 0 ? i.unshift(M) : g.transparent === true ? s.unshift(M) : t.unshift(M);
  }
  function u(f, d) {
    t.length > 1 && t.sort(f || e_), i.length > 1 && i.sort(d || Mc), s.length > 1 && s.sort(d || Mc);
  }
  function h() {
    for (let f = e, d = n.length; f < d; f++) {
      const g = n[f];
      if (g.id === null) break;
      g.id = null, g.object = null, g.geometry = null, g.material = null, g.group = null;
    }
  }
  return { opaque: t, transmissive: i, transparent: s, init: r, push: c, unshift: l, finish: h, sort: u };
}
function t_() {
  let n = /* @__PURE__ */ new WeakMap();
  function e(i, s) {
    const r = n.get(i);
    let a;
    return r === void 0 ? (a = new Ec(), n.set(i, [a])) : s >= r.length ? (a = new Ec(), r.push(a)) : a = r[s], a;
  }
  function t() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function n_() {
  const n = {};
  return { get: function(e) {
    if (n[e.id] !== void 0) return n[e.id];
    let t;
    switch (e.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { direction: new P(), color: new He() };
        break;
      case "SpotLight":
        t = { position: new P(), direction: new P(), color: new He(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new P(), color: new He(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new P(), skyColor: new He(), groundColor: new He() };
        break;
      case "RectAreaLight":
        t = { color: new He(), position: new P(), halfWidth: new P(), halfHeight: new P() };
        break;
    }
    return n[e.id] = t, t;
  } };
}
function i_() {
  const n = {};
  return { get: function(e) {
    if (n[e.id] !== void 0) return n[e.id];
    let t;
    switch (e.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new te() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new te() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new te(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return n[e.id] = t, t;
  } };
}
let s_ = 0;
function r_(n, e) {
  return (e.castShadow ? 2 : 0) - (n.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (n.map ? 1 : 0);
}
function a_(n) {
  const e = new n_(), t = i_(), i = { version: 0, hash: { sunLength: -1, directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numSunShadows: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], sun: [], sunShadow: [], sunShadowMap: [], sunShadowMatrix: [], sunShadowCascade: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let l = 0; l < 9; l++) i.probe.push(new P());
  const s = new P(), r = new Je(), a = new Je();
  function o(l) {
    let u = 0, h = 0, f = 0;
    for (let F = 0; F < 9; F++) i.probe[F].set(0, 0, 0);
    let d = 0, g = 0, x = 0, p = 0, m = 0, M = 0, T = 0, E = 0, w = 0, A = 0, _ = 0, y = 0, N = 0, D = 0;
    l.sort(r_);
    for (let F = 0, G = l.length; F < G; F++) {
      const C = l[F], W = C.color, k = C.intensity, H = C.distance;
      let ee = null;
      if (C.shadow && C.shadow.map && (C.shadow.map.texture.format === gi ? ee = C.shadow.map.texture : ee = C.shadow.map.depthTexture || C.shadow.map.texture), C.isAmbientLight) u += W.r * k, h += W.g * k, f += W.b * k;
      else if (C.isLightProbe) {
        for (let X = 0; X < 9; X++) i.probe[X].addScaledVector(C.sh.coefficients[X], k);
        D++;
      } else if (C.isSunLight) {
        const X = e.get(C);
        if (X.color.copy(C.color).multiplyScalar(C.intensity), C.castShadow) {
          const Q = C.shadow, j = t.get(C);
          j.shadowIntensity = Q.intensity, j.shadowBias = Q.bias, j.shadowNormalBias = Q.normalBias, j.shadowRadius = Q.radius, j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()), i.sunShadow[g] = j, i.sunShadowMap[g] = ee;
          const Se = Q.getViewportCount();
          for (let Le = 0; Le < Se; Le++) i.sunShadowMatrix[x + Le] = Q.getMatrix(Le), i.sunShadowCascade[x + Le] = Q._cascadeData[Le];
          x += Se, g++;
        }
        i.sun[d] = X, d++;
      } else if (C.isDirectionalLight) {
        const X = e.get(C);
        if (X.color.copy(C.color).multiplyScalar(C.intensity), C.castShadow) {
          const Q = C.shadow, j = t.get(C);
          j.shadowIntensity = Q.intensity, j.shadowBias = Q.bias, j.shadowNormalBias = Q.normalBias, j.shadowRadius = Q.radius, j.shadowMapSize = Q.mapSize, i.directionalShadow[p] = j, i.directionalShadowMap[p] = ee, i.directionalShadowMatrix[p] = C.shadow.matrix, w++;
        }
        i.directional[p] = X, p++;
      } else if (C.isSpotLight) {
        const X = e.get(C);
        X.position.setFromMatrixPosition(C.matrixWorld), X.color.copy(W).multiplyScalar(k), X.distance = H, X.coneCos = Math.cos(C.angle), X.penumbraCos = Math.cos(C.angle * (1 - C.penumbra)), X.decay = C.decay, i.spot[M] = X;
        const Q = C.shadow;
        if (C.map && (i.spotLightMap[y] = C.map, y++, Q.updateMatrices(C), C.castShadow && N++), i.spotLightMatrix[M] = Q.matrix, C.castShadow) {
          const j = t.get(C);
          j.shadowIntensity = Q.intensity, j.shadowBias = Q.bias, j.shadowNormalBias = Q.normalBias, j.shadowRadius = Q.radius, j.shadowMapSize = Q.mapSize, i.spotShadow[M] = j, i.spotShadowMap[M] = ee, _++;
        }
        M++;
      } else if (C.isRectAreaLight) {
        const X = e.get(C);
        X.color.copy(W).multiplyScalar(k), X.halfWidth.set(C.width * 0.5, 0, 0), X.halfHeight.set(0, C.height * 0.5, 0), i.rectArea[T] = X, T++;
      } else if (C.isPointLight) {
        const X = e.get(C);
        if (X.color.copy(C.color).multiplyScalar(C.intensity), X.distance = C.distance, X.decay = C.decay, C.castShadow) {
          const Q = C.shadow, j = t.get(C);
          j.shadowIntensity = Q.intensity, j.shadowBias = Q.bias, j.shadowNormalBias = Q.normalBias, j.shadowRadius = Q.radius, j.shadowMapSize = Q.mapSize, j.shadowCameraNear = Q.camera.near, j.shadowCameraFar = Q.camera.far, i.pointShadow[m] = j, i.pointShadowMap[m] = ee, i.pointShadowMatrix[m] = C.shadow.matrix, A++;
        }
        i.point[m] = X, m++;
      } else if (C.isHemisphereLight) {
        const X = e.get(C);
        X.skyColor.copy(C.color).multiplyScalar(k), X.groundColor.copy(C.groundColor).multiplyScalar(k), i.hemi[E] = X, E++;
      }
    }
    T > 0 && (n.has("OES_texture_float_linear") === true ? (i.rectAreaLTC1 = fe.LTC_FLOAT_1, i.rectAreaLTC2 = fe.LTC_FLOAT_2) : (i.rectAreaLTC1 = fe.LTC_HALF_1, i.rectAreaLTC2 = fe.LTC_HALF_2)), i.ambient[0] = u, i.ambient[1] = h, i.ambient[2] = f;
    const I = i.hash;
    (I.sunLength !== d || I.directionalLength !== p || I.pointLength !== m || I.spotLength !== M || I.rectAreaLength !== T || I.hemiLength !== E || I.numSunShadows !== g || I.numDirectionalShadows !== w || I.numPointShadows !== A || I.numSpotShadows !== _ || I.numSpotMaps !== y || I.numLightProbes !== D) && (i.sun.length = d, i.directional.length = p, i.spot.length = M, i.rectArea.length = T, i.point.length = m, i.hemi.length = E, i.sunShadow.length = g, i.sunShadowMap.length = g, i.sunShadowMatrix.length = x, i.sunShadowCascade.length = x, i.directionalShadow.length = w, i.directionalShadowMap.length = w, i.directionalShadowMatrix.length = w, i.pointShadow.length = A, i.pointShadowMap.length = A, i.pointShadowMatrix.length = A, i.spotShadow.length = _, i.spotShadowMap.length = _, i.spotLightMatrix.length = _ + y - N, i.spotLightMap.length = y, i.numSpotLightShadowsWithMaps = N, i.numLightProbes = D, I.sunLength = d, I.directionalLength = p, I.pointLength = m, I.spotLength = M, I.rectAreaLength = T, I.hemiLength = E, I.numSunShadows = g, I.numDirectionalShadows = w, I.numPointShadows = A, I.numSpotShadows = _, I.numSpotMaps = y, I.numLightProbes = D, i.version = s_++);
  }
  function c(l, u) {
    let h = 0, f = 0, d = 0, g = 0, x = 0, p = 0;
    const m = u.matrixWorldInverse;
    for (let M = 0, T = l.length; M < T; M++) {
      const E = l[M];
      if (E.isSunLight) {
        const w = i.sun[h];
        w.direction.setFromMatrixPosition(E.matrixWorld), w.direction.transformDirection(m), h++;
      } else if (E.isDirectionalLight) {
        const w = i.directional[f];
        w.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), w.direction.sub(s), w.direction.transformDirection(m), f++;
      } else if (E.isSpotLight) {
        const w = i.spot[g];
        w.position.setFromMatrixPosition(E.matrixWorld), w.position.applyMatrix4(m), w.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), w.direction.sub(s), w.direction.transformDirection(m), g++;
      } else if (E.isRectAreaLight) {
        const w = i.rectArea[x];
        w.position.setFromMatrixPosition(E.matrixWorld), w.position.applyMatrix4(m), a.identity(), r.copy(E.matrixWorld), r.premultiply(m), a.extractRotation(r), w.halfWidth.set(E.width * 0.5, 0, 0), w.halfHeight.set(0, E.height * 0.5, 0), w.halfWidth.applyMatrix4(a), w.halfHeight.applyMatrix4(a), x++;
      } else if (E.isPointLight) {
        const w = i.point[d];
        w.position.setFromMatrixPosition(E.matrixWorld), w.position.applyMatrix4(m), d++;
      } else if (E.isHemisphereLight) {
        const w = i.hemi[p];
        w.direction.setFromMatrixPosition(E.matrixWorld), w.direction.transformDirection(m), p++;
      }
    }
  }
  return { setup: o, setupView: c, state: i };
}
function yc(n) {
  const e = new a_(n), t = [], i = [], s = [];
  function r(h) {
    u.camera = h, t.length = 0, i.length = 0, s.length = 0;
  }
  function a(h) {
    h.isLightProbeGrid ? s.push(h) : t.push(h);
  }
  function o(h) {
    i.push(h);
  }
  function c() {
    e.setup(t), s.sort((h, f) => h.priority - f.priority || h.id - f.id);
  }
  function l(h) {
    e.setupView(t, h);
  }
  const u = { lightsArray: t, shadowsArray: i, lightProbeGridArray: s, camera: null, lights: e, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: r, state: u, setupLights: c, setupLightsView: l, pushLight: a, pushShadow: o };
}
function o_(n) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(s, r = 0) {
    const a = e.get(s);
    let o;
    return a === void 0 ? (o = new yc(n), e.set(s, [o])) : r >= a.length ? (o = new yc(n), a.push(o)) : o = a[r], o;
  }
  function i() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: i };
}
const l_ = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, c_ = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`, u_ = [new P(1, 0, 0), new P(-1, 0, 0), new P(0, 1, 0), new P(0, -1, 0), new P(0, 0, 1), new P(0, 0, -1)], h_ = [new P(0, -1, 0), new P(0, -1, 0), new P(0, 0, 1), new P(0, 0, -1), new P(0, -1, 0), new P(0, -1, 0)], Tc = new Je(), ls = new P(), ya = new P();
function f_(n, e, t) {
  let i = new As();
  const s = new te(), r = new te(), a = new st(), o = new _d(), c = new vd(), l = {}, u = t.maxTextureSize, h = { [ii]: Ct, [Ct]: ii, [Qt]: Qt }, f = new Dt({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new te() }, radius: { value: 4 } }, vertexShader: l_, fragmentShader: c_ }), d = f.clone();
  d.defines.HORIZONTAL_PASS = 1;
  const g = new vt();
  g.setAttribute("position", new mn(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const x = new ln(g, f), p = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = Mr;
  let m = this.type;
  this.render = function(A, _, y) {
    if (p.enabled === false || p.autoUpdate === false && p.needsUpdate === false || A.length === 0) return;
    this.type === uh && (De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = Mr);
    const N = n.getRenderTarget(), D = n.getActiveCubeFace(), I = n.getActiveMipmapLevel(), F = n.state;
    F.setBlending(Xt), F.buffers.depth.getReversed() === true ? F.buffers.color.setClear(0, 0, 0, 0) : F.buffers.color.setClear(1, 1, 1, 1), F.buffers.depth.setTest(true), F.setScissorTest(false);
    const G = m !== this.type;
    G && _.traverse(function(C) {
      C.material && (Array.isArray(C.material) ? C.material.forEach((W) => W.needsUpdate = true) : C.material.needsUpdate = true);
    });
    for (let C = 0, W = A.length; C < W; C++) {
      const k = A[C], H = k.shadow;
      if (H === void 0) {
        De("WebGLShadowMap:", k, "has no shadow.");
        continue;
      }
      if (H.autoUpdate === false && H.needsUpdate === false) continue;
      s.copy(H.mapSize);
      const ee = H.getFrameExtents();
      s.multiply(ee), r.copy(H.mapSize), (s.x > u || s.y > u) && (s.x > u && (r.x = Math.floor(u / ee.x), s.x = r.x * ee.x, H.mapSize.x = r.x), s.y > u && (r.y = Math.floor(u / ee.y), s.y = r.y * ee.y, H.mapSize.y = r.y));
      const X = n.state.buffers.depth.getReversed();
      if (H.camera._reversedDepth = X, H.map === null || G === true) {
        if (H.map !== null && (H.map.depthTexture !== null && (H.map.depthTexture.dispose(), H.map.depthTexture = null), H.map.dispose()), this.type === us) {
          if (k.isPointLight) {
            De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          H.map = new gt(s.x, s.y, { format: gi, type: wn, minFilter: Pt, magFilter: Pt, generateMipmaps: false }), H.map.texture.name = k.name + ".shadowMap", H.map.depthTexture = new Vn(s.x, s.y, on), H.map.depthTexture.name = k.name + ".shadowMapDepth", H.map.depthTexture.format = si, H.map.depthTexture.compareFunction = null, H.map.depthTexture.minFilter = Ot, H.map.depthTexture.magFilter = Ot;
        } else k.isPointLight ? (H.map = new Wo(s.x), H.map.depthTexture = new _u(s.x, An)) : (H.map = new gt(s.x, s.y), H.map.depthTexture = new Vn(s.x, s.y, An)), H.map.depthTexture.name = k.name + ".shadowMap", H.map.depthTexture.format = si, this.type === Mr ? (H.map.depthTexture.compareFunction = X ? iu : nu, H.map.depthTexture.minFilter = Pt, H.map.depthTexture.magFilter = Pt) : (H.map.depthTexture.compareFunction = null, H.map.depthTexture.minFilter = Ot, H.map.depthTexture.magFilter = Ot);
        H.camera.updateProjectionMatrix();
      }
      H.map.isWebGLCubeRenderTarget !== true && (H.map.width !== s.x || H.map.height !== s.y) && H.map.setSize(s.x, s.y);
      const Q = H.map.isWebGLCubeRenderTarget ? 6 : H.getViewportCount();
      k.isPointLight !== true && H.updateMatrices(k, y);
      const j = (H.camera.layers.mask & 4294967294) !== 0 ? H.camera.layers : y.layers;
      for (let Se = 0; Se < Q; Se++) {
        const Le = H.getCamera(Se);
        if (k.isPointLight) {
          const Y = H.camera, pe = H.matrix, ve = k.distance || Y.far;
          ve !== Y.far && (Y.far = ve, Y.updateProjectionMatrix()), ls.setFromMatrixPosition(k.matrixWorld), Y.position.copy(ls), ya.copy(Y.position), ya.add(u_[Se]), Y.up.copy(h_[Se]), Y.lookAt(ya), Y.updateMatrixWorld(), pe.makeTranslation(-ls.x, -ls.y, -ls.z), Tc.multiplyMatrices(Y.projectionMatrix, Y.matrixWorldInverse), H._frustum.setFromProjectionMatrix(Tc, Y.coordinateSystem, Y.reversedDepth);
        }
        if (H.map.isWebGLCubeRenderTarget) n.setRenderTarget(H.map, Se), n.clear();
        else {
          Se === 0 && (n.setRenderTarget(H.map), n.clear());
          const Y = H.getViewport(Se);
          a.set(r.x * Y.x, r.y * Y.y, r.x * Y.z, r.y * Y.w), F.viewport(a);
        }
        i = H.getFrustum(Se), E(_, y, Le, k, j, this.type);
      }
      H.isPointLightShadow !== true && this.type === us && M(H, y), H.needsUpdate = false;
    }
    m = this.type, p.needsUpdate = false, n.setRenderTarget(N, D, I);
  };
  function M(A, _) {
    const y = e.update(x);
    f.defines.VSM_SAMPLES !== A.blurSamples && (f.defines.VSM_SAMPLES = A.blurSamples, d.defines.VSM_SAMPLES = A.blurSamples, f.needsUpdate = true, d.needsUpdate = true), A.mapPass === null ? A.mapPass = new gt(s.x, s.y, { format: gi, type: wn }) : (A.mapPass.width !== A.map.width || A.mapPass.height !== A.map.height) && A.mapPass.setSize(A.map.width, A.map.height), f.uniforms.shadow_pass.value = A.map.depthTexture, f.uniforms.resolution.value.set(A.map.width, A.map.height), f.uniforms.radius.value = A.radius, n.setRenderTarget(A.mapPass), n.clear(), n.renderBufferDirect(_, null, y, f, x, null), d.uniforms.shadow_pass.value = A.mapPass.texture, d.uniforms.resolution.value.set(A.map.width, A.map.height), d.uniforms.radius.value = A.radius, n.setRenderTarget(A.map), n.clear(), n.renderBufferDirect(_, null, y, d, x, null);
  }
  function T(A, _, y, N) {
    let D = null;
    const I = y.isPointLight === true ? A.customDistanceMaterial : A.customDepthMaterial;
    if (I !== void 0) D = I;
    else if (D = y.isPointLight === true ? c : o, n.localClippingEnabled && _.clipShadows === true && Array.isArray(_.clippingPlanes) && _.clippingPlanes.length !== 0 || _.displacementMap && _.displacementScale !== 0 || _.alphaMap && _.alphaTest > 0 || _.map && _.alphaTest > 0 || _.alphaToCoverage === true) {
      const F = D.uuid, G = _.uuid;
      let C = l[F];
      C === void 0 && (C = {}, l[F] = C);
      let W = C[G];
      W === void 0 && (W = D.clone(), C[G] = W, _.addEventListener("dispose", w)), D = W;
    }
    if (D.visible = _.visible, D.wireframe = _.wireframe, N === us ? D.side = _.shadowSide !== null ? _.shadowSide : _.side : D.side = _.shadowSide !== null ? _.shadowSide : h[_.side], D.alphaMap = _.alphaMap, D.alphaTest = _.alphaToCoverage === true ? 0.5 : _.alphaTest, D.map = _.map, D.clipShadows = _.clipShadows, D.clippingPlanes = _.clippingPlanes, D.clipIntersection = _.clipIntersection, D.displacementMap = _.displacementMap, D.displacementScale = _.displacementScale, D.displacementBias = _.displacementBias, D.wireframeLinewidth = _.wireframeLinewidth, D.linewidth = _.linewidth, y.isPointLight === true && D.isMeshDistanceMaterial === true) {
      const F = n.properties.get(D);
      F.light = y;
    }
    return D;
  }
  function E(A, _, y, N, D, I) {
    if (A.visible === false) return;
    if (A.layers.test(D) && (A.isMesh || A.isLine || A.isPoints) && (A.castShadow || A.receiveShadow && I === us) && (!A.frustumCulled || A.intersectsFrustum(i))) {
      A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse, A.matrixWorld);
      const C = e.update(A), W = A.material;
      if (Array.isArray(W)) {
        const k = C.groups;
        for (let H = 0, ee = k.length; H < ee; H++) {
          const X = k[H], Q = W[X.materialIndex];
          if (Q && Q.visible) {
            const j = T(A, Q, N, I);
            A.onBeforeShadow(n, A, _, y, C, j, X), n.renderBufferDirect(y, null, C, j, A, X), A.onAfterShadow(n, A, _, y, C, j, X);
          }
        }
      } else if (W.visible) {
        const k = T(A, W, N, I);
        A.onBeforeShadow(n, A, _, y, C, k, null), n.renderBufferDirect(y, null, C, k, A, null), A.onAfterShadow(n, A, _, y, C, k, null);
      }
    }
    const G = A.children;
    for (let C = 0, W = G.length; C < W; C++) E(G[C], _, y, N, D, I);
  }
  function w(A) {
    A.target.removeEventListener("dispose", w);
    for (const y in l) {
      const N = l[y], D = A.target.uuid;
      D in N && (N[D].dispose(), delete N[D]);
    }
  }
}
function d_(n, e) {
  function t() {
    let R = false;
    const J = new st();
    let q = null;
    const le = new st(0, 0, 0, 0);
    return { setMask: function(se) {
      q !== se && !R && (n.colorMask(se, se, se, se), q = se);
    }, setLocked: function(se) {
      R = se;
    }, setClear: function(se, ae, Te, Be, ie) {
      ie === true && (se *= Be, ae *= Be, Te *= Be), J.set(se, ae, Te, Be), le.equals(J) === false && (n.clearColor(se, ae, Te, Be), le.copy(J));
    }, reset: function() {
      R = false, q = null, le.set(-1, 0, 0, 0);
    } };
  }
  function i() {
    let R = false, J = false, q = null, le = null, se = null;
    return { setReversed: function(ae) {
      if (J !== ae) {
        const Te = e.get("EXT_clip_control");
        ae ? Te.clipControlEXT(Te.LOWER_LEFT_EXT, Te.ZERO_TO_ONE_EXT) : Te.clipControlEXT(Te.LOWER_LEFT_EXT, Te.NEGATIVE_ONE_TO_ONE_EXT), J = ae;
        const Be = se;
        se = null, this.setClear(Be);
      }
    }, getReversed: function() {
      return J;
    }, setTest: function(ae) {
      ae ? me(n.DEPTH_TEST) : be(n.DEPTH_TEST);
    }, setMask: function(ae) {
      q !== ae && !R && (n.depthMask(ae), q = ae);
    }, setFunc: function(ae) {
      if (J && (ae = kh[ae]), le !== ae) {
        switch (ae) {
          case Da:
            n.depthFunc(n.NEVER);
            break;
          case Pr:
            n.depthFunc(n.ALWAYS);
            break;
          case La:
            n.depthFunc(n.LESS);
            break;
          case Ss:
            n.depthFunc(n.LEQUAL);
            break;
          case Ia:
            n.depthFunc(n.EQUAL);
            break;
          case Ua:
            n.depthFunc(n.GEQUAL);
            break;
          case Na:
            n.depthFunc(n.GREATER);
            break;
          case Fa:
            n.depthFunc(n.NOTEQUAL);
            break;
          default:
            n.depthFunc(n.LEQUAL);
        }
        le = ae;
      }
    }, setLocked: function(ae) {
      R = ae;
    }, setClear: function(ae) {
      se !== ae && (se = ae, J && (ae = 1 - ae), n.clearDepth(ae));
    }, reset: function() {
      R = false, q = null, le = null, se = null, J = false;
    } };
  }
  function s() {
    let R = false, J = null, q = null, le = null, se = null, ae = null, Te = null, Be = null, ie = null;
    return { setTest: function(we) {
      R || (we ? me(n.STENCIL_TEST) : be(n.STENCIL_TEST));
    }, setMask: function(we) {
      J !== we && !R && (n.stencilMask(we), J = we);
    }, setFunc: function(we, Oe, ge) {
      (q !== we || le !== Oe || se !== ge) && (n.stencilFunc(we, Oe, ge), q = we, le = Oe, se = ge);
    }, setOp: function(we, Oe, ge) {
      (ae !== we || Te !== Oe || Be !== ge) && (n.stencilOp(we, Oe, ge), ae = we, Te = Oe, Be = ge);
    }, setLocked: function(we) {
      R = we;
    }, setClear: function(we) {
      ie !== we && (n.clearStencil(we), ie = we);
    }, reset: function() {
      R = false, J = null, q = null, le = null, se = null, ae = null, Te = null, Be = null, ie = null;
    } };
  }
  const r = new t(), a = new i(), o = new s();
  let c = {};
  const l = /* @__PURE__ */ new WeakMap();
  let u = {}, h = {}, f = {}, d = /* @__PURE__ */ new WeakMap(), g = [], x = null, p = false, m = null, M = null, T = null, E = null, w = null, A = null, _ = null, y = new He(0, 0, 0), N = 0, D = false, I = null, F = null, G = null, C = null, W = null;
  const k = n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let H = false, ee = 0;
  const X = n.getParameter(n.VERSION);
  X.indexOf("WebGL") !== -1 ? (ee = parseFloat(/^WebGL (\d)/.exec(X)[1]), H = ee >= 1) : X.indexOf("OpenGL ES") !== -1 && (ee = parseFloat(/^OpenGL ES (\d)/.exec(X)[1]), H = ee >= 2);
  let Q = null, j = {};
  const Se = n.getParameter(n.SCISSOR_BOX), Le = n.getParameter(n.VIEWPORT), Y = new st().fromArray(Se), pe = new st().fromArray(Le);
  function ve(R, J, q, le) {
    const se = new Uint8Array(4), ae = n.createTexture();
    n.bindTexture(R, ae), n.texParameteri(R, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(R, n.TEXTURE_MAG_FILTER, n.NEAREST);
    for (let Te = 0; Te < q; Te++) R === n.TEXTURE_3D || R === n.TEXTURE_2D_ARRAY ? n.texImage3D(J, 0, n.RGBA, 1, 1, le, 0, n.RGBA, n.UNSIGNED_BYTE, se) : n.texImage2D(J + Te, 0, n.RGBA, 1, 1, 0, n.RGBA, n.UNSIGNED_BYTE, se);
    return ae;
  }
  const Ae = {};
  Ae[n.TEXTURE_2D] = ve(n.TEXTURE_2D, n.TEXTURE_2D, 1), Ae[n.TEXTURE_CUBE_MAP] = ve(n.TEXTURE_CUBE_MAP, n.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Ae[n.TEXTURE_2D_ARRAY] = ve(n.TEXTURE_2D_ARRAY, n.TEXTURE_2D_ARRAY, 1, 1), Ae[n.TEXTURE_3D] = ve(n.TEXTURE_3D, n.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), me(n.DEPTH_TEST), a.setFunc(Ss), qt(false), ht(il), me(n.CULL_FACE), Lt(Xt);
  function me(R) {
    u[R] !== true && (n.enable(R), u[R] = true);
  }
  function be(R) {
    u[R] !== false && (n.disable(R), u[R] = false);
  }
  function $e(R, J) {
    return f[R] !== J ? (n.bindFramebuffer(R, J), f[R] = J, R === n.DRAW_FRAMEBUFFER && (f[n.FRAMEBUFFER] = J), R === n.FRAMEBUFFER && (f[n.DRAW_FRAMEBUFFER] = J), true) : false;
  }
  function Re(R, J) {
    let q = g, le = false;
    if (R) {
      q = d.get(J), q === void 0 && (q = [], d.set(J, q));
      const se = R.textures;
      if (q.length !== se.length || q[0] !== n.COLOR_ATTACHMENT0) {
        for (let ae = 0, Te = se.length; ae < Te; ae++) q[ae] = n.COLOR_ATTACHMENT0 + ae;
        q.length = se.length, le = true;
      }
    } else q[0] !== n.BACK && (q[0] = n.BACK, le = true);
    le && n.drawBuffers(q);
  }
  function tt(R) {
    return x !== R ? (n.useProgram(R), x = R, true) : false;
  }
  const rt = { [ki]: n.FUNC_ADD, [fh]: n.FUNC_SUBTRACT, [dh]: n.FUNC_REVERSE_SUBTRACT };
  rt[ph] = n.MIN, rt[mh] = n.MAX;
  const Ge = { [gh]: n.ZERO, [_h]: n.ONE, [vh]: n.SRC_COLOR, [zc]: n.SRC_ALPHA, [Th]: n.SRC_ALPHA_SATURATE, [Eh]: n.DST_COLOR, [Sh]: n.DST_ALPHA, [xh]: n.ONE_MINUS_SRC_COLOR, [Hc]: n.ONE_MINUS_SRC_ALPHA, [yh]: n.ONE_MINUS_DST_COLOR, [Mh]: n.ONE_MINUS_DST_ALPHA, [bh]: n.CONSTANT_COLOR, [Ah]: n.ONE_MINUS_CONSTANT_COLOR, [wh]: n.CONSTANT_ALPHA, [Rh]: n.ONE_MINUS_CONSTANT_ALPHA };
  function Lt(R, J, q, le, se, ae, Te, Be, ie, we) {
    if (R === Xt) {
      p === true && (be(n.BLEND), p = false);
      return;
    }
    if (p === false && (me(n.BLEND), p = true), R !== hh) {
      if (R !== m || we !== D) {
        if ((M !== ki || w !== ki) && (n.blendEquation(n.FUNC_ADD), M = ki, w = ki), we) switch (R) {
          case ds:
            n.blendFuncSeparate(n.ONE, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
            break;
          case sl:
            n.blendFunc(n.ONE, n.ONE);
            break;
          case rl:
            n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
            break;
          case al:
            n.blendFuncSeparate(n.DST_COLOR, n.ONE_MINUS_SRC_ALPHA, n.ZERO, n.ONE);
            break;
          default:
            Ke("WebGLState: Invalid blending: ", R);
            break;
        }
        else switch (R) {
          case ds:
            n.blendFuncSeparate(n.SRC_ALPHA, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
            break;
          case sl:
            n.blendFuncSeparate(n.SRC_ALPHA, n.ONE, n.ONE, n.ONE);
            break;
          case rl:
            Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case al:
            Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            Ke("WebGLState: Invalid blending: ", R);
            break;
        }
        T = null, E = null, A = null, _ = null, y.set(0, 0, 0), N = 0, m = R, D = we;
      }
      return;
    }
    se = se || J, ae = ae || q, Te = Te || le, (J !== M || se !== w) && (n.blendEquationSeparate(rt[J], rt[se]), M = J, w = se), (q !== T || le !== E || ae !== A || Te !== _) && (n.blendFuncSeparate(Ge[q], Ge[le], Ge[ae], Ge[Te]), T = q, E = le, A = ae, _ = Te), (Be.equals(y) === false || ie !== N) && (n.blendColor(Be.r, Be.g, Be.b, ie), y.copy(Be), N = ie), m = R, D = false;
  }
  function xt(R, J) {
    R.side === Qt ? be(n.CULL_FACE) : me(n.CULL_FACE);
    let q = R.side === Ct;
    J && (q = !q), qt(q), R.blending === ds && R.transparent === false ? Lt(Xt) : Lt(R.blending, R.blendEquation, R.blendSrc, R.blendDst, R.blendEquationAlpha, R.blendSrcAlpha, R.blendDstAlpha, R.blendColor, R.blendAlpha, R.premultipliedAlpha), a.setFunc(R.depthFunc), a.setTest(R.depthTest), a.setMask(R.depthWrite), r.setMask(R.colorWrite);
    const le = R.stencilWrite;
    o.setTest(le), le && (o.setMask(R.stencilWriteMask), o.setFunc(R.stencilFunc, R.stencilRef, R.stencilFuncMask), o.setOp(R.stencilFail, R.stencilZFail, R.stencilZPass)), bt(R.polygonOffset, R.polygonOffsetFactor, R.polygonOffsetUnits), R.alphaToCoverage === true ? me(n.SAMPLE_ALPHA_TO_COVERAGE) : be(n.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function qt(R) {
    I !== R && (R ? n.frontFace(n.CW) : n.frontFace(n.CCW), I = R);
  }
  function ht(R) {
    R !== lh ? (me(n.CULL_FACE), R !== F && (R === il ? n.cullFace(n.BACK) : R === ch ? n.cullFace(n.FRONT) : n.cullFace(n.FRONT_AND_BACK))) : be(n.CULL_FACE), F = R;
  }
  function _n(R) {
    R !== G && (H && n.lineWidth(R), G = R);
  }
  function bt(R, J, q) {
    R ? (me(n.POLYGON_OFFSET_FILL), (C !== J || W !== q) && (C = J, W = q, a.getReversed() && (J = -J, q = -q), n.polygonOffset(J, q))) : be(n.POLYGON_OFFSET_FILL);
  }
  function en(R) {
    R ? me(n.SCISSOR_TEST) : be(n.SCISSOR_TEST);
  }
  function tn(R) {
    R === void 0 && (R = n.TEXTURE0 + k - 1), Q !== R && (n.activeTexture(R), Q = R);
  }
  function nn(R, J, q) {
    q === void 0 && (Q === null ? q = n.TEXTURE0 + k - 1 : q = Q);
    let le = j[q];
    le === void 0 && (le = { type: void 0, texture: void 0 }, j[q] = le), (le.type !== R || le.texture !== J) && (Q !== q && (n.activeTexture(q), Q = q), n.bindTexture(R, J || Ae[R]), le.type = R, le.texture = J);
  }
  function U() {
    const R = j[Q];
    R !== void 0 && R.type !== void 0 && (n.bindTexture(R.type, null), R.type = void 0, R.texture = void 0);
  }
  function sn() {
    try {
      n.compressedTexImage2D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function lt() {
    try {
      n.compressedTexImage3D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function ct() {
    try {
      n.texSubImage2D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function de() {
    try {
      n.texSubImage3D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function St() {
    try {
      n.compressedTexSubImage2D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function Pe() {
    try {
      n.compressedTexSubImage3D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function Ue() {
    try {
      n.texStorage2D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function b() {
    try {
      n.texStorage3D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function v() {
    try {
      n.texImage2D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function B() {
    try {
      n.texImage3D(...arguments);
    } catch (R) {
      Ke("WebGLState:", R);
    }
  }
  function ne(R) {
    return h[R] !== void 0 ? h[R] : n.getParameter(R);
  }
  function $(R, J) {
    h[R] !== J && (n.pixelStorei(R, J), h[R] = J);
  }
  function re(R) {
    Y.equals(R) === false && (n.scissor(R.x, R.y, R.z, R.w), Y.copy(R));
  }
  function ue(R) {
    pe.equals(R) === false && (n.viewport(R.x, R.y, R.z, R.w), pe.copy(R));
  }
  function Z(R, J) {
    let q = l.get(J);
    q === void 0 && (q = /* @__PURE__ */ new WeakMap(), l.set(J, q));
    let le = q.get(R);
    le === void 0 && (le = n.getUniformBlockIndex(J, R.name), n.uniformBlockBinding(J, le, le), q.set(R, le));
  }
  function K(R, J, q) {
    const se = l.get(J).get(R);
    c[se] !== q && (n.bindBufferBase(n.UNIFORM_BUFFER, se, q), c[se] = q);
  }
  function oe() {
    n.disable(n.BLEND), n.disable(n.CULL_FACE), n.disable(n.DEPTH_TEST), n.disable(n.POLYGON_OFFSET_FILL), n.disable(n.SCISSOR_TEST), n.disable(n.STENCIL_TEST), n.disable(n.SAMPLE_ALPHA_TO_COVERAGE), n.blendEquation(n.FUNC_ADD), n.blendFunc(n.ONE, n.ZERO), n.blendFuncSeparate(n.ONE, n.ZERO, n.ONE, n.ZERO), n.blendColor(0, 0, 0, 0), n.colorMask(true, true, true, true), n.clearColor(0, 0, 0, 0), n.depthMask(true), n.depthFunc(n.LESS), a.setReversed(false), n.clearDepth(1), n.stencilMask(4294967295), n.stencilFunc(n.ALWAYS, 0, 4294967295), n.stencilOp(n.KEEP, n.KEEP, n.KEEP), n.clearStencil(0), n.cullFace(n.BACK), n.frontFace(n.CCW), n.polygonOffset(0, 0), n.activeTexture(n.TEXTURE0), n.bindFramebuffer(n.FRAMEBUFFER, null), n.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), n.bindFramebuffer(n.READ_FRAMEBUFFER, null), n.useProgram(null), n.lineWidth(1), n.scissor(0, 0, n.canvas.width, n.canvas.height), n.viewport(0, 0, n.canvas.width, n.canvas.height), n.pixelStorei(n.PACK_ALIGNMENT, 4), n.pixelStorei(n.UNPACK_ALIGNMENT, 4), n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, false), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, n.BROWSER_DEFAULT_WEBGL), n.pixelStorei(n.PACK_ROW_LENGTH, 0), n.pixelStorei(n.PACK_SKIP_PIXELS, 0), n.pixelStorei(n.PACK_SKIP_ROWS, 0), n.pixelStorei(n.UNPACK_ROW_LENGTH, 0), n.pixelStorei(n.UNPACK_IMAGE_HEIGHT, 0), n.pixelStorei(n.UNPACK_SKIP_PIXELS, 0), n.pixelStorei(n.UNPACK_SKIP_ROWS, 0), n.pixelStorei(n.UNPACK_SKIP_IMAGES, 0), u = {}, h = {}, Q = null, j = {}, f = {}, c = {}, d = /* @__PURE__ */ new WeakMap(), g = [], x = null, p = false, m = null, M = null, T = null, E = null, w = null, A = null, _ = null, y = new He(0, 0, 0), N = 0, D = false, I = null, F = null, G = null, C = null, W = null, Y.set(0, 0, n.canvas.width, n.canvas.height), pe.set(0, 0, n.canvas.width, n.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: r, depth: a, stencil: o }, enable: me, disable: be, bindFramebuffer: $e, drawBuffers: Re, useProgram: tt, setBlending: Lt, setMaterial: xt, setFlipSided: qt, setCullFace: ht, setLineWidth: _n, setPolygonOffset: bt, setScissorTest: en, activeTexture: tn, bindTexture: nn, unbindTexture: U, compressedTexImage2D: sn, compressedTexImage3D: lt, texImage2D: v, texImage3D: B, pixelStorei: $, getParameter: ne, updateUBOMapping: Z, uniformBlockBinding: K, texStorage2D: Ue, texStorage3D: b, texSubImage2D: ct, texSubImage3D: de, compressedTexSubImage2D: St, compressedTexSubImage3D: Pe, scissor: re, viewport: ue, reset: oe };
}
function p_(n, e, t, i, s, r, a) {
  const o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), l = new te(), u = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new Set();
  let f;
  const d = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new Set(), x = new FinalizationRegistry((b) => g.delete(b));
  let p = false;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function m(b, v) {
    return p ? new OffscreenCanvas(b, v) : Ts("canvas");
  }
  function M(b, v, B) {
    let ne = 1;
    const $ = Ue(b);
    if (($.width > B || $.height > B) && (ne = B / Math.max($.width, $.height)), ne < 1) if (typeof HTMLImageElement < "u" && b instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && b instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && b instanceof ImageBitmap || typeof VideoFrame < "u" && b instanceof VideoFrame) {
      const re = Math.floor(ne * $.width), ue = Math.floor(ne * $.height);
      f === void 0 && (f = m(re, ue));
      const Z = v ? m(re, ue) : f;
      return Z.width = re, Z.height = ue, Z.getContext("2d").drawImage(b, 0, 0, re, ue), De("WebGLRenderer: Texture has been resized from (" + $.width + "x" + $.height + ") to (" + re + "x" + ue + ")."), Z;
    } else return "data" in b && De("WebGLRenderer: Image in DataTexture is too big (" + $.width + "x" + $.height + ")."), b;
    return b;
  }
  function T(b) {
    return b.generateMipmaps;
  }
  function E(b) {
    n.generateMipmap(b);
  }
  function w(b) {
    return b.isWebGLCubeRenderTarget ? n.TEXTURE_CUBE_MAP : b.isWebGL3DRenderTarget ? n.TEXTURE_3D : b.isWebGLArrayRenderTarget || b.isCompressedArrayTexture ? n.TEXTURE_2D_ARRAY : n.TEXTURE_2D;
  }
  function A(b, v, B, ne, $, re = false) {
    if (b !== null) {
      if (n[b] !== void 0) return n[b];
      De("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + b + "'");
    }
    let ue;
    ne && (ue = e.get("EXT_texture_norm16"), ue || De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let Z = v;
    if (v === n.RED && (B === n.FLOAT && (Z = n.R32F), B === n.HALF_FLOAT && (Z = n.R16F), B === n.UNSIGNED_BYTE && (Z = n.R8), B === n.UNSIGNED_SHORT && ue && (Z = ue.R16_EXT), B === n.SHORT && ue && (Z = ue.R16_SNORM_EXT)), v === n.RED_INTEGER && (B === n.UNSIGNED_BYTE && (Z = n.R8UI), B === n.UNSIGNED_SHORT && (Z = n.R16UI), B === n.UNSIGNED_INT && (Z = n.R32UI), B === n.BYTE && (Z = n.R8I), B === n.SHORT && (Z = n.R16I), B === n.INT && (Z = n.R32I)), v === n.RG && (B === n.FLOAT && (Z = n.RG32F), B === n.HALF_FLOAT && (Z = n.RG16F), B === n.UNSIGNED_BYTE && (Z = n.RG8), B === n.UNSIGNED_SHORT && ue && (Z = ue.RG16_EXT), B === n.SHORT && ue && (Z = ue.RG16_SNORM_EXT)), v === n.RG_INTEGER && (B === n.UNSIGNED_BYTE && (Z = n.RG8UI), B === n.UNSIGNED_SHORT && (Z = n.RG16UI), B === n.UNSIGNED_INT && (Z = n.RG32UI), B === n.BYTE && (Z = n.RG8I), B === n.SHORT && (Z = n.RG16I), B === n.INT && (Z = n.RG32I)), v === n.RGB_INTEGER && (B === n.UNSIGNED_BYTE && (Z = n.RGB8UI), B === n.UNSIGNED_SHORT && (Z = n.RGB16UI), B === n.UNSIGNED_INT && (Z = n.RGB32UI), B === n.BYTE && (Z = n.RGB8I), B === n.SHORT && (Z = n.RGB16I), B === n.INT && (Z = n.RGB32I)), v === n.RGBA_INTEGER && (B === n.UNSIGNED_BYTE && (Z = n.RGBA8UI), B === n.UNSIGNED_SHORT && (Z = n.RGBA16UI), B === n.UNSIGNED_INT && (Z = n.RGBA32UI), B === n.BYTE && (Z = n.RGBA8I), B === n.SHORT && (Z = n.RGBA16I), B === n.INT && (Z = n.RGBA32I)), v === n.RGB && (B === n.UNSIGNED_SHORT && ue && (Z = ue.RGB16_EXT), B === n.SHORT && ue && (Z = ue.RGB16_SNORM_EXT), B === n.UNSIGNED_INT_5_9_9_9_REV && (Z = n.RGB9_E5), B === n.UNSIGNED_INT_10F_11F_11F_REV && (Z = n.R11F_G11F_B10F)), v === n.RGBA) {
      const K = re ? Ir : Xe.getTransfer($);
      B === n.FLOAT && (Z = n.RGBA32F), B === n.HALF_FLOAT && (Z = n.RGBA16F), B === n.UNSIGNED_BYTE && (Z = K === it ? n.SRGB8_ALPHA8 : n.RGBA8), B === n.UNSIGNED_SHORT && ue && (Z = ue.RGBA16_EXT), B === n.SHORT && ue && (Z = ue.RGBA16_SNORM_EXT), B === n.UNSIGNED_SHORT_4_4_4_4 && (Z = n.RGBA4), B === n.UNSIGNED_SHORT_5_5_5_1 && (Z = n.RGB5_A1);
    }
    return (Z === n.R16F || Z === n.R32F || Z === n.RG16F || Z === n.RG32F || Z === n.RGBA16F || Z === n.RGBA32F) && e.get("EXT_color_buffer_float"), Z;
  }
  function _(b, v) {
    let B;
    return b ? v === null || v === An || v === mi ? B = n.DEPTH24_STENCIL8 : v === on ? B = n.DEPTH32F_STENCIL8 : v === Es && (B = n.DEPTH24_STENCIL8, De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : v === null || v === An || v === mi ? B = n.DEPTH_COMPONENT24 : v === on ? B = n.DEPTH_COMPONENT32F : v === Es && (B = n.DEPTH_COMPONENT16), B;
  }
  function y(b, v) {
    return T(b) === true || b.isFramebufferTexture && b.minFilter !== Ot && b.minFilter !== Pt ? Math.log2(Math.max(v.width, v.height)) + 1 : b.mipmaps.length > 0 ? b.mipmaps.length : b.isCompressedTexture && Array.isArray(b.image) ? v.mipmaps.length : 1;
  }
  function N(b) {
    const v = new WeakRef(b);
    i.get(b).__ref = v, g.add(v), x.register(b, v, v);
  }
  function D(b) {
    const v = i.get(b).__ref;
    v !== void 0 && (g.delete(v), x.unregister(v));
  }
  function I(b) {
    G(b.target);
  }
  function F(b) {
    C(b.target);
  }
  function G(b) {
    b.removeEventListener("dispose", I), D(b), k(b), b.isVideoTexture && u.delete(b), b.isHTMLTexture && h.delete(b);
  }
  function C(b) {
    b.removeEventListener("dispose", F), D(b), ee(b);
  }
  function W() {
    for (const b of g) {
      const v = b.deref();
      v !== void 0 && (v.isRenderTarget === true ? C(v) : G(v));
    }
    g.clear(), h.clear();
  }
  function k(b) {
    const v = i.get(b);
    if (v.__webglInit === void 0) return;
    const B = b.source, ne = d.get(B);
    if (ne) {
      const $ = ne[v.__cacheKey];
      $.usedTimes--, $.usedTimes === 0 && H(b), Object.keys(ne).length === 0 && d.delete(B);
    }
    i.remove(b);
  }
  function H(b) {
    const v = i.get(b);
    n.deleteTexture(v.__webglTexture);
    const B = b.source, ne = d.get(B);
    delete ne[v.__cacheKey], a.memory.textures--;
  }
  function ee(b) {
    const v = i.get(b);
    v.__depthDisposeCallback && v.__depthDisposeCallback();
    const B = b.depthTexture;
    if (B && B.renderTarget === b && G(B), b.isWebGLCubeRenderTarget) for (let $ = 0; $ < 6; $++) {
      if (Array.isArray(v.__webglFramebuffer[$])) for (let re = 0; re < v.__webglFramebuffer[$].length; re++) n.deleteFramebuffer(v.__webglFramebuffer[$][re]);
      else n.deleteFramebuffer(v.__webglFramebuffer[$]);
      v.__webglDepthbuffer && n.deleteRenderbuffer(v.__webglDepthbuffer[$]);
    }
    else {
      if (Array.isArray(v.__webglFramebuffer)) for (let $ = 0; $ < v.__webglFramebuffer.length; $++) n.deleteFramebuffer(v.__webglFramebuffer[$]);
      else n.deleteFramebuffer(v.__webglFramebuffer);
      if (v.__webglDepthbuffer && n.deleteRenderbuffer(v.__webglDepthbuffer), v.__webglMultisampledFramebuffer && n.deleteFramebuffer(v.__webglMultisampledFramebuffer), v.__webglColorRenderbuffer) for (let $ = 0; $ < v.__webglColorRenderbuffer.length; $++) v.__webglColorRenderbuffer[$] && n.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);
      v.__webglDepthRenderbuffer && n.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    const ne = b.textures;
    for (let $ = 0, re = ne.length; $ < re; $++) {
      const ue = i.get(ne[$]);
      ue.__webglTexture && (n.deleteTexture(ue.__webglTexture), a.memory.textures--), i.remove(ne[$]);
    }
    i.remove(b);
  }
  let X = 0;
  function Q() {
    X = 0;
  }
  function j() {
    return X;
  }
  function Se(b) {
    X = b;
  }
  function Le() {
    const b = X;
    return b >= s.maxTextures && De("WebGLTextures: Trying to use " + (b + 1) + " texture units while this GPU supports only " + s.maxTextures), X += 1, b;
  }
  function Y(b) {
    const v = [];
    return v.push(b.wrapS), v.push(b.wrapT), v.push(b.wrapR || 0), v.push(b.magFilter), v.push(b.minFilter), v.push(b.anisotropy), v.push(b.internalFormat), v.push(b.format), v.push(b.type), v.push(b.generateMipmaps), v.push(b.mipmapsAutoUpdate), v.push(b.premultiplyAlpha), v.push(b.flipY), v.push(b.unpackAlignment), v.push(b.colorSpace), v.join();
  }
  function pe(b, v) {
    const B = i.get(b);
    if (b.isVideoTexture && St(b), b.isRenderTargetTexture === false && b.isExternalTexture !== true && b.version > 0 && B.__version !== b.version) {
      const ne = b.image;
      if (ne === null) De("WebGLRenderer: Texture marked for update but no image data found.");
      else if (ne.complete === false) De("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        xt(B, b, v);
        return;
      }
    } else b.isExternalTexture && (B.__webglTexture = b.sourceTexture ? b.sourceTexture : null);
    t.bindTexture(n.TEXTURE_2D, B.__webglTexture, n.TEXTURE0 + v);
  }
  function ve(b, v) {
    const B = i.get(b);
    if (b.isRenderTargetTexture === false && b.version > 0 && B.__version !== b.version) {
      xt(B, b, v);
      return;
    } else b.isExternalTexture && (B.__webglTexture = b.sourceTexture ? b.sourceTexture : null);
    t.bindTexture(n.TEXTURE_2D_ARRAY, B.__webglTexture, n.TEXTURE0 + v);
  }
  function Ae(b, v) {
    const B = i.get(b);
    if (b.isRenderTargetTexture === false && b.version > 0 && B.__version !== b.version) {
      xt(B, b, v);
      return;
    }
    t.bindTexture(n.TEXTURE_3D, B.__webglTexture, n.TEXTURE0 + v);
  }
  function me(b, v) {
    const B = i.get(b);
    if (b.version > 0 && B.__version !== b.version) {
      qt(B, b, v);
      return;
    }
    t.bindTexture(n.TEXTURE_CUBE_MAP, B.__webglTexture, n.TEXTURE0 + v);
  }
  const be = { [Oa]: n.REPEAT, [zn]: n.CLAMP_TO_EDGE, [Ba]: n.MIRRORED_REPEAT }, $e = { [Ot]: n.NEAREST, [Dh]: n.NEAREST_MIPMAP_NEAREST, [Os]: n.NEAREST_MIPMAP_LINEAR, [Pt]: n.LINEAR, [Yr]: n.LINEAR_MIPMAP_NEAREST, [ti]: n.LINEAR_MIPMAP_LINEAR }, Re = { [Uh]: n.NEVER, [su]: n.ALWAYS, [Nh]: n.LESS, [nu]: n.LEQUAL, [Fh]: n.EQUAL, [iu]: n.GEQUAL, [Oh]: n.GREATER, [Bh]: n.NOTEQUAL };
  function tt(b, v) {
    if (v.type === on && e.has("OES_texture_float_linear") === false && (v.magFilter === Pt || v.magFilter === Yr || v.magFilter === Os || v.magFilter === ti || v.minFilter === Pt || v.minFilter === Yr || v.minFilter === Os || v.minFilter === ti) && De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), n.texParameteri(b, n.TEXTURE_WRAP_S, be[v.wrapS]), n.texParameteri(b, n.TEXTURE_WRAP_T, be[v.wrapT]), (b === n.TEXTURE_3D || b === n.TEXTURE_2D_ARRAY) && n.texParameteri(b, n.TEXTURE_WRAP_R, be[v.wrapR]), n.texParameteri(b, n.TEXTURE_MAG_FILTER, $e[v.magFilter]), n.texParameteri(b, n.TEXTURE_MIN_FILTER, $e[v.minFilter]), v.compareFunction && (n.texParameteri(b, n.TEXTURE_COMPARE_MODE, n.COMPARE_REF_TO_TEXTURE), n.texParameteri(b, n.TEXTURE_COMPARE_FUNC, Re[v.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
      if (v.magFilter === Ot || v.minFilter !== Os && v.minFilter !== ti || v.type === on && e.has("OES_texture_float_linear") === false) return;
      if (v.anisotropy > 1 || i.get(v).__currentAnisotropy) {
        const B = e.get("EXT_texture_filter_anisotropic");
        n.texParameterf(b, B.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, s.getMaxAnisotropy())), i.get(v).__currentAnisotropy = v.anisotropy;
      }
    }
  }
  function rt(b, v) {
    let B = false;
    b.__webglInit === void 0 && (b.__webglInit = true, v.addEventListener("dispose", I), N(v));
    const ne = v.source;
    let $ = d.get(ne);
    $ === void 0 && ($ = {}, d.set(ne, $));
    const re = Y(v);
    if (re !== b.__cacheKey) {
      $[re] === void 0 && ($[re] = { texture: n.createTexture(), usedTimes: 0 }, a.memory.textures++, B = true), $[re].usedTimes++;
      const ue = $[b.__cacheKey];
      ue !== void 0 && ($[b.__cacheKey].usedTimes--, ue.usedTimes === 0 && H(v)), b.__cacheKey = re, b.__webglTexture = $[re].texture;
    }
    return B;
  }
  function Ge(b, v, B) {
    return Math.floor(Math.floor(b / B) / v);
  }
  function Lt(b, v, B, ne) {
    const re = b.updateRanges;
    if (re.length === 0) t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, v.width, v.height, B, ne, v.data);
    else {
      re.sort((R, J) => R.start - J.start);
      let ue = 0;
      for (let R = 1; R < re.length; R++) {
        const J = re[ue], q = re[R], le = J.start + J.count, se = Ge(q.start, v.width, 4), ae = Ge(J.start, v.width, 4);
        q.start <= le + 1 && se === ae && Ge(q.start + q.count - 1, v.width, 4) === se ? J.count = Math.max(J.count, q.start + q.count - J.start) : (++ue, re[ue] = q);
      }
      re.length = ue + 1;
      const Z = t.getParameter(n.UNPACK_ROW_LENGTH), K = t.getParameter(n.UNPACK_SKIP_PIXELS), oe = t.getParameter(n.UNPACK_SKIP_ROWS);
      t.pixelStorei(n.UNPACK_ROW_LENGTH, v.width);
      for (let R = 0, J = re.length; R < J; R++) {
        const q = re[R], le = Math.floor(q.start / 4), se = Math.ceil(q.count / 4), ae = le % v.width, Te = Math.floor(le / v.width), Be = se, ie = 1;
        t.pixelStorei(n.UNPACK_SKIP_PIXELS, ae), t.pixelStorei(n.UNPACK_SKIP_ROWS, Te), t.texSubImage2D(n.TEXTURE_2D, 0, ae, Te, Be, ie, B, ne, v.data);
      }
      b.clearUpdateRanges(), t.pixelStorei(n.UNPACK_ROW_LENGTH, Z), t.pixelStorei(n.UNPACK_SKIP_PIXELS, K), t.pixelStorei(n.UNPACK_SKIP_ROWS, oe);
    }
  }
  function xt(b, v, B) {
    let ne = n.TEXTURE_2D;
    (v.isDataArrayTexture || v.isCompressedArrayTexture) && (ne = n.TEXTURE_2D_ARRAY), v.isData3DTexture && (ne = n.TEXTURE_3D);
    const $ = rt(b, v), re = v.source;
    t.bindTexture(ne, b.__webglTexture, n.TEXTURE0 + B);
    const ue = i.get(re);
    if (re.version !== ue.__version || $ === true) {
      if (t.activeTexture(n.TEXTURE0 + B), (typeof ImageBitmap < "u" && v.image instanceof ImageBitmap) === false) {
        const ie = Xe.getPrimaries(Xe.workingColorSpace), we = v.colorSpace === En ? null : Xe.getPrimaries(v.colorSpace), Oe = v.colorSpace === En || ie === we ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, v.flipY), t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, Oe);
      }
      t.pixelStorei(n.UNPACK_ALIGNMENT, v.unpackAlignment);
      let K = M(v.image, false, s.maxTextureSize);
      K = Pe(v, K);
      const oe = r.convert(v.format, v.colorSpace), R = r.convert(v.type);
      let J = A(v.internalFormat, oe, R, v.normalized, v.colorSpace, v.isVideoTexture);
      tt(ne, v);
      let q;
      const le = v.mipmaps, se = v.isVideoTexture !== true, ae = ue.__version === void 0 || $ === true, Te = re.dataReady, Be = y(v, K);
      if (v.isDepthTexture) J = _(v.format === Hn, v.type), ae && (se ? t.texStorage2D(n.TEXTURE_2D, 1, J, K.width, K.height) : t.texImage2D(n.TEXTURE_2D, 0, J, K.width, K.height, 0, oe, R, null));
      else if (v.isDataTexture) if (le.length > 0) {
        se && ae && t.texStorage2D(n.TEXTURE_2D, Be, J, le[0].width, le[0].height);
        for (let ie = 0, we = le.length; ie < we; ie++) q = le[ie], se ? Te && t.texSubImage2D(n.TEXTURE_2D, ie, 0, 0, q.width, q.height, oe, R, q.data) : t.texImage2D(n.TEXTURE_2D, ie, J, q.width, q.height, 0, oe, R, q.data);
        v.generateMipmaps = false;
      } else se ? (ae && t.texStorage2D(n.TEXTURE_2D, Be, J, K.width, K.height), Te && Lt(v, K, oe, R)) : t.texImage2D(n.TEXTURE_2D, 0, J, K.width, K.height, 0, oe, R, K.data);
      else if (v.isCompressedTexture) if (v.isCompressedArrayTexture) {
        se && ae && t.texStorage3D(n.TEXTURE_2D_ARRAY, Be, J, le[0].width, le[0].height, K.depth);
        for (let ie = 0, we = le.length; ie < we; ie++) if (q = le[ie], v.format !== Tn) if (oe !== null) if (se) {
          if (Te) if (v.layerUpdates.size > 0) {
            const Oe = ic(q.width, q.height, v.format, v.type);
            for (const ge of v.layerUpdates) {
              const nt = q.data.subarray(ge * Oe / q.data.BYTES_PER_ELEMENT, (ge + 1) * Oe / q.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, ie, 0, 0, ge, q.width, q.height, 1, oe, nt);
            }
          } else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, ie, 0, 0, 0, q.width, q.height, K.depth, oe, q.data);
        } else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY, ie, J, q.width, q.height, K.depth, 0, q.data, 0, 0);
        else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else se ? Te && t.texSubImage3D(n.TEXTURE_2D_ARRAY, ie, 0, 0, 0, q.width, q.height, K.depth, oe, R, q.data) : t.texImage3D(n.TEXTURE_2D_ARRAY, ie, J, q.width, q.height, K.depth, 0, oe, R, q.data);
        v.layerUpdates.size > 0 && v.clearLayerUpdates();
      } else {
        se && ae && t.texStorage2D(n.TEXTURE_2D, Be, J, le[0].width, le[0].height);
        for (let ie = 0, we = le.length; ie < we; ie++) q = le[ie], v.format !== Tn ? oe !== null ? se ? Te && t.compressedTexSubImage2D(n.TEXTURE_2D, ie, 0, 0, q.width, q.height, oe, q.data) : t.compressedTexImage2D(n.TEXTURE_2D, ie, J, q.width, q.height, 0, q.data) : De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : se ? Te && t.texSubImage2D(n.TEXTURE_2D, ie, 0, 0, q.width, q.height, oe, R, q.data) : t.texImage2D(n.TEXTURE_2D, ie, J, q.width, q.height, 0, oe, R, q.data);
      }
      else if (v.isDataArrayTexture) if (se) {
        if (ae && t.texStorage3D(n.TEXTURE_2D_ARRAY, Be, J, K.width, K.height, K.depth), Te) if (v.layerUpdates.size > 0) {
          const ie = ic(K.width, K.height, v.format, v.type);
          for (const we of v.layerUpdates) {
            const Oe = K.data.subarray(we * ie / K.data.BYTES_PER_ELEMENT, (we + 1) * ie / K.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, we, K.width, K.height, 1, oe, R, Oe);
          }
          v.clearLayerUpdates();
        } else t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, 0, K.width, K.height, K.depth, oe, R, K.data);
      } else t.texImage3D(n.TEXTURE_2D_ARRAY, 0, J, K.width, K.height, K.depth, 0, oe, R, K.data);
      else if (v.isData3DTexture) se ? (ae && t.texStorage3D(n.TEXTURE_3D, Be, J, K.width, K.height, K.depth), Te && t.texSubImage3D(n.TEXTURE_3D, 0, 0, 0, 0, K.width, K.height, K.depth, oe, R, K.data)) : t.texImage3D(n.TEXTURE_3D, 0, J, K.width, K.height, K.depth, 0, oe, R, K.data);
      else if (v.isFramebufferTexture) {
        if (ae) if (se) t.texStorage2D(n.TEXTURE_2D, Be, J, K.width, K.height);
        else {
          let ie = K.width, we = K.height;
          for (let Oe = 0; Oe < Be; Oe++) t.texImage2D(n.TEXTURE_2D, Oe, J, ie, we, 0, oe, R, null), ie >>= 1, we >>= 1;
        }
      } else if (v.isHTMLTexture) {
        if ("texElementImage2D" in n) {
          const ie = n.canvas;
          if (ie.hasAttribute("layoutsubtree") || ie.setAttribute("layoutsubtree", "true"), K.parentNode !== ie) {
            ie.appendChild(K), h.add(v), ie.onpaint = (we) => {
              const Oe = we.changedElements;
              for (const ge of h) Oe.includes(ge.image) && (ge.needsUpdate = true);
            }, ie.requestPaint();
            return;
          }
          if (n.texElementImage2D.length === 3) n.texElementImage2D(n.TEXTURE_2D, n.RGBA8, K);
          else {
            const Oe = n.RGBA, ge = n.RGBA, nt = n.UNSIGNED_BYTE;
            n.texElementImage2D(n.TEXTURE_2D, 0, Oe, ge, nt, K);
          }
          n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
        }
      } else if (le.length > 0) {
        if (se && ae) {
          const ie = Ue(le[0]);
          t.texStorage2D(n.TEXTURE_2D, Be, J, ie.width, ie.height);
        }
        for (let ie = 0, we = le.length; ie < we; ie++) q = le[ie], se ? Te && t.texSubImage2D(n.TEXTURE_2D, ie, 0, 0, oe, R, q) : t.texImage2D(n.TEXTURE_2D, ie, J, oe, R, q);
        v.generateMipmaps = false;
      } else if (se) {
        if (ae) {
          const ie = Ue(K);
          t.texStorage2D(n.TEXTURE_2D, Be, J, ie.width, ie.height);
        }
        Te && t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, oe, R, K);
      } else t.texImage2D(n.TEXTURE_2D, 0, J, oe, R, K);
      T(v) && v.mipmapsAutoUpdate === true && E(ne), ue.__version = re.version, v.onUpdate && v.onUpdate(v);
    }
    b.__version = v.version;
  }
  function qt(b, v, B) {
    if (v.image.length !== 6) return;
    const ne = rt(b, v), $ = v.source;
    t.bindTexture(n.TEXTURE_CUBE_MAP, b.__webglTexture, n.TEXTURE0 + B);
    const re = i.get($);
    if ($.version !== re.__version || ne === true) {
      t.activeTexture(n.TEXTURE0 + B);
      const ue = Xe.getPrimaries(Xe.workingColorSpace), Z = v.colorSpace === En ? null : Xe.getPrimaries(v.colorSpace), K = v.colorSpace === En || ue === Z ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, v.flipY), t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), t.pixelStorei(n.UNPACK_ALIGNMENT, v.unpackAlignment), t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, K);
      const oe = v.isCompressedTexture || v.image[0].isCompressedTexture, R = v.image[0] && v.image[0].isDataTexture, J = [];
      for (let ge = 0; ge < 6; ge++) !oe && !R ? J[ge] = M(v.image[ge], true, s.maxCubemapSize) : J[ge] = R ? v.image[ge].image : v.image[ge], J[ge] = Pe(v, J[ge]);
      const q = J[0], le = r.convert(v.format, v.colorSpace), se = r.convert(v.type);
      let ae = A(v.internalFormat, le, se, v.normalized, v.colorSpace);
      const Te = v.isVideoTexture !== true, Be = re.__version === void 0 || ne === true, ie = $.dataReady;
      let we = y(v, q);
      tt(n.TEXTURE_CUBE_MAP, v);
      let Oe;
      if (v.isDepthTexture) {
        if (ae = _(v.format === Hn, v.type), Be) if (Te) t.texStorage2D(n.TEXTURE_CUBE_MAP, 1, ae, q.width, q.height);
        else for (let ge = 0; ge < 6; ge++) t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, 0, ae, q.width, q.height, 0, le, se, null);
      } else if (oe) {
        Te && Be && t.texStorage2D(n.TEXTURE_CUBE_MAP, we, ae, q.width, q.height);
        for (let ge = 0; ge < 6; ge++) {
          Oe = J[ge].mipmaps;
          for (let nt = 0; nt < Oe.length; nt++) {
            const At = Oe[nt];
            v.format !== Tn ? le !== null ? Te ? ie && t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, nt, 0, 0, At.width, At.height, le, At.data) : t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, nt, ae, At.width, At.height, 0, At.data) : De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Te ? ie && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, nt, 0, 0, At.width, At.height, le, se, At.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, nt, ae, At.width, At.height, 0, le, se, At.data);
          }
        }
      } else {
        if (Oe = v.mipmaps, Te && Be) {
          Oe.length > 0 && we++;
          const ge = Ue(J[0]);
          t.texStorage2D(n.TEXTURE_CUBE_MAP, we, ae, ge.width, ge.height);
        }
        for (let ge = 0; ge < 6; ge++) if (R) {
          Te ? ie && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, 0, 0, 0, J[ge].width, J[ge].height, le, se, J[ge].data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, 0, ae, J[ge].width, J[ge].height, 0, le, se, J[ge].data);
          for (let nt = 0; nt < Oe.length; nt++) {
            const Yn = Oe[nt].image[ge].image;
            Te ? ie && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, nt + 1, 0, 0, Yn.width, Yn.height, le, se, Yn.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, nt + 1, ae, Yn.width, Yn.height, 0, le, se, Yn.data);
          }
        } else {
          Te ? ie && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, 0, 0, 0, le, se, J[ge]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, 0, ae, le, se, J[ge]);
          for (let nt = 0; nt < Oe.length; nt++) {
            const At = Oe[nt];
            Te ? ie && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, nt + 1, 0, 0, le, se, At.image[ge]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, nt + 1, ae, le, se, At.image[ge]);
          }
        }
      }
      T(v) && v.mipmapsAutoUpdate === true && E(n.TEXTURE_CUBE_MAP), re.__version = $.version, v.onUpdate && v.onUpdate(v);
    }
    b.__version = v.version;
  }
  function ht(b, v, B, ne, $, re) {
    const ue = r.convert(B.format, B.colorSpace), Z = r.convert(B.type), K = A(B.internalFormat, ue, Z, B.normalized, B.colorSpace), oe = i.get(v), R = i.get(B);
    if (R.__renderTarget = v, !oe.__hasExternalTextures) {
      const J = Math.max(1, v.width >> re), q = Math.max(1, v.height >> re);
      $ === n.TEXTURE_3D || $ === n.TEXTURE_2D_ARRAY ? t.texImage3D($, re, K, J, q, v.depth, 0, ue, Z, null) : t.texImage2D($, re, K, J, q, 0, ue, Z, null);
    }
    t.bindFramebuffer(n.FRAMEBUFFER, b), de(v) ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, ne, $, R.__webglTexture, 0, ct(v)) : ($ === n.TEXTURE_2D || $ >= n.TEXTURE_CUBE_MAP_POSITIVE_X && $ <= n.TEXTURE_CUBE_MAP_NEGATIVE_Z) && n.framebufferTexture2D(n.FRAMEBUFFER, ne, $, R.__webglTexture, re), t.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function _n(b, v, B) {
    if (n.bindRenderbuffer(n.RENDERBUFFER, b), v.depthBuffer) {
      const ne = v.depthTexture, $ = ne && ne.isDepthTexture ? ne.type : null, re = _(v.stencilBuffer, $), ue = v.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
      de(v) ? o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, ct(v), re, v.width, v.height) : B ? n.renderbufferStorageMultisample(n.RENDERBUFFER, ct(v), re, v.width, v.height) : n.renderbufferStorage(n.RENDERBUFFER, re, v.width, v.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, ue, n.RENDERBUFFER, b);
    } else {
      const ne = v.textures;
      for (let $ = 0; $ < ne.length; $++) {
        const re = ne[$], ue = r.convert(re.format, re.colorSpace), Z = r.convert(re.type), K = A(re.internalFormat, ue, Z, re.normalized, re.colorSpace);
        de(v) ? o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, ct(v), K, v.width, v.height) : B ? n.renderbufferStorageMultisample(n.RENDERBUFFER, ct(v), K, v.width, v.height) : n.renderbufferStorage(n.RENDERBUFFER, K, v.width, v.height);
      }
    }
    n.bindRenderbuffer(n.RENDERBUFFER, null);
  }
  function bt(b, v, B) {
    const ne = v.isWebGLCubeRenderTarget === true;
    if (t.bindFramebuffer(n.FRAMEBUFFER, b), !(v.depthTexture && v.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const $ = i.get(v.depthTexture);
    $.__renderTarget = v;
    const re = ne ? v.depthTexture.image[0] : v.depthTexture.image;
    (!$.__webglTexture || re.width !== v.width || re.height !== v.height) && (re.width = v.width, re.height = v.height, v.depthTexture.needsUpdate = true), ne ? me(v.depthTexture, 0) : pe(v.depthTexture, 0);
    const ue = $.__webglTexture, Z = ct(v), K = ne ? n.TEXTURE_CUBE_MAP_POSITIVE_X + B : n.TEXTURE_2D, oe = v.depthTexture.format === Hn ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
    if (v.depthTexture.format === si) de(v) ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, oe, K, ue, 0, Z) : n.framebufferTexture2D(n.FRAMEBUFFER, oe, K, ue, 0);
    else if (v.depthTexture.format === Hn) de(v) ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, oe, K, ue, 0, Z) : n.framebufferTexture2D(n.FRAMEBUFFER, oe, K, ue, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function en(b) {
    const v = i.get(b), B = b.isWebGLCubeRenderTarget === true;
    if (v.__boundDepthTexture !== b.depthTexture) {
      const ne = b.depthTexture;
      if (v.__depthDisposeCallback && v.__depthDisposeCallback(), ne) {
        const $ = () => {
          delete v.__boundDepthTexture, delete v.__depthDisposeCallback, ne.removeEventListener("dispose", $);
        };
        ne.addEventListener("dispose", $), v.__depthDisposeCallback = $;
      }
      v.__boundDepthTexture = ne;
    }
    if (b.depthTexture && !v.__autoAllocateDepthBuffer) if (B) for (let ne = 0; ne < 6; ne++) bt(v.__webglFramebuffer[ne], b, ne);
    else b.texture.mipmaps.length > 0 ? bt(v.__webglFramebuffer[0], b, 0) : bt(v.__webglFramebuffer, b, 0);
    else if (B) {
      v.__webglDepthbuffer = [];
      for (let ne = 0; ne < 6; ne++) if (t.bindFramebuffer(n.FRAMEBUFFER, v.__webglFramebuffer[ne]), v.__webglDepthbuffer[ne] === void 0) v.__webglDepthbuffer[ne] = n.createRenderbuffer(), _n(v.__webglDepthbuffer[ne], b, false);
      else {
        const $ = b.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, re = v.__webglDepthbuffer[ne];
        n.bindRenderbuffer(n.RENDERBUFFER, re), n.framebufferRenderbuffer(n.FRAMEBUFFER, $, n.RENDERBUFFER, re);
      }
    } else if (b.texture.mipmaps.length > 0 ? t.bindFramebuffer(n.FRAMEBUFFER, v.__webglFramebuffer[0]) : t.bindFramebuffer(n.FRAMEBUFFER, v.__webglFramebuffer), v.__webglDepthbuffer === void 0) v.__webglDepthbuffer = n.createRenderbuffer(), _n(v.__webglDepthbuffer, b, false);
    else {
      const $ = b.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, re = v.__webglDepthbuffer;
      n.bindRenderbuffer(n.RENDERBUFFER, re), n.framebufferRenderbuffer(n.FRAMEBUFFER, $, n.RENDERBUFFER, re);
    }
    t.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function tn(b, v, B) {
    const ne = i.get(b);
    v !== void 0 && ht(ne.__webglFramebuffer, b, b.texture, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, 0), B !== void 0 && en(b);
  }
  function nn(b) {
    const v = b.texture, B = i.get(b), ne = i.get(v);
    b.addEventListener("dispose", F), N(b);
    const $ = b.textures, re = b.isWebGLCubeRenderTarget === true, ue = $.length > 1;
    if (ue || (ne.__webglTexture === void 0 && (ne.__webglTexture = n.createTexture()), ne.__version = v.version, a.memory.textures++), re) {
      B.__webglFramebuffer = [];
      for (let Z = 0; Z < 6; Z++) if (v.mipmaps.length > 0) {
        B.__webglFramebuffer[Z] = [];
        for (let K = 0; K < v.mipmaps.length; K++) B.__webglFramebuffer[Z][K] = n.createFramebuffer();
      } else B.__webglFramebuffer[Z] = n.createFramebuffer();
    } else {
      if (v.mipmaps.length > 0) {
        B.__webglFramebuffer = [];
        for (let Z = 0; Z < v.mipmaps.length; Z++) B.__webglFramebuffer[Z] = n.createFramebuffer();
      } else B.__webglFramebuffer = n.createFramebuffer();
      if (ue) for (let Z = 0, K = $.length; Z < K; Z++) {
        const oe = i.get($[Z]);
        oe.__webglTexture === void 0 && (oe.__webglTexture = n.createTexture(), a.memory.textures++);
      }
      if (b.samples > 0 && de(b) === false) {
        B.__webglMultisampledFramebuffer = n.createFramebuffer(), B.__webglColorRenderbuffer = [], t.bindFramebuffer(n.FRAMEBUFFER, B.__webglMultisampledFramebuffer);
        for (let Z = 0; Z < $.length; Z++) {
          const K = $[Z];
          B.__webglColorRenderbuffer[Z] = n.createRenderbuffer(), n.bindRenderbuffer(n.RENDERBUFFER, B.__webglColorRenderbuffer[Z]);
          const oe = r.convert(K.format, K.colorSpace), R = r.convert(K.type), J = A(K.internalFormat, oe, R, K.normalized, K.colorSpace, b.isXRRenderTarget === true), q = ct(b);
          n.renderbufferStorageMultisample(n.RENDERBUFFER, q, J, b.width, b.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + Z, n.RENDERBUFFER, B.__webglColorRenderbuffer[Z]);
        }
        n.bindRenderbuffer(n.RENDERBUFFER, null), b.depthBuffer && (B.__webglDepthRenderbuffer = n.createRenderbuffer(), _n(B.__webglDepthRenderbuffer, b, true)), t.bindFramebuffer(n.FRAMEBUFFER, null);
      }
    }
    if (re) {
      t.bindTexture(n.TEXTURE_CUBE_MAP, ne.__webglTexture), tt(n.TEXTURE_CUBE_MAP, v);
      for (let Z = 0; Z < 6; Z++) if (v.mipmaps.length > 0) for (let K = 0; K < v.mipmaps.length; K++) ht(B.__webglFramebuffer[Z][K], b, v, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + Z, K);
      else ht(B.__webglFramebuffer[Z], b, v, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0);
      T(v) ? E(n.TEXTURE_CUBE_MAP) : v.mipmaps.length > 0 && n.texParameteri(n.TEXTURE_CUBE_MAP, n.TEXTURE_MAX_LEVEL, v.mipmaps.length - 1), t.unbindTexture();
    } else if (ue) {
      for (let Z = 0, K = $.length; Z < K; Z++) {
        const oe = $[Z], R = i.get(oe);
        let J = n.TEXTURE_2D;
        (b.isWebGL3DRenderTarget || b.isWebGLArrayRenderTarget) && (J = b.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY), t.bindTexture(J, R.__webglTexture), tt(J, oe), ht(B.__webglFramebuffer, b, oe, n.COLOR_ATTACHMENT0 + Z, J, 0), T(oe) && E(J);
      }
      t.unbindTexture();
    } else {
      let Z = n.TEXTURE_2D;
      if ((b.isWebGL3DRenderTarget || b.isWebGLArrayRenderTarget) && (Z = b.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY), t.bindTexture(Z, ne.__webglTexture), tt(Z, v), v.mipmaps.length > 0) for (let K = 0; K < v.mipmaps.length; K++) ht(B.__webglFramebuffer[K], b, v, n.COLOR_ATTACHMENT0, Z, K);
      else ht(B.__webglFramebuffer, b, v, n.COLOR_ATTACHMENT0, Z, 0);
      T(v) ? E(Z) : v.mipmaps.length > 0 && n.texParameteri(Z, n.TEXTURE_MAX_LEVEL, v.mipmaps.length - 1), t.unbindTexture();
    }
    b.depthBuffer && en(b);
  }
  function U(b) {
    const v = b.textures;
    for (let B = 0, ne = v.length; B < ne; B++) {
      const $ = v[B];
      if (T($) && $.mipmapsAutoUpdate === true) {
        const re = w(b), ue = i.get($).__webglTexture;
        t.bindTexture(re, ue), E(re), t.unbindTexture();
      }
    }
  }
  const sn = [];
  function lt(b) {
    if (b.samples > 0) {
      if (de(b) === false) {
        const v = b.textures, B = b.width, ne = b.height;
        let $ = n.COLOR_BUFFER_BIT;
        const re = b.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, ue = i.get(b), Z = v.length > 1;
        if (Z) for (let oe = 0; oe < v.length; oe++) t.bindFramebuffer(n.FRAMEBUFFER, ue.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + oe, n.RENDERBUFFER, null), t.bindFramebuffer(n.FRAMEBUFFER, ue.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + oe, n.TEXTURE_2D, null, 0);
        t.bindFramebuffer(n.READ_FRAMEBUFFER, ue.__webglMultisampledFramebuffer), b.texture.mipmaps.length > 0 ? t.bindFramebuffer(n.DRAW_FRAMEBUFFER, ue.__webglFramebuffer[0]) : t.bindFramebuffer(n.DRAW_FRAMEBUFFER, ue.__webglFramebuffer);
        for (let oe = 0; oe < v.length; oe++) {
          if (b.resolveDepthBuffer && (b.depthBuffer && ($ |= n.DEPTH_BUFFER_BIT), b.stencilBuffer && b.resolveStencilBuffer && ($ |= n.STENCIL_BUFFER_BIT)), Z) {
            n.framebufferRenderbuffer(n.READ_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.RENDERBUFFER, ue.__webglColorRenderbuffer[oe]);
            const R = i.get(v[oe]).__webglTexture;
            n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, R, 0);
          }
          n.blitFramebuffer(0, 0, B, ne, 0, 0, B, ne, $, n.NEAREST), c === true && (sn.length = 0, sn.push(n.COLOR_ATTACHMENT0 + oe), b.depthBuffer && b.storeMultisampledDepthBuffer === false && sn.push(re), n.invalidateFramebuffer(n.READ_FRAMEBUFFER, sn));
        }
        if (t.bindFramebuffer(n.READ_FRAMEBUFFER, null), t.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), Z) for (let oe = 0; oe < v.length; oe++) {
          t.bindFramebuffer(n.FRAMEBUFFER, ue.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + oe, n.RENDERBUFFER, ue.__webglColorRenderbuffer[oe]);
          const R = i.get(v[oe]).__webglTexture;
          t.bindFramebuffer(n.FRAMEBUFFER, ue.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + oe, n.TEXTURE_2D, R, 0);
        }
        t.bindFramebuffer(n.DRAW_FRAMEBUFFER, ue.__webglMultisampledFramebuffer);
      } else if (b.depthBuffer && b.storeMultisampledDepthBuffer === false && c) {
        const v = b.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
        n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function ct(b) {
    return Math.min(s.maxSamples, b.samples);
  }
  function de(b) {
    const v = i.get(b);
    return b.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && v.__useRenderToTexture !== false;
  }
  function St(b) {
    const v = a.render.frame;
    u.get(b) !== v && (u.set(b, v), b.update());
  }
  function Pe(b, v) {
    const B = b.colorSpace, ne = b.format, $ = b.type;
    return b.isCompressedTexture === true || b.isVideoTexture === true || B !== Yi && B !== En && (Xe.getTransfer(B) === it ? (ne !== Tn || $ !== ut) && De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : Ke("WebGLTextures: Unsupported texture color space:", B)), v;
  }
  function Ue(b) {
    return typeof HTMLImageElement < "u" && b instanceof HTMLImageElement ? (l.width = b.naturalWidth || b.width, l.height = b.naturalHeight || b.height) : typeof VideoFrame < "u" && b instanceof VideoFrame ? (l.width = b.displayWidth, l.height = b.displayHeight) : (l.width = b.width, l.height = b.height), l;
  }
  this.allocateTextureUnit = Le, this.resetTextureUnits = Q, this.getTextureUnits = j, this.setTextureUnits = Se, this.setTexture2D = pe, this.setTexture2DArray = ve, this.setTexture3D = Ae, this.setTextureCube = me, this.rebindTextures = tn, this.setupRenderTarget = nn, this.updateRenderTargetMipmap = U, this.updateMultisampleRenderTarget = lt, this.setupDepthRenderbuffer = en, this.setupFrameBufferTexture = ht, this.useMultisampledRTT = de, this.dispose = W;
}
function m_(n, e) {
  function t(i, s = En) {
    let r;
    const a = Xe.getTransfer(s);
    if (i === ut) return n.UNSIGNED_BYTE;
    if (i === Ao) return n.UNSIGNED_SHORT_4_4_4_4;
    if (i === wo) return n.UNSIGNED_SHORT_5_5_5_1;
    if (i === Qc) return n.UNSIGNED_INT_5_9_9_9_REV;
    if (i === jc) return n.UNSIGNED_INT_10F_11F_11F_REV;
    if (i === Jc) return n.BYTE;
    if (i === $c) return n.SHORT;
    if (i === Es) return n.UNSIGNED_SHORT;
    if (i === bo) return n.INT;
    if (i === An) return n.UNSIGNED_INT;
    if (i === on) return n.FLOAT;
    if (i === wn) return n.HALF_FLOAT;
    if (i === eu) return n.ALPHA;
    if (i === tu) return n.RGB;
    if (i === Tn) return n.RGBA;
    if (i === si) return n.DEPTH_COMPONENT;
    if (i === Hn) return n.DEPTH_STENCIL;
    if (i === Ro) return n.RED;
    if (i === Co) return n.RED_INTEGER;
    if (i === gi) return n.RG;
    if (i === Po) return n.RG_INTEGER;
    if (i === Do) return n.RGBA_INTEGER;
    if (i === Er || i === yr || i === Tr || i === br) if (a === it) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (i === Er) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (i === yr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (i === Tr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (i === br) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (i === Er) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (i === yr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (i === Tr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (i === br) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (i === za || i === Ha || i === Ga || i === ka) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (i === za) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (i === Ha) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (i === Ga) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (i === ka) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (i === Va || i === Wa || i === Xa || i === qa || i === Ya || i === Dr || i === Za) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (i === Va || i === Wa) return a === it ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (i === Xa) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      if (i === qa) return r.COMPRESSED_R11_EAC;
      if (i === Ya) return r.COMPRESSED_SIGNED_R11_EAC;
      if (i === Dr) return r.COMPRESSED_RG11_EAC;
      if (i === Za) return r.COMPRESSED_SIGNED_RG11_EAC;
    } else return null;
    if (i === Ka || i === Ja || i === $a || i === Qa || i === ja || i === eo || i === to || i === no || i === io || i === so || i === ro || i === ao || i === oo || i === lo) if (r = e.get("WEBGL_compressed_texture_astc"), r !== null) {
      if (i === Ka) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (i === Ja) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (i === $a) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (i === Qa) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (i === ja) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (i === eo) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (i === to) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (i === no) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (i === io) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (i === so) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (i === ro) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (i === ao) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (i === oo) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (i === lo) return a === it ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (i === co || i === uo || i === ho) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
      if (i === co) return a === it ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (i === uo) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (i === ho) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (i === fo || i === po || i === Lr || i === mo) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
      if (i === fo) return r.COMPRESSED_RED_RGTC1_EXT;
      if (i === po) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (i === Lr) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (i === mo) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return i === mi ? n.UNSIGNED_INT_24_8 : n[i] !== void 0 ? n[i] : null;
  }
  return { convert: t };
}
const g_ = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, __ = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class v_ {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      const i = new vu(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, i = new Dt({ vertexShader: g_, fragmentShader: __, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new ln(new zr(20, 20), i);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class x_ extends gn {
  constructor(e, t) {
    super();
    const i = this;
    let s = null, r = 1, a = null, o = "local-floor", c = 1, l = null, u = null, h = null, f = null, d = null, g = null;
    const x = typeof XRWebGLBinding < "u", p = new v_(), m = {}, M = t.getContextAttributes();
    let T = null, E = null;
    const w = [], A = [], _ = new te();
    let y = null, N = null;
    const D = new $t();
    D.viewport = new st();
    const I = new $t();
    I.viewport = new st();
    const F = [D, I], G = new wd();
    let C = null, W = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(Y) {
      let pe = w[Y];
      return pe === void 0 && (pe = new ea(), w[Y] = pe), pe.getTargetRaySpace();
    }, this.getControllerGrip = function(Y) {
      let pe = w[Y];
      return pe === void 0 && (pe = new ea(), w[Y] = pe), pe.getGripSpace();
    }, this.getHand = function(Y) {
      let pe = w[Y];
      return pe === void 0 && (pe = new ea(), w[Y] = pe), pe.getHandSpace();
    };
    function k(Y) {
      const pe = A.indexOf(Y.inputSource);
      if (pe === -1) return;
      const ve = w[pe];
      ve !== void 0 && (ve.update(Y.inputSource, Y.frame, l || a), ve.dispatchEvent({ type: Y.type, data: Y.inputSource }));
    }
    function H() {
      s.removeEventListener("select", k), s.removeEventListener("selectstart", k), s.removeEventListener("selectend", k), s.removeEventListener("squeeze", k), s.removeEventListener("squeezestart", k), s.removeEventListener("squeezeend", k), s.removeEventListener("end", H), s.removeEventListener("inputsourceschange", ee);
      for (let Y = 0; Y < w.length; Y++) {
        const pe = A[Y];
        pe !== null && (A[Y] = null, w[Y].disconnect(pe));
      }
      C = null, W = null, p.reset();
      for (const Y in m) delete m[Y];
      if (e.setRenderTarget(T), d = null, f = null, h = null, s = null, E = null, Le.stop(), i.isPresenting = false, e.setPixelRatio(y), e.setSize(_.width, _.height, false), N !== null) {
        const Y = N.camera;
        Y.fov = N.fov, Y.zoom = N.zoom, Y.updateProjectionMatrix(), N = null;
      }
      i.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Y) {
      r = Y, i.isPresenting === true && De("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Y) {
      o = Y, i.isPresenting === true && De("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || a;
    }, this.setReferenceSpace = function(Y) {
      l = Y;
    }, this.getBaseLayer = function() {
      return f !== null ? f : d;
    }, this.getBinding = function() {
      return h === null && x && (h = new XRWebGLBinding(s, t)), h;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(Y) {
      if (s = Y, s !== null) {
        if (T = e.getRenderTarget(), s.addEventListener("select", k), s.addEventListener("selectstart", k), s.addEventListener("selectend", k), s.addEventListener("squeeze", k), s.addEventListener("squeezestart", k), s.addEventListener("squeezeend", k), s.addEventListener("end", H), s.addEventListener("inputsourceschange", ee), M.xrCompatible !== true && await t.makeXRCompatible(), y = e.getPixelRatio(), e.getSize(_), x && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let ve = null, Ae = null, me = null;
          M.depth && (me = M.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ve = M.stencil ? Hn : si, Ae = M.stencil ? mi : An);
          const be = { colorFormat: t.RGBA8, depthFormat: me, scaleFactor: r };
          h = this.getBinding(), f = h.createProjectionLayer(be), s.updateRenderState({ layers: [f] }), e.setPixelRatio(1), e.setSize(f.textureWidth, f.textureHeight, false), E = new gt(f.textureWidth, f.textureHeight, { format: Tn, type: ut, depthTexture: new Vn(f.textureWidth, f.textureHeight, Ae, void 0, void 0, void 0, void 0, void 0, void 0, ve), stencilBuffer: M.stencil, colorSpace: e.outputColorSpace, samples: M.antialias ? 4 : 0, resolveDepthBuffer: f.ignoreDepthValues === false, resolveStencilBuffer: f.ignoreDepthValues === false, storeMultisampledDepthBuffer: f.ignoreDepthValues === false, storeMultisampledStencilBuffer: f.ignoreDepthValues === false });
        } else {
          const ve = { antialias: M.antialias, alpha: true, depth: M.depth, stencil: M.stencil, framebufferScaleFactor: r };
          d = new XRWebGLLayer(s, t, ve), s.updateRenderState({ baseLayer: d }), e.setPixelRatio(1), e.setSize(d.framebufferWidth, d.framebufferHeight, false), E = new gt(d.framebufferWidth, d.framebufferHeight, { format: Tn, type: ut, colorSpace: e.outputColorSpace, stencilBuffer: M.stencil, resolveDepthBuffer: d.ignoreDepthValues === false, resolveStencilBuffer: d.ignoreDepthValues === false, storeMultisampledDepthBuffer: d.ignoreDepthValues === false, storeMultisampledStencilBuffer: d.ignoreDepthValues === false });
        }
        E.isXRRenderTarget = true, this.setFoveation(c), l = null, a = await s.requestReferenceSpace(o), Le.setContext(s), Le.start(), i.isPresenting = true, i.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null) return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return p.getDepthTexture();
    };
    function ee(Y) {
      for (let pe = 0; pe < Y.removed.length; pe++) {
        const ve = Y.removed[pe], Ae = A.indexOf(ve);
        Ae >= 0 && (A[Ae] = null, w[Ae].disconnect(ve));
      }
      for (let pe = 0; pe < Y.added.length; pe++) {
        const ve = Y.added[pe];
        let Ae = A.indexOf(ve);
        if (Ae === -1) {
          for (let be = 0; be < w.length; be++) if (be >= A.length) {
            A.push(ve), Ae = be;
            break;
          } else if (A[be] === null) {
            A[be] = ve, Ae = be;
            break;
          }
          if (Ae === -1) break;
        }
        const me = w[Ae];
        me && me.connect(ve);
      }
    }
    function X(Y, pe) {
      pe === null ? Y.matrixWorld.copy(Y.matrix) : Y.matrixWorld.multiplyMatrices(pe.matrixWorld, Y.matrix), Y.matrixWorldInverse.copy(Y.matrixWorld).invert();
    }
    this.updateCamera = function(Y) {
      if (s === null) return;
      let pe = Y.near, ve = Y.far;
      p.texture !== null && (p.depthNear > 0 && (pe = p.depthNear), p.depthFar > 0 && (ve = p.depthFar)), G.near = I.near = D.near = pe, G.far = I.far = D.far = ve, (C !== G.near || W !== G.far) && (s.updateRenderState({ depthNear: G.near, depthFar: G.far }), C = G.near, W = G.far), G.layers.mask = Y.layers.mask | 6, D.layers.mask = G.layers.mask & -5, I.layers.mask = G.layers.mask & -3;
      const Ae = Y.parent, me = G.cameras;
      X(G, Ae);
      for (let be = 0; be < me.length; be++) X(me[be], Ae);
      G.projectionMatrix.copy(D.projectionMatrix), G.projectionMatrixInverse.copy(D.projectionMatrixInverse), N === null && Y.isPerspectiveCamera && (N = { camera: Y, fov: Y.fov, zoom: Y.zoom }), Q(Y, G, Ae);
    };
    function Q(Y, pe, ve) {
      ve === null ? Y.matrix.copy(pe.matrixWorld) : (Y.matrix.copy(ve.matrixWorld), Y.matrix.invert(), Y.matrix.multiply(pe.matrixWorld)), Y.matrix.decompose(Y.position, Y.quaternion, Y.scale), Y.updateMatrixWorld(true), Y.projectionMatrix.copy(pe.projectionMatrix), Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse), Y.isPerspectiveCamera && (Y.fov = bs * 2 * Math.atan(1 / Y.projectionMatrix.elements[5]), Y.zoom = 1);
    }
    this.getCamera = function() {
      return G;
    }, this.getFoveation = function() {
      if (!(f === null && d === null)) return c;
    }, this.setFoveation = function(Y) {
      c = Y, f !== null && (f.fixedFoveation = Y), d !== null && d.fixedFoveation !== void 0 && (d.fixedFoveation = Y);
    }, this.hasDepthSensing = function() {
      return p.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return p.getMesh(G);
    }, this.getCameraTexture = function(Y) {
      return m[Y];
    };
    let j = null;
    function Se(Y, pe) {
      if (u = pe.getViewerPose(l || a), g = pe, u !== null) {
        const ve = u.views;
        d !== null && (e.setRenderTargetFramebuffer(E, d.framebuffer), e.setRenderTarget(E));
        let Ae = false;
        ve.length !== G.cameras.length && (G.cameras.length = 0, Ae = true);
        for (let Re = 0; Re < ve.length; Re++) {
          const tt = ve[Re];
          let rt = null;
          if (d !== null) rt = d.getViewport(tt);
          else {
            const Lt = h.getViewSubImage(f, tt);
            rt = Lt.viewport, Re === 0 && (e.setRenderTargetTextures(E, Lt.colorTexture, Lt.depthStencilTexture), e.setRenderTarget(E));
          }
          let Ge = F[Re];
          Ge === void 0 && (Ge = new $t(), Ge.layers.enable(Re), Ge.viewport = new st(), F[Re] = Ge), Ge.matrix.fromArray(tt.transform.matrix), Ge.matrix.decompose(Ge.position, Ge.quaternion, Ge.scale), Ge.projectionMatrix.fromArray(tt.projectionMatrix), Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(), Ge.viewport.set(rt.x, rt.y, rt.width, rt.height), Re === 0 && (G.matrix.copy(Ge.matrix), G.matrix.decompose(G.position, G.quaternion, G.scale)), Ae === true && G.cameras.push(Ge);
        }
        const me = s.enabledFeatures;
        if (me && me.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && x) {
          h = i.getBinding();
          const Re = h.getDepthInformation(ve[0]);
          Re && Re.isValid && Re.texture && p.init(Re, s.renderState);
        }
        if (me && me.includes("camera-access") && x) {
          e.state.unbindTexture(), h = i.getBinding();
          for (let Re = 0; Re < ve.length; Re++) {
            const tt = ve[Re].camera;
            if (tt) {
              let rt = m[tt];
              rt || (rt = new vu(), m[tt] = rt);
              const Ge = h.getCameraImage(tt);
              rt.sourceTexture = Ge;
            }
          }
        }
      }
      for (let ve = 0; ve < w.length; ve++) {
        const Ae = A[ve], me = w[ve];
        Ae !== null && me !== void 0 && me.update(Ae, pe, l || a);
      }
      j && j(Y, pe), pe.detectedPlanes && i.dispatchEvent({ type: "planesdetected", data: pe }), g = null;
    }
    const Le = new Ou();
    Le.setAnimationLoop(Se), this.setAnimationLoop = function(Y) {
      j = Y;
    }, this.dispose = function() {
    };
  }
}
const S_ = new Je(), Yu = new Fe();
Yu.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function M_(n, e) {
  function t(p, m) {
    p.matrixAutoUpdate === true && p.updateMatrix(), m.value.copy(p.matrix);
  }
  function i(p, m) {
    m.color.getRGB(p.fogColor.value, Iu(n)), m.isFog ? (p.fogNear.value = m.near, p.fogFar.value = m.far) : m.isFogExp2 && (p.fogDensity.value = m.density);
  }
  function s(p, m, M, T, E) {
    m.isNodeMaterial ? m.uniformsNeedUpdate = false : m.isMeshBasicMaterial ? r(p, m) : m.isMeshLambertMaterial ? (r(p, m), m.envMap && (p.envMapIntensity.value = m.envMapIntensity)) : m.isMeshToonMaterial ? (r(p, m), h(p, m)) : m.isMeshPhongMaterial ? (r(p, m), u(p, m), m.envMap && (p.envMapIntensity.value = m.envMapIntensity)) : m.isMeshStandardMaterial ? (r(p, m), f(p, m), m.isMeshPhysicalMaterial && d(p, m, E)) : m.isMeshMatcapMaterial ? (r(p, m), g(p, m)) : m.isMeshDepthMaterial ? r(p, m) : m.isMeshDistanceMaterial ? (r(p, m), x(p, m)) : m.isMeshNormalMaterial ? r(p, m) : m.isLineBasicMaterial ? (a(p, m), m.isLineDashedMaterial && o(p, m)) : m.isPointsMaterial ? c(p, m, M, T) : m.isSpriteMaterial ? l(p, m) : m.isShadowMaterial ? (p.color.value.copy(m.color), p.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = false);
  }
  function r(p, m) {
    p.opacity.value = m.opacity, m.color && p.diffuse.value.copy(m.color), m.emissive && p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity), m.map && (p.map.value = m.map, t(m.map, p.mapTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, t(m.alphaMap, p.alphaMapTransform)), m.bumpMap && (p.bumpMap.value = m.bumpMap, t(m.bumpMap, p.bumpMapTransform), p.bumpScale.value = m.bumpScale, m.side === Ct && (p.bumpScale.value *= -1)), m.normalMap && (p.normalMap.value = m.normalMap, t(m.normalMap, p.normalMapTransform), p.normalScale.value.copy(m.normalScale), m.side === Ct && p.normalScale.value.negate()), m.displacementMap && (p.displacementMap.value = m.displacementMap, t(m.displacementMap, p.displacementMapTransform), p.displacementScale.value = m.displacementScale, p.displacementBias.value = m.displacementBias), m.emissiveMap && (p.emissiveMap.value = m.emissiveMap, t(m.emissiveMap, p.emissiveMapTransform)), m.specularMap && (p.specularMap.value = m.specularMap, t(m.specularMap, p.specularMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest);
    const M = e.get(m), T = M.envMap, E = M.envMapRotation;
    T && (p.envMap.value = T, p.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(E)).transpose(), T.isCubeTexture && T.isRenderTargetTexture === false && p.envMapRotation.value.premultiply(Yu), p.reflectivity.value = m.reflectivity, p.ior.value = m.ior, p.refractionRatio.value = m.refractionRatio), m.lightMap && (p.lightMap.value = m.lightMap, p.lightMapIntensity.value = m.lightMapIntensity, t(m.lightMap, p.lightMapTransform)), m.aoMap && (p.aoMap.value = m.aoMap, p.aoMapIntensity.value = m.aoMapIntensity, t(m.aoMap, p.aoMapTransform));
  }
  function a(p, m) {
    p.diffuse.value.copy(m.color), p.opacity.value = m.opacity, m.map && (p.map.value = m.map, t(m.map, p.mapTransform));
  }
  function o(p, m) {
    p.dashSize.value = m.dashSize, p.totalSize.value = m.dashSize + m.gapSize, p.scale.value = m.scale;
  }
  function c(p, m, M, T) {
    p.diffuse.value.copy(m.color), p.opacity.value = m.opacity, p.size.value = m.size * M, p.scale.value = T * 0.5, m.map && (p.map.value = m.map, t(m.map, p.uvTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, t(m.alphaMap, p.alphaMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest);
  }
  function l(p, m) {
    p.diffuse.value.copy(m.color), p.opacity.value = m.opacity, p.rotation.value = m.rotation, m.map && (p.map.value = m.map, t(m.map, p.mapTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, t(m.alphaMap, p.alphaMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest);
  }
  function u(p, m) {
    p.specular.value.copy(m.specular), p.shininess.value = Math.max(m.shininess, 1e-4);
  }
  function h(p, m) {
    m.gradientMap && (p.gradientMap.value = m.gradientMap);
  }
  function f(p, m) {
    p.metalness.value = m.metalness, m.metalnessMap && (p.metalnessMap.value = m.metalnessMap, t(m.metalnessMap, p.metalnessMapTransform)), p.roughness.value = m.roughness, m.roughnessMap && (p.roughnessMap.value = m.roughnessMap, t(m.roughnessMap, p.roughnessMapTransform)), m.envMap && (p.envMapIntensity.value = m.envMapIntensity);
  }
  function d(p, m, M) {
    p.ior.value = m.ior, m.diffuseRoughness > 0 && (p.diffuseRoughness.value = m.diffuseRoughness, m.diffuseRoughnessMap && (p.diffuseRoughnessMap.value = m.diffuseRoughnessMap, t(m.diffuseRoughnessMap, p.diffuseRoughnessMapTransform))), m.sheen > 0 && (p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen), p.sheenRoughness.value = m.sheenRoughness, m.sheenColorMap && (p.sheenColorMap.value = m.sheenColorMap, t(m.sheenColorMap, p.sheenColorMapTransform)), m.sheenRoughnessMap && (p.sheenRoughnessMap.value = m.sheenRoughnessMap, t(m.sheenRoughnessMap, p.sheenRoughnessMapTransform))), m.clearcoat > 0 && (p.clearcoat.value = m.clearcoat, p.clearcoatRoughness.value = m.clearcoatRoughness, m.clearcoatMap && (p.clearcoatMap.value = m.clearcoatMap, t(m.clearcoatMap, p.clearcoatMapTransform)), m.clearcoatRoughnessMap && (p.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap, t(m.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)), m.clearcoatNormalMap && (p.clearcoatNormalMap.value = m.clearcoatNormalMap, t(m.clearcoatNormalMap, p.clearcoatNormalMapTransform), p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), m.side === Ct && p.clearcoatNormalScale.value.negate())), m.dispersion > 0 && (p.dispersion.value = m.dispersion), m.retroreflectivity > 0 && (p.retroreflectivity.value = m.retroreflectivity), m.iridescence > 0 && (p.iridescence.value = m.iridescence, p.iridescenceIOR.value = m.iridescenceIOR, p.iridescenceThicknessMinimum.value = m.iridescenceThicknessMinimum, p.iridescenceThicknessMaximum.value = m.iridescenceThicknessMaximum, m.iridescenceMap && (p.iridescenceMap.value = m.iridescenceMap, t(m.iridescenceMap, p.iridescenceMapTransform)), m.iridescenceThicknessMap && (p.iridescenceThicknessMap.value = m.iridescenceThicknessMap, t(m.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))), m.transmission > 0 && (p.transmission.value = m.transmission, p.transmissionSamplerMap.value = M.texture, p.transmissionSamplerSize.value.set(M.width, M.height), m.transmissionMap && (p.transmissionMap.value = m.transmissionMap, t(m.transmissionMap, p.transmissionMapTransform)), p.thickness.value = m.thickness, m.thicknessMap && (p.thicknessMap.value = m.thicknessMap, t(m.thicknessMap, p.thicknessMapTransform)), p.attenuationDistance.value = m.attenuationDistance, p.attenuationColor.value.copy(m.attenuationColor)), m.anisotropy > 0 && (p.anisotropyVector.value.set(m.anisotropy * Math.cos(m.anisotropyRotation), m.anisotropy * Math.sin(m.anisotropyRotation)), m.anisotropyMap && (p.anisotropyMap.value = m.anisotropyMap, t(m.anisotropyMap, p.anisotropyMapTransform))), p.specularIntensity.value = m.specularIntensity, p.specularColor.value.copy(m.specularColor), m.specularColorMap && (p.specularColorMap.value = m.specularColorMap, t(m.specularColorMap, p.specularColorMapTransform)), m.specularIntensityMap && (p.specularIntensityMap.value = m.specularIntensityMap, t(m.specularIntensityMap, p.specularIntensityMapTransform));
  }
  function g(p, m) {
    m.matcap && (p.matcap.value = m.matcap);
  }
  function x(p, m) {
    const M = e.get(m).light;
    p.referencePosition.value.setFromMatrixPosition(M.matrixWorld), p.nearDistance.value = M.shadow.camera.near, p.farDistance.value = M.shadow.camera.far;
  }
  return { refreshFogUniforms: i, refreshMaterialUniforms: s };
}
function E_(n, e, t, i) {
  let s = {}, r = {};
  function a(M, T) {
    const E = T.program;
    i.uniformBlockBinding(M, E, s[M.id]);
  }
  function o(M, T) {
    let E = s[M.id];
    E === void 0 && (g(M), E = c(M), s[M.id] = E, M.addEventListener("dispose", p));
    const w = T.program;
    i.updateUBOMapping(M, w);
    const A = e.render.frame;
    r[M.id] !== A && (l(M), r[M.id] = A);
  }
  function c(M) {
    const T = n.createBuffer(), E = M.__size, w = M.usage;
    return n.bindBuffer(n.UNIFORM_BUFFER, T), n.bufferData(n.UNIFORM_BUFFER, E, w), n.bindBuffer(n.UNIFORM_BUFFER, null), T;
  }
  function l(M) {
    const T = s[M.id], E = M.uniforms, w = M.__cache;
    n.bindBuffer(n.UNIFORM_BUFFER, T);
    for (let A = 0, _ = E.length; A < _; A++) {
      const y = E[A];
      if (Array.isArray(y)) for (let N = 0, D = y.length; N < D; N++) u(y[N], A, N, w);
      else u(y, A, 0, w);
    }
    n.bindBuffer(n.UNIFORM_BUFFER, null);
  }
  function u(M, T, E, w) {
    if (f(M, T, E, w) === true) {
      const A = M.__offset, _ = M.value;
      if (Array.isArray(_)) {
        let y = 0;
        for (let N = 0; N < _.length; N++) {
          const D = _[N], I = x(D, true);
          h(D, M.__data, y), y += I.storage / Float32Array.BYTES_PER_ELEMENT;
        }
      } else h(_, M.__data, 0);
      n.bufferSubData(n.UNIFORM_BUFFER, A, M.__data);
    }
  }
  function h(M, T, E) {
    typeof M == "number" || typeof M == "boolean" ? T[E] = M : M.isMatrix3 ? (T[E] = M.elements[0], T[E + 1] = M.elements[1], T[E + 2] = M.elements[2], T[E + 3] = 0, T[E + 4] = M.elements[3], T[E + 5] = M.elements[4], T[E + 6] = M.elements[5], T[E + 7] = 0, T[E + 8] = M.elements[6], T[E + 9] = M.elements[7], T[E + 10] = M.elements[8], T[E + 11] = 0) : ArrayBuffer.isView(M) ? T.set(M.subarray(0, T.length - E), E) : M.toArray(T, E);
  }
  function f(M, T, E, w) {
    const A = M.value, _ = T + "_" + E;
    if (Array.isArray(A)) {
      w[_] === void 0 && (w[_] = []);
      const y = w[_];
      let N = false;
      for (let D = 0; D < A.length; D++) d(A[D], y, D) === true && (N = true);
      return N;
    }
    return d(A, w, _);
  }
  function d(M, T, E) {
    if (T[E] === void 0) return typeof M == "number" || typeof M == "boolean" ? T[E] = M : ArrayBuffer.isView(M) ? T[E] = M.slice() : T[E] = M.clone(), true;
    {
      const w = T[E];
      if (typeof M == "number" || typeof M == "boolean") {
        if (w !== M) return T[E] = M, true;
      } else {
        if (ArrayBuffer.isView(M)) return true;
        if (w.equals(M) === false) return w.copy(M), true;
      }
    }
    return false;
  }
  function g(M) {
    const T = M.uniforms;
    let E = 0;
    const w = 16;
    for (let _ = 0, y = T.length; _ < y; _++) {
      const N = Array.isArray(T[_]) ? T[_] : [T[_]];
      for (let D = 0, I = N.length; D < I; D++) {
        const F = N[D], G = Array.isArray(F.value) ? F.value : [F.value], C = Array.isArray(T[_]) || Array.isArray(F.value);
        let W = E;
        for (let H = 0, ee = G.length; H < ee; H++) {
          const X = G[H], Q = x(X, C), j = E % w, Se = j % Q.boundary, Le = j + Se;
          E += Se, Le !== 0 && w - Le < Q.storage && (E += w - Le), H === 0 && (W = E), E += Q.storage;
        }
        const k = F.type === "int" ? Int32Array : F.type === "uint" ? Uint32Array : Float32Array;
        F.__data = new k((E - W) / Float32Array.BYTES_PER_ELEMENT), F.__offset = W;
      }
    }
    const A = E % w;
    return A > 0 && (E += w - A), M.__size = E, M.__cache = {}, this;
  }
  function x(M, T) {
    const E = { boundary: 0, storage: 0 };
    return typeof M == "number" || typeof M == "boolean" ? (E.boundary = 4, E.storage = 4) : M.isVector2 ? (E.boundary = 8, E.storage = 8) : M.isVector3 || M.isColor ? (E.boundary = 16, E.storage = 12) : M.isVector4 ? (E.boundary = 16, E.storage = 16) : M.isMatrix3 ? (E.boundary = 16, E.storage = 48) : M.isMatrix4 ? (E.boundary = 16, E.storage = 64) : M.isTexture ? De("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(M) ? (E.boundary = 16, E.storage = M.byteLength) : De("WebGLRenderer: Unsupported uniform value type.", M), T === true && (E.boundary = 16, E.storage = Math.ceil(E.storage / 16) * 16), E;
  }
  function p(M) {
    const T = M.target;
    T.removeEventListener("dispose", p), n.deleteBuffer(s[T.id]), delete s[T.id], delete r[T.id];
  }
  function m() {
    for (const M in s) n.deleteBuffer(s[M]);
    s = {}, r = {};
  }
  return { bind: a, update: o, dispose: m };
}
const y_ = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]);
let xn = null;
function T_() {
  return xn === null && (xn = new mu(y_, 16, 16, gi, wn), xn.name = "DFG_LUT", xn.minFilter = Pt, xn.magFilter = Pt, xn.wrapS = zn, xn.wrapT = zn, xn.generateMipmaps = false, xn.needsUpdate = true), xn;
}
class yx {
  constructor(e = {}) {
    const { canvas: t = Hh(), context: i = null, depth: s = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: c = true, preserveDrawingBuffer: l = false, powerPreference: u = "default", failIfMajorPerformanceCaveat: h = false, reversedDepthBuffer: f = false, outputBufferType: d = ut } = e;
    this.isWebGLRenderer = true;
    let g;
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      g = i.getContextAttributes().alpha;
    } else g = a;
    const x = d, p = /* @__PURE__ */ new Set([Do, Po, Co]), m = /* @__PURE__ */ new Set([ut, An, Es, mi, Ao, wo]), M = new Uint32Array(4), T = new Int32Array(4), E = { textures: [], min: [], max: [], resolution: [] };
    let w = null, A = null;
    const _ = [], y = [];
    let N = null;
    this.domElement = t, this.debug = { checkShaderErrors: true, diagnostics: { keywords: false }, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = Gn, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const D = this;
    let I = false, F = null, G = null, C = null, W = null;
    this._outputColorSpace = qe;
    let k = 0, H = 0, ee = null, X = -1, Q = null;
    const j = new st(), Se = new st();
    let Le = null;
    const Y = new He(0);
    let pe = 0, ve = t.width, Ae = t.height, me = 1, be = null, $e = null;
    const Re = new st(0, 0, ve, Ae), tt = new st(0, 0, ve, Ae);
    let rt = false;
    const Ge = new As(), Lt = new Oo();
    let xt = false, qt = false;
    const ht = new Je(), _n = new P(), bt = new st(), en = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true };
    let tn = false;
    function nn() {
      return ee === null ? me : 1;
    }
    let U = i;
    function sn(S, L) {
      return t.getContext(S, L);
    }
    let lt, ct, de, St, Pe, Ue, b, v, B, ne, $, re, ue, Z, K, oe, R, J, q, le, se, ae, Te;
    try {
      const S = { alpha: true, depth: s, stencil: r, antialias: o, premultipliedAlpha: c, preserveDrawingBuffer: l, powerPreference: u, failIfMajorPerformanceCaveat: h };
      if ("setAttribute" in t && t.setAttribute("data-engine", "three.js r187"), t.addEventListener("webglcontextlost", we, false), t.addEventListener("webglcontextrestored", Oe, false), t.addEventListener("webglcontextcreationerror", ge, false), U === null) {
        const L = "webgl2";
        if (U = sn(L, S), U === null) throw sn(L) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      Be();
    } catch (S) {
      throw t.removeEventListener("webglcontextlost", we, false), t.removeEventListener("webglcontextrestored", Oe, false), t.removeEventListener("webglcontextcreationerror", ge, false), Ke("WebGLRenderer: " + S.message), S;
    }
    function Be() {
      lt = new Rg(U), lt.init(), se = new m_(U, lt), ct = new _g(U, lt, e, se), de = new d_(U, lt), ct.reversedDepthBuffer && f && de.buffers.depth.setReversed(true), G = U.createFramebuffer(), C = U.createFramebuffer(), W = U.createFramebuffer(), St = new Dg(U), Pe = new j0(), Ue = new p_(U, lt, de, Pe, ct, se, St), b = new wg(D), v = new Id(U), ae = new mg(U, v), B = new Cg(U, v, St, ae), ne = new Ig(U, B, v, ae, St), J = new Lg(U, ct, Ue), K = new vg(Pe), $ = new Q0(D, b, lt, ct, ae, K), re = new M_(D, Pe), ue = new t_(), Z = new o_(lt), R = new pg(D, b, de, ne, g, c), oe = new f_(D, ne, ct), Te = new E_(U, St, ct, de), q = new gg(U, lt, St), le = new Pg(U, lt, St), St.programs = $.programs, D.capabilities = ct, D.extensions = lt, D.properties = Pe, D.renderLists = ue, D.shadowMap = oe, D.state = de, D.info = St;
    }
    x !== ut && (N = new Ng(x, t.width, t.height, o, s, r));
    const ie = new x_(D, U);
    this.xr = ie, this.getContext = function() {
      return U;
    }, this.getContextAttributes = function() {
      return U.getContextAttributes();
    }, this.forceContextLoss = function() {
      const S = lt.get("WEBGL_lose_context");
      S && S.loseContext();
    }, this.forceContextRestore = function() {
      const S = lt.get("WEBGL_lose_context");
      S && S.restoreContext();
    }, this.getPixelRatio = function() {
      return me;
    }, this.setPixelRatio = function(S) {
      S !== void 0 && (me = S, this.setSize(ve, Ae, false));
    }, this.getSize = function(S) {
      return S.set(ve, Ae);
    }, this.setSize = function(S, L, V = true) {
      if (ie.isPresenting) {
        De("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      ve = S, Ae = L, t.width = Math.floor(S * me), t.height = Math.floor(L * me), V === true && (t.style.width = S + "px", t.style.height = L + "px"), N !== null && N.setSize(t.width, t.height), this.setViewport(0, 0, S, L);
    }, this.getDrawingBufferSize = function(S) {
      return S.set(ve * me, Ae * me).floor();
    }, this.setDrawingBufferSize = function(S, L, V) {
      ve = S, Ae = L, me = V, t.width = Math.floor(S * V), t.height = Math.floor(L * V), this.setViewport(0, 0, S, L);
    }, this.setEffects = function(S) {
      if (x === ut) {
        Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (S) {
        for (let L = 0; L < S.length; L++) if (S[L].isOutputPass === true) {
          De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
          break;
        }
      }
      N.setEffects(S || []);
    }, this.getCurrentViewport = function(S) {
      return S.copy(j);
    }, this.getViewport = function(S) {
      return S.copy(Re);
    }, this.setViewport = function(S, L, V, O) {
      S.isVector4 ? Re.set(S.x, S.y, S.z, S.w) : Re.set(S, L, V, O), de.viewport(j.copy(Re).multiplyScalar(nn()).round());
    }, this.getScissor = function(S) {
      return S.copy(tt);
    }, this.setScissor = function(S, L, V, O) {
      S.isVector4 ? tt.set(S.x, S.y, S.z, S.w) : tt.set(S, L, V, O), de.scissor(Se.copy(tt).multiplyScalar(nn()).round());
    }, this.getScissorTest = function() {
      return rt;
    }, this.setScissorTest = function(S) {
      de.setScissorTest(rt = S);
    }, this.setOpaqueSort = function(S) {
      be = S;
    }, this.setTransparentSort = function(S) {
      $e = S;
    }, this.getClearColor = function(S) {
      return S.copy(R.getClearColor());
    }, this.setClearColor = function() {
      R.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return R.getClearAlpha();
    }, this.setClearAlpha = function() {
      R.setClearAlpha(...arguments);
    }, this.clear = function(S = true, L = true, V = true) {
      let O = 0;
      if (S) {
        let z = false;
        if (ee !== null) {
          const he = ee.texture.format;
          z = p.has(he);
        }
        if (z) {
          const he = ee.texture.type, xe = m.has(he), ce = R.getClearColor(), _e = R.getClearAlpha(), ye = ce.r, Ne = ce.g, ke = ce.b;
          xe ? (M[0] = ye, M[1] = Ne, M[2] = ke, M[3] = _e, U.clearBufferuiv(U.COLOR, 0, M)) : (T[0] = ye, T[1] = Ne, T[2] = ke, T[3] = _e, U.clearBufferiv(U.COLOR, 0, T));
        } else O |= U.COLOR_BUFFER_BIT;
      }
      L && (O |= U.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(true)), V && (O |= U.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), O !== 0 && U.clear(O);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.setNodesHandler = function(S) {
      S.setRenderer(this), F = S;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", we, false), t.removeEventListener("webglcontextrestored", Oe, false), t.removeEventListener("webglcontextcreationerror", ge, false), R.dispose(), ue.dispose(), Z.dispose(), Ue.dispose(), Pe.dispose(), b.dispose(), ne.dispose(), B.dispose(), ae.dispose(), Te.dispose(), $.dispose(), ie.dispose(), ie.removeEventListener("sessionstart", Yo), ie.removeEventListener("sessionend", Zo), ai.stop();
    };
    function we(S) {
      S.preventDefault(), Ur("WebGLRenderer: Context Lost."), I = true;
    }
    function Oe() {
      Ur("WebGLRenderer: Context Restored."), I = false;
      const S = St.autoReset, L = oe.enabled, V = oe.autoUpdate, O = oe.needsUpdate, z = oe.type;
      Be(), St.autoReset = S, oe.enabled = L, oe.autoUpdate = V, oe.needsUpdate = O, oe.type = z;
    }
    function ge(S) {
      Ke("WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage);
    }
    function nt(S) {
      const L = S.target;
      L.removeEventListener("dispose", nt), At(L);
    }
    function At(S) {
      Yn(S), Pe.remove(S);
    }
    function Yn(S) {
      const L = Pe.get(S).programs;
      L !== void 0 && (L.forEach(function(V) {
        $.releaseProgram(V);
      }), S.isShaderMaterial && $.releaseShaderCache(S));
    }
    this.renderBufferDirect = function(S, L, V, O, z, he) {
      L === null && (L = en);
      const xe = z.isMesh && z.matrixWorld.determinantAffine() < 0, ce = rh(S, L, V, O, z);
      de.setMaterial(O, xe);
      let _e = V.index, ye = 1;
      if (O.wireframe === true) {
        if (_e = B.getWireframeAttribute(V), _e === void 0) return;
        ye = 2;
      }
      const Ne = V.drawRange, ke = V.attributes.position;
      let Me = Ne.start * ye, Ve = (Ne.start + Ne.count) * ye;
      he !== null && (Me = Math.max(Me, he.start * ye), Ve = Math.min(Ve, (he.start + he.count) * ye)), _e !== null ? (Me = Math.max(Me, 0), Ve = Math.min(Ve, _e.count)) : ke != null && (Me = Math.max(Me, 0), Ve = Math.min(Ve, ke.count));
      const pt = Ve - Me;
      if (pt < 0 || pt === 1 / 0) return;
      ae.setup(z, O, ce, V, _e);
      let ot, at = q;
      if (_e !== null && (ot = v.get(_e), at = le, at.setIndex(ot)), z.isMesh) O.wireframe === true ? (de.setLineWidth(O.wireframeLinewidth * nn()), at.setMode(U.LINES)) : at.setMode(U.TRIANGLES);
      else if (z.isLine) {
        let Bt = O.linewidth;
        Bt === void 0 && (Bt = 1), de.setLineWidth(Bt * nn()), z.isLineSegments ? at.setMode(U.LINES) : z.isLineLoop ? at.setMode(U.LINE_LOOP) : at.setMode(U.LINE_STRIP);
      } else z.isPoints ? at.setMode(U.POINTS) : z.isSprite && at.setMode(U.TRIANGLES);
      if (z.isBatchedMesh) if (lt.get("WEBGL_multi_draw")) at.renderMultiDraw(z._multiDrawStarts, z._multiDrawCounts, z._multiDrawCount);
      else {
        const Bt = z._multiDrawStarts, Ee = z._multiDrawCounts, kt = z._multiDrawCount, je = _e ? v.get(_e).bytesPerElement : 1, oi = Pe.get(O).currentProgram.getUniforms();
        for (let zt = 0; zt < kt; zt++) oi.setValue(U, "_gl_DrawID", zt), at.render(Bt[zt] / je, Ee[zt]);
      }
      else if (z.isInstancedMesh) at.renderInstances(Me, pt, z.count);
      else if (V.isInstancedBufferGeometry) {
        const Bt = V._maxInstanceCount !== void 0 ? V._maxInstanceCount : 1 / 0, Ee = Math.min(V.instanceCount, Bt);
        at.renderInstances(Me, pt, Ee);
      } else at.render(Me, pt);
    };
    function qo(S, L, V, O) {
      F !== null && S.isNodeMaterial && F.setObject(O, S), xt === true && K.setState(S, V, false), S.transparent === true && S.side === Qt && S.forceSinglePass === false ? (S.side = Ct, S.needsUpdate = true, $i(S, L, O), S.side = ii, S.needsUpdate = true, $i(S, L, O), S.side = Qt) : $i(S, L, O);
    }
    this.compile = function(S, L, V = null) {
      V === null && (V = S), F !== null && F.renderStart(S, L, V), A = Z.get(V), A.init(L), y.push(A), V.traverseVisible(function(z) {
        z.isLight && z.layers.test(L.layers) && (A.pushLight(z), z.castShadow && A.pushShadow(z));
      }), S !== V && S.traverseVisible(function(z) {
        z.isLight && z.layers.test(L.layers) && (A.pushLight(z), z.castShadow && A.pushShadow(z));
      }), A.setupLights(), F !== null && F.updateLights(A.state.lightsArray), qt = this.localClippingEnabled, xt = K.init(this.clippingPlanes, qt), xt === true && K.setGlobalState(this.clippingPlanes, L), F !== null && oe.render(A.state.shadowsArray, V, L);
      const O = /* @__PURE__ */ new Set();
      return S.traverse(function(z) {
        if (!(z.isMesh || z.isPoints || z.isLine || z.isSprite)) return;
        const he = z.material;
        if (he) if (Array.isArray(he)) for (let xe = 0; xe < he.length; xe++) {
          const ce = he[xe];
          qo(ce, V, L, z), O.add(ce);
        }
        else qo(he, V, L, z), O.add(he);
      }), A = y.pop(), F !== null && F.renderEnd(), O;
    }, this.compileAsync = function(S, L, V = null) {
      const O = this.compile(S, L, V);
      return new Promise((z) => {
        function he() {
          if (O.forEach(function(xe) {
            const _e = Pe.get(xe).currentProgram;
            (_e === void 0 || _e.isReady()) && O.delete(xe);
          }), O.size === 0) {
            z(S);
            return;
          }
          setTimeout(he, 10);
        }
        lt.get("KHR_parallel_shader_compile") !== null ? he() : setTimeout(he, 10);
      });
    };
    let Vr = null;
    function ih(S) {
      Vr && Vr(S);
    }
    function Yo() {
      ai.stop();
    }
    function Zo() {
      ai.start();
    }
    const ai = new Ou();
    ai.setAnimationLoop(ih), typeof self < "u" && ai.setContext(self), this.setAnimationLoop = function(S) {
      Vr = S, ie.setAnimationLoop(S), S === null ? ai.stop() : ai.start();
    }, ie.addEventListener("sessionstart", Yo), ie.addEventListener("sessionend", Zo), this.render = function(S, L) {
      if (L !== void 0 && L.isCamera !== true) {
        Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (I === true) return;
      F !== null && F.renderStart(S, L);
      const V = ie.enabled === true && ie.isPresenting === true, O = N !== null && (ee === null || V) && N.begin(D, ee);
      if (S.matrixWorldAutoUpdate === true && S.updateMatrixWorld(), L.parent === null && L.matrixWorldAutoUpdate === true && L.updateMatrixWorld(), ie.enabled === true && ie.isPresenting === true && (N === null || N.isCompositing() === false) && (ie.cameraAutoUpdate === true && ie.updateCamera(L), L = ie.getCamera()), S.isScene === true && S.onBeforeRender(D, S, L, ee), A = Z.get(S, y.length), A.init(L), A.state.textureUnits = Ue.getTextureUnits(), y.push(A), ht.multiplyMatrices(L.projectionMatrix, L.matrixWorldInverse), L.isArrayCamera ? Lt.setFromArrayCamera(L) : Ge.setFromProjectionMatrix(ht, pn, L.reversedDepth), qt = this.localClippingEnabled, xt = K.init(this.clippingPlanes, qt), w = ue.get(S, _.length), w.init(), _.push(w), this.info.render.frame++, ie.enabled === true && ie.isPresenting === true) {
        const xe = D.xr.getDepthSensingMesh();
        xe !== null && Wr(xe, L, -1 / 0, D.sortObjects);
      }
      Wr(S, L, 0, D.sortObjects), w.finish(), F !== null && F.updateLights(A.state.lightsArray), D.sortObjects === true && w.sort(be, $e), tn = ie.enabled === false || ie.isPresenting === false || ie.hasDepthSensing() === false, tn && R.addToRenderList(w, S), this.info.autoReset === true && this.info.reset(), xt === true && K.beginShadows();
      const z = A.state.shadowsArray;
      if (oe.render(z, S, L), xt === true && K.endShadows(), (O && N.hasRenderPass()) === false) {
        const xe = w.opaque, ce = w.transmissive;
        if (A.setupLights(), L.isArrayCamera) {
          const _e = L.cameras;
          if (ce.length > 0) for (let ye = 0, Ne = _e.length; ye < Ne; ye++) {
            const ke = _e[ye];
            Jo(xe, ce, S, ke);
          }
          tn && R.render(S);
          for (let ye = 0, Ne = _e.length; ye < Ne; ye++) {
            const ke = _e[ye];
            Ko(w, S, ke, ke.viewport);
          }
        } else ce.length > 0 && Jo(xe, ce, S, L), tn && R.render(S), Ko(w, S, L);
      }
      ee !== null && H === 0 && (Ue.updateMultisampleRenderTarget(ee), Ue.updateRenderTargetMipmap(ee)), O && N.end(D), S.isScene === true && S.onAfterRender(D, S, L), ae.resetDefaultState(), X = -1, Q = null, y.pop(), y.length > 0 ? (A = y[y.length - 1], Ue.setTextureUnits(A.state.textureUnits), xt === true && K.setGlobalState(D.clippingPlanes, A.state.camera)) : A = null, _.pop(), _.length > 0 ? w = _[_.length - 1] : w = null, F !== null && F.renderEnd();
    };
    function Wr(S, L, V, O) {
      if (S.visible === false) return;
      if (S.layers.test(L.layers)) {
        if (S.isGroup) V = S.renderOrder;
        else if (S.isLOD) S.autoUpdate === true && S.update(L);
        else if (S.isLight) A.pushLight(S), S.castShadow && A.pushShadow(S);
        else if (S.isSprite) {
          const xe = L.isArrayCamera ? Lt : Ge;
          if (!S.frustumCulled || S.intersectsFrustum(xe)) {
            O && bt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ht);
            const ce = ne.update(S), _e = S.material;
            _e.visible && w.push(S, ce, _e, V, bt.z, null, L);
          }
        } else if (S.isMesh || S.isLine || S.isPoints) {
          const xe = L.isArrayCamera ? Lt : Ge;
          if (!S.frustumCulled || S.intersectsFrustum(xe)) {
            const ce = ne.update(S), _e = S.material;
            if (O && (S.boundingSphere !== void 0 ? (S.boundingSphere === null && S.computeBoundingSphere(), bt.copy(S.boundingSphere.center)) : (ce.boundingSphere === null && ce.computeBoundingSphere(), bt.copy(ce.boundingSphere.center)), bt.applyMatrix4(S.matrixWorld).applyMatrix4(ht)), Array.isArray(_e)) {
              const ye = ce.groups;
              for (let Ne = 0, ke = ye.length; Ne < ke; Ne++) {
                const Me = ye[Ne], Ve = _e[Me.materialIndex];
                Ve && Ve.visible && w.push(S, ce, Ve, V, bt.z, Me, L);
              }
            } else _e.visible && w.push(S, ce, _e, V, bt.z, null, L);
          }
        }
      }
      const he = S.children;
      for (let xe = 0, ce = he.length; xe < ce; xe++) Wr(he[xe], L, V, O);
    }
    function Ko(S, L, V, O) {
      const { opaque: z, transmissive: he, transparent: xe } = S;
      A.setupLightsView(V), xt === true && K.setGlobalState(D.clippingPlanes, V), O && de.viewport(j.copy(O)), z.length > 0 && Ns(z, L, V), he.length > 0 && Ns(he, L, V), xe.length > 0 && Ns(xe, L, V), de.buffers.depth.setTest(true), de.buffers.depth.setMask(true), de.buffers.color.setMask(true), de.setPolygonOffset(false);
    }
    function Jo(S, L, V, O) {
      if ((V.isScene === true ? V.overrideMaterial : null) !== null) return;
      if (A.state.transmissionRenderTarget[O.id] === void 0) {
        const Me = lt.has("EXT_color_buffer_half_float") || lt.has("EXT_color_buffer_float");
        A.state.transmissionRenderTarget[O.id] = new gt(1, 1, { generateMipmaps: true, type: Me ? wn : ut, minFilter: ti, samples: Math.max(4, ct.samples), stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, colorSpace: Xe.workingColorSpace });
      }
      const he = A.state.transmissionRenderTarget[O.id], xe = O.viewport || j;
      he.setSize(xe.z * D.transmissionResolutionScale, xe.w * D.transmissionResolutionScale);
      const ce = D.getRenderTarget(), _e = D.getActiveCubeFace(), ye = D.getActiveMipmapLevel();
      D.setRenderTarget(he), D.getClearColor(Y), pe = D.getClearAlpha(), pe < 1 && D.setClearColor(16777215, 0.5), D.clear(), tn && R.render(V);
      const Ne = D.toneMapping;
      D.toneMapping = Gn;
      const ke = O.viewport;
      if (O.viewport !== void 0 && (O.viewport = void 0), A.setupLightsView(O), xt === true && K.setGlobalState(D.clippingPlanes, O), Ns(S, V, O), Ue.updateMultisampleRenderTarget(he), Ue.updateRenderTargetMipmap(he), lt.has("WEBGL_multisampled_render_to_texture") === false) {
        let Me = false;
        for (let Ve = 0, pt = L.length; Ve < pt; Ve++) {
          const ot = L[Ve], { object: at, geometry: Bt, material: Ee, group: kt } = ot;
          if (Ee.side === Qt && at.layers.test(O.layers)) {
            const je = Ee.side;
            Ee.side = Ct, Ee.needsUpdate = true, $o(at, V, O, Bt, Ee, kt), Ee.side = je, Ee.needsUpdate = true, Me = true;
          }
        }
        Me === true && (Ue.updateMultisampleRenderTarget(he), Ue.updateRenderTargetMipmap(he));
      }
      D.setRenderTarget(ce, _e, ye), D.setClearColor(Y, pe), ke !== void 0 && (O.viewport = ke), D.toneMapping = Ne;
    }
    function Ns(S, L, V) {
      const O = L.isScene === true ? L.overrideMaterial : null;
      for (let z = 0, he = S.length; z < he; z++) {
        const xe = S[z], { object: ce, geometry: _e, group: ye } = xe;
        let Ne = xe.material;
        Ne.allowOverride === true && O !== null && (Ne = O), ce.layers.test(V.layers) && $o(ce, L, V, _e, Ne, ye);
      }
    }
    function $o(S, L, V, O, z, he) {
      F !== null && z.isNodeMaterial && F.setObject(S, z), S.onBeforeRender(D, L, V, O, z, he), S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse, S.matrixWorld), S.normalMatrix.getNormalMatrix(S.modelViewMatrix), z.onBeforeRender(D, L, V, O, S, he), z.transparent === true && z.side === Qt && z.forceSinglePass === false ? (z.side = Ct, z.needsUpdate = true, D.renderBufferDirect(V, L, O, z, S, he), z.side = ii, z.needsUpdate = true, D.renderBufferDirect(V, L, O, z, S, he), z.side = Qt) : D.renderBufferDirect(V, L, O, z, S, he), S.onAfterRender(D, L, V, O, z, he);
    }
    function Qo(S) {
      let L = 0;
      for (const V of S) V.texture !== null && L++;
      return L;
    }
    function $i(S, L, V) {
      L.isScene !== true && (L = en);
      const O = Pe.get(S), z = A.state.lights, he = A.state.shadowsArray, xe = z.state.version, ce = $.getParameters(S, z.state, he, L, V, A.state.lightProbeGridArray), _e = $.getProgramCacheKey(ce);
      let ye = O.programs;
      O.environment = S.isMeshStandardMaterial || S.isMeshLambertMaterial || S.isMeshPhongMaterial ? L.environment : null, O.fog = L.fog;
      const Ne = S.isMeshStandardMaterial || S.isMeshLambertMaterial && !S.envMap || S.isMeshPhongMaterial && !S.envMap;
      O.envMap = b.get(S.envMap || O.environment, Ne), O.envMapRotation = O.environment !== null && S.envMap === null ? L.environmentRotation : S.envMapRotation, ye === void 0 && (S.addEventListener("dispose", nt), ye = /* @__PURE__ */ new Map(), O.programs = ye, O.programVariants = /* @__PURE__ */ new Map());
      let ke = ye.get(_e);
      if (ke !== void 0) {
        if (O.currentProgram === ke && O.lightsStateVersion === xe) return el(S, ce), ke;
      } else ce.uniforms = $.getUniforms(S), F !== null && S.isNodeMaterial && F.build(S, V, ce), S.onBeforeCompile(ce, D), ke = $.acquireProgram(ce, _e), ye.set(_e, ke), O.uniforms = ce.uniforms;
      const Me = O.uniforms;
      return (!S.isShaderMaterial && !S.isRawShaderMaterial || S.clipping === true) && (Me.clippingPlanes = K.uniform), el(S, ce), O.needsLights = oh(S), O.lightsStateVersion = xe, O.needsLights && (Me.ambientLightColor.value = z.state.ambient, Me.lightProbe.value = z.state.probe, Me.sunLights.value = z.state.sun, Me.sunLightShadows.value = z.state.sunShadow, Me.directionalLights.value = z.state.directional, Me.directionalLightShadows.value = z.state.directionalShadow, Me.spotLights.value = z.state.spot, Me.spotLightShadows.value = z.state.spotShadow, Me.rectAreaLights.value = z.state.rectArea, Me.ltc_1.value = z.state.rectAreaLTC1, Me.ltc_2.value = z.state.rectAreaLTC2, Me.pointLights.value = z.state.point, Me.pointLightShadows.value = z.state.pointShadow, Me.hemisphereLights.value = z.state.hemi, Me.sunShadowMatrix.value = z.state.sunShadowMatrix, Me.sunShadowCascade.value = z.state.sunShadowCascade, Me.directionalShadowMatrix.value = z.state.directionalShadowMatrix, Me.spotLightMatrix.value = z.state.spotLightMatrix, Me.spotLightMap.value = z.state.spotLightMap, Me.pointShadowMatrix.value = z.state.pointShadowMatrix), O.numLightProbeGrids = Qo(A.state.lightProbeGridArray), O.currentProgram = ke, O.uniformsList = null, ke;
    }
    function sh(S, L, V, O, z) {
      const he = Pe.get(S), xe = he.currentProgram.id + "," + O + "," + z;
      let ce = he.programVariants.get(xe);
      return ce === void 0 ? (ce = $i(S, L, V), he.programVariants.set(xe, ce)) : (he.currentProgram = ce, he.uniformsList = null, he.outputColorSpace = O, he.toneMapping = z), ce;
    }
    function jo(S) {
      if (S.uniformsList === null) {
        const L = S.currentProgram.getUniforms();
        S.uniformsList = wr.seqWithValue(L.seq, S.uniforms);
      }
      return S.uniformsList;
    }
    function el(S, L) {
      const V = Pe.get(S);
      V.outputColorSpace = L.outputColorSpace, V.batching = L.batching, V.batchingColor = L.batchingColor, V.instancing = L.instancing, V.instancingColor = L.instancingColor, V.instancingMorph = L.instancingMorph, V.skinning = L.skinning, V.morphTargets = L.morphTargets, V.morphNormals = L.morphNormals, V.morphColors = L.morphColors, V.morphTargetsCount = L.morphTargetsCount, V.numClippingPlanes = L.numClippingPlanes, V.numIntersection = L.numClipIntersection, V.vertexAlphas = L.vertexAlphas, V.vertexTangents = L.vertexTangents, V.toneMapping = L.toneMapping;
    }
    function rh(S, L, V, O, z) {
      L.isScene !== true && (L = en), Ue.resetTextureUnits();
      const he = L.fog, xe = O.isMeshStandardMaterial || O.isMeshLambertMaterial || O.isMeshPhongMaterial ? L.environment : null, ce = ee === null ? D.outputColorSpace : ee.isXRRenderTarget === true ? ee.texture.colorSpace : Xe.workingColorSpace, _e = O.isMeshStandardMaterial || O.isMeshLambertMaterial && !O.envMap || O.isMeshPhongMaterial && !O.envMap, ye = b.get(O.envMap || xe, _e), Ne = O.vertexColors === true && !!V.attributes.color && V.attributes.color.itemSize === 4, ke = !!V.attributes.tangent && (!!O.normalMap || O.anisotropy > 0), Me = !!V.morphAttributes.position, Ve = !!V.morphAttributes.normal, pt = !!V.morphAttributes.color;
      let ot = Gn;
      O.toneMapped && (ee === null || ee.isXRRenderTarget === true) && (ot = D.toneMapping);
      const at = V.morphAttributes.position || V.morphAttributes.normal || V.morphAttributes.color, Bt = at !== void 0 ? at.length : 0, Ee = Pe.get(O), kt = A.state.lights;
      if (xt === true && (qt === true || S !== Q)) {
        const ft = S === Q && O.id === X;
        K.setState(O, S, ft);
      }
      let je = false, oi = false;
      O.version === Ee.__version ? Ee.needsLights && Ee.lightsStateVersion !== kt.state.version || z.isBatchedMesh && Ee.batching === false || !z.isBatchedMesh && Ee.batching === true || z.isBatchedMesh && Ee.batchingColor === true && z._colorsTexture === null || z.isBatchedMesh && Ee.batchingColor === false && z._colorsTexture !== null || z.isInstancedMesh && Ee.instancing === false || !z.isInstancedMesh && Ee.instancing === true || z.isSkinnedMesh && Ee.skinning === false || !z.isSkinnedMesh && Ee.skinning === true || z.isInstancedMesh && Ee.instancingColor === true && z.instanceColor === null || z.isInstancedMesh && Ee.instancingColor === false && z.instanceColor !== null || z.isInstancedMesh && Ee.instancingMorph === true && z.morphTexture === null || z.isInstancedMesh && Ee.instancingMorph === false && z.morphTexture !== null || Ee.envMap !== ye || O.fog === true && Ee.fog !== he || Ee.numClippingPlanes !== void 0 && (Ee.numClippingPlanes !== K.numPlanes || Ee.numIntersection !== K.numIntersection) || Ee.vertexAlphas !== Ne || Ee.vertexTangents !== ke || Ee.morphTargets !== Me || Ee.morphNormals !== Ve || Ee.morphColors !== pt || Ee.morphTargetsCount !== Bt || Ee.numLightProbeGrids !== Qo(A.state.lightProbeGridArray) ? je = true : (Ee.outputColorSpace !== ce || Ee.toneMapping !== ot) && (oi = true) : (je = true, Ee.__version = O.version);
      let zt = Ee.currentProgram;
      (je === true || oi === true) && (zt = oi === true ? sh(O, L, z, ce, ot) : $i(O, L, z), F && O.isNodeMaterial && F.onUpdateProgram(O, zt, Ee));
      let Fs = false, Zn = false, li = false;
      const Ze = zt.getUniforms(), It = Ee.uniforms;
      if (de.useProgram(zt.program) && (Fs = true, Zn = true, li = true), O.id !== X && (X = O.id, Zn = true), Fs || Q !== S) {
        de.buffers.depth.getReversed() && S.reversedDepth !== true && (S._reversedDepth = true, S.updateProjectionMatrix()), Ze.setValue(U, "projectionMatrix", S.projectionMatrix), Ze.setValue(U, "viewMatrix", S.matrixWorldInverse);
        const wt = Ze.map.cameraPosition;
        wt !== void 0 && wt.setValue(U, _n.setFromMatrixPosition(S.matrixWorld)), ct.logarithmicDepthBuffer && Ze.setValue(U, "logDepthBufFC", 2 / (Math.log(S.far + 1) / Math.LN2)), (O.isMeshPhongMaterial || O.isMeshToonMaterial || O.isMeshLambertMaterial || O.isMeshBasicMaterial || O.isMeshStandardMaterial || O.isShaderMaterial) && Ze.setValue(U, "isOrthographic", S.isOrthographicCamera === true), Q !== S && (Q = S, Zn = true, li = true);
      }
      if (Ee.needsLights && (kt.state.sunShadowMap.length > 0 && Ze.setValue(U, "sunShadowMap", kt.state.sunShadowMap, Ue), kt.state.directionalShadowMap.length > 0 && Ze.setValue(U, "directionalShadowMap", kt.state.directionalShadowMap, Ue), kt.state.spotShadowMap.length > 0 && Ze.setValue(U, "spotShadowMap", kt.state.spotShadowMap, Ue), kt.state.pointShadowMap.length > 0 && Ze.setValue(U, "pointShadowMap", kt.state.pointShadowMap, Ue)), z.isSkinnedMesh) {
        Ze.setOptional(U, z, "bindMatrix"), Ze.setOptional(U, z, "bindMatrixInverse");
        const ft = z.skeleton;
        ft && (ft.boneTexture === null && ft.computeBoneTexture(), Ze.setValue(U, "boneTexture", ft.boneTexture, Ue));
      }
      z.isBatchedMesh && (Ze.setOptional(U, z, "batchingTexture"), Ze.setValue(U, "batchingTexture", z._matricesTexture, Ue), Ze.setOptional(U, z, "batchingIdTexture"), Ze.setValue(U, "batchingIdTexture", z._indirectTexture, Ue), Ze.setOptional(U, z, "batchingColorTexture"), z._colorsTexture !== null && Ze.setValue(U, "batchingColorTexture", z._colorsTexture, Ue));
      const un = V.morphAttributes;
      if ((un.position !== void 0 || un.normal !== void 0 || un.color !== void 0) && J.update(z, V, zt), (Zn || Ee.receiveShadow !== z.receiveShadow) && (Ee.receiveShadow = z.receiveShadow, Ze.setValue(U, "receiveShadow", z.receiveShadow)), (O.isMeshStandardMaterial || O.isMeshLambertMaterial || O.isMeshPhongMaterial) && O.envMap === null && L.environment !== null && (It.envMapIntensity.value = L.environmentIntensity), It.dfgLUT !== void 0 && (It.dfgLUT.value = T_()), Zn) {
        if (Ze.setValue(U, "toneMappingExposure", D.toneMappingExposure), Ee.needsLights && ah(It, li), he && O.fog === true && re.refreshFogUniforms(It, he), re.refreshMaterialUniforms(It, O, me, Ae, A.state.transmissionRenderTarget[S.id]), Ee.needsLights && Ee.numLightProbeGrids > 0) {
          const ft = E;
          let wt = 0;
          for (const Dn of A.state.lightProbeGridArray) Dn.texture !== null && (ft.textures[wt] = Dn.texture, ft.min[wt] = Dn.boundingBox.min, ft.max[wt] = Dn.boundingBox.max, ft.resolution[wt] = Dn.resolution, wt++);
          for (const Dn in ft) ft[Dn].length = wt;
          It.probesSH.value = ft.textures, It.probesMin.value = ft.min, It.probesMax.value = ft.max, It.probesResolution.value = ft.resolution;
        }
        wr.upload(U, jo(Ee), It, Ue);
      }
      if (O.isShaderMaterial && O.uniformsNeedUpdate === true && (wr.upload(U, jo(Ee), It, Ue), O.uniformsNeedUpdate = false), O.isSpriteMaterial && Ze.setValue(U, "center", z.center), Ze.setValue(U, "modelViewMatrix", z.modelViewMatrix), Ze.setValue(U, "normalMatrix", z.normalMatrix), Ze.setValue(U, "modelMatrix", z.matrixWorld), O.uniformsGroups !== void 0) {
        const ft = O.uniformsGroups;
        for (let wt = 0, Dn = ft.length; wt < Dn; wt++) {
          const nl = ft[wt];
          Te.update(nl, zt), Te.bind(nl, zt);
        }
      }
      return zt;
    }
    function ah(S, L) {
      S.ambientLightColor.needsUpdate = L, S.lightProbe.needsUpdate = L, S.sunLights.needsUpdate = L, S.sunLightShadows.needsUpdate = L, S.directionalLights.needsUpdate = L, S.directionalLightShadows.needsUpdate = L, S.pointLights.needsUpdate = L, S.pointLightShadows.needsUpdate = L, S.spotLights.needsUpdate = L, S.spotLightShadows.needsUpdate = L, S.rectAreaLights.needsUpdate = L, S.hemisphereLights.needsUpdate = L;
    }
    function oh(S) {
      return S.isMeshLambertMaterial || S.isMeshToonMaterial || S.isMeshPhongMaterial || S.isMeshStandardMaterial || S.isShadowMaterial || S.isShaderMaterial && S.lights === true;
    }
    this.getActiveCubeFace = function() {
      return k;
    }, this.getActiveMipmapLevel = function() {
      return H;
    }, this.getRenderTarget = function() {
      return ee;
    }, this.setRenderTargetTextures = function(S, L, V) {
      const O = Pe.get(S);
      O.__autoAllocateDepthBuffer = S.resolveDepthBuffer === false, O.__autoAllocateDepthBuffer === false && (O.__useRenderToTexture = false), Pe.get(S.texture).__webglTexture = L, Pe.get(S.depthTexture).__webglTexture = O.__autoAllocateDepthBuffer ? void 0 : V, O.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(S, L) {
      const V = Pe.get(S);
      V.__webglFramebuffer = L, V.__useDefaultFramebuffer = L === void 0;
    }, this.setRenderTarget = function(S, L = 0, V = 0) {
      ee = S, k = L, H = V;
      let O = null, z = false, he = false;
      if (S) {
        const ce = Pe.get(S);
        if (ce.__useDefaultFramebuffer !== void 0) {
          de.bindFramebuffer(U.FRAMEBUFFER, ce.__webglFramebuffer), j.copy(S.viewport), Se.copy(S.scissor), Le = S.scissorTest, de.viewport(j), de.scissor(Se), de.setScissorTest(Le), X = -1;
          return;
        } else if (ce.__webglFramebuffer === void 0) Ue.setupRenderTarget(S);
        else if (ce.__hasExternalTextures) Ue.rebindTextures(S, Pe.get(S.texture).__webglTexture, Pe.get(S.depthTexture).__webglTexture);
        else if (S.depthBuffer) {
          const Ne = S.depthTexture;
          if (ce.__boundDepthTexture !== Ne) {
            if (Ne !== null && Pe.has(Ne) && (S.width !== Ne.image.width || S.height !== Ne.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            Ue.setupDepthRenderbuffer(S);
          }
        }
        const _e = S.texture;
        (_e.isData3DTexture || _e.isDataArrayTexture || _e.isCompressedArrayTexture) && (he = true);
        const ye = Pe.get(S).__webglFramebuffer;
        S.isWebGLCubeRenderTarget ? (Array.isArray(ye[L]) ? O = ye[L][V] : O = ye[L], z = true) : S.samples > 0 && Ue.useMultisampledRTT(S) === false ? O = Pe.get(S).__webglMultisampledFramebuffer : Array.isArray(ye) ? O = ye[V] : O = ye, j.copy(S.viewport), Se.copy(S.scissor), Le = S.scissorTest;
      } else j.copy(Re).multiplyScalar(me).floor(), Se.copy(tt).multiplyScalar(me).floor(), Le = rt;
      if (V !== 0 && (O = G), de.bindFramebuffer(U.FRAMEBUFFER, O) && de.drawBuffers(S, O), de.viewport(j), de.scissor(Se), de.setScissorTest(Le), z) {
        const ce = Pe.get(S.texture);
        U.framebufferTexture2D(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0, U.TEXTURE_CUBE_MAP_POSITIVE_X + L, ce.__webglTexture, V);
      } else if (he) {
        const ce = L;
        for (let _e = 0; _e < S.textures.length; _e++) {
          const ye = Pe.get(S.textures[_e]);
          U.framebufferTextureLayer(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0 + _e, ye.__webglTexture, V, ce);
        }
      } else if (S !== null && V !== 0) {
        const ce = Pe.get(S.texture);
        U.framebufferTexture2D(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0, U.TEXTURE_2D, ce.__webglTexture, V);
      }
      X = -1;
    };
    function tl(S) {
      const L = Pe.get(S);
      return (L.__readFormat !== S.format || L.__readType !== S.type) && (L.__readFormat = S.format, L.__readType = S.type, L.__formatReadable = ct.textureFormatReadable(S.format), L.__typeReadable = ct.textureTypeReadable(S.type)), L;
    }
    this.readRenderTargetPixels = function(S, L, V, O, z, he, xe, ce = 0) {
      if (!(S && S.isWebGLRenderTarget)) {
        Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let _e = Pe.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && xe !== void 0 && (_e = _e[xe], Array.isArray(_e) && (_e = _e[0])), _e) {
        de.bindFramebuffer(U.FRAMEBUFFER, _e);
        try {
          const ye = S.textures[ce], Ne = ye.format, ke = ye.type;
          S.textures.length > 1 && U.readBuffer(U.COLOR_ATTACHMENT0 + ce);
          const Me = tl(ye);
          if (Me.__formatReadable === false) {
            Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (Me.__typeReadable === false) {
            Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          L >= 0 && L <= S.width - O && V >= 0 && V <= S.height - z && U.readPixels(L, V, O, z, se.convert(Ne), se.convert(ke), he);
        } finally {
          const ye = ee !== null ? Pe.get(ee).__webglFramebuffer : null;
          de.bindFramebuffer(U.FRAMEBUFFER, ye);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(S, L, V, O, z, he, xe, ce = 0) {
      if (!(S && S.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let _e = Pe.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && xe !== void 0 && (_e = _e[xe], Array.isArray(_e) && (_e = _e[0])), _e) if (L >= 0 && L <= S.width - O && V >= 0 && V <= S.height - z) {
        de.bindFramebuffer(U.FRAMEBUFFER, _e);
        const ye = S.textures[ce], Ne = ye.format, ke = ye.type;
        S.textures.length > 1 && U.readBuffer(U.COLOR_ATTACHMENT0 + ce);
        const Me = tl(ye);
        if (Me.__formatReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (Me.__typeReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        const Ve = U.createBuffer();
        U.bindBuffer(U.PIXEL_PACK_BUFFER, Ve), U.bufferData(U.PIXEL_PACK_BUFFER, he.byteLength, U.STREAM_READ), U.readPixels(L, V, O, z, se.convert(Ne), se.convert(ke), 0), U.bindBuffer(U.PIXEL_PACK_BUFFER, null);
        const pt = ee !== null ? Pe.get(ee).__webglFramebuffer : null;
        de.bindFramebuffer(U.FRAMEBUFFER, pt);
        const ot = U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return U.flush(), await Gh(U, ot, 4), U.bindBuffer(U.PIXEL_PACK_BUFFER, Ve), U.getBufferSubData(U.PIXEL_PACK_BUFFER, 0, he), U.bindBuffer(U.PIXEL_PACK_BUFFER, null), U.deleteBuffer(Ve), U.deleteSync(ot), he;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(S, L = null, V = 0) {
      const O = Math.pow(2, -V), z = Math.floor(S.image.width * O), he = Math.floor(S.image.height * O), xe = L !== null ? L.x : 0, ce = L !== null ? L.y : 0;
      Ue.setTexture2D(S, 0), U.copyTexSubImage2D(U.TEXTURE_2D, V, 0, 0, xe, ce, z, he), de.unbindTexture();
    }, this.copyTextureToTexture = function(S, L, V = null, O = null, z = 0, he = 0) {
      let xe, ce, _e, ye, Ne, ke, Me, Ve, pt;
      const ot = S.isCompressedTexture ? S.mipmaps[he] : S.image;
      if (V !== null) xe = V.max.x - V.min.x, ce = V.max.y - V.min.y, _e = V.isBox3 ? V.max.z - V.min.z : 1, ye = V.min.x, Ne = V.min.y, ke = V.isBox3 ? V.min.z : 0;
      else {
        const Ze = Math.pow(2, -z);
        xe = Math.floor(ot.width * Ze), ce = Math.floor(ot.height * Ze), S.isDataArrayTexture ? _e = ot.depth : S.isData3DTexture ? _e = Math.floor(ot.depth * Ze) : _e = 1, ye = 0, Ne = 0, ke = 0;
      }
      O !== null ? (Me = O.x, Ve = O.y, pt = O.z) : (Me = 0, Ve = 0, pt = 0);
      const at = se.convert(L.format), Bt = se.convert(L.type);
      let Ee;
      L.isData3DTexture ? (Ue.setTexture3D(L, 0), Ee = U.TEXTURE_3D) : L.isDataArrayTexture || L.isCompressedArrayTexture ? (Ue.setTexture2DArray(L, 0), Ee = U.TEXTURE_2D_ARRAY) : (Ue.setTexture2D(L, 0), Ee = U.TEXTURE_2D), de.activeTexture(U.TEXTURE0), de.pixelStorei(U.UNPACK_FLIP_Y_WEBGL, L.flipY), de.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL, L.premultiplyAlpha), de.pixelStorei(U.UNPACK_ALIGNMENT, L.unpackAlignment);
      const kt = de.getParameter(U.UNPACK_ROW_LENGTH), je = de.getParameter(U.UNPACK_IMAGE_HEIGHT), oi = de.getParameter(U.UNPACK_SKIP_PIXELS), zt = de.getParameter(U.UNPACK_SKIP_ROWS), Fs = de.getParameter(U.UNPACK_SKIP_IMAGES);
      de.pixelStorei(U.UNPACK_ROW_LENGTH, ot.width), de.pixelStorei(U.UNPACK_IMAGE_HEIGHT, ot.height), de.pixelStorei(U.UNPACK_SKIP_PIXELS, ye), de.pixelStorei(U.UNPACK_SKIP_ROWS, Ne), de.pixelStorei(U.UNPACK_SKIP_IMAGES, ke);
      const Zn = S.isDataArrayTexture || S.isData3DTexture, li = L.isDataArrayTexture || L.isData3DTexture;
      if (S.isDepthTexture) {
        const Ze = Pe.get(S), It = Pe.get(L), un = Pe.get(Ze.__renderTarget), ft = Pe.get(It.__renderTarget);
        de.bindFramebuffer(U.READ_FRAMEBUFFER, un.__webglFramebuffer), de.bindFramebuffer(U.DRAW_FRAMEBUFFER, ft.__webglFramebuffer);
        for (let wt = 0; wt < _e; wt++) Zn && (U.framebufferTextureLayer(U.READ_FRAMEBUFFER, U.COLOR_ATTACHMENT0, Pe.get(S).__webglTexture, z, ke + wt), U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER, U.COLOR_ATTACHMENT0, Pe.get(L).__webglTexture, he, pt + wt)), U.blitFramebuffer(ye, Ne, ye + xe, Ne + ce, Me, Ve, Me + xe, Ve + ce, U.DEPTH_BUFFER_BIT, U.NEAREST);
        de.bindFramebuffer(U.READ_FRAMEBUFFER, null), de.bindFramebuffer(U.DRAW_FRAMEBUFFER, null);
      } else if (z !== 0 || S.isRenderTargetTexture || Pe.has(S)) {
        const Ze = Pe.get(S), It = Pe.get(L);
        de.bindFramebuffer(U.READ_FRAMEBUFFER, C), de.bindFramebuffer(U.DRAW_FRAMEBUFFER, W);
        for (let un = 0; un < _e; un++) Zn ? U.framebufferTextureLayer(U.READ_FRAMEBUFFER, U.COLOR_ATTACHMENT0, Ze.__webglTexture, z, ke + un) : U.framebufferTexture2D(U.READ_FRAMEBUFFER, U.COLOR_ATTACHMENT0, U.TEXTURE_2D, Ze.__webglTexture, z), li ? U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER, U.COLOR_ATTACHMENT0, It.__webglTexture, he, pt + un) : U.framebufferTexture2D(U.DRAW_FRAMEBUFFER, U.COLOR_ATTACHMENT0, U.TEXTURE_2D, It.__webglTexture, he), z !== 0 ? U.blitFramebuffer(ye, Ne, ye + xe, Ne + ce, Me, Ve, Me + xe, Ve + ce, U.COLOR_BUFFER_BIT, U.NEAREST) : li ? U.copyTexSubImage3D(Ee, he, Me, Ve, pt + un, ye, Ne, xe, ce) : U.copyTexSubImage2D(Ee, he, Me, Ve, ye, Ne, xe, ce);
        de.bindFramebuffer(U.READ_FRAMEBUFFER, null), de.bindFramebuffer(U.DRAW_FRAMEBUFFER, null);
      } else li ? S.isDataTexture || S.isData3DTexture ? U.texSubImage3D(Ee, he, Me, Ve, pt, xe, ce, _e, at, Bt, ot.data) : L.isCompressedArrayTexture ? U.compressedTexSubImage3D(Ee, he, Me, Ve, pt, xe, ce, _e, at, ot.data) : U.texSubImage3D(Ee, he, Me, Ve, pt, xe, ce, _e, at, Bt, ot) : S.isDataTexture ? U.texSubImage2D(U.TEXTURE_2D, he, Me, Ve, xe, ce, at, Bt, ot.data) : S.isCompressedTexture ? U.compressedTexSubImage2D(U.TEXTURE_2D, he, Me, Ve, ot.width, ot.height, at, ot.data) : U.texSubImage2D(U.TEXTURE_2D, he, Me, Ve, xe, ce, at, Bt, ot);
      de.pixelStorei(U.UNPACK_ROW_LENGTH, kt), de.pixelStorei(U.UNPACK_IMAGE_HEIGHT, je), de.pixelStorei(U.UNPACK_SKIP_PIXELS, oi), de.pixelStorei(U.UNPACK_SKIP_ROWS, zt), de.pixelStorei(U.UNPACK_SKIP_IMAGES, Fs), he === 0 && L.generateMipmaps === true && L.mipmapsAutoUpdate === true && U.generateMipmap(Ee), de.unbindTexture();
    }, this.initRenderTarget = function(S) {
      Pe.get(S).__webglFramebuffer === void 0 && Ue.setupRenderTarget(S);
    }, this.initTexture = function(S) {
      S.isCubeTexture ? Ue.setTextureCube(S, 0) : S.isData3DTexture ? Ue.setTexture3D(S, 0) : S.isDataArrayTexture || S.isCompressedArrayTexture ? Ue.setTexture2DArray(S, 0) : Ue.setTexture2D(S, 0), de.unbindTexture();
    }, this.resetState = function() {
      k = 0, H = 0, ee = null, de.reset(), ae.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return pn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = Xe._getDrawingBufferColorSpace(e), t.unpackColorSpace = Xe._getUnpackColorSpace();
  }
}
/**
* postprocessing v6.39.6 build Sun Nov 01 2026
* https://github.com/pmndrs/postprocessing
* Copyright 2015-2026 Raoul van Rüschen
* @license Zlib
*/
var b_ = (() => {
  const n = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), e = new Float32Array([0, 0, 2, 0, 0, 2]), t = new vt();
  return t.setAttribute("position", new mn(n, 3)), t.setAttribute("uv", new mn(e, 2)), t;
})(), cn = class To {
  static get fullscreenGeometry() {
    return b_;
  }
  constructor(e = "Pass", t = new Sl(), i = new Vo()) {
    this.name = e, this.renderer = null, this.scene = t, this.camera = i, this.screen = null, this.rtt = true, this.needsSwap = true, this.needsDepthBlit = false, this.needsDepthTexture = false, this.enabled = true;
  }
  get renderToScreen() {
    return !this.rtt;
  }
  set renderToScreen(e) {
    if (this.rtt === e) {
      const t = this.fullscreenMaterial;
      t !== null && (t.needsUpdate = true), this.rtt = !e;
    }
  }
  set mainScene(e) {
  }
  set mainCamera(e) {
  }
  setRenderer(e) {
    this.renderer = e;
  }
  isEnabled() {
    return this.enabled;
  }
  setEnabled(e) {
    this.enabled = e;
  }
  get fullscreenMaterial() {
    return this.screen !== null ? this.screen.material : null;
  }
  set fullscreenMaterial(e) {
    let t = this.screen;
    t !== null ? t.material = e : (t = new ln(To.fullscreenGeometry, e), t.frustumCulled = false, this.scene === null && (this.scene = new Sl()), this.scene.add(t), this.screen = t);
  }
  getFullscreenMaterial() {
    return this.fullscreenMaterial;
  }
  setFullscreenMaterial(e) {
    this.fullscreenMaterial = e;
  }
  getDepthTexture() {
    return null;
  }
  setDepthTexture(e, t = vi) {
  }
  render(e, t, i, s, r) {
    throw new Error("Render method not implemented!");
  }
  setSize(e, t) {
  }
  initialize(e, t, i) {
  }
  dispose() {
    for (const e of Object.keys(this)) {
      const t = this[e];
      (t instanceof gt || t instanceof Cn || t instanceof Et || t instanceof To) && this[e].dispose();
    }
    this.fullscreenMaterial !== null && this.fullscreenMaterial.dispose();
  }
}, A_ = class extends cn {
  constructor() {
    super("ClearMaskPass", null, null), this.needsSwap = false;
  }
  render(n, e, t, i, s) {
    const r = n.state.buffers.stencil;
    r.setLocked(false), r.setTest(false);
  }
}, w_ = `#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`, Us = "varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}", Zu = class extends Dt {
  constructor() {
    super({ name: "CopyMaterial", defines: { COLOR_SPACE_CONVERSION: "1", DEPTH_PACKING: "0", COLOR_WRITE: "1" }, uniforms: { inputBuffer: new Ce(null), depthBuffer: new Ce(null), channelWeights: new Ce(null), opacity: new Ce(1) }, blending: Xt, toneMapped: false, depthWrite: false, depthTest: false, fragmentShader: w_, vertexShader: Us }), this.depthFunc = Pr;
  }
  get inputBuffer() {
    return this.uniforms.inputBuffer.value;
  }
  set inputBuffer(n) {
    const e = n !== null;
    this.colorWrite !== e && (e ? this.defines.COLOR_WRITE = true : delete this.defines.COLOR_WRITE, this.colorWrite = e, this.needsUpdate = true), this.uniforms.inputBuffer.value = n;
  }
  get depthBuffer() {
    return this.uniforms.depthBuffer.value;
  }
  set depthBuffer(n) {
    const e = n !== null;
    this.depthWrite !== e && (e ? this.defines.DEPTH_WRITE = true : delete this.defines.DEPTH_WRITE, this.depthTest = e, this.depthWrite = e, this.needsUpdate = true), this.uniforms.depthBuffer.value = n;
  }
  set depthPacking(n) {
    this.defines.DEPTH_PACKING = n.toFixed(0), this.needsUpdate = true;
  }
  get colorSpaceConversion() {
    return this.defines.COLOR_SPACE_CONVERSION !== void 0;
  }
  set colorSpaceConversion(n) {
    this.colorSpaceConversion !== n && (n ? this.defines.COLOR_SPACE_CONVERSION = true : delete this.defines.COLOR_SPACE_CONVERSION, this.needsUpdate = true);
  }
  get channelWeights() {
    return this.uniforms.channelWeights.value;
  }
  set channelWeights(n) {
    n !== null ? (this.defines.USE_WEIGHTS = "1", this.uniforms.channelWeights.value = n) : delete this.defines.USE_WEIGHTS, this.needsUpdate = true;
  }
  setInputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  getOpacity(n) {
    return this.uniforms.opacity.value;
  }
  setOpacity(n) {
    this.uniforms.opacity.value = n;
  }
}, R_ = class extends cn {
  constructor(n, e = true) {
    super("CopyPass"), this.fullscreenMaterial = new Zu(), this.needsSwap = false, this.renderTarget = n, n === void 0 && (this.renderTarget = new gt(1, 1, { minFilter: Pt, magFilter: Pt, stencilBuffer: false, depthBuffer: false }), this.renderTarget.texture.name = "CopyPass.Target"), this.autoResize = e;
  }
  get resize() {
    return this.autoResize;
  }
  set resize(n) {
    this.autoResize = n;
  }
  get texture() {
    return this.renderTarget.texture;
  }
  getTexture() {
    return this.renderTarget.texture;
  }
  setAutoResizeEnabled(n) {
    this.autoResize = n;
  }
  render(n, e, t, i, s) {
    this.fullscreenMaterial.inputBuffer = e.texture, n.setRenderTarget(this.renderToScreen ? null : this.renderTarget), n.render(this.scene, this.camera);
  }
  setSize(n, e) {
    this.autoResize && this.renderTarget.setSize(n, e);
  }
  initialize(n, e, t) {
    t !== void 0 && (this.renderTarget.texture.type = t, t !== ut ? this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1" : n !== null && n.outputColorSpace === qe && (this.renderTarget.texture.colorSpace = qe));
  }
}, bc = new He(), Ku = class extends cn {
  constructor(n = true, e = true, t = false) {
    super("ClearPass", null, null), this.needsSwap = false, this.color = n, this.depth = e, this.stencil = t, this.overrideClearColor = null, this.overrideClearAlpha = -1;
  }
  setClearFlags(n, e, t) {
    this.color = n, this.depth = e, this.stencil = t;
  }
  getOverrideClearColor() {
    return this.overrideClearColor;
  }
  setOverrideClearColor(n) {
    this.overrideClearColor = n;
  }
  getOverrideClearAlpha() {
    return this.overrideClearAlpha;
  }
  setOverrideClearAlpha(n) {
    this.overrideClearAlpha = n;
  }
  render(n, e, t, i, s) {
    const r = this.overrideClearColor, a = this.overrideClearAlpha, o = n.getClearAlpha(), c = r !== null, l = a >= 0;
    c ? (n.getClearColor(bc), n.setClearColor(r, l ? a : o)) : l && n.setClearAlpha(a), n.setRenderTarget(this.renderToScreen ? null : e), n.clear(this.color, this.depth, this.stencil), c ? n.setClearColor(bc, o) : l && n.setClearAlpha(o);
  }
}, C_ = class extends cn {
  constructor(n, e) {
    super("MaskPass", n, e), this.needsSwap = false, this.clearPass = new Ku(false, false, true), this.inverse = false;
  }
  set mainScene(n) {
    this.scene = n;
  }
  set mainCamera(n) {
    this.camera = n;
  }
  get inverted() {
    return this.inverse;
  }
  set inverted(n) {
    this.inverse = n;
  }
  get clear() {
    return this.clearPass.enabled;
  }
  set clear(n) {
    this.clearPass.enabled = n;
  }
  getClearPass() {
    return this.clearPass;
  }
  isInverted() {
    return this.inverted;
  }
  setInverted(n) {
    this.inverted = n;
  }
  render(n, e, t, i, s) {
    const r = n.getContext(), a = n.state.buffers, o = this.scene, c = this.camera, l = this.clearPass, u = this.inverted ? 0 : 1, h = 1 - u;
    a.color.setMask(false), a.depth.setMask(false), a.color.setLocked(true), a.depth.setLocked(true), a.stencil.setTest(true), a.stencil.setOp(r.REPLACE, r.REPLACE, r.REPLACE), a.stencil.setFunc(r.ALWAYS, u, 4294967295), a.stencil.setClear(h), a.stencil.setLocked(true), this.clearPass.enabled && (this.renderToScreen ? l.render(n, null) : (l.render(n, e), l.render(n, t))), this.renderToScreen ? (n.setRenderTarget(null), n.render(o, c)) : (n.setRenderTarget(e), n.render(o, c), n.setRenderTarget(t), n.render(o, c)), a.color.setLocked(false), a.depth.setLocked(false), a.stencil.setLocked(false), a.stencil.setFunc(r.EQUAL, 1, 4294967295), a.stencil.setOp(r.KEEP, r.KEEP, r.KEEP), a.stencil.setLocked(true);
  }
};
function P_(n, e) {
  const t = n.getContext();
  if (e <= 0 || typeof t.renderbufferStorageMultisample != "function") return 0;
  const i = t.getParameter(t.MAX_SAMPLES), s = Math.min(e, i);
  if (s <= 0) return 0;
  const r = t.getParameter(t.RENDERBUFFER_BINDING), a = t.createRenderbuffer();
  try {
    return t.bindRenderbuffer(t.RENDERBUFFER, a), t.renderbufferStorageMultisample(t.RENDERBUFFER, s, t.RGBA8, 1, 1), s;
  } catch {
    return 0;
  } finally {
    t.bindRenderbuffer(t.RENDERBUFFER, r), t.deleteRenderbuffer(a);
  }
}
var Ta = 1 / 1e3, D_ = 1e3, L_ = class {
  constructor() {
    this.startTime = performance.now(), this.previousTime = 0, this.currentTime = 0, this._delta = 0, this._elapsed = 0, this._fixedDelta = 1e3 / 60, this.timescale = 1, this.useFixedDelta = false, this._autoReset = false;
  }
  get autoReset() {
    return this._autoReset;
  }
  set autoReset(n) {
    typeof document < "u" && document.hidden !== void 0 && (n ? document.addEventListener("visibilitychange", this) : document.removeEventListener("visibilitychange", this), this._autoReset = n);
  }
  get delta() {
    return this._delta * Ta;
  }
  get fixedDelta() {
    return this._fixedDelta * Ta;
  }
  set fixedDelta(n) {
    this._fixedDelta = n * D_;
  }
  get elapsed() {
    return this._elapsed * Ta;
  }
  update(n) {
    this.useFixedDelta ? this._delta = this.fixedDelta : (this.previousTime = this.currentTime, this.currentTime = (n !== void 0 ? n : performance.now()) - this.startTime, this._delta = this.currentTime - this.previousTime), this._delta *= this.timescale, this._elapsed += this._delta;
  }
  reset() {
    this._delta = 0, this._elapsed = 0, this.currentTime = performance.now() - this.startTime;
  }
  getDelta() {
    return this.delta;
  }
  getElapsed() {
    return this.elapsed;
  }
  handleEvent(n) {
    document.hidden || (this.currentTime = performance.now() - this.startTime);
  }
  dispose() {
    this.autoReset = false;
  }
}, Tx = class {
  constructor(n = null, { depthBuffer: e = true, stencilBuffer: t = false, multisampling: i = 0, frameBufferType: s = ut } = {}) {
    this.renderer = null, this.inputBuffer = this.createBuffer(e, t, s, i), this.outputBuffer = this.inputBuffer.clone(), this.copyPass = new R_(), this.depthRenderTarget = null, this.passes = [], this.timer = new L_(), this.autoRenderToScreen = true, this.setRenderer(n);
  }
  get stableDepthTexture() {
    return this.depthRenderTarget === null ? null : this.depthRenderTarget.depthTexture;
  }
  get multisampling() {
    return this.inputBuffer.samples;
  }
  set multisampling(n) {
    const e = this.renderer === null ? n : P_(this.renderer, n);
    this.multisampling !== e && (this.inputBuffer.samples = e, this.outputBuffer.samples = e, this.inputBuffer.dispose(), this.outputBuffer.dispose());
  }
  getTimer() {
    return this.timer;
  }
  getRenderer() {
    return this.renderer;
  }
  setRenderer(n) {
    if (this.renderer = n, n !== null) {
      const e = n.getSize(new te()), t = n.getContext().getContextAttributes().alpha, i = this.inputBuffer.texture.type;
      i === ut && n.outputColorSpace === qe && (this.inputBuffer.texture.colorSpace = qe, this.outputBuffer.texture.colorSpace = qe, this.inputBuffer.dispose(), this.outputBuffer.dispose());
      const s = this.multisampling;
      this.multisampling = s, n.autoClear = false, this.setSize(e.width, e.height);
      for (const r of this.passes) r.initialize(n, t, i);
    }
  }
  replaceRenderer(n, e = true) {
    const t = this.renderer, i = t.domElement.parentNode;
    return this.setRenderer(n), e && i !== null && (i.removeChild(t.domElement), i.appendChild(n.domElement)), t;
  }
  createDepthTexture() {
    const n = new Vn();
    n.name = "EffectComposer.InputDepth", this.inputBuffer.stencilBuffer ? (n.format = Hn, n.type = mi) : n.type = on;
    const e = new Vn();
    e.format = n.format, e.type = n.type, e.name = "EffectComposer.OutputDepth";
    const t = new Vn();
    t.format = n.format, t.type = n.type, t.name = "EffectComposer.StableDepth", this.inputBuffer.depthTexture = n, this.outputBuffer.depthTexture = e, this.inputBuffer.dispose(), this.outputBuffer.dispose();
    const { width: i, height: s } = this.inputBuffer;
    this.depthRenderTarget = new gt(i, s, { depthBuffer: true, stencilBuffer: this.inputBuffer.stencilBuffer, depthTexture: t });
  }
  blitDepthBuffer(n) {
    const e = this.renderer, t = this.depthRenderTarget, i = e.properties, s = e.getContext();
    e.setRenderTarget(t);
    const r = i.get(n).__webglFramebuffer, a = i.get(t).__webglFramebuffer, o = n.stencilBuffer ? s.DEPTH_BUFFER_BIT | s.STENCIL_BUFFER_BIT : s.DEPTH_BUFFER_BIT;
    s.bindFramebuffer(s.READ_FRAMEBUFFER, r), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, a), s.blitFramebuffer(0, 0, n.width, n.height, 0, 0, t.width, t.height, o, s.NEAREST), s.bindFramebuffer(s.READ_FRAMEBUFFER, null), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), e.setRenderTarget(null);
  }
  deleteDepthTexture() {
    const n = this.stableDepthTexture;
    for (const e of this.passes) e.getDepthTexture() === n && e.setDepthTexture(null);
    this.depthRenderTarget !== null && (this.depthRenderTarget.dispose(), this.depthRenderTarget = null), this.inputBuffer.depthTexture !== null && (this.inputBuffer.depthTexture.dispose(), this.inputBuffer.depthTexture = null), this.outputBuffer.depthTexture !== null && (this.outputBuffer.depthTexture.dispose(), this.outputBuffer.depthTexture = null);
  }
  createBuffer(n, e, t, i) {
    const s = this.renderer, r = s === null ? new te() : s.getDrawingBufferSize(new te()), a = new gt(r.width, r.height, { minFilter: Pt, magFilter: Pt, samples: i, stencilBuffer: e, depthBuffer: n, type: t });
    return t === ut && s !== null && s.outputColorSpace === qe && (a.texture.colorSpace = qe), a.texture.name = "EffectComposer.Buffer", a.texture.generateMipmaps = false, a;
  }
  setMainScene(n) {
    for (const e of this.passes) e.mainScene = n;
  }
  setMainCamera(n) {
    for (const e of this.passes) e.mainCamera = n;
  }
  addPass(n, e) {
    const t = this.passes, i = this.renderer, s = i.getDrawingBufferSize(new te()), r = i.getContext().getContextAttributes().alpha, a = this.inputBuffer.texture.type;
    if (n.renderer = i, n.setSize(s.width, s.height), n.initialize(i, r, a), this.autoRenderToScreen && (t.length > 0 && (t[t.length - 1].renderToScreen = false), n.renderToScreen && (this.autoRenderToScreen = false)), e !== void 0 ? t.splice(e, 0, n) : t.push(n), this.autoRenderToScreen && (t[t.length - 1].renderToScreen = true), n.needsDepthTexture || this.depthRenderTarget !== null) if (this.depthRenderTarget === null) {
      this.createDepthTexture();
      for (const o of t) o.setDepthTexture(this.stableDepthTexture);
    } else n.setDepthTexture(this.stableDepthTexture);
  }
  removePass(n) {
    const e = this.passes, t = e.indexOf(n);
    if (t !== -1 && e.splice(t, 1).length > 0) {
      const r = this.stableDepthTexture;
      if (r !== null) {
        const a = (c, l) => c || l.needsDepthTexture;
        e.reduce(a, false) || (n.getDepthTexture() === r && n.setDepthTexture(null), this.deleteDepthTexture());
      }
      this.autoRenderToScreen && t === e.length && (n.renderToScreen = false, e.length > 0 && (e[e.length - 1].renderToScreen = true));
    }
  }
  removeAllPasses() {
    const n = this.passes;
    this.deleteDepthTexture(), n.length > 0 && (this.autoRenderToScreen && (n[n.length - 1].renderToScreen = false), this.passes = []);
  }
  render(n) {
    const e = this.renderer, t = this.copyPass;
    let i = this.inputBuffer, s = this.outputBuffer, r, a = false;
    n === void 0 && (this.timer.update(), n = this.timer.getDelta());
    for (const o of this.passes) if (o.enabled) {
      if (o.render(e, i, s, n, a), o.needsDepthBlit && this.depthRenderTarget !== null && this.blitDepthBuffer(i), o.needsSwap) {
        if (a) {
          t.renderToScreen = o.renderToScreen;
          const c = e.getContext(), l = e.state.buffers.stencil;
          l.setFunc(c.NOTEQUAL, 1, 4294967295), t.render(e, i, s, n, a), l.setFunc(c.EQUAL, 1, 4294967295);
        }
        r = i, i = s, s = r;
      }
      o instanceof C_ ? a = true : o instanceof A_ && (a = false);
    }
  }
  setSize(n, e, t) {
    const i = this.renderer, s = i.getSize(new te());
    (n === void 0 || e === void 0) && (n = s.width, e = s.height), (s.width !== n || s.height !== e) && i.setSize(n, e, t);
    const r = i.getDrawingBufferSize(new te());
    this.inputBuffer.setSize(r.width, r.height), this.outputBuffer.setSize(r.width, r.height), this.depthRenderTarget !== null && this.depthRenderTarget.setSize(r.width, r.height);
    for (const a of this.passes) a.setSize(r.width, r.height);
  }
  reset() {
    this.dispose(), this.autoRenderToScreen = true;
  }
  dispose() {
    for (const n of this.passes) n.dispose();
    this.deleteDepthTexture(), this.inputBuffer.dispose(), this.outputBuffer.dispose(), this.copyPass.dispose(), this.timer.dispose(), this.passes = [], cn.fullscreenGeometry.dispose();
  }
}, ni = { NONE: 0, DEPTH: 1, CONVOLUTION: 2 }, Qe = { FRAGMENT_HEAD: "FRAGMENT_HEAD", FRAGMENT_MAIN_UV: "FRAGMENT_MAIN_UV", FRAGMENT_MAIN_IMAGE: "FRAGMENT_MAIN_IMAGE", VERTEX_HEAD: "VERTEX_HEAD", VERTEX_MAIN_SUPPORT: "VERTEX_MAIN_SUPPORT" }, I_ = class {
  constructor() {
    this.shaderParts = /* @__PURE__ */ new Map([[Qe.FRAGMENT_HEAD, null], [Qe.FRAGMENT_MAIN_UV, null], [Qe.FRAGMENT_MAIN_IMAGE, null], [Qe.VERTEX_HEAD, null], [Qe.VERTEX_MAIN_SUPPORT, null]]), this.defines = /* @__PURE__ */ new Map(), this.uniforms = /* @__PURE__ */ new Map(), this.blendModes = /* @__PURE__ */ new Map(), this.extensions = /* @__PURE__ */ new Set(), this.attributes = ni.NONE, this.varyings = /* @__PURE__ */ new Set(), this.uvTransformation = false, this.readDepth = false, this.colorSpace = Yi;
  }
}, ba = false, Ac = class {
  constructor(n = null) {
    this.originalMaterials = /* @__PURE__ */ new Map(), this.material = null, this.materials = null, this.materialsBackSide = null, this.materialsDoubleSide = null, this.materialsFlatShaded = null, this.materialsFlatShadedBackSide = null, this.materialsFlatShadedDoubleSide = null, this.setMaterial(n), this.meshCount = 0, this.replaceMaterial = (e) => {
      if (e.isMesh) {
        let t;
        if (e.material.flatShading) switch (e.material.side) {
          case Qt:
            t = this.materialsFlatShadedDoubleSide;
            break;
          case Ct:
            t = this.materialsFlatShadedBackSide;
            break;
          default:
            t = this.materialsFlatShaded;
            break;
        }
        else switch (e.material.side) {
          case Qt:
            t = this.materialsDoubleSide;
            break;
          case Ct:
            t = this.materialsBackSide;
            break;
          default:
            t = this.materials;
            break;
        }
        this.originalMaterials.set(e, e.material), e.isSkinnedMesh ? e.material = t[2] : e.isInstancedMesh ? e.material = t[1] : e.material = t[0], ++this.meshCount;
      }
    };
  }
  cloneMaterial(n) {
    if (!(n instanceof Dt)) return n.clone();
    const e = n.uniforms, t = /* @__PURE__ */ new Map();
    for (const s in e) {
      const r = e[s].value;
      r.isRenderTargetTexture && (e[s].value = null, t.set(s, r));
    }
    const i = n.clone();
    for (const s of t) e[s[0]].value = s[1], i.uniforms[s[0]].value = s[1];
    return i;
  }
  setMaterial(n) {
    if (this.disposeMaterials(), this.material = n, n !== null) {
      const e = this.materials = [this.cloneMaterial(n), this.cloneMaterial(n), this.cloneMaterial(n)];
      for (const t of e) t.uniforms = Object.assign({}, n.uniforms), t.side = ii;
      e[2].skinning = true, this.materialsBackSide = e.map((t) => {
        const i = this.cloneMaterial(t);
        return i.uniforms = Object.assign({}, n.uniforms), i.side = Ct, i;
      }), this.materialsDoubleSide = e.map((t) => {
        const i = this.cloneMaterial(t);
        return i.uniforms = Object.assign({}, n.uniforms), i.side = Qt, i;
      }), this.materialsFlatShaded = e.map((t) => {
        const i = this.cloneMaterial(t);
        return i.uniforms = Object.assign({}, n.uniforms), i.flatShading = true, i;
      }), this.materialsFlatShadedBackSide = e.map((t) => {
        const i = this.cloneMaterial(t);
        return i.uniforms = Object.assign({}, n.uniforms), i.flatShading = true, i.side = Ct, i;
      }), this.materialsFlatShadedDoubleSide = e.map((t) => {
        const i = this.cloneMaterial(t);
        return i.uniforms = Object.assign({}, n.uniforms), i.flatShading = true, i.side = Qt, i;
      });
    }
  }
  render(n, e, t) {
    const i = n.shadowMap.enabled;
    if (n.shadowMap.enabled = false, ba) {
      const s = this.originalMaterials;
      this.meshCount = 0, e.traverse(this.replaceMaterial), n.render(e, t);
      for (const r of s) r[0].material = r[1];
      this.meshCount !== s.size && s.clear();
    } else {
      const s = e.overrideMaterial;
      e.overrideMaterial = this.material, n.render(e, t), e.overrideMaterial = s;
    }
    n.shadowMap.enabled = i;
  }
  disposeMaterials() {
    if (this.material !== null) {
      const n = this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);
      for (const e of n) e.dispose();
    }
  }
  dispose() {
    this.originalMaterials.clear(), this.disposeMaterials();
  }
  static get workaroundEnabled() {
    return ba;
  }
  static set workaroundEnabled(n) {
    ba = n;
  }
}, ei = -1, jt = class extends gn {
  constructor(n = null, e = ei, t = ei, i = 1) {
    super(), n !== null && this.addEventListener("change", () => n.setSize(this.baseSize.width, this.baseSize.height)), this.baseSize = new te(1, 1), this.preferredSize = new te(e, t), this.target = this.preferredSize, this.s = i, this.effectiveSize = new te(), this.addEventListener("change", () => this.updateEffectiveSize()), this.updateEffectiveSize();
  }
  updateEffectiveSize() {
    const n = this.baseSize, e = this.preferredSize, t = this.effectiveSize, i = this.scale;
    e.width !== ei ? t.width = e.width : e.height !== ei ? t.width = Math.round(e.height * (n.width / Math.max(n.height, 1))) : t.width = Math.round(n.width * i), e.height !== ei ? t.height = e.height : e.width !== ei ? t.height = Math.round(e.width / Math.max(n.width / Math.max(n.height, 1), 1)) : t.height = Math.round(n.height * i);
  }
  get width() {
    return this.effectiveSize.width;
  }
  set width(n) {
    this.preferredWidth = n;
  }
  get height() {
    return this.effectiveSize.height;
  }
  set height(n) {
    this.preferredHeight = n;
  }
  getWidth() {
    return this.width;
  }
  getHeight() {
    return this.height;
  }
  get scale() {
    return this.s;
  }
  set scale(n) {
    this.s !== n && (this.s = n, this.preferredSize.setScalar(ei), this.dispatchEvent({ type: "change" }));
  }
  getScale() {
    return this.scale;
  }
  setScale(n) {
    this.scale = n;
  }
  get baseWidth() {
    return this.baseSize.width;
  }
  set baseWidth(n) {
    this.baseSize.width !== n && (this.baseSize.width = n, this.dispatchEvent({ type: "change" }));
  }
  getBaseWidth() {
    return this.baseWidth;
  }
  setBaseWidth(n) {
    this.baseWidth = n;
  }
  get baseHeight() {
    return this.baseSize.height;
  }
  set baseHeight(n) {
    this.baseSize.height !== n && (this.baseSize.height = n, this.dispatchEvent({ type: "change" }));
  }
  getBaseHeight() {
    return this.baseHeight;
  }
  setBaseHeight(n) {
    this.baseHeight = n;
  }
  setBaseSize(n, e) {
    (this.baseSize.width !== n || this.baseSize.height !== e) && (this.baseSize.set(n, e), this.dispatchEvent({ type: "change" }));
  }
  get preferredWidth() {
    return this.preferredSize.width;
  }
  set preferredWidth(n) {
    this.preferredSize.width !== n && (this.preferredSize.width = n, this.dispatchEvent({ type: "change" }));
  }
  getPreferredWidth() {
    return this.preferredWidth;
  }
  setPreferredWidth(n) {
    this.preferredWidth = n;
  }
  get preferredHeight() {
    return this.preferredSize.height;
  }
  set preferredHeight(n) {
    this.preferredSize.height !== n && (this.preferredSize.height = n, this.dispatchEvent({ type: "change" }));
  }
  getPreferredHeight() {
    return this.preferredHeight;
  }
  setPreferredHeight(n) {
    this.preferredHeight = n;
  }
  setPreferredSize(n, e) {
    (this.preferredSize.width !== n || this.preferredSize.height !== e) && (this.preferredSize.set(n, e), this.dispatchEvent({ type: "change" }));
  }
  copy(n) {
    this.s = n.scale, this.baseSize.set(n.baseWidth, n.baseHeight), this.preferredSize.set(n.preferredWidth, n.preferredHeight), this.dispatchEvent({ type: "change" });
  }
  static get AUTO_SIZE() {
    return ei;
  }
}, We = { ADD: 0, ALPHA: 1, AVERAGE: 2, COLOR: 3, COLOR_BURN: 4, COLOR_DODGE: 5, DARKEN: 6, DIFFERENCE: 7, DIVIDE: 8, DST: 9, EXCLUSION: 10, HARD_LIGHT: 11, HARD_MIX: 12, HUE: 13, INVERT: 14, INVERT_RGB: 15, LIGHTEN: 16, LINEAR_BURN: 17, LINEAR_DODGE: 18, LINEAR_LIGHT: 19, LUMINOSITY: 20, MULTIPLY: 21, NEGATION: 22, NORMAL: 23, OVERLAY: 24, PIN_LIGHT: 25, REFLECT: 26, SATURATION: 27, SCREEN: 28, SOFT_LIGHT: 29, SRC: 30, SUBTRACT: 31, VIVID_LIGHT: 32 }, U_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", N_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}", F_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", O_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", B_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", z_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", H_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", G_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", k_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", V_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", W_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", X_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", q_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", Y_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", Z_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", K_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", J_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", $_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", Q_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", j_ = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", ev = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", tv = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", nv = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}", iv = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", sv = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", rv = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", av = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", ov = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", lv = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", cv = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}", uv = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", hv = "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}", fv = /* @__PURE__ */ new Map([[We.ADD, U_], [We.ALPHA, N_], [We.AVERAGE, F_], [We.COLOR, O_], [We.COLOR_BURN, B_], [We.COLOR_DODGE, z_], [We.DARKEN, H_], [We.DIFFERENCE, G_], [We.DIVIDE, k_], [We.DST, null], [We.EXCLUSION, V_], [We.HARD_LIGHT, W_], [We.HARD_MIX, X_], [We.HUE, q_], [We.INVERT, Y_], [We.INVERT_RGB, Z_], [We.LIGHTEN, K_], [We.LINEAR_BURN, J_], [We.LINEAR_DODGE, $_], [We.LINEAR_LIGHT, Q_], [We.LUMINOSITY, j_], [We.MULTIPLY, ev], [We.NEGATION, tv], [We.NORMAL, nv], [We.OVERLAY, iv], [We.PIN_LIGHT, sv], [We.REFLECT, rv], [We.SATURATION, av], [We.SCREEN, ov], [We.SOFT_LIGHT, lv], [We.SRC, cv], [We.SUBTRACT, uv], [We.VIVID_LIGHT, hv]]), dv = class extends gn {
  constructor(n, e = 1) {
    super(), this._blendFunction = n, this.opacity = new Ce(e);
  }
  getOpacity() {
    return this.opacity.value;
  }
  setOpacity(n) {
    this.opacity.value = n;
  }
  get blendFunction() {
    return this._blendFunction;
  }
  set blendFunction(n) {
    this._blendFunction = n, this.dispatchEvent({ type: "change" });
  }
  getBlendFunction() {
    return this.blendFunction;
  }
  setBlendFunction(n) {
    this.blendFunction = n;
  }
  getShaderCode() {
    return fv.get(this.blendFunction);
  }
}, Ju = class extends gn {
  constructor(n, e, { attributes: t = ni.NONE, blendFunction: i = We.NORMAL, defines: s = /* @__PURE__ */ new Map(), uniforms: r = /* @__PURE__ */ new Map(), extensions: a = null, vertexShader: o = null } = {}) {
    super(), this.name = n, this.renderer = null, this.attributes = t, this.fragmentShader = e, this.vertexShader = o, this.defines = s, this.uniforms = r, this.extensions = a, this.blendMode = new dv(i), this.blendMode.addEventListener("change", (c) => this.setChanged()), this._inputColorSpace = Yi, this._outputColorSpace = En;
  }
  get inputColorSpace() {
    return this._inputColorSpace;
  }
  set inputColorSpace(n) {
    this._inputColorSpace = n, this.setChanged();
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(n) {
    this._outputColorSpace = n, this.setChanged();
  }
  set mainScene(n) {
  }
  set mainCamera(n) {
  }
  getName() {
    return this.name;
  }
  setRenderer(n) {
    this.renderer = n;
  }
  getDefines() {
    return this.defines;
  }
  getUniforms() {
    return this.uniforms;
  }
  getExtensions() {
    return this.extensions;
  }
  getBlendMode() {
    return this.blendMode;
  }
  getAttributes() {
    return this.attributes;
  }
  setAttributes(n) {
    this.attributes = n, this.setChanged();
  }
  getFragmentShader() {
    return this.fragmentShader;
  }
  setFragmentShader(n) {
    this.fragmentShader = n, this.setChanged();
  }
  getVertexShader() {
    return this.vertexShader;
  }
  setVertexShader(n) {
    this.vertexShader = n, this.setChanged();
  }
  setChanged() {
    this.dispatchEvent({ type: "change" });
  }
  setDepthTexture(n, e = vi) {
  }
  update(n, e, t) {
  }
  setSize(n, e) {
  }
  initialize(n, e, t) {
  }
  dispose() {
    for (const n of Object.keys(this)) {
      const e = this[n];
      (e instanceof gt || e instanceof Cn || e instanceof Et || e instanceof cn) && this[n].dispose();
    }
  }
}, kr = { MEDIUM: 2, LARGE: 3 }, pv = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`, mv = "uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}", gv = [new Float32Array([0, 0]), new Float32Array([0, 1, 1]), new Float32Array([0, 1, 1, 2]), new Float32Array([0, 1, 2, 2, 3]), new Float32Array([0, 1, 2, 3, 4, 4, 5]), new Float32Array([0, 1, 2, 3, 4, 5, 7, 8, 9, 10])], _v = class extends Dt {
  constructor(n = new st()) {
    super({ name: "KawaseBlurMaterial", uniforms: { inputBuffer: new Ce(null), texelSize: new Ce(new st()), scale: new Ce(1), kernel: new Ce(0) }, blending: Xt, toneMapped: false, depthWrite: false, depthTest: false, fragmentShader: pv, vertexShader: mv }), this.setTexelSize(n.x, n.y), this.kernelSize = kr.MEDIUM;
  }
  set inputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  setInputBuffer(n) {
    this.inputBuffer = n;
  }
  get kernelSequence() {
    return gv[this.kernelSize];
  }
  get scale() {
    return this.uniforms.scale.value;
  }
  set scale(n) {
    this.uniforms.scale.value = n;
  }
  getScale() {
    return this.uniforms.scale.value;
  }
  setScale(n) {
    this.uniforms.scale.value = n;
  }
  getKernel() {
    return null;
  }
  get kernel() {
    return this.uniforms.kernel.value;
  }
  set kernel(n) {
    this.uniforms.kernel.value = n;
  }
  setKernel(n) {
    this.kernel = n;
  }
  setTexelSize(n, e) {
    this.uniforms.texelSize.value.set(n, e, n * 0.5, e * 0.5);
  }
  setSize(n, e) {
    const t = 1 / n, i = 1 / e;
    this.uniforms.texelSize.value.set(t, i, t * 0.5, i * 0.5);
  }
}, $u = class extends cn {
  constructor({ kernelSize: n = kr.MEDIUM, resolutionScale: e = 0.5, width: t = jt.AUTO_SIZE, height: i = jt.AUTO_SIZE, resolutionX: s = t, resolutionY: r = i } = {}) {
    super("KawaseBlurPass"), this.renderTargetA = new gt(1, 1, { depthBuffer: false }), this.renderTargetA.texture.name = "Blur.Target.A", this.renderTargetB = this.renderTargetA.clone(), this.renderTargetB.texture.name = "Blur.Target.B";
    const a = this.resolution = new jt(this, s, r, e);
    a.addEventListener("change", (o) => this.setSize(a.baseWidth, a.baseHeight)), this._blurMaterial = new _v(), this._blurMaterial.kernelSize = n, this.copyMaterial = new Zu();
  }
  getResolution() {
    return this.resolution;
  }
  get blurMaterial() {
    return this._blurMaterial;
  }
  set blurMaterial(n) {
    this._blurMaterial = n;
  }
  get dithering() {
    return this.copyMaterial.dithering;
  }
  set dithering(n) {
    this.copyMaterial.dithering = n;
  }
  get kernelSize() {
    return this.blurMaterial.kernelSize;
  }
  set kernelSize(n) {
    this.blurMaterial.kernelSize = n;
  }
  get width() {
    return this.resolution.width;
  }
  set width(n) {
    this.resolution.preferredWidth = n;
  }
  get height() {
    return this.resolution.height;
  }
  set height(n) {
    this.resolution.preferredHeight = n;
  }
  get scale() {
    return this.blurMaterial.scale;
  }
  set scale(n) {
    this.blurMaterial.scale = n;
  }
  getScale() {
    return this.blurMaterial.scale;
  }
  setScale(n) {
    this.blurMaterial.scale = n;
  }
  getKernelSize() {
    return this.kernelSize;
  }
  setKernelSize(n) {
    this.kernelSize = n;
  }
  getResolutionScale() {
    return this.resolution.scale;
  }
  setResolutionScale(n) {
    this.resolution.scale = n;
  }
  render(n, e, t, i, s) {
    const r = this.scene, a = this.camera, o = this.renderTargetA, c = this.renderTargetB, l = this.blurMaterial, u = l.kernelSequence;
    let h = e;
    this.fullscreenMaterial = l;
    for (let f = 0, d = u.length; f < d; ++f) {
      const g = (f & 1) === 0 ? o : c;
      l.kernel = u[f], l.inputBuffer = h.texture, n.setRenderTarget(g), n.render(r, a), h = g;
    }
    this.fullscreenMaterial = this.copyMaterial, this.copyMaterial.inputBuffer = h.texture, n.setRenderTarget(this.renderToScreen ? null : t), n.render(r, a);
  }
  setSize(n, e) {
    const t = this.resolution;
    t.setBaseSize(n, e);
    const i = t.width, s = t.height;
    this.renderTargetA.setSize(i, s), this.renderTargetB.setSize(i, s), this.blurMaterial.setSize(n, e);
  }
  initialize(n, e, t) {
    t !== void 0 && (this.renderTargetA.texture.type = t, this.renderTargetB.texture.type = t, t !== ut ? (this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1", this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1") : n !== null && n.outputColorSpace === qe && (this.renderTargetA.texture.colorSpace = qe, this.renderTargetB.texture.colorSpace = qe));
  }
  static get AUTO_SIZE() {
    return jt.AUTO_SIZE;
  }
}, vv = `#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`, xv = class extends Dt {
  constructor(n = false, e = null) {
    super({ name: "LuminanceMaterial", defines: { THREE_REVISION: "187".replace(/\D+/g, "") }, uniforms: { inputBuffer: new Ce(null), threshold: new Ce(0), smoothing: new Ce(1), range: new Ce(null) }, blending: Xt, toneMapped: false, depthWrite: false, depthTest: false, fragmentShader: vv, vertexShader: Us }), this.colorOutput = n, this.luminanceRange = e;
  }
  set inputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  setInputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  get threshold() {
    return this.uniforms.threshold.value;
  }
  set threshold(n) {
    this.smoothing > 0 || n > 0 ? this.defines.THRESHOLD = "1" : delete this.defines.THRESHOLD, this.uniforms.threshold.value = n;
  }
  getThreshold() {
    return this.threshold;
  }
  setThreshold(n) {
    this.threshold = n;
  }
  get smoothing() {
    return this.uniforms.smoothing.value;
  }
  set smoothing(n) {
    this.threshold > 0 || n > 0 ? this.defines.THRESHOLD = "1" : delete this.defines.THRESHOLD, this.uniforms.smoothing.value = n;
  }
  getSmoothingFactor() {
    return this.smoothing;
  }
  setSmoothingFactor(n) {
    this.smoothing = n;
  }
  get useThreshold() {
    return this.threshold > 0 || this.smoothing > 0;
  }
  set useThreshold(n) {
  }
  get colorOutput() {
    return this.defines.COLOR !== void 0;
  }
  set colorOutput(n) {
    n ? this.defines.COLOR = "1" : delete this.defines.COLOR, this.needsUpdate = true;
  }
  isColorOutputEnabled(n) {
    return this.colorOutput;
  }
  setColorOutputEnabled(n) {
    this.colorOutput = n;
  }
  get useRange() {
    return this.luminanceRange !== null;
  }
  set useRange(n) {
    this.luminanceRange = null;
  }
  get luminanceRange() {
    return this.uniforms.range.value;
  }
  set luminanceRange(n) {
    n !== null ? this.defines.RANGE = "1" : delete this.defines.RANGE, this.uniforms.range.value = n, this.needsUpdate = true;
  }
  getLuminanceRange() {
    return this.luminanceRange;
  }
  setLuminanceRange(n) {
    this.luminanceRange = n;
  }
}, Sv = class extends cn {
  constructor({ renderTarget: n, luminanceRange: e, colorOutput: t, resolutionScale: i = 1, width: s = jt.AUTO_SIZE, height: r = jt.AUTO_SIZE, resolutionX: a = s, resolutionY: o = r } = {}) {
    super("LuminancePass"), this.fullscreenMaterial = new xv(t, e), this.needsSwap = false, this.renderTarget = n, this.renderTarget === void 0 && (this.renderTarget = new gt(1, 1, { depthBuffer: false }), this.renderTarget.texture.name = "LuminancePass.Target");
    const c = this.resolution = new jt(this, a, o, i);
    c.addEventListener("change", (l) => this.setSize(c.baseWidth, c.baseHeight));
  }
  get texture() {
    return this.renderTarget.texture;
  }
  getTexture() {
    return this.renderTarget.texture;
  }
  getResolution() {
    return this.resolution;
  }
  render(n, e, t, i, s) {
    const r = this.fullscreenMaterial;
    r.inputBuffer = e.texture, n.setRenderTarget(this.renderToScreen ? null : this.renderTarget), n.render(this.scene, this.camera);
  }
  setSize(n, e) {
    const t = this.resolution;
    t.setBaseSize(n, e), this.renderTarget.setSize(t.width, t.height);
  }
  initialize(n, e, t) {
    t !== void 0 && t !== ut && (this.renderTarget.texture.type = t, this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1");
  }
}, Mv = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`, Ev = "uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}", yv = class extends Dt {
  constructor() {
    super({ name: "DownsamplingMaterial", uniforms: { inputBuffer: new Ce(null), texelSize: new Ce(new te()) }, blending: Xt, toneMapped: false, depthWrite: false, depthTest: false, fragmentShader: Mv, vertexShader: Ev });
  }
  set inputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  setSize(n, e) {
    this.uniforms.texelSize.value.set(1 / n, 1 / e);
  }
}, Tv = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`, bv = "uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}", Av = class extends Dt {
  constructor() {
    super({ name: "UpsamplingMaterial", uniforms: { inputBuffer: new Ce(null), supportBuffer: new Ce(null), texelSize: new Ce(new te()), radius: new Ce(0.85) }, blending: Xt, toneMapped: false, depthWrite: false, depthTest: false, fragmentShader: Tv, vertexShader: bv });
  }
  set inputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  set supportBuffer(n) {
    this.uniforms.supportBuffer.value = n;
  }
  get radius() {
    return this.uniforms.radius.value;
  }
  set radius(n) {
    this.uniforms.radius.value = n;
  }
  setSize(n, e) {
    this.uniforms.texelSize.value.set(1 / n, 1 / e);
  }
}, wv = class extends cn {
  constructor() {
    super("MipmapBlurPass"), this.needsSwap = false, this.renderTarget = new gt(1, 1, { depthBuffer: false }), this.renderTarget.texture.name = "Upsampling.Mipmap0", this.downsamplingMipmaps = [], this.upsamplingMipmaps = [], this.downsamplingMaterial = new yv(), this.upsamplingMaterial = new Av(), this.resolution = new te();
  }
  get texture() {
    return this.renderTarget.texture;
  }
  get levels() {
    return this.downsamplingMipmaps.length;
  }
  set levels(n) {
    if (this.levels !== n) {
      const e = this.renderTarget;
      this.dispose(), this.downsamplingMipmaps = [], this.upsamplingMipmaps = [];
      for (let t = 0; t < n; ++t) {
        const i = e.clone();
        i.texture.name = "Downsampling.Mipmap" + t, this.downsamplingMipmaps.push(i);
      }
      this.upsamplingMipmaps.push(e);
      for (let t = 1, i = n - 1; t < i; ++t) {
        const s = e.clone();
        s.texture.name = "Upsampling.Mipmap" + t, this.upsamplingMipmaps.push(s);
      }
      this.setSize(this.resolution.x, this.resolution.y);
    }
  }
  get radius() {
    return this.upsamplingMaterial.radius;
  }
  set radius(n) {
    this.upsamplingMaterial.radius = n;
  }
  render(n, e, t, i, s) {
    const { scene: r, camera: a } = this, { downsamplingMaterial: o, upsamplingMaterial: c } = this, { downsamplingMipmaps: l, upsamplingMipmaps: u } = this;
    let h = e;
    this.fullscreenMaterial = o;
    for (let f = 0, d = l.length; f < d; ++f) {
      const g = l[f];
      o.setSize(h.width, h.height), o.inputBuffer = h.texture, n.setRenderTarget(g), n.render(r, a), h = g;
    }
    this.fullscreenMaterial = c;
    for (let f = u.length - 1; f >= 0; --f) {
      const d = u[f];
      c.setSize(h.width, h.height), c.inputBuffer = h.texture, c.supportBuffer = l[f].texture, n.setRenderTarget(d), n.render(r, a), h = d;
    }
  }
  setSize(n, e) {
    const t = this.resolution;
    t.set(n, e);
    let i = t.width, s = t.height;
    for (let r = 0, a = this.downsamplingMipmaps.length; r < a; ++r) i = Math.round(i * 0.5), s = Math.round(s * 0.5), this.downsamplingMipmaps[r].setSize(i, s), r < this.upsamplingMipmaps.length && this.upsamplingMipmaps[r].setSize(i, s);
  }
  initialize(n, e, t) {
    if (t !== void 0) {
      const i = this.downsamplingMipmaps.concat(this.upsamplingMipmaps);
      for (const s of i) s.texture.type = t;
      if (t !== ut) this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1", this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
      else if (n !== null && n.outputColorSpace === qe) for (const s of i) s.texture.colorSpace = qe;
    }
  }
  dispose() {
    super.dispose();
    for (const n of this.downsamplingMipmaps.concat(this.upsamplingMipmaps)) n.dispose();
  }
}, Rv = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`, bx = class extends Ju {
  constructor({ blendFunction: n = We.SCREEN, luminanceThreshold: e = 1, luminanceSmoothing: t = 0.03, mipmapBlur: i = true, intensity: s = 1, radius: r = 0.85, levels: a = 8, kernelSize: o = kr.LARGE, resolutionScale: c = 0.5, width: l = jt.AUTO_SIZE, height: u = jt.AUTO_SIZE, resolutionX: h = l, resolutionY: f = u } = {}) {
    super("BloomEffect", Rv, { blendFunction: n, uniforms: /* @__PURE__ */ new Map([["map", new Ce(null)], ["intensity", new Ce(s)]]) }), this.renderTarget = new gt(1, 1, { depthBuffer: false }), this.renderTarget.texture.name = "Bloom.Target", this.blurPass = new $u({ kernelSize: o }), this.luminancePass = new Sv({ colorOutput: true }), this.luminanceMaterial.threshold = e, this.luminanceMaterial.smoothing = t, this.mipmapBlurPass = new wv(), this.mipmapBlurPass.enabled = i, this.mipmapBlurPass.radius = r, this.mipmapBlurPass.levels = a, this.uniforms.get("map").value = i ? this.mipmapBlurPass.texture : this.renderTarget.texture;
    const d = this.resolution = new jt(this, h, f, c);
    d.addEventListener("change", (g) => this.setSize(d.baseWidth, d.baseHeight));
  }
  get texture() {
    return this.mipmapBlurPass.enabled ? this.mipmapBlurPass.texture : this.renderTarget.texture;
  }
  getTexture() {
    return this.texture;
  }
  getResolution() {
    return this.resolution;
  }
  getBlurPass() {
    return this.blurPass;
  }
  getLuminancePass() {
    return this.luminancePass;
  }
  get luminanceMaterial() {
    return this.luminancePass.fullscreenMaterial;
  }
  getLuminanceMaterial() {
    return this.luminancePass.fullscreenMaterial;
  }
  get width() {
    return this.resolution.width;
  }
  set width(n) {
    this.resolution.preferredWidth = n;
  }
  get height() {
    return this.resolution.height;
  }
  set height(n) {
    this.resolution.preferredHeight = n;
  }
  get dithering() {
    return this.blurPass.dithering;
  }
  set dithering(n) {
    this.blurPass.dithering = n;
  }
  get kernelSize() {
    return this.blurPass.kernelSize;
  }
  set kernelSize(n) {
    this.blurPass.kernelSize = n;
  }
  get distinction() {
    return console.warn(this.name, "distinction was removed"), 1;
  }
  set distinction(n) {
    console.warn(this.name, "distinction was removed");
  }
  get intensity() {
    return this.uniforms.get("intensity").value;
  }
  set intensity(n) {
    this.uniforms.get("intensity").value = n;
  }
  getIntensity() {
    return this.intensity;
  }
  setIntensity(n) {
    this.intensity = n;
  }
  getResolutionScale() {
    return this.resolution.scale;
  }
  setResolutionScale(n) {
    this.resolution.scale = n;
  }
  update(n, e, t) {
    const i = this.renderTarget, s = this.luminancePass;
    s.enabled ? (s.render(n, e), this.mipmapBlurPass.enabled ? this.mipmapBlurPass.render(n, s.renderTarget) : this.blurPass.render(n, s.renderTarget, i)) : this.mipmapBlurPass.enabled ? this.mipmapBlurPass.render(n, e) : this.blurPass.render(n, e, i);
  }
  setSize(n, e) {
    const t = this.resolution;
    t.setBaseSize(n, e), this.renderTarget.setSize(t.width, t.height), this.blurPass.resolution.copy(t), this.luminancePass.setSize(n, e), this.mipmapBlurPass.setSize(n, e);
  }
  initialize(n, e, t) {
    this.blurPass.initialize(n, e, t), this.luminancePass.initialize(n, e, t), this.mipmapBlurPass.initialize(n, e, t), t !== void 0 && (this.renderTarget.texture.type = t, n !== null && n.outputColorSpace === qe && (this.renderTarget.texture.colorSpace = qe));
  }
}, Qu = { RED: 0, GREEN: 1 }, ju = { DISCARD: 0, MULTIPLY_RGB: 3 }, Cv = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if PASS == 1
uniform vec4 kernel64[32];
#else
uniform vec4 kernel16[8];
#endif
uniform lowp sampler2D cocBuffer;uniform vec2 texelSize;uniform float scale;varying vec2 vUv;void main(){
#ifdef FOREGROUND
vec2 cocNearFar=texture2D(cocBuffer,vUv).rg*scale;float coc=cocNearFar.x;
#else
float coc=texture2D(cocBuffer,vUv).g*scale;
#endif
if(coc==0.0){gl_FragColor=texture2D(inputBuffer,vUv);}else{
#ifdef FOREGROUND
vec2 step=texelSize*max(cocNearFar.x,cocNearFar.y);
#else
vec2 step=texelSize*coc;
#endif
#if PASS == 1
vec4 acc=vec4(0.0);for(int i=0;i<32;++i){vec4 kernel=kernel64[i];vec2 uv=step*kernel.xy+vUv;acc+=texture2D(inputBuffer,uv);uv=step*kernel.zw+vUv;acc+=texture2D(inputBuffer,uv);}gl_FragColor=acc/64.0;
#else
vec4 maxValue=texture2D(inputBuffer,vUv);for(int i=0;i<8;++i){vec4 kernel=kernel16[i];vec2 uv=step*kernel.xy+vUv;maxValue=max(texture2D(inputBuffer,uv),maxValue);uv=step*kernel.zw+vUv;maxValue=max(texture2D(inputBuffer,uv),maxValue);}gl_FragColor=maxValue;
#endif
}}`, gr = class extends Dt {
  constructor(n = false, e = false) {
    super({ name: "BokehMaterial", defines: { PASS: n ? "2" : "1" }, uniforms: { inputBuffer: new Ce(null), cocBuffer: new Ce(null), texelSize: new Ce(new te()), kernel64: new Ce(null), kernel16: new Ce(null), scale: new Ce(1) }, blending: Xt, toneMapped: false, depthWrite: false, depthTest: false, fragmentShader: Cv, vertexShader: Us }), e && (this.defines.FOREGROUND = "1"), this.generateKernel();
  }
  set inputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  setInputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  set cocBuffer(n) {
    this.uniforms.cocBuffer.value = n;
  }
  setCoCBuffer(n) {
    this.uniforms.cocBuffer.value = n;
  }
  get scale() {
    return this.uniforms.scale.value;
  }
  set scale(n) {
    this.uniforms.scale.value = n;
  }
  getScale(n) {
    return this.scale;
  }
  setScale(n) {
    this.scale = n;
  }
  generateKernel() {
    const n = 2.39996323, e = new Float64Array(128), t = new Float64Array(32);
    let i = 0, s = 0;
    for (let r = 0, a = Math.sqrt(80); r < 80; ++r) {
      const o = r * n, c = Math.sqrt(r) / a, l = c * Math.cos(o), u = c * Math.sin(o);
      r % 5 === 0 ? (t[s++] = l, t[s++] = u) : (e[i++] = l, e[i++] = u);
    }
    this.uniforms.kernel64.value = e, this.uniforms.kernel16.value = t;
  }
  setTexelSize(n, e) {
    this.uniforms.texelSize.value.set(n, e);
  }
  setSize(n, e) {
    this.uniforms.texelSize.value.set(1 / n, 1 / e);
  }
}, Pv = `#include <common>
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform mat4 projectionMatrix;uniform mat4 projectionMatrixInverse;uniform float cameraNear;uniform float cameraFar;uniform float focusDistance;uniform float focusRange;varying vec2 vUv;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}
#ifdef PERSPECTIVE_CAMERA
#define getViewZ(depth) perspectiveDepthToViewZ(depth, cameraNear, cameraFar)
#else
#define getViewZ(depth) orthographicDepthToViewZ(depth, cameraNear, cameraFar)
#endif
vec3 getViewPosition(const in vec2 screenPosition,const in float depth,const in float viewZ){vec4 clipPosition=vec4(vec3(screenPosition,depth)*2.0-1.0,1.0);float clipW=projectionMatrix[2][3]*viewZ+projectionMatrix[3][3];clipPosition*=clipW;return(projectionMatrixInverse*clipPosition).xyz;}vec3 getViewPosition(const in vec2 screenPosition,const in float depth){return getViewPosition(screenPosition,depth,getViewZ(depth));}
#define getDistance(viewPosition) length(viewPosition)
void main(){float depth=readDepth(vUv);vec3 viewPosition=getViewPosition(vUv,depth);float distance=getDistance(viewPosition);float signedDistance=distance-focusDistance;float magnitude=smoothstep(0.0,focusRange,abs(signedDistance));gl_FragColor.rg=magnitude*vec2(step(signedDistance,0.0),step(0.0,signedDistance));}`, Dv = class extends Dt {
  constructor(n = null) {
    super({ name: "CircleOfConfusionMaterial", defines: { DEPTH_PACKING: "0" }, uniforms: { depthBuffer: new Ce(null), projectionMatrix: new Ce(null), projectionMatrixInverse: new Ce(null), cameraNear: new Ce(0.3), cameraFar: new Ce(1e3), focusDistance: new Ce(0), focusRange: new Ce(0) }, blending: Xt, toneMapped: false, depthWrite: false, depthTest: false, fragmentShader: Pv, vertexShader: Us }), this.uniforms.focalLength = this.uniforms.focusRange, n !== null && this.copyCameraSettings(n);
  }
  set depthBuffer(n) {
    this.uniforms.depthBuffer.value = n;
  }
  set depthPacking(n) {
    this.defines.DEPTH_PACKING = n.toFixed(0), this.needsUpdate = true;
  }
  setDepthBuffer(n, e = vi) {
    this.depthBuffer = n, this.depthPacking = e;
  }
  get focusDistance() {
    return this.uniforms.focusDistance.value;
  }
  set focusDistance(n) {
    this.uniforms.focusDistance.value = n;
  }
  get worldFocusDistance() {
    return this.focusDistance;
  }
  set worldFocusDistance(n) {
    this.focusDistance = n;
  }
  getFocusDistance(n) {
    this.uniforms.focusDistance.value = n;
  }
  setFocusDistance(n) {
    this.uniforms.focusDistance.value = n;
  }
  get focalLength() {
    return this.focusRange;
  }
  set focalLength(n) {
    this.focusRange = n;
  }
  get focusRange() {
    return this.uniforms.focusRange.value;
  }
  set focusRange(n) {
    this.uniforms.focusRange.value = n;
  }
  get worldFocusRange() {
    return this.focusRange;
  }
  set worldFocusRange(n) {
    this.focusRange = n;
  }
  getFocalLength(n) {
    return this.focusRange;
  }
  setFocalLength(n) {
    this.focusRange = n;
  }
  adoptCameraSettings(n) {
    this.copyCameraSettings(n);
  }
  copyCameraSettings(n) {
    this.uniforms.projectionMatrix.value = n.projectionMatrix, this.uniforms.projectionMatrixInverse.value = n.projectionMatrixInverse, this.uniforms.cameraNear.value = n.near, this.uniforms.cameraFar.value = n.far;
    const e = this.defines.PERSPECTIVE_CAMERA !== void 0;
    n instanceof $t ? e || (this.defines.PERSPECTIVE_CAMERA = true, this.needsUpdate = true) : e && (delete this.defines.PERSPECTIVE_CAMERA, this.needsUpdate = true);
  }
}, Lv = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef MASK_PRECISION_HIGH
uniform mediump sampler2D maskTexture;
#else
uniform lowp sampler2D maskTexture;
#endif
#if MASK_FUNCTION != 0
uniform float strength;
#endif
varying vec2 vUv;void main(){
#if COLOR_CHANNEL == 0
float mask=texture2D(maskTexture,vUv).r;
#elif COLOR_CHANNEL == 1
float mask=texture2D(maskTexture,vUv).g;
#elif COLOR_CHANNEL == 2
float mask=texture2D(maskTexture,vUv).b;
#else
float mask=texture2D(maskTexture,vUv).a;
#endif
#if MASK_FUNCTION == 0
#ifdef INVERTED
mask=(mask>0.0)?0.0:1.0;
#else
mask=(mask>0.0)?1.0:0.0;
#endif
#else
mask=clamp(mask*strength,0.0,1.0);
#ifdef INVERTED
mask=1.0-mask;
#endif
#endif
#if MASK_FUNCTION == 3
vec4 texel=texture2D(inputBuffer,vUv);gl_FragColor=vec4(mask*texel.rgb,texel.a);
#elif MASK_FUNCTION == 2
gl_FragColor=vec4(mask*texture2D(inputBuffer,vUv).rgb,mask);
#else
gl_FragColor=mask*texture2D(inputBuffer,vUv);
#endif
}`, Iv = class extends Dt {
  constructor(n = null) {
    super({ name: "MaskMaterial", uniforms: { maskTexture: new Ce(n), inputBuffer: new Ce(null), strength: new Ce(1) }, blending: Xt, toneMapped: false, depthWrite: false, depthTest: false, fragmentShader: Lv, vertexShader: Us }), this.colorChannel = Qu.RED, this.maskFunction = ju.DISCARD;
  }
  set inputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  setInputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  set maskTexture(n) {
    this.uniforms.maskTexture.value = n, delete this.defines.MASK_PRECISION_HIGH, n.type !== ut && (this.defines.MASK_PRECISION_HIGH = "1"), this.needsUpdate = true;
  }
  setMaskTexture(n) {
    this.maskTexture = n;
  }
  set colorChannel(n) {
    this.defines.COLOR_CHANNEL = n.toFixed(0), this.needsUpdate = true;
  }
  setColorChannel(n) {
    this.colorChannel = n;
  }
  set maskFunction(n) {
    this.defines.MASK_FUNCTION = n.toFixed(0), this.needsUpdate = true;
  }
  setMaskFunction(n) {
    this.maskFunction = n;
  }
  get inverted() {
    return this.defines.INVERTED !== void 0;
  }
  set inverted(n) {
    this.inverted && !n ? delete this.defines.INVERTED : n && (this.defines.INVERTED = "1"), this.needsUpdate = true;
  }
  isInverted() {
    return this.inverted;
  }
  setInverted(n) {
    this.inverted = n;
  }
  get strength() {
    return this.uniforms.strength.value;
  }
  set strength(n) {
    this.uniforms.strength.value = n;
  }
  getStrength() {
    return this.strength;
  }
  setStrength(n) {
    this.strength = n;
  }
}, zi = class extends cn {
  constructor(n, e = "inputBuffer") {
    super("ShaderPass"), this.fullscreenMaterial = n, this.input = e;
  }
  setInput(n) {
    this.input = n;
  }
  render(n, e, t, i, s) {
    const r = this.fullscreenMaterial.uniforms;
    e !== null && r !== void 0 && r[this.input] !== void 0 && (r[this.input].value = e.texture), n.setRenderTarget(this.renderToScreen ? null : t), n.render(this.scene, this.camera);
  }
  initialize(n, e, t) {
    t !== void 0 && t !== ut && (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1");
  }
}, Uv = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D nearColorBuffer;uniform mediump sampler2D farColorBuffer;
#else
uniform lowp sampler2D nearColorBuffer;uniform lowp sampler2D farColorBuffer;
#endif
#if MASK_FUNCTION != 1 && MASK_FUNCTION != 2
uniform lowp sampler2D farCoCBuffer;
#endif
uniform lowp sampler2D nearCoCBuffer;uniform float scale;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec4 colorNear=texture2D(nearColorBuffer,uv);vec4 colorFar=texture2D(farColorBuffer,uv);
#if MASK_FUNCTION == 1 || MASK_FUNCTION == 2
vec2 cocNearFar=vec2(texture2D(nearCoCBuffer,uv).r,colorFar.a);cocNearFar.x=min(cocNearFar.x*scale,1.0);
#else
vec2 cocNearFar=vec2(texture2D(nearCoCBuffer,uv).r,texture2D(farCoCBuffer,uv).g);cocNearFar=min(cocNearFar*scale,1.0);colorFar.a*=cocNearFar.y;
#endif
vec4 result=inputColor*(1.0-cocNearFar.y)+colorFar;result=mix(result,colorNear,cocNearFar.x);outputColor=result;}`, Nv = new P(), Ax = class extends Ju {
  constructor(n, { blendFunction: e, worldFocusDistance: t, worldFocusRange: i, focalLength: s, focusDistance: r = t || 3, focusRange: a = i || s || 2, bokehScale: o = 1, resolutionScale: c = 0.5, width: l, height: u, resolutionX: h = l || jt.AUTO_SIZE, resolutionY: f = u || jt.AUTO_SIZE } = {}) {
    super("DepthOfFieldEffect", Uv, { blendFunction: e, attributes: ni.DEPTH, uniforms: /* @__PURE__ */ new Map([["nearColorBuffer", new Ce(null)], ["farColorBuffer", new Ce(null)], ["nearCoCBuffer", new Ce(null)], ["farCoCBuffer", new Ce(null)], ["scale", new Ce(1)]]) }), this.camera = n, this.renderTarget = new gt(1, 1, { depthBuffer: false }), this.renderTarget.texture.name = "DoF.Intermediate", this.renderTargetMasked = this.renderTarget.clone(), this.renderTargetMasked.texture.name = "DoF.Masked.Far", this.renderTargetNear = this.renderTarget.clone(), this.renderTargetNear.texture.name = "DoF.Bokeh.Near", this.uniforms.get("nearColorBuffer").value = this.renderTargetNear.texture, this.renderTargetFar = this.renderTarget.clone(), this.renderTargetFar.texture.name = "DoF.Bokeh.Far", this.uniforms.get("farColorBuffer").value = this.renderTargetFar.texture, this.renderTargetCoC = this.renderTarget.clone(), this.renderTargetCoC.texture.name = "DoF.CoC", this.uniforms.get("farCoCBuffer").value = this.renderTargetCoC.texture, this.renderTargetCoCBlurred = this.renderTargetCoC.clone(), this.renderTargetCoCBlurred.texture.name = "DoF.CoC.Blurred", this.uniforms.get("nearCoCBuffer").value = this.renderTargetCoCBlurred.texture, this.cocPass = new zi(new Dv(n));
    const d = this.cocMaterial;
    d.focusDistance = r, d.focusRange = a, this.blurPass = new $u({ resolutionScale: c, resolutionX: h, resolutionY: f, kernelSize: kr.MEDIUM }), this.maskPass = new zi(new Iv(this.renderTargetCoC.texture));
    const g = this.maskPass.fullscreenMaterial;
    g.colorChannel = Qu.GREEN, this.maskFunction = ju.MULTIPLY_RGB, this.bokehNearBasePass = new zi(new gr(false, true)), this.bokehNearBasePass.fullscreenMaterial.cocBuffer = this.renderTargetCoCBlurred.texture, this.bokehNearFillPass = new zi(new gr(true, true)), this.bokehNearFillPass.fullscreenMaterial.cocBuffer = this.renderTargetCoCBlurred.texture, this.bokehFarBasePass = new zi(new gr(false, false)), this.bokehFarBasePass.fullscreenMaterial.cocBuffer = this.renderTargetCoC.texture, this.bokehFarFillPass = new zi(new gr(true, false)), this.bokehFarFillPass.fullscreenMaterial.cocBuffer = this.renderTargetCoC.texture, this.target = null;
    const x = this.resolution = new jt(this, h, f, c);
    x.addEventListener("change", (p) => this.setSize(x.baseWidth, x.baseHeight)), this.bokehScale = o;
  }
  set mainCamera(n) {
    this.camera = n, this.cocMaterial.copyCameraSettings(n);
  }
  get cocTexture() {
    return this.renderTargetCoC.texture;
  }
  get maskFunction() {
    return this.maskPass.fullscreenMaterial.maskFunction;
  }
  set maskFunction(n) {
    this.maskFunction !== n && (this.defines.set("MASK_FUNCTION", n.toFixed(0)), this.maskPass.fullscreenMaterial.maskFunction = n, this.setChanged());
  }
  get cocMaterial() {
    return this.cocPass.fullscreenMaterial;
  }
  get circleOfConfusionMaterial() {
    return this.cocMaterial;
  }
  getCircleOfConfusionMaterial() {
    return this.cocMaterial;
  }
  getBlurPass() {
    return this.blurPass;
  }
  getResolution() {
    return this.resolution;
  }
  get bokehScale() {
    return this.uniforms.get("scale").value;
  }
  set bokehScale(n) {
    this.bokehNearBasePass.fullscreenMaterial.scale = n, this.bokehNearFillPass.fullscreenMaterial.scale = n, this.bokehFarBasePass.fullscreenMaterial.scale = n, this.bokehFarFillPass.fullscreenMaterial.scale = n, this.maskPass.fullscreenMaterial.strength = n, this.uniforms.get("scale").value = n;
  }
  getBokehScale() {
    return this.bokehScale;
  }
  setBokehScale(n) {
    this.bokehScale = n;
  }
  getTarget() {
    return this.target;
  }
  setTarget(n) {
    this.target = n;
  }
  calculateFocusDistance(n) {
    return this.camera.getWorldPosition(Nv).distanceTo(n);
  }
  setDepthTexture(n, e = vi) {
    this.cocMaterial.depthBuffer = n, this.cocMaterial.depthPacking = e;
  }
  update(n, e, t) {
    const i = this.renderTarget, s = this.renderTargetCoC, r = this.renderTargetCoCBlurred, a = this.renderTargetMasked;
    if (this.target !== null) {
      const o = this.calculateFocusDistance(this.target);
      this.cocMaterial.focusDistance = o;
    }
    this.cocPass.render(n, null, s), this.blurPass.render(n, s, r), this.maskPass.render(n, e, a), this.bokehFarBasePass.render(n, a, i), this.bokehFarFillPass.render(n, i, this.renderTargetFar), this.bokehNearBasePass.render(n, e, i), this.bokehNearFillPass.render(n, i, this.renderTargetNear);
  }
  setSize(n, e) {
    const t = this.resolution;
    t.setBaseSize(n, e);
    const i = t.width, s = t.height;
    this.cocPass.setSize(n, e), this.blurPass.setSize(n, e), this.maskPass.setSize(n, e), this.renderTargetFar.setSize(n, e), this.renderTargetCoC.setSize(n, e), this.renderTargetMasked.setSize(n, e), this.renderTarget.setSize(i, s), this.renderTargetNear.setSize(i, s), this.renderTargetCoCBlurred.setSize(i, s), this.bokehNearBasePass.fullscreenMaterial.setSize(n, e), this.bokehNearFillPass.fullscreenMaterial.setSize(n, e), this.bokehFarBasePass.fullscreenMaterial.setSize(n, e), this.bokehFarFillPass.fullscreenMaterial.setSize(n, e);
  }
  initialize(n, e, t) {
    this.cocPass.initialize(n, e, t), this.maskPass.initialize(n, e, t), this.bokehNearBasePass.initialize(n, e, t), this.bokehNearFillPass.initialize(n, e, t), this.bokehFarBasePass.initialize(n, e, t), this.bokehFarFillPass.initialize(n, e, t), this.blurPass.initialize(n, e, ut), n.capabilities.logarithmicDepthBuffer && (this.cocPass.fullscreenMaterial.defines.LOG_DEPTH = "1"), t !== void 0 && (this.renderTarget.texture.type = t, this.renderTargetNear.texture.type = t, this.renderTargetFar.texture.type = t, this.renderTargetMasked.texture.type = t, n !== null && n.outputColorSpace === qe && (this.renderTarget.texture.colorSpace = qe, this.renderTargetNear.texture.colorSpace = qe, this.renderTargetFar.texture.colorSpace = qe, this.renderTargetMasked.texture.colorSpace = qe));
  }
}, wx = class extends cn {
  constructor(n, e, t = null) {
    super("RenderPass", n, e), this.needsSwap = false, this.needsDepthBlit = true, this.clearPass = new Ku(), this.overrideMaterialManager = t === null ? null : new Ac(t), this.ignoreBackground = false, this.skipShadowMapUpdate = false, this.selection = null;
  }
  set mainScene(n) {
    this.scene = n;
  }
  set mainCamera(n) {
    this.camera = n;
  }
  get renderToScreen() {
    return super.renderToScreen;
  }
  set renderToScreen(n) {
    super.renderToScreen = n, this.clearPass.renderToScreen = n;
  }
  get overrideMaterial() {
    const n = this.overrideMaterialManager;
    return n !== null ? n.material : null;
  }
  set overrideMaterial(n) {
    const e = this.overrideMaterialManager;
    n !== null ? e !== null ? e.setMaterial(n) : this.overrideMaterialManager = new Ac(n) : e !== null && (e.dispose(), this.overrideMaterialManager = null);
  }
  getOverrideMaterial() {
    return this.overrideMaterial;
  }
  setOverrideMaterial(n) {
    this.overrideMaterial = n;
  }
  get clear() {
    return this.clearPass.enabled;
  }
  set clear(n) {
    this.clearPass.enabled = n;
  }
  getSelection() {
    return this.selection;
  }
  setSelection(n) {
    this.selection = n;
  }
  isBackgroundDisabled() {
    return this.ignoreBackground;
  }
  setBackgroundDisabled(n) {
    this.ignoreBackground = n;
  }
  isShadowMapDisabled() {
    return this.skipShadowMapUpdate;
  }
  setShadowMapDisabled(n) {
    this.skipShadowMapUpdate = n;
  }
  getClearPass() {
    return this.clearPass;
  }
  render(n, e, t, i, s) {
    const r = this.scene, a = this.camera, o = this.selection, c = a.layers.mask, l = r.background, u = n.shadowMap.autoUpdate, h = this.renderToScreen ? null : e;
    o !== null && a.layers.set(o.getLayer()), this.skipShadowMapUpdate && (n.shadowMap.autoUpdate = false), (this.ignoreBackground || this.clearPass.overrideClearColor !== null) && (r.background = null), this.clearPass.enabled && this.clearPass.render(n, e), n.setRenderTarget(h), this.overrideMaterialManager !== null ? this.overrideMaterialManager.render(n, r, a) : n.render(r, a), a.layers.mask = c, r.background = l, n.shadowMap.autoUpdate = u;
  }
}, Fv = `#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`, Ov = "uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}", Bv = class extends Dt {
  constructor(n, e, t, i, s = false) {
    super({ name: "EffectMaterial", defines: { THREE_REVISION: "187".replace(/\D+/g, ""), DEPTH_PACKING: "0", ENCODE_OUTPUT: "1" }, uniforms: { inputBuffer: new Ce(null), depthBuffer: new Ce(null), resolution: new Ce(new te()), texelSize: new Ce(new te()), cameraNear: new Ce(0.3), cameraFar: new Ce(1e3), aspect: new Ce(1), time: new Ce(0) }, blending: Xt, toneMapped: false, depthWrite: false, depthTest: false, dithering: s }), n && this.setShaderParts(n), e && this.setDefines(e), t && this.setUniforms(t), this.copyCameraSettings(i);
  }
  set inputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  setInputBuffer(n) {
    this.uniforms.inputBuffer.value = n;
  }
  get depthBuffer() {
    return this.uniforms.depthBuffer.value;
  }
  set depthBuffer(n) {
    this.uniforms.depthBuffer.value = n;
  }
  get depthPacking() {
    return Number(this.defines.DEPTH_PACKING);
  }
  set depthPacking(n) {
    this.defines.DEPTH_PACKING = n.toFixed(0), this.needsUpdate = true;
  }
  setDepthBuffer(n, e = vi) {
    this.depthBuffer = n, this.depthPacking = e;
  }
  setShaderData(n) {
    this.setShaderParts(n.shaderParts), this.setDefines(n.defines), this.setUniforms(n.uniforms), this.setExtensions(n.extensions);
  }
  setShaderParts(n) {
    return this.fragmentShader = Fv.replace(Qe.FRAGMENT_HEAD, n.get(Qe.FRAGMENT_HEAD) || "").replace(Qe.FRAGMENT_MAIN_UV, n.get(Qe.FRAGMENT_MAIN_UV) || "").replace(Qe.FRAGMENT_MAIN_IMAGE, n.get(Qe.FRAGMENT_MAIN_IMAGE) || ""), this.vertexShader = Ov.replace(Qe.VERTEX_HEAD, n.get(Qe.VERTEX_HEAD) || "").replace(Qe.VERTEX_MAIN_SUPPORT, n.get(Qe.VERTEX_MAIN_SUPPORT) || ""), this.needsUpdate = true, this;
  }
  setDefines(n) {
    for (const e of n.entries()) this.defines[e[0]] = e[1];
    return this.needsUpdate = true, this;
  }
  setUniforms(n) {
    for (const e of n.entries()) this.uniforms[e[0]] = e[1];
    return this;
  }
  setExtensions(n) {
    this.extensions = {};
    for (const e of n) this.extensions[e] = true;
    return this;
  }
  get encodeOutput() {
    return this.defines.ENCODE_OUTPUT !== void 0;
  }
  set encodeOutput(n) {
    this.encodeOutput !== n && (n ? this.defines.ENCODE_OUTPUT = "1" : delete this.defines.ENCODE_OUTPUT, this.needsUpdate = true);
  }
  isOutputEncodingEnabled(n) {
    return this.encodeOutput;
  }
  setOutputEncodingEnabled(n) {
    this.encodeOutput = n;
  }
  get time() {
    return this.uniforms.time.value;
  }
  set time(n) {
    this.uniforms.time.value = n;
  }
  setDeltaTime(n) {
    this.uniforms.time.value += n;
  }
  adoptCameraSettings(n) {
    this.copyCameraSettings(n);
  }
  copyCameraSettings(n) {
    n && (this.uniforms.cameraNear.value = n.near, this.uniforms.cameraFar.value = n.far, n instanceof $t ? this.defines.PERSPECTIVE_CAMERA = "1" : delete this.defines.PERSPECTIVE_CAMERA, this.needsUpdate = true);
  }
  setSize(n, e) {
    const t = this.uniforms;
    t.resolution.value.set(n, e), t.texelSize.value.set(1 / n, 1 / e), t.aspect.value = n / e;
  }
  static get Section() {
    return Qe;
  }
};
function wc(n, e, t) {
  for (const i of e) {
    const s = "$1" + n + i.charAt(0).toUpperCase() + i.slice(1), r = new RegExp("([^\\.])(\\b" + i + "\\b)", "g");
    for (const a of t.entries()) a[1] !== null && t.set(a[0], a[1].replace(r, s));
  }
}
function zv(n, e, t) {
  let i = e.getFragmentShader(), s = e.getVertexShader();
  const r = i !== void 0 && /mainImage/.test(i), a = i !== void 0 && /mainUv/.test(i);
  if (t.attributes |= e.getAttributes(), i === void 0) throw new Error(`Missing fragment shader (${e.name})`);
  if (a && (t.attributes & ni.CONVOLUTION) !== 0) throw new Error(`Effects that transform UVs are incompatible with convolution effects (${e.name})`);
  if (!r && !a) throw new Error(`Could not find mainImage or mainUv function (${e.name})`);
  {
    const o = /\w+\s+(\w+)\([\w\s,]*\)\s*{/g, c = t.shaderParts;
    let l = c.get(Qe.FRAGMENT_HEAD) || "", u = c.get(Qe.FRAGMENT_MAIN_UV) || "", h = c.get(Qe.FRAGMENT_MAIN_IMAGE) || "", f = c.get(Qe.VERTEX_HEAD) || "", d = c.get(Qe.VERTEX_MAIN_SUPPORT) || "";
    const g = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set();
    if (a && (u += `	${n}MainUv(UV);
`, t.uvTransformation = true), s !== null && /mainSupport/.test(s)) {
      const M = /mainSupport *\([\w\s]*?uv\s*?\)/.test(s);
      d += `	${n}MainSupport(`, d += M ? `vUv);
` : `);
`;
      for (const T of s.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g)) for (const E of T[1].split(/\s*,\s*/)) t.varyings.add(E), g.add(E), x.add(E);
      for (const T of s.matchAll(o)) x.add(T[1]);
    }
    for (const M of i.matchAll(o)) x.add(M[1]);
    for (const M of e.defines.keys()) x.add(M.replace(/\([\w\s,]*\)/g, ""));
    for (const M of e.uniforms.keys()) x.add(M);
    x.delete("while"), x.delete("for"), x.delete("if"), e.uniforms.forEach((M, T) => t.uniforms.set(n + T.charAt(0).toUpperCase() + T.slice(1), M)), e.defines.forEach((M, T) => t.defines.set(n + T.charAt(0).toUpperCase() + T.slice(1), M));
    const p = /* @__PURE__ */ new Map([["fragment", i], ["vertex", s]]);
    wc(n, x, t.defines), wc(n, x, p), i = p.get("fragment"), s = p.get("vertex");
    const m = e.blendMode;
    if (t.blendModes.set(m.blendFunction, m), r) {
      e.inputColorSpace !== null && e.inputColorSpace !== t.colorSpace && (h += e.inputColorSpace === qe ? `color0 = sRGBTransferOETF(color0);
	` : `color0 = sRGBToLinear(color0);
	`), e.outputColorSpace !== En ? t.colorSpace = e.outputColorSpace : e.inputColorSpace !== null && (t.colorSpace = e.inputColorSpace);
      const M = /MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;
      h += `${n}MainImage(color0, UV, `, (t.attributes & ni.DEPTH) !== 0 && M.test(i) && (h += "depth, ", t.readDepth = true), h += `color1);
	`;
      const T = n + "BlendOpacity";
      t.uniforms.set(T, m.opacity), h += `color0 = blend${m.blendFunction}(color0, color1, ${T});

	`, l += `uniform float ${T};

`;
    }
    if (l += i + `
`, s !== null && (f += s + `
`), c.set(Qe.FRAGMENT_HEAD, l), c.set(Qe.FRAGMENT_MAIN_UV, u), c.set(Qe.FRAGMENT_MAIN_IMAGE, h), c.set(Qe.VERTEX_HEAD, f), c.set(Qe.VERTEX_MAIN_SUPPORT, d), e.extensions !== null) for (const M of e.extensions) t.extensions.add(M);
  }
}
var Rx = class extends cn {
  constructor(n, ...e) {
    super("EffectPass"), this.fullscreenMaterial = new Bv(null, null, null, n), this.listener = (t) => this.handleEvent(t), this.effects = [], this.setEffects(e), this.skipRendering = false, this.minTime = 1, this.maxTime = Number.POSITIVE_INFINITY, this.timeScale = 1;
  }
  set mainScene(n) {
    for (const e of this.effects) e.mainScene = n;
  }
  set mainCamera(n) {
    this.fullscreenMaterial.copyCameraSettings(n);
    for (const e of this.effects) e.mainCamera = n;
  }
  get encodeOutput() {
    return this.fullscreenMaterial.encodeOutput;
  }
  set encodeOutput(n) {
    this.fullscreenMaterial.encodeOutput = n;
  }
  get dithering() {
    return this.fullscreenMaterial.dithering;
  }
  set dithering(n) {
    const e = this.fullscreenMaterial;
    e.dithering = n, e.needsUpdate = true;
  }
  setEffects(n) {
    for (const e of this.effects) e.removeEventListener("change", this.listener);
    this.effects = n.sort((e, t) => t.attributes - e.attributes);
    for (const e of this.effects) e.addEventListener("change", this.listener);
  }
  updateMaterial() {
    const n = new I_();
    let e = 0;
    for (const a of this.effects) if (a.blendMode.blendFunction === We.DST) n.attributes |= a.getAttributes() & ni.DEPTH;
    else {
      if ((n.attributes & a.getAttributes() & ni.CONVOLUTION) !== 0) throw new Error(`Convolution effects cannot be merged (${a.name})`);
      zv("e" + e++, a, n);
    }
    let t = n.shaderParts.get(Qe.FRAGMENT_HEAD), i = n.shaderParts.get(Qe.FRAGMENT_MAIN_IMAGE), s = n.shaderParts.get(Qe.FRAGMENT_MAIN_UV);
    const r = /\bblend\b/g;
    for (const a of n.blendModes.values()) t += a.getShaderCode().replace(r, `blend${a.blendFunction}`) + `
`;
    (n.attributes & ni.DEPTH) !== 0 ? (n.readDepth && (i = `float depth = readDepth(UV);

	` + i), this.needsDepthTexture = this.getDepthTexture() === null) : this.needsDepthTexture = false, n.colorSpace === qe && (i += `color0 = sRGBToLinear(color0);
	`), n.uvTransformation ? (s = `vec2 transformedUv = vUv;
` + s, n.defines.set("UV", "transformedUv")) : n.defines.set("UV", "vUv"), n.shaderParts.set(Qe.FRAGMENT_HEAD, t), n.shaderParts.set(Qe.FRAGMENT_MAIN_IMAGE, i), n.shaderParts.set(Qe.FRAGMENT_MAIN_UV, s);
    for (const [a, o] of n.shaderParts) o !== null && n.shaderParts.set(a, o.trim().replace(/^#/, `
#`));
    this.skipRendering = e === 0, this.needsSwap = !this.skipRendering, this.fullscreenMaterial.setShaderData(n);
  }
  recompile() {
    this.updateMaterial();
  }
  getDepthTexture() {
    return this.fullscreenMaterial.depthBuffer;
  }
  setDepthTexture(n, e = vi) {
    this.fullscreenMaterial.depthBuffer = n, this.fullscreenMaterial.depthPacking = e;
    for (const t of this.effects) t.setDepthTexture(n, e);
  }
  render(n, e, t, i, s) {
    for (const r of this.effects) r.update(n, e, i);
    if (!this.skipRendering || this.renderToScreen) {
      const r = this.fullscreenMaterial;
      r.inputBuffer = e.texture, r.time += i * this.timeScale, n.setRenderTarget(this.renderToScreen ? null : t), n.render(this.scene, this.camera);
    }
  }
  setSize(n, e) {
    this.fullscreenMaterial.setSize(n, e);
    for (const t of this.effects) t.setSize(n, e);
  }
  initialize(n, e, t) {
    this.renderer = n;
    for (const i of this.effects) i.initialize(n, e, t);
    this.updateMaterial(), t !== void 0 && t !== ut && (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1");
  }
  dispose() {
    super.dispose();
    for (const n of this.effects) n.removeEventListener("change", this.listener), n.dispose();
  }
  handleEvent(n) {
    switch (n.type) {
      case "change":
        this.recompile();
        break;
    }
  }
};
const Rc = new Rn(), _r = new P();
class eh extends Ad {
  constructor() {
    super(), this.isLineSegmentsGeometry = true, this.type = "LineSegmentsGeometry";
    const e = [-1, 2, 0, 1, 2, 0, -1, 1, 0, 1, 1, 0, -1, 0, 0, 1, 0, 0, -1, -1, 0, 1, -1, 0], t = [-1, 2, 1, 2, -1, 1, 1, 1, -1, -1, 1, -1, -1, -2, 1, -2], i = [0, 2, 1, 2, 3, 1, 2, 4, 3, 4, 5, 3, 4, 6, 5, 6, 7, 5];
    this.setIndex(i), this.setAttribute("position", new Ye(e, 3)), this.setAttribute("uv", new Ye(t, 2));
  }
  applyMatrix4(e) {
    const t = this.attributes.instanceStart, i = this.attributes.instanceEnd;
    return t !== void 0 && (t.applyMatrix4(e), i.applyMatrix4(e), t.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  setPositions(e) {
    let t;
    e instanceof Float32Array ? t = e : Array.isArray(e) && (t = new Float32Array(e));
    const i = new Mo(t, 6, 1);
    return this.setAttribute("instanceStart", new bn(i, 3, 0)), this.setAttribute("instanceEnd", new bn(i, 3, 3)), this.instanceCount = this.attributes.instanceStart.count, this.computeBoundingBox(), this.computeBoundingSphere(), this;
  }
  setColors(e) {
    let t;
    e instanceof Float32Array ? t = e : Array.isArray(e) && (t = new Float32Array(e));
    const i = new Mo(t, 6, 1);
    return this.setAttribute("instanceColorStart", new bn(i, 3, 0)), this.setAttribute("instanceColorEnd", new bn(i, 3, 3)), this;
  }
  fromWireframeGeometry(e) {
    return this.setPositions(e.attributes.position.array), this;
  }
  fromEdgesGeometry(e) {
    return this.setPositions(e.attributes.position.array), this;
  }
  fromMesh(e) {
    return this.fromWireframeGeometry(new hd(e.geometry)), this;
  }
  fromLineSegments(e) {
    const t = e.geometry;
    return this.setPositions(t.attributes.position.array), this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Rn());
    const e = this.attributes.instanceStart, t = this.attributes.instanceEnd;
    e !== void 0 && t !== void 0 && (this.boundingBox.setFromBufferAttribute(e), Rc.setFromBufferAttribute(t), this.boundingBox.union(Rc));
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new qn()), this.boundingBox === null && this.computeBoundingBox();
    const e = this.attributes.instanceStart, t = this.attributes.instanceEnd;
    if (e !== void 0 && t !== void 0) {
      const i = this.boundingSphere.center;
      this.boundingBox.getCenter(i);
      let s = 0;
      for (let r = 0, a = e.count; r < a; r++) _r.fromBufferAttribute(e, r), s = Math.max(s, i.distanceToSquared(_r)), _r.fromBufferAttribute(t, r), s = Math.max(s, i.distanceToSquared(_r));
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.", this);
    }
  }
  toJSON() {
  }
}
fe.line = { worldUnits: { value: 1 }, linewidth: { value: 1 }, resolution: { value: new te() }, dashOffset: { value: 0 }, dashScale: { value: 1 }, dashSize: { value: 1 }, gapSize: { value: 1 } };
Zt.line = { uniforms: Go.merge([fe.common, fe.fog, fe.line]), vertexShader: `
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`, fragmentShader: `
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		` };
class th extends Dt {
  constructor(e) {
    super({ type: "LineMaterial", uniforms: Go.clone(Zt.line.uniforms), vertexShader: Zt.line.vertexShader, fragmentShader: Zt.line.fragmentShader, clipping: true }), this.isLineMaterial = true, this.setValues(e);
  }
  get color() {
    return this.uniforms.diffuse.value;
  }
  set color(e) {
    this.uniforms.diffuse.value = e;
  }
  get worldUnits() {
    return "WORLD_UNITS" in this.defines;
  }
  set worldUnits(e) {
    e === true !== this.worldUnits && (this.needsUpdate = true), e === true ? this.defines.WORLD_UNITS = "" : delete this.defines.WORLD_UNITS;
  }
  get linewidth() {
    return this.uniforms.linewidth.value;
  }
  set linewidth(e) {
    this.uniforms.linewidth && (this.uniforms.linewidth.value = e);
  }
  get dashed() {
    return "USE_DASH" in this.defines;
  }
  set dashed(e) {
    e === true !== this.dashed && (this.needsUpdate = true), e === true ? this.defines.USE_DASH = "" : delete this.defines.USE_DASH;
  }
  get dashScale() {
    return this.uniforms.dashScale.value;
  }
  set dashScale(e) {
    this.uniforms.dashScale.value = e;
  }
  get dashSize() {
    return this.uniforms.dashSize.value;
  }
  set dashSize(e) {
    this.uniforms.dashSize.value = e;
  }
  get dashOffset() {
    return this.uniforms.dashOffset.value;
  }
  set dashOffset(e) {
    this.uniforms.dashOffset.value = e;
  }
  get gapSize() {
    return this.uniforms.gapSize.value;
  }
  set gapSize(e) {
    this.uniforms.gapSize.value = e;
  }
  get opacity() {
    return this.uniforms.opacity.value;
  }
  set opacity(e) {
    this.uniforms && (this.uniforms.opacity.value = e);
  }
  get resolution() {
    return this.uniforms.resolution.value;
  }
  set resolution(e) {
    this.uniforms.resolution.value.copy(e);
  }
  get alphaToCoverage() {
    return "USE_ALPHA_TO_COVERAGE" in this.defines;
  }
  set alphaToCoverage(e) {
    this.defines && (e === true !== this.alphaToCoverage && (this.needsUpdate = true), e === true ? this.defines.USE_ALPHA_TO_COVERAGE = "" : delete this.defines.USE_ALPHA_TO_COVERAGE);
  }
}
const Aa = new st(), Cc = new P(), Pc = new P(), Ut = new st(), Nt = new st(), Sn = new st(), wa = new P(), Ra = new Je(), Ft = new Dd(), Dc = new P(), vr = new Rn(), xr = new qn(), Mn = new st();
let yn, pi;
function Lc(n, e, t) {
  return Mn.set(0, 0, -e, 1).applyMatrix4(n.projectionMatrix), Mn.multiplyScalar(1 / Mn.w), Mn.x = pi / t.width, Mn.y = pi / t.height, Mn.applyMatrix4(n.projectionMatrixInverse), Mn.multiplyScalar(1 / Mn.w), Math.abs(Math.max(Mn.x, Mn.y));
}
function Hv(n, e) {
  const t = n.matrixWorld, i = n.geometry, s = i.attributes.instanceStart, r = i.attributes.instanceEnd, a = Math.min(i.instanceCount, s.count);
  for (let o = 0, c = a; o < c; o++) {
    Ft.start.fromBufferAttribute(s, o), Ft.end.fromBufferAttribute(r, o), Ft.applyMatrix4(t);
    const l = new P(), u = new P();
    yn.distanceSqToSegment(Ft.start, Ft.end, u, l), u.distanceTo(l) < pi * 0.5 && e.push({ point: u, pointOnLine: l, distance: yn.origin.distanceTo(u), object: n, face: null, faceIndex: o, uv: null, uv1: null });
  }
}
function Gv(n, e, t) {
  const i = e.projectionMatrix, r = n.material.resolution, a = n.matrixWorld, o = n.geometry, c = o.attributes.instanceStart, l = o.attributes.instanceEnd, u = Math.min(o.instanceCount, c.count), h = -e.near;
  yn.at(1, Sn), Sn.w = 1, Sn.applyMatrix4(e.matrixWorldInverse), Sn.applyMatrix4(i), Sn.multiplyScalar(1 / Sn.w), Sn.x *= r.x / 2, Sn.y *= r.y / 2, Sn.z = 0, wa.copy(Sn), Ra.multiplyMatrices(e.matrixWorldInverse, a);
  for (let f = 0, d = u; f < d; f++) {
    if (Ut.fromBufferAttribute(c, f), Nt.fromBufferAttribute(l, f), Ut.w = 1, Nt.w = 1, Ut.applyMatrix4(Ra), Nt.applyMatrix4(Ra), Ut.z > h && Nt.z > h) continue;
    if (Ut.z > h) {
      const T = Ut.z - Nt.z, E = (Ut.z - h) / T;
      Ut.lerp(Nt, E);
    } else if (Nt.z > h) {
      const T = Nt.z - Ut.z, E = (Nt.z - h) / T;
      Nt.lerp(Ut, E);
    }
    Ut.applyMatrix4(i), Nt.applyMatrix4(i), Ut.multiplyScalar(1 / Ut.w), Nt.multiplyScalar(1 / Nt.w), Ut.x *= r.x / 2, Ut.y *= r.y / 2, Nt.x *= r.x / 2, Nt.y *= r.y / 2, Ft.start.copy(Ut), Ft.start.z = 0, Ft.end.copy(Nt), Ft.end.z = 0;
    const x = Ft.closestPointToPointParameter(wa, true);
    Ft.at(x, Dc);
    const p = lu.lerp(Ut.z, Nt.z, x), m = p >= -1 && p <= 1, M = wa.distanceTo(Dc) < pi * 0.5;
    if (m && M) {
      Ft.start.fromBufferAttribute(c, f), Ft.end.fromBufferAttribute(l, f), Ft.start.applyMatrix4(a), Ft.end.applyMatrix4(a);
      const T = new P(), E = new P();
      yn.distanceSqToSegment(Ft.start, Ft.end, E, T), t.push({ point: E, pointOnLine: T, distance: yn.origin.distanceTo(E), object: n, face: null, faceIndex: f, uv: null, uv1: null });
    }
  }
}
class kv extends ln {
  constructor(e = new eh(), t = new th({ color: Math.random() * 16777215 })) {
    super(e, t), this.isLineSegments2 = true, this.type = "LineSegments2";
  }
  computeLineDistances() {
    const e = this.geometry, t = e.attributes.instanceStart, i = e.attributes.instanceEnd, s = new Float32Array(2 * t.count);
    for (let a = 0, o = 0, c = t.count; a < c; a++, o += 2) Cc.fromBufferAttribute(t, a), Pc.fromBufferAttribute(i, a), s[o] = o === 0 ? 0 : s[o - 1], s[o + 1] = s[o] + Cc.distanceTo(Pc);
    const r = new Mo(s, 2, 1);
    return e.setAttribute("instanceDistanceStart", new bn(r, 1, 0)), e.setAttribute("instanceDistanceEnd", new bn(r, 1, 1)), this;
  }
  raycast(e, t) {
    const i = this.material.worldUnits, s = e.camera;
    if (s === null && !i && console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'), i === false && (this.material.resolution.x === 0 || this.material.resolution.y === 0)) return;
    const r = e.params.Line2 !== void 0 && e.params.Line2.threshold || 0;
    yn = e.ray;
    const a = this.matrixWorld, o = this.geometry, c = this.material;
    pi = c.linewidth + r, o.boundingSphere === null && o.computeBoundingSphere(), xr.copy(o.boundingSphere).applyMatrix4(a);
    let l;
    if (i) l = pi * 0.5;
    else {
      const h = Math.max(s.near, xr.distanceToPoint(yn.origin));
      l = Lc(s, h, c.resolution);
    }
    if (xr.radius += l, yn.intersectsSphere(xr) === false) return;
    o.boundingBox === null && o.computeBoundingBox(), vr.copy(o.boundingBox).applyMatrix4(a);
    let u;
    if (i) u = pi * 0.5;
    else {
      const h = Math.max(s.near, vr.distanceToPoint(yn.origin));
      u = Lc(s, h, c.resolution);
    }
    vr.expandByScalar(u), yn.intersectsBox(vr) !== false && (i ? Hv(this, t) : Gv(this, s, t));
  }
  onBeforeRender(e) {
    const t = this.material.uniforms;
    t && t.resolution && (e.getViewport(Aa), this.material.uniforms.resolution.value.set(Aa.z, Aa.w));
  }
}
class Vv extends eh {
  constructor() {
    super(), this.isLineGeometry = true, this.type = "LineGeometry";
  }
  setPositions(e) {
    const t = e.length - 3, i = new Float32Array(2 * t);
    for (let s = 0; s < t; s += 3) i[2 * s] = e[s], i[2 * s + 1] = e[s + 1], i[2 * s + 2] = e[s + 2], i[2 * s + 3] = e[s + 3], i[2 * s + 4] = e[s + 4], i[2 * s + 5] = e[s + 5];
    return super.setPositions(i), this;
  }
  setColors(e) {
    const t = e.length - 3, i = new Float32Array(2 * t);
    for (let s = 0; s < t; s += 3) i[2 * s] = e[s], i[2 * s + 1] = e[s + 1], i[2 * s + 2] = e[s + 2], i[2 * s + 3] = e[s + 3], i[2 * s + 4] = e[s + 4], i[2 * s + 5] = e[s + 5];
    return super.setColors(i), this;
  }
  setFromPoints(e) {
    const t = e.length - 1, i = new Float32Array(6 * t);
    for (let s = 0; s < t; s++) i[6 * s] = e[s].x, i[6 * s + 1] = e[s].y, i[6 * s + 2] = e[s].z || 0, i[6 * s + 3] = e[s + 1].x, i[6 * s + 4] = e[s + 1].y, i[6 * s + 5] = e[s + 1].z || 0;
    return super.setPositions(i), this;
  }
  fromLine(e) {
    const t = e.geometry;
    return this.setPositions(t.attributes.position.array), this;
  }
}
class Cx extends kv {
  constructor(e = new Vv(), t = new th({ color: Math.random() * 16777215 })) {
    super(e, t), this.isLine2 = true, this.type = "Line2";
  }
}
var Rr = function() {
  var n = 0, e = document.createElement("div");
  e.style.cssText = "position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000", e.addEventListener("click", function(u) {
    u.preventDefault(), i(++n % e.children.length);
  }, false);
  function t(u) {
    return e.appendChild(u.dom), u;
  }
  function i(u) {
    for (var h = 0; h < e.children.length; h++) e.children[h].style.display = h === u ? "block" : "none";
    n = u;
  }
  var s = (performance || Date).now(), r = s, a = 0, o = t(new Rr.Panel("FPS", "#0ff", "#002")), c = t(new Rr.Panel("MS", "#0f0", "#020"));
  if (self.performance && self.performance.memory) var l = t(new Rr.Panel("MB", "#f08", "#201"));
  return i(0), { REVISION: 16, dom: e, addPanel: t, showPanel: i, begin: function() {
    s = (performance || Date).now();
  }, end: function() {
    a++;
    var u = (performance || Date).now();
    if (c.update(u - s, 200), u >= r + 1e3 && (o.update(a * 1e3 / (u - r), 100), r = u, a = 0, l)) {
      var h = performance.memory;
      l.update(h.usedJSHeapSize / 1048576, h.jsHeapSizeLimit / 1048576);
    }
    return u;
  }, update: function() {
    s = this.end();
  }, domElement: e, setMode: i };
};
Rr.Panel = function(n, e, t) {
  var i = 1 / 0, s = 0, r = Math.round, a = r(window.devicePixelRatio || 1), o = 80 * a, c = 48 * a, l = 3 * a, u = 2 * a, h = 3 * a, f = 15 * a, d = 74 * a, g = 30 * a, x = document.createElement("canvas");
  x.width = o, x.height = c, x.style.cssText = "width:80px;height:48px";
  var p = x.getContext("2d");
  return p.font = "bold " + 9 * a + "px Helvetica,Arial,sans-serif", p.textBaseline = "top", p.fillStyle = t, p.fillRect(0, 0, o, c), p.fillStyle = e, p.fillText(n, l, u), p.fillRect(h, f, d, g), p.fillStyle = t, p.globalAlpha = 0.9, p.fillRect(h, f, d, g), { dom: x, update: function(m, M) {
    i = Math.min(i, m), s = Math.max(s, m), p.fillStyle = t, p.globalAlpha = 1, p.fillRect(0, 0, o, f), p.fillStyle = e, p.fillText(r(m) + " " + n + " (" + r(i) + "-" + r(s) + ")", l, u), p.drawImage(x, h + a, f, d - a, g, h, f, d - a, g), p.fillRect(h + d - a, f, a, g), p.fillStyle = t, p.globalAlpha = 0.9, p.fillRect(h + d - a, f, a, r((1 - m / M) * g));
  } };
};
const Ic = { type: "change" }, Xo = { type: "start" }, nh = { type: "end" }, Sr = new Ps(), Uc = new Bn(), Wv = Math.cos(70 * lu.DEG2RAD), Mt = new P(), Yt = 2 * Math.PI, et = { NONE: -1, ROTATE: 0, DOLLY: 1, PAN: 2, TOUCH_ROTATE: 3, TOUCH_PAN: 4, TOUCH_DOLLY_PAN: 5, TOUCH_DOLLY_ROTATE: 6 }, Ca = 1e-6;
class Px extends Fu {
  constructor(e, t = null) {
    super(e, t), this.state = et.NONE, this.target = new P(), this.cursor = new P(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = false, this.dampingFactor = 0.05, this.enableZoom = true, this.zoomSpeed = 1, this.enableRotate = true, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = true, this.panSpeed = 1, this.screenSpacePanning = true, this.keyPanSpeed = 7, this.zoomToCursor = false, this.autoRotate = false, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: Wi.ROTATE, MIDDLE: Wi.DOLLY, RIGHT: Wi.PAN }, this.touches = { ONE: Vi.ROTATE, TWO: Vi.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._cursorStyle = "auto", this._domElementKeyEvents = null, this._lastPosition = new P(), this._lastQuaternion = new ri(), this._lastTargetPosition = new P(), this._quat = new ri().setFromUnitVectors(e.up, new P(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new tc(), this._sphericalDelta = new tc(), this._scale = 1, this._panOffset = new P(), this._rotateStart = new te(), this._rotateEnd = new te(), this._rotateDelta = new te(), this._panStart = new te(), this._panEnd = new te(), this._panDelta = new te(), this._dollyStart = new te(), this._dollyEnd = new te(), this._dollyDelta = new te(), this._dollyDirection = new P(), this._mouse = new te(), this._performCursorZoom = false, this._pointers = [], this._pointerPositions = {}, this._controlActive = false, this._onPointerMove = qv.bind(this), this._onPointerDown = Xv.bind(this), this._onPointerUp = Yv.bind(this), this._onContextMenu = ex.bind(this), this._onMouseWheel = Jv.bind(this), this._onKeyDown = $v.bind(this), this._onTouchStart = Qv.bind(this), this._onTouchMove = jv.bind(this), this._onMouseDown = Zv.bind(this), this._onMouseMove = Kv.bind(this), this._interceptControlDown = tx.bind(this), this._interceptControlUp = nx.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
  }
  set cursorStyle(e) {
    this._cursorStyle = e, e === "grab" ? this.domElement.style.cursor = "grab" : this.domElement.style.cursor = "auto";
  }
  get cursorStyle() {
    return this._cursorStyle;
  }
  connect(e) {
    super.connect(e), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: false }), this.domElement.ownerDocument.addEventListener("keydown", this._interceptControlDown, { passive: true, capture: true }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.state = et.NONE, this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.ownerDocument.removeEventListener("keydown", this._interceptControlDown, { capture: true }), this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { capture: true }), this._controlActive = false, this._pointers.length = 0, this._pointerPositions = {}, this.domElement.style.touchAction = "", this.domElement.style.cursor = "auto";
  }
  dispose() {
    this.disconnect();
  }
  getPolarAngle() {
    return this._spherical.phi;
  }
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  listenToKeyEvents(e) {
    e.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = e;
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(Ic), this.update(), this.state = et.NONE;
  }
  pan(e, t) {
    this._pan(e, t), this.update();
  }
  dollyIn(e) {
    this._dollyIn(e), this.update();
  }
  dollyOut(e) {
    this._dollyOut(e), this.update();
  }
  rotateLeft(e) {
    this._rotateLeft(e), this.update();
  }
  rotateUp(e) {
    this._rotateUp(e), this.update();
  }
  update(e = null) {
    const t = this.object.position;
    Mt.copy(t).sub(this.target), Mt.applyQuaternion(this._quat), this._spherical.setFromVector3(Mt), this.autoRotate && this.state === et.NONE && this._rotateLeft(this._getAutoRotationAngle(e)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let i = this.minAzimuthAngle, s = this.maxAzimuthAngle;
    isFinite(i) && isFinite(s) && (i < -Math.PI ? i += Yt : i > Math.PI && (i -= Yt), s < -Math.PI ? s += Yt : s > Math.PI && (s -= Yt), i <= s ? this._spherical.theta = Math.max(i, Math.min(s, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (i + s) / 2 ? Math.max(i, this._spherical.theta) : Math.min(s, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === true ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let r = false;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const a = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), r = a != this._spherical.radius;
    }
    if (Mt.setFromSpherical(this._spherical), Mt.applyQuaternion(this._quatInverse), t.copy(this.target).add(Mt), this.object.lookAt(this.target), this.enableDamping === true ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let a = null;
      if (this.object.isPerspectiveCamera) {
        const o = Mt.length();
        a = this._clampDistance(o * this._scale);
        const c = o - a;
        this.object.position.addScaledVector(this._dollyDirection, c), this.object.updateMatrixWorld(), r = !!c;
      } else if (this.object.isOrthographicCamera) {
        const o = new P(this._mouse.x, this._mouse.y, 0);
        o.unproject(this.object);
        const c = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), r = c !== this.object.zoom;
        const l = new P(this._mouse.x, this._mouse.y, 0);
        l.unproject(this.object), this.object.position.sub(l).add(o), this.object.updateMatrixWorld(), a = Mt.length();
      } else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = false;
      a !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position) : (Sr.origin.copy(this.object.position), Sr.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(Sr.direction)) < Wv ? this.object.lookAt(this.target) : (Uc.setFromNormalAndCoplanarPoint(this.object.up, this.target), Sr.intersectPlane(Uc, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const a = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), a !== this.object.zoom && (this.object.updateProjectionMatrix(), r = true);
    }
    return this._scale = 1, this._performCursorZoom = false, r || this._lastPosition.distanceToSquared(this.object.position) > Ca || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Ca || this._lastTargetPosition.distanceToSquared(this.target) > Ca ? (this.dispatchEvent(Ic), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), true) : false;
  }
  _getAutoRotationAngle(e) {
    return e !== null ? Yt / 60 * this.autoRotateSpeed * e : Yt / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(e) {
    const t = Math.abs(e * 0.01);
    return Math.pow(0.95, this.zoomSpeed * t);
  }
  _rotateLeft(e) {
    this._sphericalDelta.theta -= e;
  }
  _rotateUp(e) {
    this._sphericalDelta.phi -= e;
  }
  _panLeft(e, t) {
    Mt.setFromMatrixColumn(t, 0), Mt.multiplyScalar(-e), this._panOffset.add(Mt);
  }
  _panUp(e, t) {
    this.screenSpacePanning === true ? Mt.setFromMatrixColumn(t, 1) : (Mt.setFromMatrixColumn(t, 0), Mt.crossVectors(this.object.up, Mt)), Mt.multiplyScalar(e), this._panOffset.add(Mt);
  }
  _pan(e, t) {
    const i = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const s = this.object.position;
      Mt.copy(s).sub(this.target);
      let r = Mt.length();
      r *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * e * r / i.clientHeight, this.object.matrix), this._panUp(2 * t * r / i.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(e * (this.object.right - this.object.left) / this.object.zoom / i.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / i.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = false);
  }
  _dollyOut(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
  }
  _dollyIn(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
  }
  _updateZoomParameters(e, t) {
    if (!this.zoomToCursor) return;
    this._performCursorZoom = true;
    const i = this.domElement.getBoundingClientRect(), s = e - i.left, r = t - i.top, a = i.width, o = i.height;
    this._mouse.x = s / a * 2 - 1, this._mouse.y = -(r / o) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(e) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, e));
  }
  _handleMouseDownRotate(e) {
    this._rotateStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownDolly(e) {
    this._updateZoomParameters(e.clientX, e.clientY), this._dollyStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownPan(e) {
    this._panStart.set(e.clientX, e.clientY);
  }
  _handleMouseMoveRotate(e) {
    this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(Yt * this._rotateDelta.x / t.clientHeight), this._rotateUp(Yt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(e) {
    this._dollyEnd.set(e.clientX, e.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.zoomToCursor && (this._performCursorZoom = true, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize()), this.update();
  }
  _handleMouseMovePan(e) {
    this._panEnd.set(e.clientX, e.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(e) {
    this._updateZoomParameters(e.clientX, e.clientY), e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)), this.update();
  }
  _handleKeyDown(e) {
    let t = false;
    switch (e.code) {
      case this.keys.UP:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(Yt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), t = true;
        break;
      case this.keys.BOTTOM:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(-Yt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), t = true;
        break;
      case this.keys.LEFT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(Yt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), t = true;
        break;
      case this.keys.RIGHT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(-Yt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), t = true;
        break;
    }
    t && (e.preventDefault(), this.update());
  }
  _handleTouchStartRotate(e) {
    if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), i = 0.5 * (e.pageX + t.x), s = 0.5 * (e.pageY + t.y);
      this._rotateStart.set(i, s);
    }
  }
  _handleTouchStartPan(e) {
    if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), i = 0.5 * (e.pageX + t.x), s = 0.5 * (e.pageY + t.y);
      this._panStart.set(i, s);
    }
  }
  _handleTouchStartDolly(e) {
    const t = this._getSecondPointerPosition(e), i = e.pageX - t.x, s = e.pageY - t.y, r = Math.sqrt(i * i + s * s);
    this._dollyStart.set(0, r);
  }
  _handleTouchStartDollyPan(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e);
  }
  _handleTouchStartDollyRotate(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e);
  }
  _handleTouchMoveRotate(e) {
    if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
    else {
      const i = this._getSecondPointerPosition(e), s = 0.5 * (e.pageX + i.x), r = 0.5 * (e.pageY + i.y);
      this._rotateEnd.set(s, r);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(Yt * this._rotateDelta.x / t.clientHeight), this._rotateUp(Yt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(e) {
    if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), i = 0.5 * (e.pageX + t.x), s = 0.5 * (e.pageY + t.y);
      this._panEnd.set(i, s);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(e) {
    const t = this._getSecondPointerPosition(e), i = e.pageX - t.x, s = e.pageY - t.y, r = Math.sqrt(i * i + s * s);
    this._dollyEnd.set(0, r), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const a = (e.pageX + t.x) * 0.5, o = (e.pageY + t.y) * 0.5;
    this._updateZoomParameters(a, o);
  }
  _handleTouchMoveDollyPan(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e);
  }
  _handleTouchMoveDollyRotate(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e);
  }
  _addPointer(e) {
    this._pointers.push(e.pointerId);
  }
  _removePointer(e) {
    delete this._pointerPositions[e.pointerId];
    for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) {
      this._pointers.splice(t, 1);
      return;
    }
  }
  _isTrackingPointer(e) {
    for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return true;
    return false;
  }
  _trackPointer(e) {
    let t = this._pointerPositions[e.pointerId];
    t === void 0 && (t = new te(), this._pointerPositions[e.pointerId] = t), t.set(e.pageX, e.pageY);
  }
  _getSecondPointerPosition(e) {
    const t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[t];
  }
  _customWheelEvent(e) {
    const t = e.deltaMode, i = { clientX: e.clientX, clientY: e.clientY, deltaY: e.deltaY };
    switch (t) {
      case 1:
        i.deltaY *= 16;
        break;
      case 2:
        i.deltaY *= 100;
        break;
    }
    return e.ctrlKey && !this._controlActive && (i.deltaY *= 10), i;
  }
}
function Xv(n) {
  this.enabled !== false && (this._pointers.length === 0 && (this.domElement.setPointerCapture(n.pointerId), this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(n) && (this._addPointer(n), n.pointerType === "touch" ? this._onTouchStart(n) : this._onMouseDown(n), this._cursorStyle === "grab" && (this.domElement.style.cursor = "grabbing")));
}
function qv(n) {
  this.enabled !== false && (n.pointerType === "touch" ? this._onTouchMove(n) : this._onMouseMove(n));
}
function Yv(n) {
  switch (this._removePointer(n), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(n.pointerId), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(nh), this.state = et.NONE, this._cursorStyle === "grab" && (this.domElement.style.cursor = "grab");
      break;
    case 1:
      const e = this._pointers[0], t = this._pointerPositions[e];
      this._onTouchStart({ pointerId: e, pageX: t.x, pageY: t.y });
      break;
  }
}
function Zv(n) {
  let e;
  switch (n.button) {
    case 0:
      e = this.mouseButtons.LEFT;
      break;
    case 1:
      e = this.mouseButtons.MIDDLE;
      break;
    case 2:
      e = this.mouseButtons.RIGHT;
      break;
    default:
      e = -1;
  }
  switch (e) {
    case Wi.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseDownDolly(n), this.state = et.DOLLY;
      break;
    case Wi.ROTATE:
      if (n.ctrlKey || n.metaKey || n.shiftKey) {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(n), this.state = et.PAN;
      } else {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(n), this.state = et.ROTATE;
      }
      break;
    case Wi.PAN:
      if (n.ctrlKey || n.metaKey || n.shiftKey) {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(n), this.state = et.ROTATE;
      } else {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(n), this.state = et.PAN;
      }
      break;
    default:
      this.state = et.NONE;
  }
  this.state !== et.NONE && this.dispatchEvent(Xo);
}
function Kv(n) {
  switch (this.state) {
    case et.ROTATE:
      if (this.enableRotate === false) return;
      this._handleMouseMoveRotate(n);
      break;
    case et.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseMoveDolly(n);
      break;
    case et.PAN:
      if (this.enablePan === false) return;
      this._handleMouseMovePan(n);
      break;
  }
}
function Jv(n) {
  this.enabled === false || this.enableZoom === false || this.state !== et.NONE || (n.preventDefault(), this.dispatchEvent(Xo), this._handleMouseWheel(this._customWheelEvent(n)), this.dispatchEvent(nh));
}
function $v(n) {
  this.enabled !== false && this._handleKeyDown(n);
}
function Qv(n) {
  switch (this._trackPointer(n), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case Vi.ROTATE:
          if (this.enableRotate === false) {
            this.state = et.NONE;
            break;
          }
          this._handleTouchStartRotate(n), this.state = et.TOUCH_ROTATE;
          break;
        case Vi.PAN:
          if (this.enablePan === false) {
            this.state = et.NONE;
            break;
          }
          this._handleTouchStartPan(n), this.state = et.TOUCH_PAN;
          break;
        default:
          this.state = et.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case Vi.DOLLY_PAN:
          if (this.enableZoom === false && this.enablePan === false) return;
          this._handleTouchStartDollyPan(n), this.state = et.TOUCH_DOLLY_PAN;
          break;
        case Vi.DOLLY_ROTATE:
          if (this.enableZoom === false && this.enableRotate === false) return;
          this._handleTouchStartDollyRotate(n), this.state = et.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = et.NONE;
      }
      break;
    default:
      this.state = et.NONE;
  }
  this.state !== et.NONE && this.dispatchEvent(Xo);
}
function jv(n) {
  switch (this._trackPointer(n), this.state) {
    case et.TOUCH_ROTATE:
      if (this.enableRotate === false) return;
      this._handleTouchMoveRotate(n), this.update();
      break;
    case et.TOUCH_PAN:
      if (this.enablePan === false) return;
      this._handleTouchMovePan(n), this.update();
      break;
    case et.TOUCH_DOLLY_PAN:
      if (this.enableZoom === false && this.enablePan === false) return;
      this._handleTouchMoveDollyPan(n), this.update();
      break;
    case et.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === false && this.enableRotate === false) return;
      this._handleTouchMoveDollyRotate(n), this.update();
      break;
    default:
      this.state = et.NONE;
  }
}
function ex(n) {
  this.enabled !== false && n.preventDefault();
}
function tx(n) {
  n.key === "Control" && (this._controlActive = true, this.domElement.ownerDocument.addEventListener("keyup", this._interceptControlUp, { passive: true, capture: true }));
}
function nx(n) {
  n.key === "Control" && (this._controlActive = false, this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { passive: true, capture: true }));
}
const Hi = new Wn(0, 0, 0, "YXZ"), Gi = new P(), ix = { type: "change" }, sx = { type: "lock" }, rx = { type: "unlock" }, Nc = 2e-3, Fc = Math.PI / 2;
class Dx extends Fu {
  constructor(e, t = null) {
    super(e, t), this.isLocked = false, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.pointerSpeed = 1, this._onMouseMove = ax.bind(this), this._onPointerlockChange = ox.bind(this), this._onPointerlockError = lx.bind(this), this.domElement !== null && this.connect(this.domElement);
  }
  connect(e) {
    super.connect(e), this.domElement.ownerDocument.addEventListener("mousemove", this._onMouseMove), this.domElement.ownerDocument.addEventListener("pointerlockchange", this._onPointerlockChange), this.domElement.ownerDocument.addEventListener("pointerlockerror", this._onPointerlockError);
  }
  disconnect() {
    this.domElement.ownerDocument.removeEventListener("mousemove", this._onMouseMove), this.domElement.ownerDocument.removeEventListener("pointerlockchange", this._onPointerlockChange), this.domElement.ownerDocument.removeEventListener("pointerlockerror", this._onPointerlockError);
  }
  dispose() {
    this.disconnect();
  }
  getDirection(e) {
    return e.set(0, 0, -1).applyQuaternion(this.object.quaternion);
  }
  moveForward(e) {
    if (this.enabled === false) return;
    const t = this.object;
    Gi.setFromMatrixColumn(t.matrix, 0), Gi.crossVectors(t.up, Gi), t.position.addScaledVector(Gi, e);
  }
  moveRight(e) {
    if (this.enabled === false) return;
    const t = this.object;
    Gi.setFromMatrixColumn(t.matrix, 0), t.position.addScaledVector(Gi, e);
  }
  lock(e = false) {
    this.domElement.requestPointerLock({ unadjustedMovement: e });
  }
  unlock() {
    this.domElement.ownerDocument.exitPointerLock();
  }
}
function ax(n) {
  if (this.enabled === false || this.isLocked === false) return;
  const e = this.object;
  Hi.setFromQuaternion(e.quaternion), Hi.y -= n.movementX * Nc * this.pointerSpeed, Hi.x -= n.movementY * Nc * this.pointerSpeed, Hi.x = Math.max(Fc - this.maxPolarAngle, Math.min(Fc - this.minPolarAngle, Hi.x)), e.quaternion.setFromEuler(Hi), this.dispatchEvent(ix);
}
function ox() {
  this.domElement.ownerDocument.pointerLockElement === this.domElement ? (this.dispatchEvent(sx), this.isLocked = true) : (this.dispatchEvent(rx), this.isLocked = false);
}
function lx() {
  console.error("THREE.PointerLockControls: Unable to use Pointer Lock API");
}
function Oc(n, e) {
  const t = n.getUint32(e, true);
  e += 4;
  let i = "";
  for (let s = 0; s < t; s++) i += String.fromCharCode(n.getUint8(e++));
  return { value: i, size: 4 + t };
}
function cs(n, e) {
  const t = {}, i = n.getUint32(e, true);
  e += 4;
  let s = 4;
  for (let r = 0; r < i; r++) {
    const a = Oc(n, e);
    e += a.size, s += a.size;
    const o = Oc(n, e);
    e += o.size, s += o.size, t[a.value] = o.value;
  }
  return { value: t, size: s };
}
function cx(n) {
  const e = n & 3, t = n >> 2 & 3, i = n >> 4 & 1 ? -1 : 1, s = n >> 5 & 1 ? -1 : 1, r = n >> 6 & 1 ? -1 : 1, a = 3 - e - t, o = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  o[0][e] = i, o[1][t] = s, o[2][a] = r;
  const c = new Je();
  return c.set(o[0][0], o[0][2], -o[0][1], 0, o[2][0], o[2][2], -o[2][1], 0, -o[1][0], -o[1][2], o[1][1], 0, 0, 0, 0, 1), c;
}
function Bc(n, e) {
  if (e.attributes._name && (n.name = e.attributes._name), e.frames.length > 0) {
    const t = e.frames[0];
    t.rotation && n.applyMatrix4(t.rotation), t.translation && n.position.set(t.translation.x, t.translation.z, -t.translation.y);
  }
}
function Cr(n, e, t) {
  const i = e[n];
  if (i.type === "transform") {
    const s = e[i.childNodeId], r = i.frames[0], a = r && (r.rotation || r.translation);
    if (s.type === "shape" && s.models.length === 1) {
      const l = t[s.models[0].modelId], u = Pa(l);
      return Bc(u, i), u;
    }
    if (!a) {
      const l = Cr(i.childNodeId, e, t);
      return l && i.attributes._name && (l.name = i.attributes._name), l;
    }
    const o = new di();
    Bc(o, i);
    const c = Cr(i.childNodeId, e, t);
    return c && o.add(c), o;
  } else if (i.type === "group") {
    const s = new di();
    for (const r of i.childIds) {
      const a = Cr(r, e, t);
      a && s.add(a);
    }
    return s;
  } else if (i.type === "shape") {
    if (i.models.length === 1) {
      const r = t[i.models[0].modelId];
      return Pa(r);
    }
    const s = new di();
    for (const r of i.models) {
      const a = t[r.modelId];
      s.add(Pa(a));
    }
    return s;
  }
  return null;
}
class Lx extends Ls {
  load(e, t, i, s) {
    const r = this, a = new Ed(r.manager);
    a.setPriority(r.priority), a.setCache(r.cache), a.setPath(r.path), a.setResponseType("arraybuffer"), a.setRequestHeader(r.requestHeader), a.setWithCredentials(r.withCredentials), a.load(e, function(o) {
      try {
        t(r.parse(o));
      } catch (c) {
        s ? s(c) : console.error(c), r.manager.itemError(e);
      }
    }, i, s);
  }
  parse(e) {
    const t = new DataView(e), i = t.getUint32(0, true), s = t.getUint32(4, true);
    if (i !== 542658390) {
      console.error("THREE.VOXLoader: Invalid VOX file.");
      return;
    }
    if (s !== 150 && s !== 200) {
      console.error("THREE.VOXLoader: Invalid VOX file. Unsupported version:", s);
      return;
    }
    const r = [0, 4294967295, 4291624959, 4288282623, 4284940287, 4281597951, 4278255615, 4294954239, 4291611903, 4288269567, 4284927231, 4281584895, 4278242559, 4294941183, 4291598847, 4288256511, 4284914175, 4281571839, 4278229503, 4294928127, 4291585791, 4288243455, 4284901119, 4281558783, 4278216447, 4294915071, 4291572735, 4288230399, 4284888063, 4281545727, 4278203391, 4294902015, 4291559679, 4288217343, 4284875007, 4281532671, 4278190335, 4294967244, 4291624908, 4288282572, 4284940236, 4281597900, 4278255564, 4294954188, 4291611852, 4288269516, 4284927180, 4281584844, 4278242508, 4294941132, 4291598796, 4288256460, 4284914124, 4281571788, 4278229452, 4294928076, 4291585740, 4288243404, 4284901068, 4281558732, 4278216396, 4294915020, 4291572684, 4288230348, 4284888012, 4281545676, 4278203340, 4294901964, 4291559628, 4288217292, 4284874956, 4281532620, 4278190284, 4294967193, 4291624857, 4288282521, 4284940185, 4281597849, 4278255513, 4294954137, 4291611801, 4288269465, 4284927129, 4281584793, 4278242457, 4294941081, 4291598745, 4288256409, 4284914073, 4281571737, 4278229401, 4294928025, 4291585689, 4288243353, 4284901017, 4281558681, 4278216345, 4294914969, 4291572633, 4288230297, 4284887961, 4281545625, 4278203289, 4294901913, 4291559577, 4288217241, 4284874905, 4281532569, 4278190233, 4294967142, 4291624806, 4288282470, 4284940134, 4281597798, 4278255462, 4294954086, 4291611750, 4288269414, 4284927078, 4281584742, 4278242406, 4294941030, 4291598694, 4288256358, 4284914022, 4281571686, 4278229350, 4294927974, 4291585638, 4288243302, 4284900966, 4281558630, 4278216294, 4294914918, 4291572582, 4288230246, 4284887910, 4281545574, 4278203238, 4294901862, 4291559526, 4288217190, 4284874854, 4281532518, 4278190182, 4294967091, 4291624755, 4288282419, 4284940083, 4281597747, 4278255411, 4294954035, 4291611699, 4288269363, 4284927027, 4281584691, 4278242355, 4294940979, 4291598643, 4288256307, 4284913971, 4281571635, 4278229299, 4294927923, 4291585587, 4288243251, 4284900915, 4281558579, 4278216243, 4294914867, 4291572531, 4288230195, 4284887859, 4281545523, 4278203187, 4294901811, 4291559475, 4288217139, 4284874803, 4281532467, 4278190131, 4294967040, 4291624704, 4288282368, 4284940032, 4281597696, 4278255360, 4294953984, 4291611648, 4288269312, 4284926976, 4281584640, 4278242304, 4294940928, 4291598592, 4288256256, 4284913920, 4281571584, 4278229248, 4294927872, 4291585536, 4288243200, 4284900864, 4281558528, 4278216192, 4294914816, 4291572480, 4288230144, 4284887808, 4281545472, 4278203136, 4294901760, 4291559424, 4288217088, 4284874752, 4281532416, 4278190318, 4278190301, 4278190267, 4278190250, 4278190216, 4278190199, 4278190165, 4278190148, 4278190114, 4278190097, 4278251008, 4278246656, 4278237952, 4278233600, 4278224896, 4278220544, 4278211840, 4278207488, 4278198784, 4278194432, 4293787648, 4292673536, 4290445312, 4289331200, 4287102976, 4285988864, 4283760640, 4282646528, 4280418304, 4279304192, 4293848814, 4292730333, 4290493371, 4289374890, 4287137928, 4286019447, 4283782485, 4282664004, 4280427042, 4279308561];
    let a = 8, o;
    const c = [], l = {};
    let u = r;
    for (; a < t.byteLength; ) {
      let g = "";
      for (let p = 0; p < 4; p++) g += String.fromCharCode(t.getUint8(a++));
      const x = t.getUint32(a, true);
      if (a += 4, a += 4, g === "SIZE") {
        const p = t.getUint32(a, true);
        a += 4;
        const m = t.getUint32(a, true);
        a += 4;
        const M = t.getUint32(a, true);
        a += 4, o = { palette: r, size: { x: p, y: m, z: M } }, c.push(o), a += x - 12;
      } else if (g === "XYZI") {
        const p = t.getUint32(a, true);
        a += 4, o.data = new Uint8Array(e, a, p * 4), a += p * 4;
      } else if (g === "RGBA") {
        u = [0];
        for (let p = 0; p < 256; p++) u[p + 1] = t.getUint32(a, true), a += 4;
        o.palette = u;
      } else if (g === "nTRN") {
        const p = t.getUint32(a, true);
        a += 4;
        const m = cs(t, a);
        a += m.size;
        const M = t.getUint32(a, true);
        a += 4, a += 4;
        const T = t.getInt32(a, true);
        a += 4;
        const E = t.getUint32(a, true);
        a += 4;
        const w = [];
        for (let A = 0; A < E; A++) {
          const _ = cs(t, a);
          a += _.size;
          const y = { rotation: null, translation: null };
          if (_.value._r !== void 0 && (y.rotation = cx(parseInt(_.value._r))), _.value._t !== void 0) {
            const N = _.value._t.split(" ").map(Number);
            y.translation = { x: N[0], y: N[1], z: N[2] };
          }
          w.push(y);
        }
        l[p] = { type: "transform", id: p, attributes: m.value, childNodeId: M, layerId: T, frames: w };
      } else if (g === "nGRP") {
        const p = t.getUint32(a, true);
        a += 4;
        const m = cs(t, a);
        a += m.size;
        const M = t.getUint32(a, true);
        a += 4;
        const T = [];
        for (let E = 0; E < M; E++) T.push(t.getUint32(a, true)), a += 4;
        l[p] = { type: "group", id: p, attributes: m.value, childIds: T };
      } else if (g === "nSHP") {
        const p = t.getUint32(a, true);
        a += 4;
        const m = cs(t, a);
        a += m.size;
        const M = t.getUint32(a, true);
        a += 4;
        const T = [];
        for (let E = 0; E < M; E++) {
          const w = t.getUint32(a, true);
          a += 4;
          const A = cs(t, a);
          a += A.size, T.push({ modelId: w, attributes: A.value });
        }
        l[p] = { type: "shape", id: p, attributes: m.value, models: T };
      } else a += x;
    }
    for (let g = 0; g < c.length; g++) c[g].palette = u;
    let h = null;
    Object.keys(l).length > 0 && (h = Cr(0, l, c));
    const f = { chunks: c, scene: h };
    let d = false;
    return new Proxy(f, { get(g, x) {
      return typeof x == "string" && /^\d+$/.test(x) ? (d || (console.warn("THREE.VOXLoader: Accessing result as an array is deprecated. Use result.chunks[] instead."), d = true), g.chunks[parseInt(x)]) : x === "length" ? (d || (console.warn("THREE.VOXLoader: Accessing result as an array is deprecated. Use result.chunks instead."), d = true), g.chunks.length) : x === Symbol.iterator ? (d || (console.warn("THREE.VOXLoader: Iterating result as an array is deprecated. Use result.chunks instead."), d = true), g.chunks[Symbol.iterator].bind(g.chunks)) : g[x];
    } });
  }
}
function Pa(n) {
  const e = n.data, t = n.size, i = n.palette, s = t.x, r = t.y, a = t.z, o = new Uint8Array(s * r * a);
  for (let p = 0; p < e.length; p += 4) {
    const m = e[p + 0], M = e[p + 1], T = e[p + 2], E = e[p + 3];
    o[m + M * s + T * s * r] = E;
  }
  const c = [], l = [], u = [], h = new He();
  let f = false;
  const d = [s, r, a];
  for (let p = 0; p < 3; p++) {
    const m = (p + 1) % 3, M = (p + 2) % 3, T = d[p], E = d[m], w = d[M], A = [0, 0, 0], _ = new Int16Array(E * w);
    A[p] = 1;
    for (let y = 0; y <= T; y++) {
      let N = 0;
      for (let D = 0; D < w; D++) for (let I = 0; I < E; I++) {
        const F = [0, 0, 0];
        F[p] = y, F[m] = I, F[M] = D;
        const G = F[0], C = F[1], W = F[2], k = y > 0 ? o[G - A[0] + (C - A[1]) * s + (W - A[2]) * s * r] : 0, H = y < T ? o[G + C * s + W * s * r] : 0;
        k > 0 && H === 0 ? _[N] = k : H > 0 && k === 0 ? _[N] = -H : _[N] = 0, N++;
      }
      N = 0;
      for (let D = 0; D < w; D++) for (let I = 0; I < E; ) {
        const F = _[N];
        if (F !== 0) {
          let G = 1;
          for (; I + G < E && _[N + G] === F; ) G++;
          let C = 1, W = false;
          for (; D + C < w && !W; ) {
            for (let $e = 0; $e < G; $e++) if (_[N + $e + C * E] !== F) {
              W = true;
              break;
            }
            W || C++;
          }
          const k = [0, 0, 0];
          k[p] = y, k[m] = I, k[M] = D;
          const H = [0, 0, 0], ee = [0, 0, 0];
          H[m] = G, ee[M] = C;
          const X = Math.abs(F), Q = i[X], j = (Q >> 0 & 255) / 255, Se = (Q >> 8 & 255) / 255, Le = (Q >> 16 & 255) / 255;
          (j > 0 || Se > 0 || Le > 0) && (f = true), h.setRGB(j, Se, Le, qe);
          const Y = ($e) => [$e[0] - s / 2, $e[2] - a / 2, -$e[1] + r / 2], pe = Y(k), ve = Y([k[0] + H[0], k[1] + H[1], k[2] + H[2]]), Ae = Y([k[0] + H[0] + ee[0], k[1] + H[1] + ee[1], k[2] + H[2] + ee[2]]), me = Y([k[0] + ee[0], k[1] + ee[1], k[2] + ee[2]]), be = c.length / 3;
          F > 0 ? (c.push(...pe, ...ve, ...Ae, ...me), l.push(be, be + 1, be + 2, be, be + 2, be + 3)) : (c.push(...pe, ...me, ...Ae, ...ve), l.push(be, be + 1, be + 2, be, be + 2, be + 3)), u.push(h.r, h.g, h.b, h.r, h.g, h.b, h.r, h.g, h.b, h.r, h.g, h.b);
          for (let $e = 0; $e < C; $e++) for (let Re = 0; Re < G; Re++) _[N + Re + $e * E] = 0;
          I += G, N += G;
        } else I++, N++;
      }
    }
  }
  const g = new vt();
  g.setAttribute("position", new Ye(c, 3)), g.setIndex(l), g.computeVertexNormals();
  const x = new gd();
  return f && (g.setAttribute("color", new Ye(u, 3)), x.vertexColors = true), new ln(g, x);
}
export {
  ut as $,
  Pr as A,
  vt as B,
  mx as C,
  Qt as D,
  Tx as E,
  Xf as F,
  ol as G,
  kl as H,
  fx as I,
  Pu as J,
  Du as K,
  Pt as L,
  ln as M,
  Ot as N,
  Vo as O,
  $t as P,
  Vf as Q,
  wx as R,
  Sl as S,
  Sx as T,
  Ce as U,
  te as V,
  yx as W,
  sl as X,
  Cu as Y,
  uf as Z,
  Ro as _,
  zr as a,
  zn as a0,
  Tn as a1,
  Ao as a2,
  Hc as a3,
  _h as a4,
  hh as a5,
  mn as a6,
  vx as a7,
  Ds as a8,
  Rn as a9,
  cn as aa,
  gt as ab,
  wn as ac,
  mu as ad,
  Oa as ae,
  gx as af,
  En as ag,
  Yi as ah,
  ti as ai,
  _d as aj,
  ux as ak,
  Ax as al,
  bx as am,
  Mr as an,
  Rr as ao,
  _x as ap,
  xx as aq,
  tc as ar,
  Px as as,
  Dx as at,
  ri as au,
  Lx as av,
  Wi as aw,
  Ye as ax,
  dx as ay,
  Su as az,
  Dt as b,
  lu as c,
  He as d,
  Rx as e,
  Ju as f,
  Ps as g,
  P as h,
  qe as i,
  Pf as j,
  px as k,
  di as l,
  Ex as m,
  bf as n,
  Lu as o,
  Bo as p,
  gd as q,
  Cf as r,
  Vv as s,
  th as t,
  Cx as u,
  xu as v,
  Je as w,
  Bn as x,
  Tf as y,
  hx as z
};

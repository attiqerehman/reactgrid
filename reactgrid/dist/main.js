(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode(".rg-input{position:absolute;top:0;left:0;resize:none;overflow-y:hidden;box-sizing:border-box;text-align:center;width:100%;height:100%;background:transparent;border:none;padding:0;outline:none;color:inherit;font-size:inherit;font-family:inherit}")),document.head.appendChild(e)}}catch(n){console.error("vite-plugin-css-injected-by-js",n)}})();
var Ji = Object.defineProperty;
var Zi = (e, t, r) => t in e ? Ji(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Lo = (e, t, r) => (Zi(e, typeof t != "symbol" ? t + "" : t, r), r);
import * as vr from "react/jsx-runtime";
import * as ft from "react";
import Yt, { forwardRef as Qi, useContext as pi, Component as ea, createContext as gi, useRef as qe, useState as Kt, useEffect as be, memo as ta, useCallback as na, useMemo as ra } from "react";
var oa = !1;
function ia(e) {
  if (e.sheet)
    return e.sheet;
  for (var t = 0; t < document.styleSheets.length; t++)
    if (document.styleSheets[t].ownerNode === e)
      return document.styleSheets[t];
}
function aa(e) {
  var t = document.createElement("style");
  return t.setAttribute("data-emotion", e.key), e.nonce !== void 0 && t.setAttribute("nonce", e.nonce), t.appendChild(document.createTextNode("")), t.setAttribute("data-s", ""), t;
}
var la = /* @__PURE__ */ function() {
  function e(r) {
    var n = this;
    this._insertTag = function(i) {
      var l;
      n.tags.length === 0 ? n.insertionPoint ? l = n.insertionPoint.nextSibling : n.prepend ? l = n.container.firstChild : l = n.before : l = n.tags[n.tags.length - 1].nextSibling, n.container.insertBefore(i, l), n.tags.push(i);
    }, this.isSpeedy = r.speedy === void 0 ? !oa : r.speedy, this.tags = [], this.ctr = 0, this.nonce = r.nonce, this.key = r.key, this.container = r.container, this.prepend = r.prepend, this.insertionPoint = r.insertionPoint, this.before = null;
  }
  var t = e.prototype;
  return t.hydrate = function(n) {
    n.forEach(this._insertTag);
  }, t.insert = function(n) {
    this.ctr % (this.isSpeedy ? 65e3 : 1) === 0 && this._insertTag(aa(this));
    var i = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var l = ia(i);
      try {
        l.insertRule(n, l.cssRules.length);
      } catch {
      }
    } else
      i.appendChild(document.createTextNode(n));
    this.ctr++;
  }, t.flush = function() {
    this.tags.forEach(function(n) {
      var i;
      return (i = n.parentNode) == null ? void 0 : i.removeChild(n);
    }), this.tags = [], this.ctr = 0;
  }, e;
}(), ve = "-ms-", Wr = "-moz-", ee = "-webkit-", wi = "comm", So = "rule", yo = "decl", da = "@import", Ci = "@keyframes", ca = "@layer", sa = Math.abs, Yr = String.fromCharCode, ua = Object.assign;
function fa(e, t) {
  return Se(e, 0) ^ 45 ? (((t << 2 ^ Se(e, 0)) << 2 ^ Se(e, 1)) << 2 ^ Se(e, 2)) << 2 ^ Se(e, 3) : 0;
}
function Ri(e) {
  return e.trim();
}
function xa(e, t) {
  return (e = t.exec(e)) ? e[0] : e;
}
function te(e, t, r) {
  return e.replace(t, r);
}
function uo(e, t) {
  return e.indexOf(t);
}
function Se(e, t) {
  return e.charCodeAt(t) | 0;
}
function br(e, t, r) {
  return e.slice(t, r);
}
function st(e) {
  return e.length;
}
function vo(e) {
  return e.length;
}
function Pr(e, t) {
  return t.push(e), e;
}
function Ia(e, t) {
  return e.map(t).join("");
}
var qr = 1, zn = 1, mi = 0, Oe = 0, he = 0, Un = "";
function Xr(e, t, r, n, i, l, d) {
  return { value: e, root: t, parent: r, type: n, props: i, children: l, line: qr, column: zn, length: d, return: "" };
}
function Sr(e, t) {
  return ua(Xr("", null, null, "", null, null, 0), e, { length: -e.length }, t);
}
function ha() {
  return he;
}
function pa() {
  return he = Oe > 0 ? Se(Un, --Oe) : 0, zn--, he === 10 && (zn = 1, qr--), he;
}
function Fe() {
  return he = Oe < mi ? Se(Un, Oe++) : 0, zn++, he === 10 && (zn = 1, qr++), he;
}
function xt() {
  return Se(Un, Oe);
}
function zr() {
  return Oe;
}
function Er(e, t) {
  return br(Un, e, t);
}
function Ar(e) {
  switch (e) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function Si(e) {
  return qr = zn = 1, mi = st(Un = e), Oe = 0, [];
}
function yi(e) {
  return Un = "", e;
}
function jr(e) {
  return Ri(Er(Oe - 1, fo(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function ga(e) {
  for (; (he = xt()) && he < 33; )
    Fe();
  return Ar(e) > 2 || Ar(he) > 3 ? "" : " ";
}
function wa(e, t) {
  for (; --t && Fe() && !(he < 48 || he > 102 || he > 57 && he < 65 || he > 70 && he < 97); )
    ;
  return Er(e, zr() + (t < 6 && xt() == 32 && Fe() == 32));
}
function fo(e) {
  for (; Fe(); )
    switch (he) {
      case e:
        return Oe;
      case 34:
      case 39:
        e !== 34 && e !== 39 && fo(he);
        break;
      case 40:
        e === 41 && fo(e);
        break;
      case 92:
        Fe();
        break;
    }
  return Oe;
}
function Ca(e, t) {
  for (; Fe() && e + he !== 47 + 10; )
    if (e + he === 42 + 42 && xt() === 47)
      break;
  return "/*" + Er(t, Oe - 1) + "*" + Yr(e === 47 ? e : Fe());
}
function Ra(e) {
  for (; !Ar(xt()); )
    Fe();
  return Er(e, Oe);
}
function ma(e) {
  return yi(Nr("", null, null, null, [""], e = Si(e), 0, [0], e));
}
function Nr(e, t, r, n, i, l, d, u, x) {
  for (var f = 0, h = 0, I = d, g = 0, m = 0, S = 0, p = 1, R = 1, b = 1, y = 0, _ = "", A = i, C = l, E = n, L = _; R; )
    switch (S = y, y = Fe()) {
      case 40:
        if (S != 108 && Se(L, I - 1) == 58) {
          uo(L += te(jr(y), "&", "&\f"), "&\f") != -1 && (b = -1);
          break;
        }
      case 34:
      case 39:
      case 91:
        L += jr(y);
        break;
      case 9:
      case 10:
      case 13:
      case 32:
        L += ga(S);
        break;
      case 92:
        L += wa(zr() - 1, 7);
        continue;
      case 47:
        switch (xt()) {
          case 42:
          case 47:
            Pr(Sa(Ca(Fe(), zr()), t, r), x);
            break;
          default:
            L += "/";
        }
        break;
      case 123 * p:
        u[f++] = st(L) * b;
      case 125 * p:
      case 59:
      case 0:
        switch (y) {
          case 0:
          case 125:
            R = 0;
          case 59 + h:
            b == -1 && (L = te(L, /\f/g, "")), m > 0 && st(L) - I && Pr(m > 32 ? Oo(L + ";", n, r, I - 1) : Oo(te(L, " ", "") + ";", n, r, I - 2), x);
            break;
          case 59:
            L += ";";
          default:
            if (Pr(E = Bo(L, t, r, f, h, i, u, _, A = [], C = [], I), l), y === 123)
              if (h === 0)
                Nr(L, t, E, E, A, l, I, u, C);
              else
                switch (g === 99 && Se(L, 3) === 110 ? 100 : g) {
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    Nr(e, E, E, n && Pr(Bo(e, E, E, 0, 0, i, u, _, i, A = [], I), C), i, C, I, u, n ? A : C);
                    break;
                  default:
                    Nr(L, E, E, E, [""], C, 0, u, C);
                }
        }
        f = h = m = 0, p = b = 1, _ = L = "", I = d;
        break;
      case 58:
        I = 1 + st(L), m = S;
      default:
        if (p < 1) {
          if (y == 123)
            --p;
          else if (y == 125 && p++ == 0 && pa() == 125)
            continue;
        }
        switch (L += Yr(y), y * p) {
          case 38:
            b = h > 0 ? 1 : (L += "\f", -1);
            break;
          case 44:
            u[f++] = (st(L) - 1) * b, b = 1;
            break;
          case 64:
            xt() === 45 && (L += jr(Fe())), g = xt(), h = I = st(_ = L += Ra(zr())), y++;
            break;
          case 45:
            S === 45 && st(L) == 2 && (p = 0);
        }
    }
  return l;
}
function Bo(e, t, r, n, i, l, d, u, x, f, h) {
  for (var I = i - 1, g = i === 0 ? l : [""], m = vo(g), S = 0, p = 0, R = 0; S < n; ++S)
    for (var b = 0, y = br(e, I + 1, I = sa(p = d[S])), _ = e; b < m; ++b)
      (_ = Ri(p > 0 ? g[b] + " " + y : te(y, /&\f/g, g[b]))) && (x[R++] = _);
  return Xr(e, t, r, i === 0 ? So : u, x, f, h);
}
function Sa(e, t, r) {
  return Xr(e, t, r, wi, Yr(ha()), br(e, 2, -2), 0);
}
function Oo(e, t, r, n) {
  return Xr(e, t, r, yo, br(e, 0, n), br(e, n + 1, -1), n);
}
function Hn(e, t) {
  for (var r = "", n = vo(e), i = 0; i < n; i++)
    r += t(e[i], i, e, t) || "";
  return r;
}
function ya(e, t, r, n) {
  switch (e.type) {
    case ca:
      if (e.children.length)
        break;
    case da:
    case yo:
      return e.return = e.return || e.value;
    case wi:
      return "";
    case Ci:
      return e.return = e.value + "{" + Hn(e.children, n) + "}";
    case So:
      e.value = e.props.join(",");
  }
  return st(r = Hn(e.children, n)) ? e.return = e.value + "{" + r + "}" : "";
}
function va(e) {
  var t = vo(e);
  return function(r, n, i, l) {
    for (var d = "", u = 0; u < t; u++)
      d += e[u](r, n, i, l) || "";
    return d;
  };
}
function ba(e) {
  return function(t) {
    t.root || (t = t.return) && e(t);
  };
}
function Aa(e) {
  var t = /* @__PURE__ */ Object.create(null);
  return function(r) {
    return t[r] === void 0 && (t[r] = e(r)), t[r];
  };
}
var _a = function(t, r, n) {
  for (var i = 0, l = 0; i = l, l = xt(), i === 38 && l === 12 && (r[n] = 1), !Ar(l); )
    Fe();
  return Er(t, Oe);
}, Ta = function(t, r) {
  var n = -1, i = 44;
  do
    switch (Ar(i)) {
      case 0:
        i === 38 && xt() === 12 && (r[n] = 1), t[n] += _a(Oe - 1, r, n);
        break;
      case 2:
        t[n] += jr(i);
        break;
      case 4:
        if (i === 44) {
          t[++n] = xt() === 58 ? "&\f" : "", r[n] = t[n].length;
          break;
        }
      default:
        t[n] += Yr(i);
    }
  while (i = Fe());
  return t;
}, Ea = function(t, r) {
  return yi(Ta(Si(t), r));
}, Po = /* @__PURE__ */ new WeakMap(), La = function(t) {
  if (!(t.type !== "rule" || !t.parent || // positive .length indicates that this rule contains pseudo
  // negative .length indicates that this rule has been already prefixed
  t.length < 1)) {
    for (var r = t.value, n = t.parent, i = t.column === n.column && t.line === n.line; n.type !== "rule"; )
      if (n = n.parent, !n)
        return;
    if (!(t.props.length === 1 && r.charCodeAt(0) !== 58 && !Po.get(n)) && !i) {
      Po.set(t, !0);
      for (var l = [], d = Ea(r, l), u = n.props, x = 0, f = 0; x < d.length; x++)
        for (var h = 0; h < u.length; h++, f++)
          t.props[f] = l[x] ? d[x].replace(/&\f/g, u[h]) : u[h] + " " + d[x];
    }
  }
}, Ba = function(t) {
  if (t.type === "decl") {
    var r = t.value;
    // charcode for l
    r.charCodeAt(0) === 108 && // charcode for b
    r.charCodeAt(2) === 98 && (t.return = "", t.value = "");
  }
};
function vi(e, t) {
  switch (fa(e, t)) {
    case 5103:
      return ee + "print-" + e + e;
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return ee + e + e;
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return ee + e + Wr + e + ve + e + e;
    case 6828:
    case 4268:
      return ee + e + ve + e + e;
    case 6165:
      return ee + e + ve + "flex-" + e + e;
    case 5187:
      return ee + e + te(e, /(\w+).+(:[^]+)/, ee + "box-$1$2" + ve + "flex-$1$2") + e;
    case 5443:
      return ee + e + ve + "flex-item-" + te(e, /flex-|-self/, "") + e;
    case 4675:
      return ee + e + ve + "flex-line-pack" + te(e, /align-content|flex-|-self/, "") + e;
    case 5548:
      return ee + e + ve + te(e, "shrink", "negative") + e;
    case 5292:
      return ee + e + ve + te(e, "basis", "preferred-size") + e;
    case 6060:
      return ee + "box-" + te(e, "-grow", "") + ee + e + ve + te(e, "grow", "positive") + e;
    case 4554:
      return ee + te(e, /([^-])(transform)/g, "$1" + ee + "$2") + e;
    case 6187:
      return te(te(te(e, /(zoom-|grab)/, ee + "$1"), /(image-set)/, ee + "$1"), e, "") + e;
    case 5495:
    case 3959:
      return te(e, /(image-set\([^]*)/, ee + "$1$`$1");
    case 4968:
      return te(te(e, /(.+:)(flex-)?(.*)/, ee + "box-pack:$3" + ve + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + ee + e + e;
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return te(e, /(.+)-inline(.+)/, ee + "$1$2") + e;
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (st(e) - 1 - t > 6)
        switch (Se(e, t + 1)) {
          case 109:
            if (Se(e, t + 4) !== 45)
              break;
          case 102:
            return te(e, /(.+:)(.+)-([^]+)/, "$1" + ee + "$2-$3$1" + Wr + (Se(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
          case 115:
            return ~uo(e, "stretch") ? vi(te(e, "stretch", "fill-available"), t) + e : e;
        }
      break;
    case 4949:
      if (Se(e, t + 1) !== 115)
        break;
    case 6444:
      switch (Se(e, st(e) - 3 - (~uo(e, "!important") && 10))) {
        case 107:
          return te(e, ":", ":" + ee) + e;
        case 101:
          return te(e, /(.+:)([^;!]+)(;|!.+)?/, "$1" + ee + (Se(e, 14) === 45 ? "inline-" : "") + "box$3$1" + ee + "$2$3$1" + ve + "$2box$3") + e;
      }
      break;
    case 5936:
      switch (Se(e, t + 11)) {
        case 114:
          return ee + e + ve + te(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
        case 108:
          return ee + e + ve + te(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
        case 45:
          return ee + e + ve + te(e, /[svh]\w+-[tblr]{2}/, "lr") + e;
      }
      return ee + e + ve + e + e;
  }
  return e;
}
var Oa = function(t, r, n, i) {
  if (t.length > -1 && !t.return)
    switch (t.type) {
      case yo:
        t.return = vi(t.value, t.length);
        break;
      case Ci:
        return Hn([Sr(t, {
          value: te(t.value, "@", "@" + ee)
        })], i);
      case So:
        if (t.length)
          return Ia(t.props, function(l) {
            switch (xa(l, /(::plac\w+|:read-\w+)/)) {
              case ":read-only":
              case ":read-write":
                return Hn([Sr(t, {
                  props: [te(l, /:(read-\w+)/, ":" + Wr + "$1")]
                })], i);
              case "::placeholder":
                return Hn([Sr(t, {
                  props: [te(l, /:(plac\w+)/, ":" + ee + "input-$1")]
                }), Sr(t, {
                  props: [te(l, /:(plac\w+)/, ":" + Wr + "$1")]
                }), Sr(t, {
                  props: [te(l, /:(plac\w+)/, ve + "input-$1")]
                })], i);
            }
            return "";
          });
    }
}, Pa = [Oa], $a = function(t) {
  var r = t.key;
  if (r === "css") {
    var n = document.querySelectorAll("style[data-emotion]:not([data-s])");
    Array.prototype.forEach.call(n, function(p) {
      var R = p.getAttribute("data-emotion");
      R.indexOf(" ") !== -1 && (document.head.appendChild(p), p.setAttribute("data-s", ""));
    });
  }
  var i = t.stylisPlugins || Pa, l = {}, d, u = [];
  d = t.container || document.head, Array.prototype.forEach.call(
    // this means we will ignore elements which don't have a space in them which
    // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
    document.querySelectorAll('style[data-emotion^="' + r + ' "]'),
    function(p) {
      for (var R = p.getAttribute("data-emotion").split(" "), b = 1; b < R.length; b++)
        l[R[b]] = !0;
      u.push(p);
    }
  );
  var x, f = [La, Ba];
  {
    var h, I = [ya, ba(function(p) {
      h.insert(p);
    })], g = va(f.concat(i, I)), m = function(R) {
      return Hn(ma(R), g);
    };
    x = function(R, b, y, _) {
      h = y, m(R ? R + "{" + b.styles + "}" : b.styles), _ && (S.inserted[b.name] = !0);
    };
  }
  var S = {
    key: r,
    sheet: new la({
      key: r,
      container: d,
      nonce: t.nonce,
      speedy: t.speedy,
      prepend: t.prepend,
      insertionPoint: t.insertionPoint
    }),
    nonce: t.nonce,
    inserted: l,
    registered: {},
    insert: x
  };
  return S.sheet.hydrate(u), S;
}, Ye = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Jr(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var xo = { exports: {} }, ne = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $o;
function Da() {
  if ($o)
    return ne;
  $o = 1;
  var e = typeof Symbol == "function" && Symbol.for, t = e ? Symbol.for("react.element") : 60103, r = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, i = e ? Symbol.for("react.strict_mode") : 60108, l = e ? Symbol.for("react.profiler") : 60114, d = e ? Symbol.for("react.provider") : 60109, u = e ? Symbol.for("react.context") : 60110, x = e ? Symbol.for("react.async_mode") : 60111, f = e ? Symbol.for("react.concurrent_mode") : 60111, h = e ? Symbol.for("react.forward_ref") : 60112, I = e ? Symbol.for("react.suspense") : 60113, g = e ? Symbol.for("react.suspense_list") : 60120, m = e ? Symbol.for("react.memo") : 60115, S = e ? Symbol.for("react.lazy") : 60116, p = e ? Symbol.for("react.block") : 60121, R = e ? Symbol.for("react.fundamental") : 60117, b = e ? Symbol.for("react.responder") : 60118, y = e ? Symbol.for("react.scope") : 60119;
  function _(C) {
    if (typeof C == "object" && C !== null) {
      var E = C.$$typeof;
      switch (E) {
        case t:
          switch (C = C.type, C) {
            case x:
            case f:
            case n:
            case l:
            case i:
            case I:
              return C;
            default:
              switch (C = C && C.$$typeof, C) {
                case u:
                case h:
                case S:
                case m:
                case d:
                  return C;
                default:
                  return E;
              }
          }
        case r:
          return E;
      }
    }
  }
  function A(C) {
    return _(C) === f;
  }
  return ne.AsyncMode = x, ne.ConcurrentMode = f, ne.ContextConsumer = u, ne.ContextProvider = d, ne.Element = t, ne.ForwardRef = h, ne.Fragment = n, ne.Lazy = S, ne.Memo = m, ne.Portal = r, ne.Profiler = l, ne.StrictMode = i, ne.Suspense = I, ne.isAsyncMode = function(C) {
    return A(C) || _(C) === x;
  }, ne.isConcurrentMode = A, ne.isContextConsumer = function(C) {
    return _(C) === u;
  }, ne.isContextProvider = function(C) {
    return _(C) === d;
  }, ne.isElement = function(C) {
    return typeof C == "object" && C !== null && C.$$typeof === t;
  }, ne.isForwardRef = function(C) {
    return _(C) === h;
  }, ne.isFragment = function(C) {
    return _(C) === n;
  }, ne.isLazy = function(C) {
    return _(C) === S;
  }, ne.isMemo = function(C) {
    return _(C) === m;
  }, ne.isPortal = function(C) {
    return _(C) === r;
  }, ne.isProfiler = function(C) {
    return _(C) === l;
  }, ne.isStrictMode = function(C) {
    return _(C) === i;
  }, ne.isSuspense = function(C) {
    return _(C) === I;
  }, ne.isValidElementType = function(C) {
    return typeof C == "string" || typeof C == "function" || C === n || C === f || C === l || C === i || C === I || C === g || typeof C == "object" && C !== null && (C.$$typeof === S || C.$$typeof === m || C.$$typeof === d || C.$$typeof === u || C.$$typeof === h || C.$$typeof === R || C.$$typeof === b || C.$$typeof === y || C.$$typeof === p);
  }, ne.typeOf = _, ne;
}
var re = {};
/** @license React v16.13.1
 * react-is.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Do;
function Ma() {
  return Do || (Do = 1, process.env.NODE_ENV !== "production" && function() {
    var e = typeof Symbol == "function" && Symbol.for, t = e ? Symbol.for("react.element") : 60103, r = e ? Symbol.for("react.portal") : 60106, n = e ? Symbol.for("react.fragment") : 60107, i = e ? Symbol.for("react.strict_mode") : 60108, l = e ? Symbol.for("react.profiler") : 60114, d = e ? Symbol.for("react.provider") : 60109, u = e ? Symbol.for("react.context") : 60110, x = e ? Symbol.for("react.async_mode") : 60111, f = e ? Symbol.for("react.concurrent_mode") : 60111, h = e ? Symbol.for("react.forward_ref") : 60112, I = e ? Symbol.for("react.suspense") : 60113, g = e ? Symbol.for("react.suspense_list") : 60120, m = e ? Symbol.for("react.memo") : 60115, S = e ? Symbol.for("react.lazy") : 60116, p = e ? Symbol.for("react.block") : 60121, R = e ? Symbol.for("react.fundamental") : 60117, b = e ? Symbol.for("react.responder") : 60118, y = e ? Symbol.for("react.scope") : 60119;
    function _($) {
      return typeof $ == "string" || typeof $ == "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
      $ === n || $ === f || $ === l || $ === i || $ === I || $ === g || typeof $ == "object" && $ !== null && ($.$$typeof === S || $.$$typeof === m || $.$$typeof === d || $.$$typeof === u || $.$$typeof === h || $.$$typeof === R || $.$$typeof === b || $.$$typeof === y || $.$$typeof === p);
    }
    function A($) {
      if (typeof $ == "object" && $ !== null) {
        var at = $.$$typeof;
        switch (at) {
          case t:
            var ze = $.type;
            switch (ze) {
              case x:
              case f:
              case n:
              case l:
              case i:
              case I:
                return ze;
              default:
                var gt = ze && ze.$$typeof;
                switch (gt) {
                  case u:
                  case h:
                  case S:
                  case m:
                  case d:
                    return gt;
                  default:
                    return at;
                }
            }
          case r:
            return at;
        }
      }
    }
    var C = x, E = f, L = u, j = d, F = t, W = h, Y = n, T = S, B = m, H = r, M = l, V = i, Q = I, Ae = !1;
    function Xe($) {
      return Ae || (Ae = !0), q($) || A($) === x;
    }
    function q($) {
      return A($) === f;
    }
    function Jt($) {
      return A($) === u;
    }
    function Zt($) {
      return A($) === d;
    }
    function K($) {
      return typeof $ == "object" && $ !== null && $.$$typeof === t;
    }
    function ht($) {
      return A($) === h;
    }
    function Z($) {
      return A($) === n;
    }
    function He($) {
      return A($) === S;
    }
    function Lt($) {
      return A($) === m;
    }
    function pe($) {
      return A($) === r;
    }
    function pt($) {
      return A($) === l;
    }
    function ot($) {
      return A($) === i;
    }
    function it($) {
      return A($) === I;
    }
    re.AsyncMode = C, re.ConcurrentMode = E, re.ContextConsumer = L, re.ContextProvider = j, re.Element = F, re.ForwardRef = W, re.Fragment = Y, re.Lazy = T, re.Memo = B, re.Portal = H, re.Profiler = M, re.StrictMode = V, re.Suspense = Q, re.isAsyncMode = Xe, re.isConcurrentMode = q, re.isContextConsumer = Jt, re.isContextProvider = Zt, re.isElement = K, re.isForwardRef = ht, re.isFragment = Z, re.isLazy = He, re.isMemo = Lt, re.isPortal = pe, re.isProfiler = pt, re.isStrictMode = ot, re.isSuspense = it, re.isValidElementType = _, re.typeOf = A;
  }()), re;
}
process.env.NODE_ENV === "production" ? xo.exports = Da() : xo.exports = Ma();
var Fa = xo.exports, bi = Fa, Ha = {
  $$typeof: !0,
  render: !0,
  defaultProps: !0,
  displayName: !0,
  propTypes: !0
}, za = {
  $$typeof: !0,
  compare: !0,
  defaultProps: !0,
  displayName: !0,
  propTypes: !0,
  type: !0
}, Ai = {};
Ai[bi.ForwardRef] = Ha;
Ai[bi.Memo] = za;
var ja = !0;
function Na(e, t, r) {
  var n = "";
  return r.split(" ").forEach(function(i) {
    e[i] !== void 0 ? t.push(e[i] + ";") : n += i + " ";
  }), n;
}
var _i = function(t, r, n) {
  var i = t.key + "-" + r.name;
  // we only need to add the styles to the registered cache if the
  // class name could be used further down
  // the tree but if it's a string tag, we know it won't
  // so we don't have to add it to registered cache.
  // this improves memory usage since we can avoid storing the whole style string
  (n === !1 || // we need to always store it if we're in compat mode and
  // in node since emotion-server relies on whether a style is in
  // the registered cache to know whether a style is global or not
  // also, note that this check will be dead code eliminated in the browser
  ja === !1) && t.registered[i] === void 0 && (t.registered[i] = r.styles);
}, Ga = function(t, r, n) {
  _i(t, r, n);
  var i = t.key + "-" + r.name;
  if (t.inserted[r.name] === void 0) {
    var l = r;
    do
      t.insert(r === l ? "." + i : "", l, t.sheet, !0), l = l.next;
    while (l !== void 0);
  }
};
function Ua(e) {
  for (var t = 0, r, n = 0, i = e.length; i >= 4; ++n, i -= 4)
    r = e.charCodeAt(n) & 255 | (e.charCodeAt(++n) & 255) << 8 | (e.charCodeAt(++n) & 255) << 16 | (e.charCodeAt(++n) & 255) << 24, r = /* Math.imul(k, m): */
    (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16), r ^= /* k >>> r: */
    r >>> 24, t = /* Math.imul(k, m): */
    (r & 65535) * 1540483477 + ((r >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  switch (i) {
    case 3:
      t ^= (e.charCodeAt(n + 2) & 255) << 16;
    case 2:
      t ^= (e.charCodeAt(n + 1) & 255) << 8;
    case 1:
      t ^= e.charCodeAt(n) & 255, t = /* Math.imul(h, m): */
      (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  }
  return t ^= t >>> 13, t = /* Math.imul(h, m): */
  (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16), ((t ^ t >>> 15) >>> 0).toString(36);
}
var Wa = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
}, ka = !1, Ka = /[A-Z]|^ms/g, Va = /_EMO_([^_]+?)_([^]*?)_EMO_/g, Ti = function(t) {
  return t.charCodeAt(1) === 45;
}, Mo = function(t) {
  return t != null && typeof t != "boolean";
}, to = /* @__PURE__ */ Aa(function(e) {
  return Ti(e) ? e : e.replace(Ka, "-$&").toLowerCase();
}), Fo = function(t, r) {
  switch (t) {
    case "animation":
    case "animationName":
      if (typeof r == "string")
        return r.replace(Va, function(n, i, l) {
          return ut = {
            name: i,
            styles: l,
            next: ut
          }, i;
        });
  }
  return Wa[t] !== 1 && !Ti(t) && typeof r == "number" && r !== 0 ? r + "px" : r;
}, Ya = "Component selectors can only be used in conjunction with @emotion/babel-plugin, the swc Emotion plugin, or another Emotion-aware compiler transform.";
function _r(e, t, r) {
  if (r == null)
    return "";
  var n = r;
  if (n.__emotion_styles !== void 0)
    return n;
  switch (typeof r) {
    case "boolean":
      return "";
    case "object": {
      var i = r;
      if (i.anim === 1)
        return ut = {
          name: i.name,
          styles: i.styles,
          next: ut
        }, i.name;
      var l = r;
      if (l.styles !== void 0) {
        var d = l.next;
        if (d !== void 0)
          for (; d !== void 0; )
            ut = {
              name: d.name,
              styles: d.styles,
              next: ut
            }, d = d.next;
        var u = l.styles + ";";
        return u;
      }
      return qa(e, t, r);
    }
    case "function": {
      if (e !== void 0) {
        var x = ut, f = r(e);
        return ut = x, _r(e, t, f);
      }
      break;
    }
  }
  var h = r;
  if (t == null)
    return h;
  var I = t[h];
  return I !== void 0 ? I : h;
}
function qa(e, t, r) {
  var n = "";
  if (Array.isArray(r))
    for (var i = 0; i < r.length; i++)
      n += _r(e, t, r[i]) + ";";
  else
    for (var l in r) {
      var d = r[l];
      if (typeof d != "object") {
        var u = d;
        t != null && t[u] !== void 0 ? n += l + "{" + t[u] + "}" : Mo(u) && (n += to(l) + ":" + Fo(l, u) + ";");
      } else {
        if (l === "NO_COMPONENT_SELECTOR" && ka)
          throw new Error(Ya);
        if (Array.isArray(d) && typeof d[0] == "string" && (t == null || t[d[0]] === void 0))
          for (var x = 0; x < d.length; x++)
            Mo(d[x]) && (n += to(l) + ":" + Fo(l, d[x]) + ";");
        else {
          var f = _r(e, t, d);
          switch (l) {
            case "animation":
            case "animationName": {
              n += to(l) + ":" + f + ";";
              break;
            }
            default:
              n += l + "{" + f + "}";
          }
        }
      }
    }
  return n;
}
var Ho = /label:\s*([^\s;\n{]+)\s*(;|$)/g, ut;
function Ei(e, t, r) {
  if (e.length === 1 && typeof e[0] == "object" && e[0] !== null && e[0].styles !== void 0)
    return e[0];
  var n = !0, i = "";
  ut = void 0;
  var l = e[0];
  if (l == null || l.raw === void 0)
    n = !1, i += _r(r, t, l);
  else {
    var d = l;
    i += d[0];
  }
  for (var u = 1; u < e.length; u++)
    if (i += _r(r, t, e[u]), n) {
      var x = l;
      i += x[u];
    }
  Ho.lastIndex = 0;
  for (var f = "", h; (h = Ho.exec(i)) !== null; )
    f += "-" + h[1];
  var I = Ua(i) + f;
  return {
    name: I,
    styles: i,
    next: ut
  };
}
var Xa = function(t) {
  return t();
}, Ja = ft["useInsertionEffect"] ? ft["useInsertionEffect"] : !1, Za = Ja || Xa, Qa = !1, Li = /* @__PURE__ */ ft.createContext(
  // we're doing this to avoid preconstruct's dead code elimination in this one case
  // because this module is primarily intended for the browser and node
  // but it's also required in react native and similar environments sometimes
  // and we could have a special build just for that
  // but this is much easier and the native packages
  // might use a different theme context in the future anyway
  typeof HTMLElement < "u" ? /* @__PURE__ */ $a({
    key: "css"
  }) : null
);
Li.Provider;
var el = function(t) {
  return /* @__PURE__ */ Qi(function(r, n) {
    var i = pi(Li);
    return t(r, i, n);
  });
}, Bi = /* @__PURE__ */ ft.createContext({}), tl = function() {
  return ft.useContext(Bi);
}, Zr = {}.hasOwnProperty, Io = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__", Oi = function(t, r) {
  var n = {};
  for (var i in r)
    Zr.call(r, i) && (n[i] = r[i]);
  return n[Io] = t, n;
}, nl = function(t) {
  var r = t.cache, n = t.serialized, i = t.isStringTag;
  return _i(r, n, i), Za(function() {
    return Ga(r, n, i);
  }), null;
}, rl = /* @__PURE__ */ el(
  /* <any, any> */
  function(e, t, r) {
    var n = e.css;
    typeof n == "string" && t.registered[n] !== void 0 && (n = t.registered[n]);
    var i = e[Io], l = [n], d = "";
    typeof e.className == "string" ? d = Na(t.registered, l, e.className) : e.className != null && (d = e.className + " ");
    var u = Ei(l, void 0, ft.useContext(Bi));
    d += t.key + "-" + u.name;
    var x = {};
    for (var f in e)
      Zr.call(e, f) && f !== "css" && f !== Io && !Qa && (x[f] = e[f]);
    return x.className = d, r && (x.ref = r), /* @__PURE__ */ ft.createElement(ft.Fragment, null, /* @__PURE__ */ ft.createElement(nl, {
      cache: t,
      serialized: u,
      isStringTag: typeof i == "string"
    }), /* @__PURE__ */ ft.createElement(i, x));
  }
), Pi = rl, Qr = vr.Fragment;
function N(e, t, r) {
  return Zr.call(t, "css") ? vr.jsx(Pi, Oi(e, t), r) : vr.jsx(e, t, r);
}
function Vt(e, t, r) {
  return Zr.call(t, "css") ? vr.jsxs(Pi, Oi(e, t), r) : vr.jsxs(e, t, r);
}
class ol extends ea {
  constructor() {
    super(...arguments);
    Lo(this, "state", {
      hasError: !1
    });
  }
  static getDerivedStateFromError(r) {
    return { hasError: !0, error: r };
  }
  componentDidCatch(r, n) {
    this.setState({ error: r, errorInfo: n });
  }
  render() {
    const { hasError: r, errorInfo: n, error: i } = this.state;
    return r ? /* @__PURE__ */ Vt(Qr, { children: [
      /* @__PURE__ */ N("h1", { children: i == null ? void 0 : i.message }),
      /* @__PURE__ */ Vt("details", { children: [
        i == null ? void 0 : i.stack,
        n == null ? void 0 : n.componentStack
      ] })
    ] }) : this.props.children;
  }
}
const ue = (e, t) => e.startRowIdx === t.startRowIdx && e.endRowIdx === t.endRowIdx && e.startColIdx === t.startColIdx && e.endColIdx === t.endColIdx, z = {
  startRowIdx: -1,
  endRowIdx: -1,
  startColIdx: -1,
  endColIdx: -1
}, il = {
  rowIndex: -1,
  colIndex: -1
};
function $i(e, t) {
  const { start: r, end: n } = t;
  let i;
  const l = e.getColumnAmount(), d = e.getColumnAmount(), u = n.columnIndex >= l ? l - 1 : n.columnIndex, x = n.rowIndex >= d ? d - 1 : n.rowIndex;
  if (i = e.getCellByIndexes(x, u), e.getCellByIndexes(r.rowIndex, r.columnIndex)) {
    if (!i)
      throw new Error("Could not find a endCell with provided indexes");
  } else
    throw new Error("Could not find a startCell with provided indexes");
  const h = {
    startRowIdx: r.rowIndex,
    startColIdx: r.columnIndex,
    endRowIdx: n.rowIndex,
    endColIdx: n.columnIndex
  };
  return ue(h, z), h;
}
function al(e) {
  return e.map((r) => {
    const n = [], { range: i, styles: l } = r;
    for (let u = i.startRowIdx; u < i.endRowIdx; u++)
      for (let x = i.startColIdx; x < i.endColIdx; x++)
        n.push(`.rgRowIdx-${u}.rgColIdx-${x}`);
    return { [`${n.join(", ")}`]: l };
  });
}
function Di() {
  for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
    t[r] = arguments[r];
  return Ei(t);
}
function ll(e, t) {
  const r = t.map((d) => {
    const { styles: u, range: x } = d;
    return { range: $i(e, x), styles: u };
  }), i = al(r).reduce((d, u) => ({ ...d, ...u }), {}), l = Object.entries(i).map(([d, u]) => {
    const x = Object.entries(u).map(([f, h]) => `${f}: ${h};`).join(" ");
    return `${d} { ${x} }`;
  }).join(" ");
  return Di`
    ${l}
  `;
}
const zo = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), n = (h, I) => {
    const g = typeof h == "function" ? h(t) : h;
    if (!Object.is(g, t)) {
      const m = t;
      t = I ?? (typeof g != "object" || g === null) ? g : Object.assign({}, t, g), r.forEach((S) => S(t, m));
    }
  }, i = () => t, x = { setState: n, getState: i, getInitialState: () => f, subscribe: (h) => (r.add(h), () => r.delete(h)), destroy: () => {
    r.clear();
  } }, f = t = e(n, i, x);
  return x;
}, Mi = (e) => e ? zo(e) : zo;
var ho = { exports: {} }, no = {}, $r = { exports: {} }, ro = {};
/**
 * @license React
 * use-sync-external-store-shim.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jo;
function dl() {
  if (jo)
    return ro;
  jo = 1;
  var e = Yt;
  function t(I, g) {
    return I === g && (I !== 0 || 1 / I === 1 / g) || I !== I && g !== g;
  }
  var r = typeof Object.is == "function" ? Object.is : t, n = e.useState, i = e.useEffect, l = e.useLayoutEffect, d = e.useDebugValue;
  function u(I, g) {
    var m = g(), S = n({ inst: { value: m, getSnapshot: g } }), p = S[0].inst, R = S[1];
    return l(function() {
      p.value = m, p.getSnapshot = g, x(p) && R({ inst: p });
    }, [I, m, g]), i(function() {
      return x(p) && R({ inst: p }), I(function() {
        x(p) && R({ inst: p });
      });
    }, [I]), d(m), m;
  }
  function x(I) {
    var g = I.getSnapshot;
    I = I.value;
    try {
      var m = g();
      return !r(I, m);
    } catch {
      return !0;
    }
  }
  function f(I, g) {
    return g();
  }
  var h = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? f : u;
  return ro.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : h, ro;
}
var oo = {};
/**
 * @license React
 * use-sync-external-store-shim.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var No;
function cl() {
  return No || (No = 1, process.env.NODE_ENV !== "production" && function() {
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
    var e = Yt, t = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function r(_) {
      {
        for (var A = arguments.length, C = new Array(A > 1 ? A - 1 : 0), E = 1; E < A; E++)
          C[E - 1] = arguments[E];
        n("error", _, C);
      }
    }
    function n(_, A, C) {
      {
        var E = t.ReactDebugCurrentFrame, L = E.getStackAddendum();
        L !== "" && (A += "%s", C = C.concat([L]));
        var j = C.map(function(F) {
          return String(F);
        });
        j.unshift("Warning: " + A), Function.prototype.apply.call(console[_], console, j);
      }
    }
    function i(_, A) {
      return _ === A && (_ !== 0 || 1 / _ === 1 / A) || _ !== _ && A !== A;
    }
    var l = typeof Object.is == "function" ? Object.is : i, d = e.useState, u = e.useEffect, x = e.useLayoutEffect, f = e.useDebugValue, h = !1, I = !1;
    function g(_, A, C) {
      h || e.startTransition !== void 0 && (h = !0, r("You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."));
      var E = A();
      if (!I) {
        var L = A();
        l(E, L) || (r("The result of getSnapshot should be cached to avoid an infinite loop"), I = !0);
      }
      var j = d({
        inst: {
          value: E,
          getSnapshot: A
        }
      }), F = j[0].inst, W = j[1];
      return x(function() {
        F.value = E, F.getSnapshot = A, m(F) && W({
          inst: F
        });
      }, [_, E, A]), u(function() {
        m(F) && W({
          inst: F
        });
        var Y = function() {
          m(F) && W({
            inst: F
          });
        };
        return _(Y);
      }, [_]), f(E), E;
    }
    function m(_) {
      var A = _.getSnapshot, C = _.value;
      try {
        var E = A();
        return !l(C, E);
      } catch {
        return !0;
      }
    }
    function S(_, A, C) {
      return A();
    }
    var p = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", R = !p, b = R ? S : g, y = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : b;
    oo.useSyncExternalStore = y, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
  }()), oo;
}
var Go;
function Fi() {
  return Go || (Go = 1, process.env.NODE_ENV === "production" ? $r.exports = dl() : $r.exports = cl()), $r.exports;
}
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Uo;
function sl() {
  if (Uo)
    return no;
  Uo = 1;
  var e = Yt, t = Fi();
  function r(f, h) {
    return f === h && (f !== 0 || 1 / f === 1 / h) || f !== f && h !== h;
  }
  var n = typeof Object.is == "function" ? Object.is : r, i = t.useSyncExternalStore, l = e.useRef, d = e.useEffect, u = e.useMemo, x = e.useDebugValue;
  return no.useSyncExternalStoreWithSelector = function(f, h, I, g, m) {
    var S = l(null);
    if (S.current === null) {
      var p = { hasValue: !1, value: null };
      S.current = p;
    } else
      p = S.current;
    S = u(function() {
      function b(E) {
        if (!y) {
          if (y = !0, _ = E, E = g(E), m !== void 0 && p.hasValue) {
            var L = p.value;
            if (m(L, E))
              return A = L;
          }
          return A = E;
        }
        if (L = A, n(_, E))
          return L;
        var j = g(E);
        return m !== void 0 && m(L, j) ? L : (_ = E, A = j);
      }
      var y = !1, _, A, C = I === void 0 ? null : I;
      return [function() {
        return b(h());
      }, C === null ? void 0 : function() {
        return b(C());
      }];
    }, [h, I, g, m]);
    var R = i(f, S[0], S[1]);
    return d(function() {
      p.hasValue = !0, p.value = R;
    }, [R]), x(R), R;
  }, no;
}
var io = {};
/**
 * @license React
 * use-sync-external-store-shim/with-selector.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wo;
function ul() {
  return Wo || (Wo = 1, process.env.NODE_ENV !== "production" && function() {
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
    var e = Yt, t = Fi();
    function r(h, I) {
      return h === I && (h !== 0 || 1 / h === 1 / I) || h !== h && I !== I;
    }
    var n = typeof Object.is == "function" ? Object.is : r, i = t.useSyncExternalStore, l = e.useRef, d = e.useEffect, u = e.useMemo, x = e.useDebugValue;
    function f(h, I, g, m, S) {
      var p = l(null), R;
      p.current === null ? (R = {
        hasValue: !1,
        value: null
      }, p.current = R) : R = p.current;
      var b = u(function() {
        var C = !1, E, L, j = function(T) {
          if (!C) {
            C = !0, E = T;
            var B = m(T);
            if (S !== void 0 && R.hasValue) {
              var H = R.value;
              if (S(H, B))
                return L = H, H;
            }
            return L = B, B;
          }
          var M = E, V = L;
          if (n(M, T))
            return V;
          var Q = m(T);
          return S !== void 0 && S(V, Q) ? V : (E = T, L = Q, Q);
        }, F = g === void 0 ? null : g, W = function() {
          return j(I());
        }, Y = F === null ? void 0 : function() {
          return j(F());
        };
        return [W, Y];
      }, [I, g, m, S]), y = b[0], _ = b[1], A = i(h, y, _);
      return d(function() {
        R.hasValue = !0, R.value = A;
      }, [A]), x(A), A;
    }
    io.useSyncExternalStoreWithSelector = f, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
  }()), io;
}
process.env.NODE_ENV === "production" ? ho.exports = sl() : ho.exports = ul();
var fl = ho.exports;
const xl = /* @__PURE__ */ Jr(fl), { useDebugValue: Il } = Yt, { useSyncExternalStoreWithSelector: hl } = xl;
const pl = (e) => e;
function bo(e, t = pl, r) {
  const n = hl(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return Il(n), n;
}
const ko = (e) => {
  const t = typeof e == "function" ? Mi(e) : e, r = (n, i) => bo(t, n, i);
  return Object.assign(r, t), r;
}, gl = (e) => e ? ko(e) : ko;
var kr = { exports: {} };
kr.exports;
(function(e, t) {
  var r = 200, n = "__lodash_hash_undefined__", i = 1, l = 2, d = 9007199254740991, u = "[object Arguments]", x = "[object Array]", f = "[object AsyncFunction]", h = "[object Boolean]", I = "[object Date]", g = "[object Error]", m = "[object Function]", S = "[object GeneratorFunction]", p = "[object Map]", R = "[object Number]", b = "[object Null]", y = "[object Object]", _ = "[object Promise]", A = "[object Proxy]", C = "[object RegExp]", E = "[object Set]", L = "[object String]", j = "[object Symbol]", F = "[object Undefined]", W = "[object WeakMap]", Y = "[object ArrayBuffer]", T = "[object DataView]", B = "[object Float32Array]", H = "[object Float64Array]", M = "[object Int8Array]", V = "[object Int16Array]", Q = "[object Int32Array]", Ae = "[object Uint8Array]", Xe = "[object Uint8ClampedArray]", q = "[object Uint16Array]", Jt = "[object Uint32Array]", Zt = /[\\^$.*+?()[\]{}|]/g, K = /^\[object .+?Constructor\]$/, ht = /^(?:0|[1-9]\d*)$/, Z = {};
  Z[B] = Z[H] = Z[M] = Z[V] = Z[Q] = Z[Ae] = Z[Xe] = Z[q] = Z[Jt] = !0, Z[u] = Z[x] = Z[Y] = Z[h] = Z[T] = Z[I] = Z[g] = Z[m] = Z[p] = Z[R] = Z[y] = Z[C] = Z[E] = Z[L] = Z[W] = !1;
  var He = typeof Ye == "object" && Ye && Ye.Object === Object && Ye, Lt = typeof self == "object" && self && self.Object === Object && self, pe = He || Lt || Function("return this")(), pt = t && !t.nodeType && t, ot = pt && !0 && e && !e.nodeType && e, it = ot && ot.exports === pt, $ = it && He.process, at = function() {
    try {
      return $ && $.binding && $.binding("util");
    } catch {
    }
  }(), ze = at && at.isTypedArray;
  function gt(o, c) {
    for (var a = -1, s = o == null ? 0 : o.length, w = 0, v = []; ++a < s; ) {
      var O = o[a];
      c(O, a, o) && (v[w++] = O);
    }
    return v;
  }
  function Qt(o, c) {
    for (var a = -1, s = c.length, w = o.length; ++a < s; )
      o[w + a] = c[a];
    return o;
  }
  function Sn(o, c) {
    for (var a = -1, s = o == null ? 0 : o.length; ++a < s; )
      if (c(o[a], a, o))
        return !0;
    return !1;
  }
  function kn(o, c) {
    for (var a = -1, s = Array(o); ++a < o; )
      s[a] = c(a);
    return s;
  }
  function Kn(o) {
    return function(c) {
      return o(c);
    };
  }
  function Je(o, c) {
    return o.has(c);
  }
  function wt(o, c) {
    return o == null ? void 0 : o[c];
  }
  function Ct(o) {
    var c = -1, a = Array(o.size);
    return o.forEach(function(s, w) {
      a[++c] = [w, s];
    }), a;
  }
  function Ee(o, c) {
    return function(a) {
      return o(c(a));
    };
  }
  function Pe(o) {
    var c = -1, a = Array(o.size);
    return o.forEach(function(s) {
      a[++c] = s;
    }), a;
  }
  var Rt = Array.prototype, Vn = Function.prototype, mt = Object.prototype, Ze = pe["__core-js_shared__"], Bt = Vn.toString, _e = mt.hasOwnProperty, en = function() {
    var o = /[^.]+$/.exec(Ze && Ze.keys && Ze.keys.IE_PROTO || "");
    return o ? "Symbol(src)_1." + o : "";
  }(), tn = mt.toString, yn = RegExp(
    "^" + Bt.call(_e).replace(Zt, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), nn = it ? pe.Buffer : void 0, Ot = pe.Symbol, je = pe.Uint8Array, Qe = mt.propertyIsEnumerable, St = Rt.splice, Le = Ot ? Ot.toStringTag : void 0, Pt = Object.getOwnPropertySymbols, $t = nn ? nn.isBuffer : void 0, $e = Ee(Object.keys, Object), rn = Ge(pe, "DataView"), Te = Ge(pe, "Map"), on = Ge(pe, "Promise"), an = Ge(pe, "Set"), ln = Ge(pe, "WeakMap"), lt = Ge(Object, "create"), vn = we(rn), ge = we(Te), Yn = we(on), qn = we(an), Xn = we(ln), bn = Ot ? Ot.prototype : void 0, dn = bn ? bn.valueOf : void 0;
  function ae(o) {
    var c = -1, a = o == null ? 0 : o.length;
    for (this.clear(); ++c < a; ) {
      var s = o[c];
      this.set(s[0], s[1]);
    }
  }
  function Jn() {
    this.__data__ = lt ? lt(null) : {}, this.size = 0;
  }
  function Zn(o) {
    var c = this.has(o) && delete this.__data__[o];
    return this.size -= c ? 1 : 0, c;
  }
  function Qn(o) {
    var c = this.__data__;
    if (lt) {
      var a = c[o];
      return a === n ? void 0 : a;
    }
    return _e.call(c, o) ? c[o] : void 0;
  }
  function er(o) {
    var c = this.__data__;
    return lt ? c[o] !== void 0 : _e.call(c, o);
  }
  function tr(o, c) {
    var a = this.__data__;
    return this.size += this.has(o) ? 0 : 1, a[o] = lt && c === void 0 ? n : c, this;
  }
  ae.prototype.clear = Jn, ae.prototype.delete = Zn, ae.prototype.get = Qn, ae.prototype.has = er, ae.prototype.set = tr;
  function ce(o) {
    var c = -1, a = o == null ? 0 : o.length;
    for (this.clear(); ++c < a; ) {
      var s = o[c];
      this.set(s[0], s[1]);
    }
  }
  function nr() {
    this.__data__ = [], this.size = 0;
  }
  function rr(o) {
    var c = this.__data__, a = Ft(c, o);
    if (a < 0)
      return !1;
    var s = c.length - 1;
    return a == s ? c.pop() : St.call(c, a, 1), --this.size, !0;
  }
  function or(o) {
    var c = this.__data__, a = Ft(c, o);
    return a < 0 ? void 0 : c[a][1];
  }
  function ir(o) {
    return Ft(this.__data__, o) > -1;
  }
  function ar(o, c) {
    var a = this.__data__, s = Ft(a, o);
    return s < 0 ? (++this.size, a.push([o, c])) : a[s][1] = c, this;
  }
  ce.prototype.clear = nr, ce.prototype.delete = rr, ce.prototype.get = or, ce.prototype.has = ir, ce.prototype.set = ar;
  function ye(o) {
    var c = -1, a = o == null ? 0 : o.length;
    for (this.clear(); ++c < a; ) {
      var s = o[c];
      this.set(s[0], s[1]);
    }
  }
  function cn() {
    this.size = 0, this.__data__ = {
      hash: new ae(),
      map: new (Te || ce)(),
      string: new ae()
    };
  }
  function lr(o) {
    var c = De(this, o).delete(o);
    return this.size -= c ? 1 : 0, c;
  }
  function Dt(o) {
    return De(this, o).get(o);
  }
  function sn(o) {
    return De(this, o).has(o);
  }
  function dr(o, c) {
    var a = De(this, o), s = a.size;
    return a.set(o, c), this.size += a.size == s ? 0 : 1, this;
  }
  ye.prototype.clear = cn, ye.prototype.delete = lr, ye.prototype.get = Dt, ye.prototype.has = sn, ye.prototype.set = dr;
  function et(o) {
    var c = -1, a = o == null ? 0 : o.length;
    for (this.__data__ = new ye(); ++c < a; )
      this.add(o[c]);
  }
  function un(o) {
    return this.__data__.set(o, n), this;
  }
  function Mt(o) {
    return this.__data__.has(o);
  }
  et.prototype.add = et.prototype.push = un, et.prototype.has = Mt;
  function Ne(o) {
    var c = this.__data__ = new ce(o);
    this.size = c.size;
  }
  function fn() {
    this.__data__ = new ce(), this.size = 0;
  }
  function An(o) {
    var c = this.__data__, a = c.delete(o);
    return this.size = c.size, a;
  }
  function cr(o) {
    return this.__data__.get(o);
  }
  function sr(o) {
    return this.__data__.has(o);
  }
  function ur(o, c) {
    var a = this.__data__;
    if (a instanceof ce) {
      var s = a.__data__;
      if (!Te || s.length < r - 1)
        return s.push([o, c]), this.size = ++a.size, this;
      a = this.__data__ = new ye(s);
    }
    return a.set(o, c), this.size = a.size, this;
  }
  Ne.prototype.clear = fn, Ne.prototype.delete = An, Ne.prototype.get = cr, Ne.prototype.has = sr, Ne.prototype.set = ur;
  function fr(o, c) {
    var a = Nt(o), s = !a && jt(o), w = !a && !s && dt(o), v = !a && !s && !w && On(o), O = a || s || w || v, D = O ? kn(o.length, String) : [], U = D.length;
    for (var P in o)
      (c || _e.call(o, P)) && !(O && // Safari 9 has enumerable `arguments.length` in strict mode.
      (P == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      w && (P == "offset" || P == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      v && (P == "buffer" || P == "byteLength" || P == "byteOffset") || // Skip index properties.
      pn(P, U))) && D.push(P);
    return D;
  }
  function Ft(o, c) {
    for (var a = o.length; a--; )
      if (zt(o[a][0], c))
        return a;
    return -1;
  }
  function xn(o, c, a) {
    var s = c(o);
    return Nt(o) ? s : Qt(s, a(o));
  }
  function yt(o) {
    return o == null ? o === void 0 ? F : b : Le && Le in Object(o) ? tt(o) : bt(o);
  }
  function _n(o) {
    return Me(o) && yt(o) == u;
  }
  function Tn(o, c, a, s, w) {
    return o === c ? !0 : o == null || c == null || !Me(o) && !Me(c) ? o !== o && c !== c : xr(o, c, a, s, Tn, w);
  }
  function xr(o, c, a, s, w, v) {
    var O = Nt(o), D = Nt(c), U = O ? x : Ue(o), P = D ? x : Ue(c);
    U = U == u ? y : U, P = P == u ? y : P;
    var k = U == y, ie = P == y, X = U == P;
    if (X && dt(o)) {
      if (!dt(c))
        return !1;
      O = !0, k = !1;
    }
    if (X && !k)
      return v || (v = new Ne()), O || On(o) ? hn(o, c, a, s, w, v) : En(o, c, U, a, s, w, v);
    if (!(a & i)) {
      var se = k && _e.call(o, "__wrapped__"), fe = ie && _e.call(c, "__wrapped__");
      if (se || fe) {
        var ke = se ? o.value() : o, Ke = fe ? c.value() : c;
        return v || (v = new Ne()), w(ke, Ke, a, s, v);
      }
    }
    return X ? (v || (v = new Ne()), hr(o, c, a, s, w, v)) : !1;
  }
  function Ht(o) {
    if (!Bn(o) || wr(o))
      return !1;
    var c = We(o) ? yn : K;
    return c.test(we(o));
  }
  function In(o) {
    return Me(o) && nt(o.length) && !!Z[yt(o)];
  }
  function Ir(o) {
    if (!Cr(o))
      return $e(o);
    var c = [];
    for (var a in Object(o))
      _e.call(o, a) && a != "constructor" && c.push(a);
    return c;
  }
  function hn(o, c, a, s, w, v) {
    var O = a & i, D = o.length, U = c.length;
    if (D != U && !(O && U > D))
      return !1;
    var P = v.get(o);
    if (P && v.get(c))
      return P == c;
    var k = -1, ie = !0, X = a & l ? new et() : void 0;
    for (v.set(o, c), v.set(c, o); ++k < D; ) {
      var se = o[k], fe = c[k];
      if (s)
        var ke = O ? s(fe, se, k, c, o, v) : s(se, fe, k, o, c, v);
      if (ke !== void 0) {
        if (ke)
          continue;
        ie = !1;
        break;
      }
      if (X) {
        if (!Sn(c, function(Ke, gn) {
          if (!Je(X, gn) && (se === Ke || w(se, Ke, a, s, v)))
            return X.push(gn);
        })) {
          ie = !1;
          break;
        }
      } else if (!(se === fe || w(se, fe, a, s, v))) {
        ie = !1;
        break;
      }
    }
    return v.delete(o), v.delete(c), ie;
  }
  function En(o, c, a, s, w, v, O) {
    switch (a) {
      case T:
        if (o.byteLength != c.byteLength || o.byteOffset != c.byteOffset)
          return !1;
        o = o.buffer, c = c.buffer;
      case Y:
        return !(o.byteLength != c.byteLength || !v(new je(o), new je(c)));
      case h:
      case I:
      case R:
        return zt(+o, +c);
      case g:
        return o.name == c.name && o.message == c.message;
      case C:
      case L:
        return o == c + "";
      case p:
        var D = Ct;
      case E:
        var U = s & i;
        if (D || (D = Pe), o.size != c.size && !U)
          return !1;
        var P = O.get(o);
        if (P)
          return P == c;
        s |= l, O.set(o, c);
        var k = hn(D(o), D(c), s, w, v, O);
        return O.delete(o), k;
      case j:
        if (dn)
          return dn.call(o) == dn.call(c);
    }
    return !1;
  }
  function hr(o, c, a, s, w, v) {
    var O = a & i, D = vt(o), U = D.length, P = vt(c), k = P.length;
    if (U != k && !O)
      return !1;
    for (var ie = U; ie--; ) {
      var X = D[ie];
      if (!(O ? X in c : _e.call(c, X)))
        return !1;
    }
    var se = v.get(o);
    if (se && v.get(c))
      return se == c;
    var fe = !0;
    v.set(o, c), v.set(c, o);
    for (var ke = O; ++ie < U; ) {
      X = D[ie];
      var Ke = o[X], gn = c[X];
      if (s)
        var Eo = O ? s(gn, Ke, X, c, o, v) : s(Ke, gn, X, o, c, v);
      if (!(Eo === void 0 ? Ke === gn || w(Ke, gn, a, s, v) : Eo)) {
        fe = !1;
        break;
      }
      ke || (ke = X == "constructor");
    }
    if (fe && !ke) {
      var Br = o.constructor, Or = c.constructor;
      Br != Or && "constructor" in o && "constructor" in c && !(typeof Br == "function" && Br instanceof Br && typeof Or == "function" && Or instanceof Or) && (fe = !1);
    }
    return v.delete(o), v.delete(c), fe;
  }
  function vt(o) {
    return xn(o, Ut, pr);
  }
  function De(o, c) {
    var a = o.__data__;
    return gr(c) ? a[typeof c == "string" ? "string" : "hash"] : a.map;
  }
  function Ge(o, c) {
    var a = wt(o, c);
    return Ht(a) ? a : void 0;
  }
  function tt(o) {
    var c = _e.call(o, Le), a = o[Le];
    try {
      o[Le] = void 0;
      var s = !0;
    } catch {
    }
    var w = tn.call(o);
    return s && (c ? o[Le] = a : delete o[Le]), w;
  }
  var pr = Pt ? function(o) {
    return o == null ? [] : (o = Object(o), gt(Pt(o), function(c) {
      return Qe.call(o, c);
    }));
  } : Rr, Ue = yt;
  (rn && Ue(new rn(new ArrayBuffer(1))) != T || Te && Ue(new Te()) != p || on && Ue(on.resolve()) != _ || an && Ue(new an()) != E || ln && Ue(new ln()) != W) && (Ue = function(o) {
    var c = yt(o), a = c == y ? o.constructor : void 0, s = a ? we(a) : "";
    if (s)
      switch (s) {
        case vn:
          return T;
        case ge:
          return p;
        case Yn:
          return _;
        case qn:
          return E;
        case Xn:
          return W;
      }
    return c;
  });
  function pn(o, c) {
    return c = c ?? d, !!c && (typeof o == "number" || ht.test(o)) && o > -1 && o % 1 == 0 && o < c;
  }
  function gr(o) {
    var c = typeof o;
    return c == "string" || c == "number" || c == "symbol" || c == "boolean" ? o !== "__proto__" : o === null;
  }
  function wr(o) {
    return !!en && en in o;
  }
  function Cr(o) {
    var c = o && o.constructor, a = typeof c == "function" && c.prototype || mt;
    return o === a;
  }
  function bt(o) {
    return tn.call(o);
  }
  function we(o) {
    if (o != null) {
      try {
        return Bt.call(o);
      } catch {
      }
      try {
        return o + "";
      } catch {
      }
    }
    return "";
  }
  function zt(o, c) {
    return o === c || o !== o && c !== c;
  }
  var jt = _n(function() {
    return arguments;
  }()) ? _n : function(o) {
    return Me(o) && _e.call(o, "callee") && !Qe.call(o, "callee");
  }, Nt = Array.isArray;
  function Gt(o) {
    return o != null && nt(o.length) && !We(o);
  }
  var dt = $t || mr;
  function Ln(o, c) {
    return Tn(o, c);
  }
  function We(o) {
    if (!Bn(o))
      return !1;
    var c = yt(o);
    return c == m || c == S || c == f || c == A;
  }
  function nt(o) {
    return typeof o == "number" && o > -1 && o % 1 == 0 && o <= d;
  }
  function Bn(o) {
    var c = typeof o;
    return o != null && (c == "object" || c == "function");
  }
  function Me(o) {
    return o != null && typeof o == "object";
  }
  var On = ze ? Kn(ze) : In;
  function Ut(o) {
    return Gt(o) ? fr(o) : Ir(o);
  }
  function Rr() {
    return [];
  }
  function mr() {
    return !1;
  }
  e.exports = Ln;
})(kr, kr.exports);
var wl = kr.exports;
const Ce = /* @__PURE__ */ Jr(wl), Cl = (e) => "rowSpan" in e || "colSpan" in e, Be = (e) => e ? "originRowIndex" in e && "originColIndex" in e : !1, Lr = (e, t) => Be(t) ? e.getCellByIndexes(t.originRowIndex, t.originColIndex) : t, J = (e, t) => {
  if (!t)
    return z;
  const r = Lr(e, t);
  return Cl(r) ? {
    startRowIdx: r.rowIndex,
    endRowIdx: r.rowIndex + ((r == null ? void 0 : r.rowSpan) ?? 1),
    startColIdx: r.colIndex,
    endColIdx: r.colIndex + ((r == null ? void 0 : r.colSpan) ?? 1)
  } : {
    startRowIdx: r.rowIndex,
    endRowIdx: r.rowIndex + 1,
    startColIdx: r.colIndex,
    endColIdx: r.colIndex + 1
  };
}, me = (e, t) => {
  let r = !1;
  const n = { ...t };
  for (let i = t.startRowIdx; i < t.endRowIdx; i++)
    for (let l = t.startColIdx; l < t.endColIdx; l++) {
      const d = e.getCellByIndexes(i, l);
      if (!d)
        continue;
      const u = J(e, d);
      u.startRowIdx < n.startRowIdx && (n.startRowIdx = u.startRowIdx, r = !0), u.endRowIdx > n.endRowIdx && (n.endRowIdx = u.endRowIdx, r = !0), u.startColIdx < n.startColIdx && (n.startColIdx = u.startColIdx, r = !0), u.endColIdx > n.endColIdx && (n.endColIdx = u.endColIdx, r = !0);
    }
  return r ? me(e, n) : n;
};
function le(e, t) {
  var n;
  if (!e.reactGridRef)
    return;
  const r = (n = e.reactGridRef) == null ? void 0 : n.getElementsByClassName(
    `rgRowIdx-${t.rowIndex} rgColIdx-${t.colIndex}`
  );
  if (!(!r || (r == null ? void 0 : r.length) === 0)) {
    if ((r == null ? void 0 : r.length) !== 1)
      throw new Error("Cell container is not unique!");
    return r[0];
  }
}
const Et = (e, t) => {
  const r = document.elementsFromPoint(e, t);
  for (const n of r) {
    const i = n;
    if (i.classList.contains("rgCellContainer"))
      return i;
    if (i.closest(".rgCellContainer"))
      return i.closest(".rgCellContainer");
  }
  return null;
};
function Cn(e) {
  const t = /rgRowIdx-(\d+)/.exec(e.classList.value), r = /rgColIdx-(\d+)/.exec(e.classList.value);
  if (!t || !r)
    return { rowIndex: -1, colIndex: -1 };
  const n = parseInt(t[1]), i = parseInt(r[1]);
  return { rowIndex: n, colIndex: i };
}
const jn = (e, t) => {
  const r = { rowIndex: -1, colIndex: -1 }, n = Et(e, t);
  if (!n)
    return r;
  const i = Cn(n);
  if (!i)
    return r;
  const { rowIndex: l, colIndex: d } = i;
  return { rowIndex: l, colIndex: d };
}, Rl = "Center", ml = (e, t) => document.elementsFromPoint(e, t).filter((i) => i.classList.contains("rgCellContainer")).find(
  (i) => {
    var l;
    return (l = i.closest(".rgPane")) == null ? void 0 : l.classList.contains(`rgPane-${Rl}`);
  }
), $n = (e, t) => {
  if (!t)
    return null;
  const r = le(e, t);
  if (!r)
    return null;
  const n = Cn(r);
  for (const i in e.paneRanges) {
    const l = e.paneRanges[i];
    if (n.rowIndex >= l.startRowIdx && n.rowIndex < l.endRowIdx && n.colIndex >= l.startColIdx && n.colIndex < l.endColIdx)
      return i;
  }
  return null;
}, de = (e, t, r) => {
  if (!t || Ce(r, z))
    return !1;
  const n = J(e, t);
  return n.startRowIdx >= r.startRowIdx && n.endRowIdx <= r.endRowIdx && n.startColIdx >= r.startColIdx && n.endColIdx <= r.endColIdx;
};
function Sl(e, t) {
  return !de(e, t, e.paneRanges.Center);
}
function qt() {
  return process.env.NODE_ENV === "development";
}
function yl(e, t) {
  var n;
  const r = (n = e.reactGridRef) == null ? void 0 : n.getElementsByClassName(
    `rgCellContainer rgRowIdx-${t.rowIndex} rgColIdx-${t.colIndex}`
  );
  if (!r)
    throw new Error("No cellContainer found for this cell!");
  if (r.length !== 1)
    throw new Error("There should be no two cells occupying the same space (simultaneously occupying X and Y)!");
  return r[0].closest(".rgPane");
}
function vl(e) {
  var r;
  return (r = [...e.classList].find((n) => n.includes("rgPane-"))) == null ? void 0 : r.replace("rgPane-", "");
}
const Rn = (e, t) => {
  let r = getComputedStyle(e);
  const n = r.position === "absolute", i = t ? /(auto|scroll|hidden)/ : /(auto|scroll)/;
  if (r.position === "fixed")
    return document.documentElement;
  for (let l = e; l = l.parentElement; )
    if (r = getComputedStyle(l), !(n && r.position === "static") && i.test(r.overflow + r.overflowY + r.overflowX))
      return l;
  return bl();
}, bl = () => window;
function Al(e, t, r, n) {
  return Math.sqrt(Math.pow(e + t, 2) + Math.pow(r + n, 2));
}
const _l = (e, t) => {
  let r = 0, n = 0;
  switch (e.toLowerCase()) {
    case "left":
      r = -1;
      break;
    case "right":
      r = 1;
      break;
    case "top":
      n = -1;
      break;
    case "bottom":
      n = 1;
      break;
    case "topcenter":
      n = -1;
      break;
    case "bottomcenter":
      n = 1;
      break;
    case "topleft":
      r = -1, n = -1;
      break;
    case "topright":
      r = 1, n = -1;
      break;
    case "bottomleft":
      r = -1, n = 1;
      break;
    case "bottomright":
      r = 1, n = 1;
      break;
  }
  return t && (r *= t, n *= t), { x: r, y: n };
};
function rt(e, t, r, n = !1, i = !1) {
  const l = yl(e, t), d = vl(l), u = Rn(e.reactGridRef, !0), { rowIndex: x, colIndex: f } = e.focusedLocation, h = 8, I = Al(x, f, r.rowIndex, r.colIndex);
  let { x: g, y: m } = _l(d, h > I ? h : I);
  n && (m = 0), i && (g = 0), u == null || u.scrollBy(g, m);
}
qt();
const ao = (e, {
  currentDragOverCell: t,
  startingPointerIdx: r,
  currentPointerIdx: n,
  shouldSelectEntireColumn: i = !0,
  shouldEnableRowSelection: l = !0
}) => {
  if (t.isSelectable === !1)
    return e;
  const d = structuredClone(e.selectedArea), u = structuredClone(e.focusedLocation);
  if (i) {
    d.startRowIdx = 0, d.endRowIdx = e.rows.length, n.colIndex < r.colIndex ? (d.startColIdx = n.colIndex, d.endColIdx = r.colIndex + 1) : (d.startColIdx = r.colIndex, d.endColIdx = n.colIndex + ((t == null ? void 0 : t.colSpan) || 1));
    for (let h = d.startColIdx; h < d.endColIdx; h++) {
      const I = e.cells.get(`0 ${h}`);
      if (!I)
        return e;
      if (Be(I)) {
        const g = e.getCellByIndexes(I.originRowIndex, I.originColIndex);
        if (g && (g.isSelectable === !1 || g.isFocusable === !1))
          return e;
      } else if (I.isSelectable === !1 || I.isFocusable === !1)
        return e;
    }
  } else if (l) {
    d.startColIdx = 0, d.endColIdx = e.columns.length, n.rowIndex < r.rowIndex ? (d.startRowIdx = n.rowIndex, d.endRowIdx = r.rowIndex + 1) : (d.startRowIdx = r.rowIndex, d.endRowIdx = n.rowIndex + ((t == null ? void 0 : t.rowSpan) || 1));
    for (let h = d.startRowIdx; h < d.endRowIdx; h++) {
      const I = e.cells.get(`${h} 0`);
      if (!I)
        return e;
      if (Be(I)) {
        const g = e.getCellByIndexes(I.originRowIndex, I.originColIndex);
        if (g && (g.isSelectable === !1 || g.isFocusable === !1))
          return e;
      } else if (I.isSelectable === !1 || I.isFocusable === !1)
        return e;
    }
  } else
    n.rowIndex < u.rowIndex ? (d.endRowIdx = u.rowIndex + 1, d.startRowIdx = n.rowIndex) : (d.endRowIdx = n.rowIndex + ((t == null ? void 0 : t.rowSpan) || 1), d.startRowIdx = u.rowIndex), n.colIndex < u.colIndex ? (d.endColIdx = u.colIndex + 1, d.startColIdx = n.colIndex) : (d.endColIdx = n.colIndex + ((t == null ? void 0 : t.colSpan) || 1), d.startColIdx = u.colIndex);
  const x = me(e, d), f = J(e, t);
  return Ce(x, f) ? {
    ...e,
    selectedArea: z
  } : {
    ...e,
    selectedArea: x
  };
}, Hi = {
  id: "CellSelection",
  handlePointerMove(e, t) {
    const { clientX: r, clientY: n } = e, i = jn(r, n), l = t.getCellByIndexes(i.rowIndex, i.colIndex);
    let d;
    if (Ce(t.selectedArea, z) ? d = $n(t, t.getFocusedCell()) : d = $n(
      t,
      t.getCellByIndexes(t.pointerStartIdx.rowIndex, t.pointerStartIdx.colIndex)
    ), !l || (d === "Center" && rt(t, l, i), (d === "Left" || d === "Right") && rt(t, l, i, !1, !0), (d === "TopCenter" || d === "BottomCenter") && rt(t, l, i, !0), !Et(r, n)))
      return t;
    const x = t.pointerStartIdx.rowIndex === 0 && !!t.enableColumnSelectionOnFirstRow, f = t.pointerStartIdx.colIndex === 0 && !!t.enableRowSelectionOnFirstColumn;
    return ao(t, {
      currentDragOverCell: l,
      startingPointerIdx: t.pointerStartIdx,
      currentPointerIdx: i,
      shouldSelectEntireColumn: x,
      shouldEnableRowSelection: f
    });
  },
  handlePointerUp(e, t) {
    var n;
    const r = t.getBehavior("Default");
    return (n = t.onAreaSelected) == null || n.call(t, t.selectedArea), {
      ...t,
      currentBehavior: r
    };
  },
  handlePointerDownTouch(e, t) {
    const r = t.getBehavior("Default");
    return {
      ...t,
      currentBehavior: r
    };
  },
  handlePointerUpTouch(e, t) {
    const r = t.getBehavior("Default");
    return {
      ...t,
      currentBehavior: r
    };
  },
  handlePointerEnter(e, t) {
    return t;
  },
  handlePointerHold: function(e, t) {
    return t;
  },
  handlePointerHoldTouch: function(e, t) {
    return t;
  },
  handlePointerMoveTouch(e, t) {
    const { clientX: r, clientY: n } = e, i = jn(r, n), l = t.getCellByIndexes(i.rowIndex, i.colIndex);
    let d;
    if (Ce(t.selectedArea, z) ? d = $n(t, t.getFocusedCell()) : d = $n(
      t,
      t.getCellByIndexes(t.pointerStartIdx.rowIndex, t.pointerStartIdx.colIndex)
    ), !l)
      return t;
    d === "Center" && rt(t, l, i), (d === "Left" || d === "Right") && rt(t, l, i, !1, !0), (d === "TopCenter" || d === "BottomCenter") && rt(t, l, i, !0);
    const u = Sl(t, l), x = u ? le(t, l) : ml(r, n);
    if (!x)
      return t;
    const f = t.pointerStartIdx.rowIndex === 0 && !!t.enableColumnSelectionOnFirstRow, h = t.pointerStartIdx.colIndex === 0 && !!t.enableRowSelectionOnFirstColumn;
    if (x && u) {
      const g = Cn(x) || il;
      return ao(t, {
        currentDragOverCell: l,
        startingPointerIdx: t.pointerStartIdx,
        currentPointerIdx: g,
        shouldSelectEntireColumn: f,
        shouldEnableRowSelection: h
      });
    }
    return ao(t, {
      currentDragOverCell: l,
      startingPointerIdx: t.pointerStartIdx,
      currentPointerIdx: i,
      shouldSelectEntireColumn: f,
      shouldEnableRowSelection: h
    });
  },
  handlePointerEnterTouch(e, t) {
    return t;
  }
};
function Dn(e) {
  const t = /rgRowIdx-(\d+)/, r = /rgColIdx-(\d+)/, n = t.exec(e.classList.value), i = r.exec(e.classList.value);
  return n && i ? {
    rowIndex: parseInt(n[1]),
    colIndex: parseInt(i[1])
  } : {
    rowIndex: -1,
    colIndex: -1
  };
}
function Wn(e, t = {}, r = { bubbles: !1, cancelable: !1, composed: !1 }) {
  let n = new Event(e, r);
  return t && (n = Object.assign(n, { reactgrid: t })), dispatchEvent(n);
}
const Tt = (e, t, r) => Be(t) ? de(
  e,
  e.cells.get(`${t.originRowIndex} ${t.originColIndex}`),
  e.paneRanges[r]
) : de(e, t, e.paneRanges[r]), po = (e, t) => {
  const r = e.paneRanges;
  switch (t) {
    case "TopLeft":
      return r.TopLeft.endRowIdx > 0;
    case "TopCenter":
      return r.TopCenter.endRowIdx > 0;
    case "TopRight":
      return r.TopCenter.endRowIdx > 0;
    case "Left":
      return r.Left.endColIdx > 0;
    case "Right":
      return r.Right.startColIdx < e.columns.length;
    case "BottomLeft":
      return r.BottomLeft.startRowIdx < e.rows.length;
    case "BottomCenter":
      return r.BottomCenter.startRowIdx < e.rows.length;
    case "BottomRight":
      return r.BottomCenter.startRowIdx < e.rows.length;
    default:
      return !1;
  }
};
function zi(e, t) {
  if (!("rowIndex" in e) && !("rowIndex" in t)) {
    const n = Cn(e), i = Cn(t);
    return n && i && n.rowIndex === i.rowIndex && n.colIndex === i.colIndex;
  } else
    return "rowIndex" in e && "rowIndex" in t ? e.rowIndex === t.rowIndex && e.colIndex === t.colIndex : null;
}
const kt = (e, t, r) => {
  const n = e.getCellByIndexes(t.rowIndex, t.colIndex);
  if (!n || !po(e, r))
    return 0;
  let i = null;
  switch (r) {
    case "Left":
      i = e.getCellByIndexes(t.rowIndex, e.paneRanges.Left.endColIdx - 1);
      break;
    case "Right":
      i = e.getCellByIndexes(t.rowIndex, e.paneRanges.Right.startColIdx);
      break;
    case "TopCenter":
      i = e.getCellByIndexes(e.paneRanges.TopCenter.endRowIdx - 1, t.colIndex);
      break;
    case "BottomCenter":
      i = e.getCellByIndexes(e.paneRanges.BottomCenter.startRowIdx, t.colIndex);
      break;
  }
  if (!i || Tt(e, n, r) || Tt(e, n, "TopRight") || Tt(e, n, "BottomRight") || Tt(e, n, "TopLeft") || Tt(e, n, "BottomLeft"))
    return 0;
  const l = le(e, i), d = le(e, n);
  if (!l || !d || zi(l, d))
    return 0;
  if (r === "Right") {
    const u = Math.abs(
      l.offsetLeft - (d.offsetLeft + d.offsetWidth)
    );
    return d.offsetLeft + d.offsetWidth <= l.offsetLeft ? 0 : u;
  }
  if (r === "Left") {
    const u = Math.abs(
      l.offsetLeft + l.offsetWidth - d.offsetLeft
    );
    return d.offsetLeft >= l.offsetLeft + l.offsetWidth ? 0 : u;
  }
  if (r === "BottomCenter") {
    const u = Math.abs(
      d.offsetTop + d.offsetHeight - l.offsetTop
    );
    return d.offsetTop + d.offsetHeight <= l.offsetTop ? 0 : u;
  }
  if (r === "TopCenter") {
    const u = Math.abs(
      l.offsetTop + l.offsetHeight - d.offsetTop
    );
    return d.offsetTop >= l.offsetTop + l.offsetHeight ? 0 : u;
  }
}, Nn = (e) => typeof e == "string" ? parseInt(e, 10) : e;
var Kr = { exports: {} };
Kr.exports;
(function(e, t) {
  var r = 200, n = "__lodash_hash_undefined__", i = 800, l = 16, d = 9007199254740991, u = "[object Arguments]", x = "[object Array]", f = "[object AsyncFunction]", h = "[object Boolean]", I = "[object Date]", g = "[object Error]", m = "[object Function]", S = "[object GeneratorFunction]", p = "[object Map]", R = "[object Number]", b = "[object Null]", y = "[object Object]", _ = "[object Proxy]", A = "[object RegExp]", C = "[object Set]", E = "[object String]", L = "[object Undefined]", j = "[object WeakMap]", F = "[object ArrayBuffer]", W = "[object DataView]", Y = "[object Float32Array]", T = "[object Float64Array]", B = "[object Int8Array]", H = "[object Int16Array]", M = "[object Int32Array]", V = "[object Uint8Array]", Q = "[object Uint8ClampedArray]", Ae = "[object Uint16Array]", Xe = "[object Uint32Array]", q = /[\\^$.*+?()[\]{}|]/g, Jt = /^\[object .+?Constructor\]$/, Zt = /^(?:0|[1-9]\d*)$/, K = {};
  K[Y] = K[T] = K[B] = K[H] = K[M] = K[V] = K[Q] = K[Ae] = K[Xe] = !0, K[u] = K[x] = K[F] = K[h] = K[W] = K[I] = K[g] = K[m] = K[p] = K[R] = K[y] = K[A] = K[C] = K[E] = K[j] = !1;
  var ht = typeof Ye == "object" && Ye && Ye.Object === Object && Ye, Z = typeof self == "object" && self && self.Object === Object && self, He = ht || Z || Function("return this")(), Lt = t && !t.nodeType && t, pe = Lt && !0 && e && !e.nodeType && e, pt = pe && pe.exports === Lt, ot = pt && ht.process, it = function() {
    try {
      var a = pe && pe.require && pe.require("util").types;
      return a || ot && ot.binding && ot.binding("util");
    } catch {
    }
  }(), $ = it && it.isTypedArray;
  function at(a, s, w) {
    switch (w.length) {
      case 0:
        return a.call(s);
      case 1:
        return a.call(s, w[0]);
      case 2:
        return a.call(s, w[0], w[1]);
      case 3:
        return a.call(s, w[0], w[1], w[2]);
    }
    return a.apply(s, w);
  }
  function ze(a, s) {
    for (var w = -1, v = Array(a); ++w < a; )
      v[w] = s(w);
    return v;
  }
  function gt(a) {
    return function(s) {
      return a(s);
    };
  }
  function Qt(a, s) {
    return a == null ? void 0 : a[s];
  }
  function Sn(a, s) {
    return function(w) {
      return a(s(w));
    };
  }
  var kn = Array.prototype, Kn = Function.prototype, Je = Object.prototype, wt = He["__core-js_shared__"], Ct = Kn.toString, Ee = Je.hasOwnProperty, Pe = function() {
    var a = /[^.]+$/.exec(wt && wt.keys && wt.keys.IE_PROTO || "");
    return a ? "Symbol(src)_1." + a : "";
  }(), Rt = Je.toString, Vn = Ct.call(Object), mt = RegExp(
    "^" + Ct.call(Ee).replace(q, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), Ze = pt ? He.Buffer : void 0, Bt = He.Symbol, _e = He.Uint8Array, en = Ze ? Ze.allocUnsafe : void 0, tn = Sn(Object.getPrototypeOf, Object), yn = Object.create, nn = Je.propertyIsEnumerable, Ot = kn.splice, je = Bt ? Bt.toStringTag : void 0, Qe = function() {
    try {
      var a = In(Object, "defineProperty");
      return a({}, "", {}), a;
    } catch {
    }
  }(), St = Ze ? Ze.isBuffer : void 0, Le = Math.max, Pt = Date.now, $t = In(He, "Map"), $e = In(Object, "create"), rn = function() {
    function a() {
    }
    return function(s) {
      if (!We(s))
        return {};
      if (yn)
        return yn(s);
      a.prototype = s;
      var w = new a();
      return a.prototype = void 0, w;
    };
  }();
  function Te(a) {
    var s = -1, w = a == null ? 0 : a.length;
    for (this.clear(); ++s < w; ) {
      var v = a[s];
      this.set(v[0], v[1]);
    }
  }
  function on() {
    this.__data__ = $e ? $e(null) : {}, this.size = 0;
  }
  function an(a) {
    var s = this.has(a) && delete this.__data__[a];
    return this.size -= s ? 1 : 0, s;
  }
  function ln(a) {
    var s = this.__data__;
    if ($e) {
      var w = s[a];
      return w === n ? void 0 : w;
    }
    return Ee.call(s, a) ? s[a] : void 0;
  }
  function lt(a) {
    var s = this.__data__;
    return $e ? s[a] !== void 0 : Ee.call(s, a);
  }
  function vn(a, s) {
    var w = this.__data__;
    return this.size += this.has(a) ? 0 : 1, w[a] = $e && s === void 0 ? n : s, this;
  }
  Te.prototype.clear = on, Te.prototype.delete = an, Te.prototype.get = ln, Te.prototype.has = lt, Te.prototype.set = vn;
  function ge(a) {
    var s = -1, w = a == null ? 0 : a.length;
    for (this.clear(); ++s < w; ) {
      var v = a[s];
      this.set(v[0], v[1]);
    }
  }
  function Yn() {
    this.__data__ = [], this.size = 0;
  }
  function qn(a) {
    var s = this.__data__, w = Dt(s, a);
    if (w < 0)
      return !1;
    var v = s.length - 1;
    return w == v ? s.pop() : Ot.call(s, w, 1), --this.size, !0;
  }
  function Xn(a) {
    var s = this.__data__, w = Dt(s, a);
    return w < 0 ? void 0 : s[w][1];
  }
  function bn(a) {
    return Dt(this.__data__, a) > -1;
  }
  function dn(a, s) {
    var w = this.__data__, v = Dt(w, a);
    return v < 0 ? (++this.size, w.push([a, s])) : w[v][1] = s, this;
  }
  ge.prototype.clear = Yn, ge.prototype.delete = qn, ge.prototype.get = Xn, ge.prototype.has = bn, ge.prototype.set = dn;
  function ae(a) {
    var s = -1, w = a == null ? 0 : a.length;
    for (this.clear(); ++s < w; ) {
      var v = a[s];
      this.set(v[0], v[1]);
    }
  }
  function Jn() {
    this.size = 0, this.__data__ = {
      hash: new Te(),
      map: new ($t || ge)(),
      string: new Te()
    };
  }
  function Zn(a) {
    var s = Ht(this, a).delete(a);
    return this.size -= s ? 1 : 0, s;
  }
  function Qn(a) {
    return Ht(this, a).get(a);
  }
  function er(a) {
    return Ht(this, a).has(a);
  }
  function tr(a, s) {
    var w = Ht(this, a), v = w.size;
    return w.set(a, s), this.size += w.size == v ? 0 : 1, this;
  }
  ae.prototype.clear = Jn, ae.prototype.delete = Zn, ae.prototype.get = Qn, ae.prototype.has = er, ae.prototype.set = tr;
  function ce(a) {
    var s = this.__data__ = new ge(a);
    this.size = s.size;
  }
  function nr() {
    this.__data__ = new ge(), this.size = 0;
  }
  function rr(a) {
    var s = this.__data__, w = s.delete(a);
    return this.size = s.size, w;
  }
  function or(a) {
    return this.__data__.get(a);
  }
  function ir(a) {
    return this.__data__.has(a);
  }
  function ar(a, s) {
    var w = this.__data__;
    if (w instanceof ge) {
      var v = w.__data__;
      if (!$t || v.length < r - 1)
        return v.push([a, s]), this.size = ++w.size, this;
      w = this.__data__ = new ae(v);
    }
    return w.set(a, s), this.size = w.size, this;
  }
  ce.prototype.clear = nr, ce.prototype.delete = rr, ce.prototype.get = or, ce.prototype.has = ir, ce.prototype.set = ar;
  function ye(a, s) {
    var w = zt(a), v = !w && we(a), O = !w && !v && Gt(a), D = !w && !v && !O && Me(a), U = w || v || O || D, P = U ? ze(a.length, String) : [], k = P.length;
    for (var ie in a)
      (s || Ee.call(a, ie)) && !(U && // Safari 9 has enumerable `arguments.length` in strict mode.
      (ie == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      O && (ie == "offset" || ie == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      D && (ie == "buffer" || ie == "byteLength" || ie == "byteOffset") || // Skip index properties.
      En(ie, k))) && P.push(ie);
    return P;
  }
  function cn(a, s, w) {
    (w !== void 0 && !bt(a[s], w) || w === void 0 && !(s in a)) && sn(a, s, w);
  }
  function lr(a, s, w) {
    var v = a[s];
    (!(Ee.call(a, s) && bt(v, w)) || w === void 0 && !(s in a)) && sn(a, s, w);
  }
  function Dt(a, s) {
    for (var w = a.length; w--; )
      if (bt(a[w][0], s))
        return w;
    return -1;
  }
  function sn(a, s, w) {
    s == "__proto__" && Qe ? Qe(a, s, {
      configurable: !0,
      enumerable: !0,
      value: w,
      writable: !0
    }) : a[s] = w;
  }
  var dr = xr();
  function et(a) {
    return a == null ? a === void 0 ? L : b : je && je in Object(a) ? Ir(a) : pr(a);
  }
  function un(a) {
    return nt(a) && et(a) == u;
  }
  function Mt(a) {
    if (!We(a) || De(a))
      return !1;
    var s = dt(a) ? mt : Jt;
    return s.test(Cr(a));
  }
  function Ne(a) {
    return nt(a) && Ln(a.length) && !!K[et(a)];
  }
  function fn(a) {
    if (!We(a))
      return tt(a);
    var s = Ge(a), w = [];
    for (var v in a)
      v == "constructor" && (s || !Ee.call(a, v)) || w.push(v);
    return w;
  }
  function An(a, s, w, v, O) {
    a !== s && dr(s, function(D, U) {
      if (O || (O = new ce()), We(D))
        cr(a, s, U, w, An, v, O);
      else {
        var P = v ? v(pn(a, U), D, U + "", a, s, O) : void 0;
        P === void 0 && (P = D), cn(a, U, P);
      }
    }, Ut);
  }
  function cr(a, s, w, v, O, D, U) {
    var P = pn(a, w), k = pn(s, w), ie = U.get(k);
    if (ie) {
      cn(a, w, ie);
      return;
    }
    var X = D ? D(P, k, w + "", a, s, U) : void 0, se = X === void 0;
    if (se) {
      var fe = zt(k), ke = !fe && Gt(k), Ke = !fe && !ke && Me(k);
      X = k, fe || ke || Ke ? zt(P) ? X = P : Nt(P) ? X = yt(P) : ke ? (se = !1, X = fr(k, !0)) : Ke ? (se = !1, X = xn(k, !0)) : X = [] : Bn(k) || we(k) ? (X = P, we(P) ? X = On(P) : (!We(P) || dt(P)) && (X = hn(k))) : se = !1;
    }
    se && (U.set(k, X), O(X, k, v, D, U), U.delete(k)), cn(a, w, X);
  }
  function sr(a, s) {
    return gr(Ue(a, s, o), a + "");
  }
  var ur = Qe ? function(a, s) {
    return Qe(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: mr(s),
      writable: !0
    });
  } : o;
  function fr(a, s) {
    if (s)
      return a.slice();
    var w = a.length, v = en ? en(w) : new a.constructor(w);
    return a.copy(v), v;
  }
  function Ft(a) {
    var s = new a.constructor(a.byteLength);
    return new _e(s).set(new _e(a)), s;
  }
  function xn(a, s) {
    var w = s ? Ft(a.buffer) : a.buffer;
    return new a.constructor(w, a.byteOffset, a.length);
  }
  function yt(a, s) {
    var w = -1, v = a.length;
    for (s || (s = Array(v)); ++w < v; )
      s[w] = a[w];
    return s;
  }
  function _n(a, s, w, v) {
    var O = !w;
    w || (w = {});
    for (var D = -1, U = s.length; ++D < U; ) {
      var P = s[D], k = v ? v(w[P], a[P], P, w, a) : void 0;
      k === void 0 && (k = a[P]), O ? sn(w, P, k) : lr(w, P, k);
    }
    return w;
  }
  function Tn(a) {
    return sr(function(s, w) {
      var v = -1, O = w.length, D = O > 1 ? w[O - 1] : void 0, U = O > 2 ? w[2] : void 0;
      for (D = a.length > 3 && typeof D == "function" ? (O--, D) : void 0, U && hr(w[0], w[1], U) && (D = O < 3 ? void 0 : D, O = 1), s = Object(s); ++v < O; ) {
        var P = w[v];
        P && a(s, P, v, D);
      }
      return s;
    });
  }
  function xr(a) {
    return function(s, w, v) {
      for (var O = -1, D = Object(s), U = v(s), P = U.length; P--; ) {
        var k = U[a ? P : ++O];
        if (w(D[k], k, D) === !1)
          break;
      }
      return s;
    };
  }
  function Ht(a, s) {
    var w = a.__data__;
    return vt(s) ? w[typeof s == "string" ? "string" : "hash"] : w.map;
  }
  function In(a, s) {
    var w = Qt(a, s);
    return Mt(w) ? w : void 0;
  }
  function Ir(a) {
    var s = Ee.call(a, je), w = a[je];
    try {
      a[je] = void 0;
      var v = !0;
    } catch {
    }
    var O = Rt.call(a);
    return v && (s ? a[je] = w : delete a[je]), O;
  }
  function hn(a) {
    return typeof a.constructor == "function" && !Ge(a) ? rn(tn(a)) : {};
  }
  function En(a, s) {
    var w = typeof a;
    return s = s ?? d, !!s && (w == "number" || w != "symbol" && Zt.test(a)) && a > -1 && a % 1 == 0 && a < s;
  }
  function hr(a, s, w) {
    if (!We(w))
      return !1;
    var v = typeof s;
    return (v == "number" ? jt(w) && En(s, w.length) : v == "string" && s in w) ? bt(w[s], a) : !1;
  }
  function vt(a) {
    var s = typeof a;
    return s == "string" || s == "number" || s == "symbol" || s == "boolean" ? a !== "__proto__" : a === null;
  }
  function De(a) {
    return !!Pe && Pe in a;
  }
  function Ge(a) {
    var s = a && a.constructor, w = typeof s == "function" && s.prototype || Je;
    return a === w;
  }
  function tt(a) {
    var s = [];
    if (a != null)
      for (var w in Object(a))
        s.push(w);
    return s;
  }
  function pr(a) {
    return Rt.call(a);
  }
  function Ue(a, s, w) {
    return s = Le(s === void 0 ? a.length - 1 : s, 0), function() {
      for (var v = arguments, O = -1, D = Le(v.length - s, 0), U = Array(D); ++O < D; )
        U[O] = v[s + O];
      O = -1;
      for (var P = Array(s + 1); ++O < s; )
        P[O] = v[O];
      return P[s] = w(U), at(a, this, P);
    };
  }
  function pn(a, s) {
    if (!(s === "constructor" && typeof a[s] == "function") && s != "__proto__")
      return a[s];
  }
  var gr = wr(ur);
  function wr(a) {
    var s = 0, w = 0;
    return function() {
      var v = Pt(), O = l - (v - w);
      if (w = v, O > 0) {
        if (++s >= i)
          return arguments[0];
      } else
        s = 0;
      return a.apply(void 0, arguments);
    };
  }
  function Cr(a) {
    if (a != null) {
      try {
        return Ct.call(a);
      } catch {
      }
      try {
        return a + "";
      } catch {
      }
    }
    return "";
  }
  function bt(a, s) {
    return a === s || a !== a && s !== s;
  }
  var we = un(function() {
    return arguments;
  }()) ? un : function(a) {
    return nt(a) && Ee.call(a, "callee") && !nn.call(a, "callee");
  }, zt = Array.isArray;
  function jt(a) {
    return a != null && Ln(a.length) && !dt(a);
  }
  function Nt(a) {
    return nt(a) && jt(a);
  }
  var Gt = St || c;
  function dt(a) {
    if (!We(a))
      return !1;
    var s = et(a);
    return s == m || s == S || s == f || s == _;
  }
  function Ln(a) {
    return typeof a == "number" && a > -1 && a % 1 == 0 && a <= d;
  }
  function We(a) {
    var s = typeof a;
    return a != null && (s == "object" || s == "function");
  }
  function nt(a) {
    return a != null && typeof a == "object";
  }
  function Bn(a) {
    if (!nt(a) || et(a) != y)
      return !1;
    var s = tn(a);
    if (s === null)
      return !0;
    var w = Ee.call(s, "constructor") && s.constructor;
    return typeof w == "function" && w instanceof w && Ct.call(w) == Vn;
  }
  var Me = $ ? gt($) : Ne;
  function On(a) {
    return _n(a, Ut(a));
  }
  function Ut(a) {
    return jt(a) ? ye(a, !0) : fn(a);
  }
  var Rr = Tn(function(a, s, w) {
    An(a, s, w);
  });
  function mr(a) {
    return function() {
      return a;
    };
  }
  function o(a) {
    return a;
  }
  function c() {
    return !1;
  }
  e.exports = Rr;
})(Kr, Kr.exports);
var Tl = Kr.exports;
const ji = /* @__PURE__ */ Jr(Tl), Ni = {
  gap: {
    width: "1px",
    color: "rgb(230 230 230)"
  },
  paneContainer: {
    top: {},
    right: {},
    bottom: {},
    left: {}
  },
  cellContainer: {
    padding: {
      top: "2px",
      right: "2px",
      bottom: "2px",
      left: "2px"
    },
    background: "white"
  },
  area: {
    border: {
      color: "lightblue",
      style: "solid",
      width: "2px"
    }
  },
  focusIndicator: {
    background: "transparent",
    border: {
      color: "#3bb6df",
      style: "solid",
      width: "2px"
    }
  },
  fillHandle: {
    background: "transparent",
    border: {
      color: "black",
      style: "dashed",
      width: "2px"
    }
  },
  line: {
    backgroundColor: "lightblue",
    size: "3px"
  },
  shadow: {
    backgroundColor: "#E5E5E5AF"
  },
  resizeColumn: {
    default: {
      position: "absolute",
      top: 0,
      right: 0,
      background: "transparent",
      width: "5px",
      height: "100%"
    },
    hover: {
      backgroundColor: "lightblue"
    }
  },
  selectionIndicator: {
    background: "#add8e630",
    border: {
      color: "lightblue",
      style: "solid",
      width: "2px"
    }
  }
};
var Vr = { exports: {} };
Vr.exports;
(function(e, t) {
  var r = 200, n = "__lodash_hash_undefined__", i = 9007199254740991, l = "[object Arguments]", d = "[object Array]", u = "[object Boolean]", x = "[object Date]", f = "[object Error]", h = "[object Function]", I = "[object GeneratorFunction]", g = "[object Map]", m = "[object Number]", S = "[object Object]", p = "[object Promise]", R = "[object RegExp]", b = "[object Set]", y = "[object String]", _ = "[object Symbol]", A = "[object WeakMap]", C = "[object ArrayBuffer]", E = "[object DataView]", L = "[object Float32Array]", j = "[object Float64Array]", F = "[object Int8Array]", W = "[object Int16Array]", Y = "[object Int32Array]", T = "[object Uint8Array]", B = "[object Uint8ClampedArray]", H = "[object Uint16Array]", M = "[object Uint32Array]", V = /[\\^$.*+?()[\]{}|]/g, Q = /\w*$/, Ae = /^\[object .+?Constructor\]$/, Xe = /^(?:0|[1-9]\d*)$/, q = {};
  q[l] = q[d] = q[C] = q[E] = q[u] = q[x] = q[L] = q[j] = q[F] = q[W] = q[Y] = q[g] = q[m] = q[S] = q[R] = q[b] = q[y] = q[_] = q[T] = q[B] = q[H] = q[M] = !0, q[f] = q[h] = q[A] = !1;
  var Jt = typeof Ye == "object" && Ye && Ye.Object === Object && Ye, Zt = typeof self == "object" && self && self.Object === Object && self, K = Jt || Zt || Function("return this")(), ht = t && !t.nodeType && t, Z = ht && !0 && e && !e.nodeType && e, He = Z && Z.exports === ht;
  function Lt(o, c) {
    return o.set(c[0], c[1]), o;
  }
  function pe(o, c) {
    return o.add(c), o;
  }
  function pt(o, c) {
    for (var a = -1, s = o ? o.length : 0; ++a < s && c(o[a], a, o) !== !1; )
      ;
    return o;
  }
  function ot(o, c) {
    for (var a = -1, s = c.length, w = o.length; ++a < s; )
      o[w + a] = c[a];
    return o;
  }
  function it(o, c, a, s) {
    var w = -1, v = o ? o.length : 0;
    for (s && v && (a = o[++w]); ++w < v; )
      a = c(a, o[w], w, o);
    return a;
  }
  function $(o, c) {
    for (var a = -1, s = Array(o); ++a < o; )
      s[a] = c(a);
    return s;
  }
  function at(o, c) {
    return o == null ? void 0 : o[c];
  }
  function ze(o) {
    var c = !1;
    if (o != null && typeof o.toString != "function")
      try {
        c = !!(o + "");
      } catch {
      }
    return c;
  }
  function gt(o) {
    var c = -1, a = Array(o.size);
    return o.forEach(function(s, w) {
      a[++c] = [w, s];
    }), a;
  }
  function Qt(o, c) {
    return function(a) {
      return o(c(a));
    };
  }
  function Sn(o) {
    var c = -1, a = Array(o.size);
    return o.forEach(function(s) {
      a[++c] = s;
    }), a;
  }
  var kn = Array.prototype, Kn = Function.prototype, Je = Object.prototype, wt = K["__core-js_shared__"], Ct = function() {
    var o = /[^.]+$/.exec(wt && wt.keys && wt.keys.IE_PROTO || "");
    return o ? "Symbol(src)_1." + o : "";
  }(), Ee = Kn.toString, Pe = Je.hasOwnProperty, Rt = Je.toString, Vn = RegExp(
    "^" + Ee.call(Pe).replace(V, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), mt = He ? K.Buffer : void 0, Ze = K.Symbol, Bt = K.Uint8Array, _e = Qt(Object.getPrototypeOf, Object), en = Object.create, tn = Je.propertyIsEnumerable, yn = kn.splice, nn = Object.getOwnPropertySymbols, Ot = mt ? mt.isBuffer : void 0, je = Qt(Object.keys, Object), Qe = De(K, "DataView"), St = De(K, "Map"), Le = De(K, "Promise"), Pt = De(K, "Set"), $t = De(K, "WeakMap"), $e = De(Object, "create"), rn = we(Qe), Te = we(St), on = we(Le), an = we(Pt), ln = we($t), lt = Ze ? Ze.prototype : void 0, vn = lt ? lt.valueOf : void 0;
  function ge(o) {
    var c = -1, a = o ? o.length : 0;
    for (this.clear(); ++c < a; ) {
      var s = o[c];
      this.set(s[0], s[1]);
    }
  }
  function Yn() {
    this.__data__ = $e ? $e(null) : {};
  }
  function qn(o) {
    return this.has(o) && delete this.__data__[o];
  }
  function Xn(o) {
    var c = this.__data__;
    if ($e) {
      var a = c[o];
      return a === n ? void 0 : a;
    }
    return Pe.call(c, o) ? c[o] : void 0;
  }
  function bn(o) {
    var c = this.__data__;
    return $e ? c[o] !== void 0 : Pe.call(c, o);
  }
  function dn(o, c) {
    var a = this.__data__;
    return a[o] = $e && c === void 0 ? n : c, this;
  }
  ge.prototype.clear = Yn, ge.prototype.delete = qn, ge.prototype.get = Xn, ge.prototype.has = bn, ge.prototype.set = dn;
  function ae(o) {
    var c = -1, a = o ? o.length : 0;
    for (this.clear(); ++c < a; ) {
      var s = o[c];
      this.set(s[0], s[1]);
    }
  }
  function Jn() {
    this.__data__ = [];
  }
  function Zn(o) {
    var c = this.__data__, a = Mt(c, o);
    if (a < 0)
      return !1;
    var s = c.length - 1;
    return a == s ? c.pop() : yn.call(c, a, 1), !0;
  }
  function Qn(o) {
    var c = this.__data__, a = Mt(c, o);
    return a < 0 ? void 0 : c[a][1];
  }
  function er(o) {
    return Mt(this.__data__, o) > -1;
  }
  function tr(o, c) {
    var a = this.__data__, s = Mt(a, o);
    return s < 0 ? a.push([o, c]) : a[s][1] = c, this;
  }
  ae.prototype.clear = Jn, ae.prototype.delete = Zn, ae.prototype.get = Qn, ae.prototype.has = er, ae.prototype.set = tr;
  function ce(o) {
    var c = -1, a = o ? o.length : 0;
    for (this.clear(); ++c < a; ) {
      var s = o[c];
      this.set(s[0], s[1]);
    }
  }
  function nr() {
    this.__data__ = {
      hash: new ge(),
      map: new (St || ae)(),
      string: new ge()
    };
  }
  function rr(o) {
    return vt(this, o).delete(o);
  }
  function or(o) {
    return vt(this, o).get(o);
  }
  function ir(o) {
    return vt(this, o).has(o);
  }
  function ar(o, c) {
    return vt(this, o).set(o, c), this;
  }
  ce.prototype.clear = nr, ce.prototype.delete = rr, ce.prototype.get = or, ce.prototype.has = ir, ce.prototype.set = ar;
  function ye(o) {
    this.__data__ = new ae(o);
  }
  function cn() {
    this.__data__ = new ae();
  }
  function lr(o) {
    return this.__data__.delete(o);
  }
  function Dt(o) {
    return this.__data__.get(o);
  }
  function sn(o) {
    return this.__data__.has(o);
  }
  function dr(o, c) {
    var a = this.__data__;
    if (a instanceof ae) {
      var s = a.__data__;
      if (!St || s.length < r - 1)
        return s.push([o, c]), this;
      a = this.__data__ = new ce(s);
    }
    return a.set(o, c), this;
  }
  ye.prototype.clear = cn, ye.prototype.delete = lr, ye.prototype.get = Dt, ye.prototype.has = sn, ye.prototype.set = dr;
  function et(o, c) {
    var a = Gt(o) || Nt(o) ? $(o.length, String) : [], s = a.length, w = !!s;
    for (var v in o)
      (c || Pe.call(o, v)) && !(w && (v == "length" || gr(v, s))) && a.push(v);
    return a;
  }
  function un(o, c, a) {
    var s = o[c];
    (!(Pe.call(o, c) && jt(s, a)) || a === void 0 && !(c in o)) && (o[c] = a);
  }
  function Mt(o, c) {
    for (var a = o.length; a--; )
      if (jt(o[a][0], c))
        return a;
    return -1;
  }
  function Ne(o, c) {
    return o && hn(c, Ut(c), o);
  }
  function fn(o, c, a, s, w, v, O) {
    var D;
    if (s && (D = v ? s(o, w, v, O) : s(o)), D !== void 0)
      return D;
    if (!Me(o))
      return o;
    var U = Gt(o);
    if (U) {
      if (D = pr(o), !c)
        return Ir(o, D);
    } else {
      var P = tt(o), k = P == h || P == I;
      if (We(o))
        return Ft(o, c);
      if (P == S || P == l || k && !v) {
        if (ze(o))
          return v ? o : {};
        if (D = Ue(k ? {} : o), !c)
          return En(o, Ne(D, o));
      } else {
        if (!q[P])
          return v ? o : {};
        D = pn(o, P, fn, c);
      }
    }
    O || (O = new ye());
    var ie = O.get(o);
    if (ie)
      return ie;
    if (O.set(o, D), !U)
      var X = a ? hr(o) : Ut(o);
    return pt(X || o, function(se, fe) {
      X && (fe = se, se = o[fe]), un(D, fe, fn(se, c, a, s, fe, o, O));
    }), D;
  }
  function An(o) {
    return Me(o) ? en(o) : {};
  }
  function cr(o, c, a) {
    var s = c(o);
    return Gt(o) ? s : ot(s, a(o));
  }
  function sr(o) {
    return Rt.call(o);
  }
  function ur(o) {
    if (!Me(o) || Cr(o))
      return !1;
    var c = nt(o) || ze(o) ? Vn : Ae;
    return c.test(we(o));
  }
  function fr(o) {
    if (!bt(o))
      return je(o);
    var c = [];
    for (var a in Object(o))
      Pe.call(o, a) && a != "constructor" && c.push(a);
    return c;
  }
  function Ft(o, c) {
    if (c)
      return o.slice();
    var a = new o.constructor(o.length);
    return o.copy(a), a;
  }
  function xn(o) {
    var c = new o.constructor(o.byteLength);
    return new Bt(c).set(new Bt(o)), c;
  }
  function yt(o, c) {
    var a = c ? xn(o.buffer) : o.buffer;
    return new o.constructor(a, o.byteOffset, o.byteLength);
  }
  function _n(o, c, a) {
    var s = c ? a(gt(o), !0) : gt(o);
    return it(s, Lt, new o.constructor());
  }
  function Tn(o) {
    var c = new o.constructor(o.source, Q.exec(o));
    return c.lastIndex = o.lastIndex, c;
  }
  function xr(o, c, a) {
    var s = c ? a(Sn(o), !0) : Sn(o);
    return it(s, pe, new o.constructor());
  }
  function Ht(o) {
    return vn ? Object(vn.call(o)) : {};
  }
  function In(o, c) {
    var a = c ? xn(o.buffer) : o.buffer;
    return new o.constructor(a, o.byteOffset, o.length);
  }
  function Ir(o, c) {
    var a = -1, s = o.length;
    for (c || (c = Array(s)); ++a < s; )
      c[a] = o[a];
    return c;
  }
  function hn(o, c, a, s) {
    a || (a = {});
    for (var w = -1, v = c.length; ++w < v; ) {
      var O = c[w], D = s ? s(a[O], o[O], O, a, o) : void 0;
      un(a, O, D === void 0 ? o[O] : D);
    }
    return a;
  }
  function En(o, c) {
    return hn(o, Ge(o), c);
  }
  function hr(o) {
    return cr(o, Ut, Ge);
  }
  function vt(o, c) {
    var a = o.__data__;
    return wr(c) ? a[typeof c == "string" ? "string" : "hash"] : a.map;
  }
  function De(o, c) {
    var a = at(o, c);
    return ur(a) ? a : void 0;
  }
  var Ge = nn ? Qt(nn, Object) : Rr, tt = sr;
  (Qe && tt(new Qe(new ArrayBuffer(1))) != E || St && tt(new St()) != g || Le && tt(Le.resolve()) != p || Pt && tt(new Pt()) != b || $t && tt(new $t()) != A) && (tt = function(o) {
    var c = Rt.call(o), a = c == S ? o.constructor : void 0, s = a ? we(a) : void 0;
    if (s)
      switch (s) {
        case rn:
          return E;
        case Te:
          return g;
        case on:
          return p;
        case an:
          return b;
        case ln:
          return A;
      }
    return c;
  });
  function pr(o) {
    var c = o.length, a = o.constructor(c);
    return c && typeof o[0] == "string" && Pe.call(o, "index") && (a.index = o.index, a.input = o.input), a;
  }
  function Ue(o) {
    return typeof o.constructor == "function" && !bt(o) ? An(_e(o)) : {};
  }
  function pn(o, c, a, s) {
    var w = o.constructor;
    switch (c) {
      case C:
        return xn(o);
      case u:
      case x:
        return new w(+o);
      case E:
        return yt(o, s);
      case L:
      case j:
      case F:
      case W:
      case Y:
      case T:
      case B:
      case H:
      case M:
        return In(o, s);
      case g:
        return _n(o, s, a);
      case m:
      case y:
        return new w(o);
      case R:
        return Tn(o);
      case b:
        return xr(o, s, a);
      case _:
        return Ht(o);
    }
  }
  function gr(o, c) {
    return c = c ?? i, !!c && (typeof o == "number" || Xe.test(o)) && o > -1 && o % 1 == 0 && o < c;
  }
  function wr(o) {
    var c = typeof o;
    return c == "string" || c == "number" || c == "symbol" || c == "boolean" ? o !== "__proto__" : o === null;
  }
  function Cr(o) {
    return !!Ct && Ct in o;
  }
  function bt(o) {
    var c = o && o.constructor, a = typeof c == "function" && c.prototype || Je;
    return o === a;
  }
  function we(o) {
    if (o != null) {
      try {
        return Ee.call(o);
      } catch {
      }
      try {
        return o + "";
      } catch {
      }
    }
    return "";
  }
  function zt(o) {
    return fn(o, !0, !0);
  }
  function jt(o, c) {
    return o === c || o !== o && c !== c;
  }
  function Nt(o) {
    return Ln(o) && Pe.call(o, "callee") && (!tn.call(o, "callee") || Rt.call(o) == l);
  }
  var Gt = Array.isArray;
  function dt(o) {
    return o != null && Bn(o.length) && !nt(o);
  }
  function Ln(o) {
    return On(o) && dt(o);
  }
  var We = Ot || mr;
  function nt(o) {
    var c = Me(o) ? Rt.call(o) : "";
    return c == h || c == I;
  }
  function Bn(o) {
    return typeof o == "number" && o > -1 && o % 1 == 0 && o <= i;
  }
  function Me(o) {
    var c = typeof o;
    return !!o && (c == "object" || c == "function");
  }
  function On(o) {
    return !!o && typeof o == "object";
  }
  function Ut(o) {
    return dt(o) ? et(o) : fr(o);
  }
  function Rr() {
    return [];
  }
  function mr() {
    return !1;
  }
  e.exports = zt;
})(Vr, Vr.exports);
var El = Vr.exports;
const Ao = /* @__PURE__ */ Jr(El), Gi = (e) => {
  const t = Ao(Ni);
  return ji(t, e.styles);
}, Gn = (e, t, r, n) => {
  const i = Gi(e), l = Nn(i.gap.width || 0), d = kt(e, { rowIndex: t, colIndex: r }, "BottomCenter"), u = kt(e, { rowIndex: t, colIndex: r }, "TopCenter"), x = kt(e, { rowIndex: t, colIndex: r }, "Left"), f = kt(e, { rowIndex: t, colIndex: r }, "Right");
  u && (n == null || n.scrollBy({
    top: -u - l
  })), f && (n == null || n.scrollBy({
    left: f + l
  })), d && (n == null || n.scrollBy({
    top: d + l
  })), x && (n == null || n.scrollBy({
    left: -x - l
  }));
}, oe = (e, t, r) => {
  const n = document.getElementById(`ReactGrid-${e}`);
  if (!n)
    return null;
  const i = `rgHiddenFocusTarget rgFocusRowIdx-${t} rgFocusColIdx-${r}`, l = n.getElementsByClassName(i);
  return l.length > 0 ? l[0] : null;
}, Ll = (e, t) => {
  var l, d;
  if (t.rowIndex === 0)
    return (l = oe(e.id, t.rowIndex, t.colIndex)) == null || l.focus(), e;
  const r = le(e, t);
  if (!r)
    return e;
  const n = Rn(r, !0) ?? e.reactGridRef, i = "colSpan" in t && e.focusedLocation.colIndex !== -1 ? e.focusedLocation.colIndex : t.colIndex;
  for (let u = t.rowIndex - 1; u >= 0; u--) {
    const x = e.getCellByIndexes(u, i);
    if (x && (x == null ? void 0 : x.isFocusable) !== !1) {
      const f = Lr(e, x);
      return Wn("focuschange", { currentFocus: t }), Gn(e, u, i, n), (d = oe(e.id, f.rowIndex, f.colIndex)) == null || d.focus(), {
        selectedArea: z
      };
    }
  }
  return e;
}, lo = (e, t) => {
  var l, d;
  if (t.colIndex === e.columns.length - 1)
    return (l = oe(e.id, t.rowIndex, t.colIndex)) == null || l.focus(), e;
  const r = le(e, t);
  if (!r)
    return e;
  const n = Rn(r, !0) ?? e.reactGridRef, i = "rowSpan" in t && e.focusedLocation.rowIndex !== -1 ? e.focusedLocation.rowIndex : t.rowIndex;
  for (let u = t.colIndex + (t.colSpan ?? 1); u < e.columns.length; u++) {
    const x = e.getCellByIndexes(i, u);
    if (x && (x == null ? void 0 : x.isFocusable) !== !1) {
      const f = Lr(e, x);
      return Wn("focuschange", { currentFocus: t }), Gn(e, i, u, n), (d = oe(e.id, f.rowIndex, f.colIndex)) == null || d.focus(), {
        selectedArea: z
      };
    }
  }
  return e;
}, Ko = (e, t) => {
  var d, u, x;
  if (t.rowIndex === e.rows.length - 1)
    return (d = oe(e.id, t.rowIndex, t.colIndex)) == null || d.focus(), e;
  if (J(e, t).endRowIdx === e.rows.length)
    return (u = oe(e.id, t.rowIndex, t.colIndex)) == null || u.focus(), e;
  const n = le(e, t);
  if (!n)
    return e;
  const i = Rn(n, !0) ?? e.reactGridRef, l = "colSpan" in t && e.focusedLocation.colIndex !== -1 ? e.focusedLocation.colIndex : t.colIndex;
  for (let f = t.rowIndex + (t.rowSpan ?? 1); f < e.rows.length; f++) {
    const h = e.getCellByIndexes(f, l);
    if (h && (h == null ? void 0 : h.isFocusable) !== !1) {
      const I = Lr(e, h);
      return Wn("focuschange", { currentFocus: t }), Gn(e, f, l, i), (x = oe(e.id, I.rowIndex, I.colIndex)) == null || x.focus(), {
        selectedArea: z
      };
    }
  }
  return e;
}, Vo = (e, t) => {
  var l, d;
  if (t.colIndex === 0)
    return (l = oe(e.id, t.rowIndex, t.colIndex)) == null || l.focus(), e;
  const r = le(e, t);
  if (!r)
    return e;
  const n = Rn(r, !0) ?? e.reactGridRef, i = "rowSpan" in t && e.focusedLocation.rowIndex !== -1 ? e.focusedLocation.rowIndex : t.rowIndex;
  for (let u = t.colIndex - 1; u >= 0; u--) {
    const x = e.getCellByIndexes(i, u);
    if (x && (x == null ? void 0 : x.isFocusable) !== !1) {
      const f = Lr(e, x);
      return Wn("focuschange", { currentFocus: t }), Gn(e, i, u, n), (d = oe(e.id, f.rowIndex, f.colIndex)) == null || d.focus(), {
        selectedArea: z
      };
    }
  }
  return e;
}, Pn = (e, t, r) => {
  var n, i, l, d, u;
  switch (r) {
    case "right": {
      let x = t.colIndex, f = t.rowIndex, h = e.getCellOrSpanMemberByIndexes(f, x);
      do
        x++, x === e.selectedArea.endColIdx && (x = e.selectedArea.startColIdx, f++, f === e.selectedArea.endRowIdx && (f = e.selectedArea.startRowIdx)), h = e.getCellOrSpanMemberByIndexes(f, x);
      while (!h || Be(h) || (h == null ? void 0 : h.isFocusable) === !1);
      return (n = oe(e.id, f, x)) == null || n.focus(), e;
    }
    case "left": {
      let x = t.colIndex, f = t.rowIndex, h = e.getCellOrSpanMemberByIndexes(f, x);
      do
        x--, x === e.selectedArea.startColIdx - 1 && (x = e.selectedArea.endColIdx - 1, f--, f === e.selectedArea.startRowIdx - 1 && (f = e.selectedArea.endRowIdx - 1)), h = e.getCellOrSpanMemberByIndexes(f, x);
      while (!h || Be(h) || (h == null ? void 0 : h.isFocusable) === !1);
      return (i = oe(e.id, f, x)) == null || i.focus(), e;
    }
    case "down": {
      let x = t.colIndex, f = t.rowIndex, h = e.getCellOrSpanMemberByIndexes(f, x);
      do
        f++, f === e.selectedArea.endRowIdx && (f = e.selectedArea.startRowIdx, x++, x === e.selectedArea.endColIdx && (x = e.selectedArea.startColIdx)), h = e.getCellOrSpanMemberByIndexes(f, x);
      while (!h || Be(h) || (h == null ? void 0 : h.isFocusable) === !1);
      return (l = oe(e.id, f, x)) == null || l.focus(), e;
    }
    case "up": {
      let x = t.colIndex, f = t.rowIndex, h = e.getCellOrSpanMemberByIndexes(f, x);
      if (f === 0)
        return (d = oe(e.id, f, x)) == null || d.focus(), e;
      do
        f--, f === e.selectedArea.startRowIdx - 1 && (f = e.selectedArea.endRowIdx - 1, x--, x === e.selectedArea.startColIdx - 1 && (x = e.selectedArea.endColIdx - 1)), h = e.getCellOrSpanMemberByIndexes(f, x);
      while (!h || Be(h) || (h == null ? void 0 : h.isFocusable) === !1);
      return Wn("focuschange", { currentFocus: t }), (u = oe(e.id, f, x)) == null || u.focus(), e;
    }
  }
}, yr = (e, t, r, n = 1) => {
  const i = J(e, t), l = ue(e.selectedArea, z) ? { ...i } : { ...e.selectedArea };
  switch (r) {
    case "Left": {
      l.endColIdx > i.endColIdx ? (l.endColIdx -= n, de(e, t, l) || (l.endColIdx += n, n = 1, l.startColIdx -= n)) : l.startColIdx -= n;
      break;
    }
    case "Right": {
      l.startColIdx < t.colIndex ? (l.startColIdx += n, de(e, t, l) || (l.startColIdx -= n, n = 1, l.endColIdx += n)) : l.endColIdx += n;
      break;
    }
    case "Up": {
      l.endRowIdx > i.endRowIdx ? (l.endRowIdx -= n, de(e, t, l) || (l.endRowIdx += n, n = 1, l.startRowIdx -= n)) : l.startRowIdx -= n;
      break;
    }
    case "Down": {
      l.startRowIdx < t.rowIndex ? (l.startRowIdx += n, de(e, t, l) || (l.startRowIdx -= n, n = 1, l.endRowIdx += n)) : l.endRowIdx += n;
      break;
    }
  }
  const { columns: d, rows: u } = e, { startColIdx: x, endColIdx: f, startRowIdx: h, endRowIdx: I } = l;
  if (x < 0 || f < 0 || h < 0 || I < 0 || f > d.length || h > u.length || I > u.length || x > d.length)
    return e;
  if (ue(l, i))
    return {
      ...e,
      selectedArea: z
    };
  const m = me(e, l);
  return ue(m, e.selectedArea) ? yr(e, t, r, n + 1) : {
    ...e,
    selectedArea: {
      ...m
    }
  };
};
function Bl(e, t) {
  const { top: r, bottom: n, left: i, right: l } = e.getBoundingClientRect();
  return r >= 0 && i >= 0 && n <= (window.innerHeight || t.clientHeight) && l <= (window.innerWidth || t.clientWidth);
}
const Yo = (e, t) => {
  const r = e.reactGridRef;
  let n = 0;
  if (t === void 0)
    return 0;
  const i = e.getColumnCells(t);
  for (const l of i) {
    const d = le(e, l);
    d && Bl(d, r) && (de(e, l, e.paneRanges.Left) || de(e, l, e.paneRanges.Center) || de(e, l, e.paneRanges.Right)) && n++;
  }
  return n;
}, Wt = (e, t, r) => {
  const n = (i) => t.startRowIdx >= i.startRowIdx && t.endRowIdx <= i.endRowIdx && t.startColIdx >= i.startColIdx && t.endColIdx <= i.endColIdx;
  switch (r) {
    case "Left":
      return n(e.paneRanges.TopLeft) || n(e.paneRanges.Left) || n(e.paneRanges.BottomLeft);
    case "Right":
      return n(e.paneRanges.TopRight) || n(e.paneRanges.Right) || n(e.paneRanges.BottomRight);
    case "Top":
      return n(e.paneRanges.TopLeft) || n(e.paneRanges.TopCenter) || n(e.paneRanges.TopRight);
    case "Bottom":
      return n(e.paneRanges.BottomLeft) || n(e.paneRanges.BottomCenter) || n(e.paneRanges.BottomRight);
    default:
      return !1;
  }
}, Ol = {
  moveHorizontallyOnEnter: !1
}, Pl = (e, t, r = Ol) => {
  var l, d, u, x, f, h, I, g, m, S;
  let n = t.getFocusedCell();
  if (!n) {
    const p = t.getCellByIndexes(0, 0);
    if (!p)
      return t;
    n = {
      ...p
    };
  }
  const i = !ue(t.selectedArea, z) && de(t, n, t.selectedArea);
  if (e.shiftKey && (e.ctrlKey || e.metaKey))
    switch (e.key) {
      case "Home": {
        e.preventDefault();
        const p = J(t, n);
        return {
          ...t,
          selectedArea: {
            startRowIdx: 0,
            endRowIdx: p.endRowIdx,
            startColIdx: p.startColIdx,
            endColIdx: p.endColIdx
          }
        };
      }
      case "End": {
        e.preventDefault();
        const p = J(t, n);
        return {
          ...t,
          selectedArea: {
            startRowIdx: p.startRowIdx,
            endRowIdx: t.rows.length,
            startColIdx: p.startColIdx,
            endColIdx: p.endColIdx
          }
        };
      }
      case "ArrowUp": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        !ue(p, z) || (p = J(t, n));
        const b = me(t, {
          ...p,
          startRowIdx: 0
        });
        return { ...t, selectedArea: { ...b } };
      }
      case "ArrowDown": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        !ue(p, z) || (p = J(t, n));
        const b = me(t, {
          ...p,
          endRowIdx: t.rows.length
        });
        return { ...t, selectedArea: { ...b } };
      }
      case "ArrowLeft": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        !ue(p, z) || (p = J(t, n));
        const b = me(t, {
          ...p,
          startColIdx: 0
        });
        return { ...t, selectedArea: { ...b } };
      }
      case "ArrowRight": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        !ue(p, z) || (p = J(t, n));
        const b = me(t, {
          ...p,
          endColIdx: t.columns.length
        });
        return { ...t, selectedArea: { ...b } };
      }
      default:
        return t;
    }
  if (e.ctrlKey || e.metaKey)
    switch (e.key) {
      case "a": {
        e.preventDefault();
        const p = {
          startRowIdx: 0,
          endRowIdx: t.rows.length,
          startColIdx: 0,
          endColIdx: t.columns.length
        };
        return ue(t.selectedArea, p) ? {
          ...t,
          selectedArea: z
        } : {
          ...t,
          selectedArea: p
        };
      }
      case "Home":
        return e.preventDefault(), (l = oe(t.id, 0, 0)) == null || l.focus({ preventScroll: !0 }), t;
      case "End":
        return e.preventDefault(), (d = oe(t.id, t.rows.length - 1, t.columns.length - 1)) == null || d.focus({
          preventScroll: !0
        }), t;
      case "ArrowUp":
        return e.preventDefault(), n ? ((u = oe(t.id, 0, t.focusedLocation.colIndex)) == null || u.focus({ preventScroll: !0 }), { selectedArea: z }) : t;
      case "ArrowDown":
        return e.preventDefault(), n ? ((x = oe(t.id, t.rows.length - 1, t.focusedLocation.colIndex)) == null || x.focus({
          preventScroll: !0
        }), {
          selectedArea: z
        }) : t;
      case "ArrowLeft":
        return e.preventDefault(), n ? ((f = oe(t.id, t.focusedLocation.rowIndex, 0)) == null || f.focus({
          preventScroll: !0
        }), { selectedArea: z }) : t;
      case "ArrowRight":
        return e.preventDefault(), n ? ((h = oe(t.id, t.focusedLocation.rowIndex, t.columns.length - 1)) == null || h.focus({
          preventScroll: !0
        }), {
          selectedArea: z
        }) : t;
      case " ": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        !ue(p, z) || (p = J(t, n));
        const b = me(t, {
          ...p,
          startRowIdx: 0,
          endRowIdx: t.rows.length
        });
        return { ...t, selectedArea: { ...b } };
      }
      default:
        return t;
    }
  if (e.shiftKey)
    switch (e.key) {
      case "ArrowUp":
        return e.preventDefault(), yr(t, n, "Up");
      case "ArrowDown":
        return e.preventDefault(), yr(t, n, "Down");
      case "ArrowLeft":
        return e.preventDefault(), yr(t, n, "Left");
      case "ArrowRight":
        return e.preventDefault(), yr(t, n, "Right");
      case "PageUp": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        const R = Yo(t, n.colIndex);
        !ue(p, z) || (p = J(t, n));
        let y = -1, _ = -1;
        return p.startRowIdx === 0 ? t : (y = p.startRowIdx - R, y < 0 && (y = 0), Wt(t, p, "Top") ? _ = y : Wt(t, p, "Bottom") ? _ = p.startRowIdx === t.paneRanges.BottomCenter.startRowIdx ? y : t.paneRanges.BottomCenter.startRowIdx : p.startRowIdx === t.paneRanges.TopCenter.endRowIdx ? _ = 0 : p.startRowIdx - R <= t.paneRanges.TopCenter.endRowIdx ? _ = t.paneRanges.TopCenter.endRowIdx : _ = p.startRowIdx - R, {
          selectedArea: { ...me(t, {
            ...p,
            startRowIdx: _
          }) }
        });
      }
      case "PageDown": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        const R = Yo(t, n.colIndex);
        !ue(p, z) || (p = J(t, n));
        let y = -1, _ = -1;
        const A = t.rows.length, C = (I = t.getCellByIndexes(A - 1, n.colIndex)) == null ? void 0 : I.rowSpan;
        return p.endRowIdx === A ? t : (y = p.endRowIdx + R, p.endRowIdx + R > A && (y = A - (C ? C - 1 : 0)), Wt(t, p, "Top") ? _ = p.endRowIdx === t.paneRanges.TopCenter.endRowIdx ? y : t.paneRanges.TopCenter.endRowIdx : Wt(t, p, "Bottom") ? _ = y + 1 : p.endRowIdx === t.paneRanges.BottomCenter.startRowIdx ? _ = A - (C ? C - 1 : 0) : p.endRowIdx + R >= t.paneRanges.BottomCenter.startRowIdx ? _ = t.paneRanges.BottomCenter.startRowIdx : _ = p.endRowIdx + R, {
          selectedArea: { ...me(t, {
            ...p,
            endRowIdx: _
          }) }
        });
      }
      case "Home": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        if (!ue(p, z) || (p = J(t, n)), p.startColIdx === 0)
          return t;
        const b = po(t, "Left");
        let y = -1;
        return Wt(t, p, "Left") && (y = 0), Wt(t, p, "Right") ? p.startColIdx === t.paneRanges.Right.startColIdx && (b ? y = t.paneRanges.Left.endColIdx : y = t.paneRanges.Right.startColIdx) : p.startColIdx === t.paneRanges.Left.endColIdx ? y = 0 : y = t.paneRanges.Left.endColIdx, {
          selectedArea: { ...me(t, {
            ...p,
            startColIdx: y
          }) }
        };
      }
      case "End": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        !ue(p, z) || (p = J(t, n));
        const b = t.columns.length;
        if (p.endColIdx === b)
          return t;
        const y = po(t, "Right");
        let _ = -1;
        return Wt(t, p, "Left") ? p.endColIdx === t.paneRanges.Left.endColIdx ? y ? _ = t.paneRanges.Right.startColIdx : _ = b : _ = t.paneRanges.Left.endColIdx : Wt(t, p, "Right") ? _ = b : p.endColIdx === t.paneRanges.Right.startColIdx ? y ? _ = t.paneRanges.Right.endColIdx : _ = b : _ = t.paneRanges.Right.startColIdx, {
          selectedArea: { ...me(t, {
            ...p,
            endColIdx: _
          }) }
        };
      }
      case " ": {
        e.preventDefault();
        let p = { ...t.selectedArea };
        !ue(p, z) || (p = J(t, n));
        const b = me(t, {
          ...p,
          startColIdx: 0,
          endColIdx: t.columns.length
        });
        return { ...t, selectedArea: { ...b } };
      }
      case "Enter":
        return e.preventDefault(), r.moveHorizontallyOnEnter ? Pn(t, n, "left") : Pn(t, n, "up");
    }
  switch (e.key) {
    case "Escape":
      return (g = oe(t.id, n.rowIndex, n.colIndex)) == null || g.focus({
        preventScroll: !0
      }), t;
    case "Backspace":
    case "Delete": {
      let p = t.selectedArea;
      ue(p, z) && (p = J(t, n));
      const R = [];
      for (let b = p.startRowIdx; b < p.endRowIdx; b++)
        for (let y = p.startColIdx; y < p.endColIdx; y++) {
          const _ = t.cellsLookup.get(`${b} ${y}`);
          _ && R.push(_);
        }
      return R.forEach((b) => b.onStringValueReceived("")), t;
    }
    case "Tab":
      return e.preventDefault(), e.shiftKey ? i ? Pn(t, n, "left") : Vo(t, n) : i ? Pn(t, n, "right") : lo(t, n);
    case "Enter": {
      e.preventDefault();
      const p = de(t, n, t.selectedArea);
      return r.moveHorizontallyOnEnter ? p ? Pn(t, n, "right") : lo(t, n) : p ? Pn(t, n, "down") : Ko(t, n);
    }
    case "ArrowUp":
      return e.preventDefault(), Ll(t, n);
    case "ArrowDown":
      return e.preventDefault(), Ko(t, n);
    case "ArrowLeft":
      return e.preventDefault(), Vo(t, n);
    case "ArrowRight":
      return e.preventDefault(), lo(t, n);
    case "Home":
      return e.preventDefault(), (m = oe(t.id, n.rowIndex, 0)) == null || m.focus({
        preventScroll: !0
      }), {
        // If any area is selected, remove it.
        selectedArea: z
      };
    case "End":
      return e.preventDefault(), (S = oe(t.id, n.rowIndex, t.columns.length - 1)) == null || S.focus({
        preventScroll: !0
      }), {
        // If any area is selected, remove it.
        selectedArea: z
      };
    case "PageUp":
      return e.preventDefault(), t;
    default:
      return t;
  }
}, $l = (e) => {
  const { selectedArea: t, getCellByIndexes: r } = e;
  let n = 0;
  for (let i = t.startColIdx; i < t.endColIdx; ) {
    const l = r(0, i);
    if (l) {
      const d = le(e, l);
      d && (n += d.offsetWidth), i += l.colSpan ? l.colSpan : 1;
    } else
      i++;
  }
  return n;
}, Ui = (e) => {
  const t = e.getCellByIndexes(0, e.columns.length - 1), r = le(e, t), n = r.offsetLeft, i = r.offsetWidth;
  return {
    lastColumnRelativeffsetLeft: n,
    lastColumnClientOffsetLeft: r.getBoundingClientRect().left,
    lastColumnCellWidth: i
  };
}, _o = (e, t) => {
  const r = document.getElementById(`ReactGrid-${e}`);
  if (!r || !r.contains(t))
    return { rowIndex: -1, colIndex: -1 };
  const n = t.className.split(" ");
  let i = null, l = null;
  return n.forEach((d) => {
    d.startsWith("rgFocusRowIdx-") ? i = parseInt(d.split("-")[1], 10) : d.startsWith("rgFocusColIdx-") && (l = parseInt(d.split("-")[1], 10));
  }), i !== null && l !== null ? { rowIndex: i, colIndex: l } : { rowIndex: -1, colIndex: -1 };
}, Ve = (e, t) => {
  const r = e.getRowAmount();
  for (let n = 0; n < r; n++) {
    const i = e.cells.get(`${n} ${t}`);
    if (!i)
      continue;
    const l = J(e, i);
    if ("originColIndex" in i && l.endColIdx - l.startColIdx > 1 && t !== i.originColIndex)
      return i;
  }
};
qt();
let Mn = 0, Gr = 0, xe = 0;
const wn = {
  id: "ColumnReorder",
  handlePointerDown: function(e, t) {
    return t;
  },
  handlePointerMove: (e, t) => qo(t, e),
  handlePointerUp: function(e, t) {
    return Xo(t, e);
  },
  handlePointerHold: function(e, t) {
    return t;
  },
  handleFocus: (e, t) => {
    const r = document.activeElement;
    if (!r)
      return t;
    const { rowIndex: n, colIndex: i } = _o(t.id, r);
    return n === -1 || i === -1 ? t : {
      focusedLocation: { rowIndex: n, colIndex: i }
    };
  },
  handlePointerHoldTouch: function(e, t) {
    return t;
  },
  handlePointerDownTouch: function(e, t) {
    return t;
  },
  handlePointerMoveTouch: function(e, t) {
    return qo(t, e);
  },
  handlePointerUpTouch: function(e, t) {
    return Xo(t, e);
  }
}, qo = (e, t) => {
  var j, F;
  Mn || (Mn = t.clientX);
  const { rowIndex: r, colIndex: n } = jn(t.clientX, t.clientY), i = e.getCellByIndexes(r, n);
  i && rt(e, i, { rowIndex: r, colIndex: n }, !0);
  const l = $l(e), { lastColumnRelativeffsetLeft: d, lastColumnCellWidth: u } = Ui(e), x = e.getCellByIndexes(0, e.selectedArea.startColIdx);
  if (!x)
    return e;
  const f = le(e, x);
  if (!f)
    return e;
  const h = f.offsetLeft || 0, I = (F = (j = e.reactGridRef) == null ? void 0 : j.getBoundingClientRect()) == null ? void 0 : F.left;
  if (I === void 0)
    return e;
  Gr || (Gr = t.clientX - I - h);
  let g = t.clientX - I - Gr;
  const m = Nn(Gi(e).gap.width || 0), S = Et(t.clientX, f.getBoundingClientRect().top);
  if (!S)
    return e;
  const p = Cn(S);
  if (!p)
    return e;
  const R = me(e, {
    startRowIdx: 0,
    endRowIdx: e.rows.length,
    startColIdx: p.colIndex,
    endColIdx: p.colIndex + 1
  }), b = e.getCellByIndexes(R.startRowIdx, R.startColIdx), y = e.getCellByIndexes(R.startRowIdx, R.endColIdx - 1);
  if (!b || !y)
    return e;
  const _ = le(e, b), A = le(e, y);
  if (!_ || !A)
    return e;
  let C;
  const E = e.selectedArea.startColIdx < e.paneRanges.Left.endColIdx && e.selectedArea.endColIdx > e.paneRanges.Left.endColIdx, L = e.selectedArea.startColIdx < e.paneRanges.Right.startColIdx && e.selectedArea.endColIdx > e.paneRanges.Right.startColIdx;
  if (E || L)
    C = void 0;
  else if (t.clientX > f.getBoundingClientRect().left + l)
    if (xe = R.endColIdx - 1, kt(e, { rowIndex: 0, colIndex: xe }, "Right"))
      C = void 0;
    else {
      const W = e.selectedArea.endColIdx - e.selectedArea.startColIdx, Y = xe + 1 - W;
      if (Tt(e, y, "TopRight"))
        if (Y >= e.paneRanges.Right.startColIdx) {
          let T;
          e.selectedArea.startColIdx < e.paneRanges.TopLeft.endColIdx && (T = Ve(
            e,
            e.paneRanges.TopLeft.endColIdx + W
          ));
          let B;
          e.selectedArea.endColIdx <= e.paneRanges.Right.startColIdx && (B = Ve(
            e,
            e.paneRanges.Right.startColIdx + W
          )), !T && !B && (C = A.offsetLeft + A.offsetWidth);
        } else {
          let T;
          e.selectedArea.startColIdx < e.paneRanges.TopLeft.endColIdx && (T = Ve(
            e,
            e.paneRanges.Left.endColIdx + W
          )), !Ve(
            e,
            e.selectedArea.endColIdx - (xe + 1 - e.paneRanges.Right.startColIdx)
          ) && !T && (C = A.offsetLeft + A.offsetWidth);
        }
      else if (e.selectedArea.startColIdx < e.paneRanges.TopLeft.endColIdx && xe + 1 > e.paneRanges.TopLeft.endColIdx)
        if (Y === e.paneRanges.TopLeft.endColIdx)
          C = A.offsetLeft + A.offsetWidth;
        else if (Y < e.paneRanges.TopLeft.endColIdx)
          Ve(
            e,
            e.selectedArea.endColIdx - (xe + 1 - e.paneRanges.TopLeft.endColIdx)
          ) || (C = A.offsetLeft + A.offsetWidth);
        else {
          const T = Ve(
            e,
            e.paneRanges.TopLeft.endColIdx + W
          );
          (!T || "originColIndex" in T && T.originColIndex + W === e.paneRanges.TopLeft.endColIdx) && (C = A.offsetLeft + A.offsetWidth);
        }
      else
        C = A.offsetLeft + A.offsetWidth;
    }
  else if (t.clientX < f.getBoundingClientRect().left - 1)
    if (xe = R.startColIdx, kt(e, { rowIndex: 0, colIndex: xe }, "Left"))
      C = void 0;
    else {
      const W = e.selectedArea.endColIdx - e.selectedArea.startColIdx, Y = xe + W;
      if (Tt(e, b, "TopLeft"))
        if (e.selectedArea.endColIdx <= e.paneRanges.Left.endColIdx)
          C = _.offsetLeft - m;
        else if (Y <= e.paneRanges.Left.endColIdx) {
          let T;
          e.selectedArea.endColIdx > e.paneRanges.Right.startColIdx && (T = Ve(
            e,
            e.paneRanges.Right.startColIdx - W
          ));
          const B = Ve(
            e,
            e.paneRanges.Left.endColIdx - W
          );
          (!B && !T || B && Y === e.paneRanges.Left.endColIdx) && (C = _.offsetLeft - m);
        } else {
          let T;
          e.selectedArea.endColIdx > e.paneRanges.Right.startColIdx && (T = Ve(
            e,
            e.paneRanges.Right.startColIdx - W
          )), !Ve(
            e,
            e.selectedArea.startColIdx + (e.paneRanges.Left.endColIdx - xe)
          ) && !T && (C = _.offsetLeft - m);
        }
      else if (e.selectedArea.endColIdx > e.paneRanges.TopRight.startColIdx)
        if (xe >= e.paneRanges.TopRight.startColIdx)
          C = _.offsetLeft - m;
        else if (Y > e.paneRanges.TopRight.startColIdx)
          Ve(
            e,
            e.selectedArea.endColIdx - (Y - e.paneRanges.TopRight.startColIdx)
          ) || (C = _.offsetLeft - m);
        else {
          const T = Ve(
            e,
            e.paneRanges.TopRight.startColIdx - W
          );
          (!T || "originColIndex" in T && T.originColIndex - W === e.paneRanges.TopRight.startColIdx) && (C = _.offsetLeft - m);
        }
      else
        C = _.offsetLeft - m;
    }
  return g < 0 && (g = 0), g + l >= d + u && (g = d + u - l), {
    ...e,
    shadowSize: l,
    shadowPosition: g,
    linePosition: C
  };
}, Xo = (e, t) => {
  var I, g, m;
  if (Gr = 0, !Mn)
    return { ...e, currentBehavior: e.getBehavior("Default") };
  if (!e.linePosition === void 0 && (Mn = 0, !Mn))
    return {
      ...e,
      currentBehavior: e.getBehavior("Default"),
      shadowPosition: void 0,
      shadowSize: void 0
    };
  Mn = 0;
  const r = Array.from(
    { length: e.selectedArea.endColIdx - e.selectedArea.startColIdx },
    (S, p) => p + e.selectedArea.startColIdx
  ), n = !!r.find((S) => S > xe), i = r.includes(e.focusedLocation.colIndex);
  let l = e.focusedLocation;
  if (i) {
    const S = e.focusedLocation.colIndex - e.selectedArea.startColIdx;
    l = {
      rowIndex: e.focusedLocation.rowIndex,
      colIndex: n ? xe + S : xe - (r.length - 1) + S
    };
  } else if (n && e.selectedArea.startColIdx > e.focusedLocation.colIndex && xe <= e.focusedLocation.colIndex) {
    const S = e.selectedArea.endColIdx - e.selectedArea.startColIdx;
    l = {
      rowIndex: e.focusedLocation.rowIndex,
      colIndex: e.focusedLocation.colIndex + S
    };
  } else if (!n && e.selectedArea.endColIdx <= e.focusedLocation.colIndex && xe >= e.focusedLocation.colIndex) {
    const S = e.selectedArea.endColIdx - e.selectedArea.startColIdx;
    l = {
      rowIndex: e.focusedLocation.rowIndex,
      colIndex: e.focusedLocation.colIndex - S
    };
  }
  const { lastColumnCellWidth: d, lastColumnClientOffsetLeft: u } = Ui(e);
  if (t.clientX > u + d) {
    try {
      (I = e.onColumnReorder) == null || I.call(e, r, e.columns.length - 1);
    } catch {
    }
    return {
      currentBehavior: e.getBehavior("Default"),
      changedFocusedLocation: l,
      selectedArea: {
        startRowIdx: 0,
        endRowIdx: e.rows.length,
        startColIdx: e.columns.length - 1 - (r.length - 1),
        endColIdx: e.columns.length
      },
      shadowPosition: void 0,
      linePosition: void 0,
      shadowSize: void 0
    };
  }
  const x = e.reactGridRef;
  if (!x)
    return e;
  if (t.clientX < x.getBoundingClientRect().left) {
    try {
      (g = e.onColumnReorder) == null || g.call(e, r, 0);
    } catch {
    }
    return {
      currentBehavior: e.getBehavior("Default"),
      changedFocusedLocation: l,
      selectedArea: {
        startRowIdx: 0,
        endRowIdx: e.rows.length,
        startColIdx: 0,
        endColIdx: 0 + r.length
      },
      shadowPosition: void 0,
      linePosition: void 0,
      shadowSize: void 0
    };
  }
  const f = e.getCellByIndexes(0, e.selectedArea.startColIdx);
  if (!f || !le(e, f))
    return e;
  try {
    (m = e.onColumnReorder) == null || m.call(e, r, xe);
  } catch {
  }
  return {
    currentBehavior: e.getBehavior("Default"),
    changedFocusedLocation: l,
    selectedArea: {
      startRowIdx: 0,
      endRowIdx: e.rows.length,
      startColIdx: n ? xe : xe - (r.length - 1),
      endColIdx: n ? xe + r.length : xe + 1
    },
    shadowPosition: void 0,
    linePosition: void 0,
    shadowSize: void 0
  };
}, Dl = (e) => {
  const { selectedArea: t, getCellByIndexes: r } = e;
  let n = 0;
  for (let i = t.startRowIdx; i < t.endRowIdx; i++) {
    const l = r(i, 0);
    if (l) {
      const d = le(e, l);
      d && (n += d.offsetHeight);
    }
  }
  return n;
}, Wi = (e) => {
  const t = e.getCellByIndexes(e.rows.length - 1, 0), r = le(e, t), n = r.offsetTop, i = r.offsetHeight;
  return {
    lastRowRelativeOffsetTop: n,
    lastRowClientOffsetTop: r.getBoundingClientRect().top,
    lastRowHeight: i
  };
}, ct = (e, t) => {
  const r = e.getColumnAmount();
  for (let n = 0; n < r; n++) {
    const i = e.cells.get(`${t} ${n}`);
    if (!i)
      continue;
    const l = J(e, i);
    if ("originRowIndex" in i && l.endRowIdx - l.startRowIdx > 1 && t !== i.originRowIndex)
      return i;
  }
};
qt();
let Fn = 0, Ur = 0, Ie = 0;
const _t = {
  id: "RowReorder",
  handlePointerDown: function(e, t) {
    return t;
  },
  handlePointerMove: (e, t) => Jo(t, e),
  handlePointerUp: function(e, t) {
    return Zo(t, e);
  },
  handleFocus: (e, t) => {
    const r = document.activeElement;
    if (!r)
      return t;
    const { rowIndex: n, colIndex: i } = _o(t.id, r);
    return n === -1 || i === -1 ? t : {
      focusedLocation: { rowIndex: n, colIndex: i }
    };
  },
  handlePointerHold: function(e, t) {
    return t;
  },
  handlePointerHoldTouch: function(e, t) {
    return t;
  },
  handlePointerDownTouch: function(e, t) {
    return t;
  },
  handlePointerMoveTouch: function(e, t) {
    return Jo(t, e);
  },
  handlePointerUpTouch: function(e, t) {
    return Zo(t, e);
  }
}, Jo = (e, t) => {
  var T, B;
  Fn || (Fn = t.clientY);
  const r = e.getCellByIndexes(0, 0);
  if (!r)
    return e;
  const n = le(e, r);
  if (!n)
    return e;
  const i = n.getBoundingClientRect().left, { rowIndex: l, colIndex: d } = jn(i, t.clientY), u = e.getCellByIndexes(l, d);
  u && rt(e, u, { rowIndex: l, colIndex: d }, !1, !0);
  const x = Dl(e), { lastRowRelativeOffsetTop: f, lastRowHeight: h } = Wi(e), I = e.getCellByIndexes(e.selectedArea.startRowIdx, 0);
  if (!I)
    return e;
  const g = le(e, I);
  if (!g)
    return e;
  const m = g.offsetTop || 0, S = (B = (T = e.reactGridRef) == null ? void 0 : T.getBoundingClientRect()) == null ? void 0 : B.top;
  if (S === void 0)
    return e;
  Ur || (Ur = t.clientY - S - m);
  let p = t.clientY - S - Ur;
  const R = Et(g.getBoundingClientRect().left, t.clientY);
  if (!R)
    return e;
  const b = Cn(R), y = e.getCellByIndexes(b.rowIndex, b.colIndex);
  if (!y)
    return e;
  const _ = J(e, y), A = me(e, {
    startRowIdx: _.startRowIdx,
    endRowIdx: _.endRowIdx,
    startColIdx: 0,
    endColIdx: e.columns.length
  }), C = e.getCellByIndexes(A.startRowIdx, A.startColIdx), E = e.getCellByIndexes(A.endRowIdx - 1, A.startColIdx);
  if (!C || !E)
    return e;
  const L = le(e, C), j = le(e, E);
  if (!L || !j)
    return e;
  let F;
  const W = e.selectedArea.startRowIdx < e.paneRanges.BottomLeft.startRowIdx && e.selectedArea.endRowIdx > e.paneRanges.BottomLeft.startRowIdx, Y = e.selectedArea.startRowIdx < e.paneRanges.TopLeft.endRowIdx && e.selectedArea.endRowIdx > e.paneRanges.TopLeft.endRowIdx;
  if (W || Y)
    F = void 0;
  else if (t.clientY > g.getBoundingClientRect().top + x)
    if (Ie = A.endRowIdx - 1, kt(e, { rowIndex: Ie, colIndex: 0 }, "BottomCenter"))
      F = void 0;
    else {
      const H = e.selectedArea.endRowIdx - e.selectedArea.startRowIdx, M = Ie + 1 - H;
      if (Tt(e, E, "BottomLeft"))
        if (M >= e.paneRanges.BottomLeft.startRowIdx) {
          let V;
          e.selectedArea.startRowIdx < e.paneRanges.TopLeft.endRowIdx && (V = ct(
            e,
            e.paneRanges.TopLeft.endRowIdx + H
          ));
          let Q;
          e.selectedArea.endRowIdx <= e.paneRanges.BottomLeft.startRowIdx && (Q = ct(
            e,
            e.paneRanges.BottomLeft.startRowIdx + H
          )), !V && !Q && (F = j.offsetTop + j.offsetHeight);
        } else {
          let V;
          e.selectedArea.startRowIdx < e.paneRanges.TopLeft.endRowIdx && (V = ct(
            e,
            e.paneRanges.TopLeft.endRowIdx + H
          )), !ct(
            e,
            e.selectedArea.endRowIdx - (Ie + 1 - e.paneRanges.BottomCenter.startRowIdx)
          ) && !V && (F = j.offsetTop + j.offsetHeight);
        }
      else if (e.selectedArea.startRowIdx < e.paneRanges.TopLeft.endRowIdx && Ie + 1 > e.paneRanges.TopLeft.endRowIdx)
        if (M === e.paneRanges.TopLeft.endRowIdx)
          F = j.offsetTop + j.offsetHeight;
        else if (M < e.paneRanges.TopLeft.endRowIdx)
          ct(
            e,
            e.selectedArea.endRowIdx - (Ie + 1 - e.paneRanges.TopLeft.endRowIdx)
          ) || (F = j.offsetTop + j.offsetHeight);
        else {
          const V = ct(
            e,
            e.paneRanges.TopLeft.endRowIdx + H
          );
          (!V || "originRowIndex" in V && V.originRowIndex - H === e.paneRanges.TopLeft.endRowIdx) && (F = j.offsetTop + j.offsetHeight);
        }
      else
        F = j.offsetTop + j.offsetHeight;
    }
  else if (t.clientY < g.getBoundingClientRect().top - 1)
    if (Ie = A.startRowIdx, kt(e, { rowIndex: Ie, colIndex: 0 }, "TopCenter"))
      F = void 0;
    else {
      const H = e.selectedArea.endRowIdx - e.selectedArea.startRowIdx, M = Ie + H;
      if (Tt(e, C, "TopLeft")) {
        if (e.selectedArea.endRowIdx <= e.paneRanges.TopLeft.endRowIdx)
          F = L.offsetTop;
        else if (M <= e.paneRanges.TopLeft.endRowIdx) {
          let V;
          e.selectedArea.endRowIdx > e.paneRanges.BottomLeft.startRowIdx && (V = ct(
            e,
            e.paneRanges.BottomLeft.startRowIdx - H
          ));
          const Q = ct(
            e,
            e.paneRanges.TopLeft.endRowIdx - H
          );
          (!Q && !V || Q && "originRowIndex" in Q && Q.originRowIndex + H === e.paneRanges.TopLeft.endRowIdx) && (F = L.offsetTop);
        }
      } else
        e.selectedArea.endRowIdx > e.paneRanges.BottomLeft.startRowIdx && Ie < e.paneRanges.BottomLeft.startRowIdx ? M > e.paneRanges.BottomLeft.startRowIdx ? ct(
          e,
          e.selectedArea.startRowIdx + (e.paneRanges.BottomLeft.startRowIdx - Ie)
        ) || (F = L.offsetTop) : ct(
          e,
          e.paneRanges.BottomLeft.startRowIdx - H
        ) || (F = L.offsetTop) : F = L.offsetTop;
    }
  return p < 0 && (p = 0), p + x >= f + h && (p = f + h - x), e.rows[l].reorderable ? {
    ...e,
    shadowSize: x,
    shadowPosition: p,
    linePosition: F
  } : {
    ...e,
    shadowSize: x,
    shadowPosition: p,
    linePosition: void 0
  };
}, Zo = (e, t) => {
  var I, g, m;
  if (Ur = 0, !Fn)
    return { ...e, lineOrientation: "vertical", currentBehavior: e.getBehavior("Default") };
  if (!e.linePosition && (Fn = 0, !Fn))
    return {
      ...e,
      currentBehavior: e.getBehavior("Default"),
      shadowPosition: void 0,
      lineOrientation: "vertical",
      shadowSize: void 0
    };
  Fn = 0;
  const r = Array.from(
    { length: e.selectedArea.endRowIdx - e.selectedArea.startRowIdx },
    (S, p) => p + e.selectedArea.startRowIdx
  ), n = !!r.find((S) => S > Ie), i = r.includes(e.focusedLocation.rowIndex);
  let l = e.focusedLocation;
  if (i) {
    const S = e.focusedLocation.rowIndex - e.selectedArea.startRowIdx;
    l = {
      rowIndex: n ? Ie + S : Ie - (r.length - 1) + S,
      colIndex: e.focusedLocation.colIndex
    };
  } else if (n && e.selectedArea.startRowIdx > e.focusedLocation.rowIndex && Ie <= e.focusedLocation.rowIndex) {
    const S = e.selectedArea.endRowIdx - e.selectedArea.startRowIdx;
    l = {
      rowIndex: e.focusedLocation.rowIndex + S,
      colIndex: e.focusedLocation.colIndex
    };
  } else if (!n && e.selectedArea.endRowIdx <= e.focusedLocation.rowIndex && Ie >= e.focusedLocation.rowIndex) {
    const S = e.selectedArea.endRowIdx - e.selectedArea.startRowIdx;
    l = {
      rowIndex: e.focusedLocation.rowIndex - S,
      colIndex: e.focusedLocation.colIndex
    };
  }
  const { lastRowHeight: d, lastRowClientOffsetTop: u } = Wi(e);
  if (t.clientY > u + d) {
    try {
      (I = e.onRowReorder) == null || I.call(e, r, e.rows.length - 1);
    } catch {
    }
    return {
      currentBehavior: e.getBehavior("Default"),
      changedFocusedLocation: l,
      selectedArea: {
        startRowIdx: e.rows.length - 1 - (r.length - 1),
        endRowIdx: e.rows.length,
        startColIdx: 0,
        endColIdx: e.columns.length
      },
      shadowPosition: void 0,
      linePosition: void 0,
      lineOrientation: "vertical",
      shadowSize: void 0
    };
  }
  const x = e.reactGridRef;
  if (!x)
    return e;
  if (t.clientY < x.getBoundingClientRect().top) {
    try {
      (g = e.onRowReorder) == null || g.call(e, r, 0);
    } catch {
    }
    return {
      currentBehavior: e.getBehavior("Default"),
      changedFocusedLocation: l,
      selectedArea: {
        startRowIdx: 0,
        endRowIdx: 0 + r.length,
        startColIdx: 0,
        endColIdx: e.columns.length
      },
      shadowPosition: void 0,
      linePosition: void 0,
      lineOrientation: "vertical",
      shadowSize: void 0
    };
  }
  const f = e.getCellByIndexes(e.selectedArea.startRowIdx, 0);
  if (!f || !le(e, f))
    return e;
  try {
    (m = e.onRowReorder) == null || m.call(e, r, Ie);
  } catch {
  }
  return {
    currentBehavior: e.getBehavior("Default"),
    changedFocusedLocation: l,
    selectedArea: {
      startRowIdx: n ? Ie : Ie - (r.length - 1),
      endRowIdx: n ? Ie + r.length : Ie + 1,
      startColIdx: 0,
      endColIdx: e.columns.length
    },
    shadowPosition: void 0,
    linePosition: void 0,
    lineOrientation: "vertical",
    shadowSize: void 0
  };
};
function Qo(e, t) {
  const r = e.cells;
  for (let n = t.startColIdx; n < t.endColIdx; n++) {
    const i = r.get(`0 ${n}`);
    if (!i)
      return e.selectedArea;
    if (Be(i)) {
      const l = e.getCellByIndexes(i.originRowIndex, i.originColIndex);
      if (l && (l.isSelectable === !1 || l.isFocusable === !1))
        return e.selectedArea;
    } else if (i.isSelectable === !1 || i.isFocusable === !1)
      return e.selectedArea;
  }
  return me(e, {
    startRowIdx: 0,
    endRowIdx: e.rows.length,
    startColIdx: t.startColIdx,
    endColIdx: t.endColIdx
  });
}
function ei(e, t) {
  const r = e.cells;
  for (let n = t.startRowIdx; n < t.endRowIdx; n++) {
    const i = r.get(`${n} 0`);
    if (!i)
      return e.selectedArea;
    if (Be(i)) {
      const l = e.getCellByIndexes(i.originRowIndex, i.originColIndex);
      if (l && (l.isSelectable === !1 || l.isFocusable === !1))
        return e.selectedArea;
    } else if (i.isSelectable === !1 || i.isFocusable === !1)
      return e.selectedArea;
  }
  return me(e, {
    startRowIdx: t.startRowIdx,
    endRowIdx: t.endRowIdx,
    startColIdx: 0,
    endColIdx: e.columns.length
  });
}
function Dr(e, t, r) {
  switch (t) {
    case "row":
      return de(e, r, e.selectedArea) && e.selectedArea.endColIdx === e.columns.length && !!e.onRowReorder && !!e.rows[r.rowIndex].reorderable;
    case "column":
      return de(e, r, e.selectedArea) && e.selectedArea.endRowIdx === e.rows.length && !!e.onColumnReorder && !!e.columns[r.colIndex].reorderable;
  }
}
const go = (e) => e === _t.id || e === wn.id;
function ti(e, t) {
  var n;
  if (!e.reactGridRef)
    return;
  const r = (n = e.reactGridRef) == null ? void 0 : n.getElementsByClassName(
    `rgRowIdx-${t.rowIndex} rgColIdx-${t.colIndex}`
  );
  if (!(!r || (r == null ? void 0 : r.length) === 0)) {
    if ((r == null ? void 0 : r.length) !== 1)
      throw new Error("Cell container is not unique!");
    return r[0];
  }
}
qt();
let Mr = !1;
const wo = () => ({
  id: "Default",
  handlePointerDown: function(e, t) {
    var m;
    const r = Et(e.clientX, e.clientY);
    if (!r)
      return t;
    const { rowIndex: n, colIndex: i } = Dn(r), l = Rn(r, !0) ?? t.reactGridRef;
    Gn(t, n, i, l);
    const d = t.getCellByIndexes(n, i);
    if (!d)
      return t;
    const u = n === 0 && t.enableColumnSelectionOnFirstRow, x = i === 0 && t.enableRowSelectionOnFirstColumn;
    let f = !0;
    u ? t.selectedArea.endRowIdx === t.rows.length && (f = !de(t, d, t.selectedArea)) : x && t.selectedArea.endColIdx === t.columns.length && (f = !de(t, d, t.selectedArea));
    const h = J(t, d);
    let I = t.currentBehavior, g = z;
    if (u ? (Dr(t, "column", d) && (I = wn), I.id !== wn.id && (g = Qo(t, h))) : x && (Dr(t, "row", d) && (I = _t), I.id !== _t.id && (g = ei(t, h))), Mr) {
      const S = t.getFocusedCell();
      if (!S)
        return t;
      const p = J(t, S), R = {
        startRowIdx: Math.min(p.startRowIdx, h.startRowIdx),
        endRowIdx: Math.max(p.endRowIdx, h.endRowIdx),
        startColIdx: Math.min(p.startColIdx, h.startColIdx),
        endColIdx: Math.max(p.endColIdx, h.endColIdx)
      };
      return Mr = !1, { selectedArea: R };
    }
    return f ? ((d == null ? void 0 : d.isFocusable) !== !1 && ((m = oe(t.id, n, i)) == null || m.focus({ preventScroll: !0 })), {
      selectedArea: g,
      pointerStartIdx: { rowIndex: n, colIndex: i }
    }) : go(I.id) ? {
      ...I.id === _t.id && { lineOrientation: "horizontal" },
      currentBehavior: I,
      pointerStartIdx: { rowIndex: n, colIndex: i }
    } : { pointerStartIdx: { rowIndex: n, colIndex: i } };
  },
  handleFocus: (e, t) => {
    const r = document.activeElement;
    if (!r)
      return t;
    const { rowIndex: n, colIndex: i } = _o(t.id, r);
    return n === -1 || i === -1 ? t : {
      focusedLocation: { rowIndex: n, colIndex: i }
    };
  },
  handlePointerMove: (e, t) => {
    const r = t.getCellByIndexes(t.pointerStartIdx.rowIndex, t.pointerStartIdx.colIndex);
    return (r == null ? void 0 : r.isSelectable) === !1 ? t : { currentBehavior: t.getBehavior("CellSelection") };
  },
  handlePointerUp: function(e, t) {
    return t;
  },
  handlePointerHold: function(e, t) {
    return t;
  },
  handlePointerHoldTouch: function(e, t) {
    return t;
  },
  handleKeyDown: function(e, t) {
    return e.key === "Shift" && (Mr = !0), Pl(e, t, { moveHorizontallyOnEnter: t.moveRightOnEnter });
  },
  handleKeyUp: function(e, t) {
    return e.key === "Shift" && (Mr = !1), t;
  },
  handlePointerDownTouch: function(e, t) {
    var I;
    const { rowIndex: r, colIndex: n } = jn(e.clientX, e.clientY), i = r === 0 && t.enableColumnSelectionOnFirstRow, l = n === 0 && t.enableRowSelectionOnFirstColumn, d = t.getCellByIndexes(r, n);
    if (!d)
      return t;
    let u = t.currentBehavior;
    const x = J(t, d);
    let f = z, h = !0;
    return i ? t.selectedArea.endRowIdx === t.rows.length && (h = !de(t, d, t.selectedArea)) : l && t.selectedArea.endColIdx === t.columns.length && (h = !de(t, d, t.selectedArea)), i ? (Dr(t, "column", d) && (u = wn), u.id !== wn.id && (f = Qo(t, x))) : l && (Dr(t, "row", d) && (u = _t), u.id !== _t.id && (f = ei(t, x))), h && (i || l) ? ((d == null ? void 0 : d.isFocusable) !== !1 && ((I = oe(t.id, r, n)) == null || I.focus({ preventScroll: !0 })), {
      selectedArea: f,
      pointerStartIdx: { rowIndex: r, colIndex: n }
    }) : go(u.id) ? {
      ...u.id === _t.id && { lineOrientation: "horizontal" },
      currentBehavior: u,
      pointerStartIdx: { rowIndex: r, colIndex: n }
    } : { pointerStartIdx: { rowIndex: r, colIndex: n } };
  },
  handlePointerMoveTouch: function(e, t) {
    const r = t.pointerStartIdx.rowIndex === 0 && t.enableColumnSelectionOnFirstRow, n = t.pointerStartIdx.colIndex === 0 && t.enableRowSelectionOnFirstColumn;
    if (r || n)
      return { ...t, currentBehavior: t.getBehavior("CellSelection") };
    const i = t.getCellByIndexes(t.pointerStartIdx.rowIndex, t.pointerStartIdx.colIndex);
    return t.pointerStartIdx.rowIndex !== t.focusedLocation.rowIndex || t.pointerStartIdx.colIndex !== t.focusedLocation.colIndex || (i == null ? void 0 : i.isSelectable) === !1 ? t : { ...t, currentBehavior: t.getBehavior("CellSelection") };
  },
  handlePointerUpTouch: function(e, t) {
    var f;
    const r = Et(e.clientX, e.clientY);
    if (!r)
      return t;
    const { rowIndex: n, colIndex: i } = Dn(r), l = t.getCellByIndexes(n, i), d = Rn(r, !0) ?? t.reactGridRef;
    Gn(t, n, i, d);
    const u = ti(t, t.pointerStartIdx), x = ti(t, { rowIndex: n, colIndex: i });
    if (u && x) {
      const h = Dn(u), I = Dn(x), g = i === 0 && t.enableRowSelectionOnFirstColumn, m = I.rowIndex === 0 && t.enableColumnSelectionOnFirstRow;
      if (h.rowIndex === I.rowIndex && h.colIndex === I.colIndex && (!m && (l == null ? void 0 : l.isFocusable) !== !1 && ((f = oe(t.id, n, i)) == null || f.focus({ preventScroll: !0 })), !m && !g))
        return { selectedArea: z };
    }
    return t;
  },
  handleCopy: function(e, t) {
    var i;
    e.preventDefault();
    const r = t.getCellByIndexes(t.focusedLocation.rowIndex, t.focusedLocation.colIndex);
    if (!r)
      return t;
    let n;
    return ue(t.selectedArea, z) ? n = J(t, r) : n = t.selectedArea, t.onCopy && ((i = t.onCopy) != null && i.call(t, e, n, t.cellsLookup)) || ni(e, t, n), t;
  },
  handleCut: function(e, t) {
    var i;
    e.preventDefault();
    const r = t.getCellByIndexes(t.focusedLocation.rowIndex, t.focusedLocation.colIndex);
    if (!r)
      return t;
    let n;
    return ue(t.selectedArea, z) ? n = J(t, r) : n = t.selectedArea, t.onCut && ((i = t.onCut) != null && i.call(t, e, n, t.cellsLookup)) || ri(e, t, n), t;
  },
  handlePaste: function(e, t) {
    var i;
    e.preventDefault();
    const r = t.getCellByIndexes(t.focusedLocation.rowIndex, t.focusedLocation.colIndex);
    if (!r)
      return t;
    let n;
    if (ue(t.selectedArea, z) ? n = J(t, r) : n = t.selectedArea, t.onPaste) {
      if (!((i = t.onPaste) == null ? void 0 : i.call(t, e, n, t.cellsLookup)))
        return oi(e, t, n);
    } else
      return oi(e, t, n);
    return t;
  }
}), ni = (e, t, r) => {
  const { startRowIdx: n, endRowIdx: i, startColIdx: l, endColIdx: d } = r, u = [];
  for (let h = n; h < i; h++)
    for (let I = l; I < d; I++) {
      const g = t.cellsLookup.get(`${h} ${I}`);
      g && u.push(g);
    }
  const x = u.filter((h) => h && Object.keys(h).length > 0).map((h) => h.onStringValueRequested()), f = `
  <table>
    ${Array.from(
    { length: r.endRowIdx - r.startRowIdx },
    (h, I) => `
      <tr>
        ${Array.from({ length: r.endColIdx - r.startColIdx }, (g, m) => {
      var R;
      const S = t.cellsLookup.get(
        `${r.startRowIdx + I} ${r.startColIdx + m}`
      );
      return `<td>${((R = S == null ? void 0 : S.onStringValueRequested) == null ? void 0 : R.call(S)) || ""}</td>`;
    }).join("")}
      </tr>
    `
  ).join("")}
  </table>
`;
  e.clipboardData.setData("text/html", f), e.clipboardData.setData("text/plain", x.join("	"));
}, ri = (e, t, r) => {
  const { startRowIdx: n, endRowIdx: i, startColIdx: l, endColIdx: d } = r, u = [];
  for (let h = n; h < i; h++)
    for (let I = l; I < d; I++) {
      const g = t.cellsLookup.get(`${h} ${I}`);
      g && u.push(g);
    }
  const x = u.filter((h) => h && Object.keys(h).length > 0).map((h) => h.onStringValueRequested());
  u.forEach((h) => {
    var I;
    return h && ((I = h.onStringValueReceived) == null ? void 0 : I.call(h, ""));
  });
  const f = `
  <table>
    ${Array.from(
    { length: r.endRowIdx - r.startRowIdx },
    (h, I) => `
      <tr>
        ${Array.from({ length: r.endColIdx - r.startColIdx }, (g, m) => {
      var R;
      const S = t.cellsLookup.get(
        `${r.startRowIdx + I} ${r.startColIdx + m}`
      );
      return `<td>${((R = S == null ? void 0 : S.onStringValueRequested) == null ? void 0 : R.call(S)) || ""}</td>`;
    }).join("")}
      </tr>
    `
  ).join("")}
  </table>
`;
  e.clipboardData.setData("text/html", f), e.clipboardData.setData("text/plain", x.join("	"));
}, oi = (e, t, r) => {
  const n = e.clipboardData.getData("text/html"), d = new DOMParser().parseFromString(n, "text/html").querySelectorAll("tr");
  if (d.length === 0)
    return t;
  const u = d[0].querySelectorAll("td");
  if (d.length === 1 && u.length === 1) {
    const f = u[0].textContent || "";
    for (let h = r.startRowIdx; h < r.endRowIdx; h++)
      for (let I = r.startColIdx; I < r.endColIdx; I++) {
        const g = t.cellsLookup.get(`${h} ${I}`);
        g == null || g.onStringValueReceived(f);
      }
  } else
    d.forEach((f, h) => {
      f.querySelectorAll("td").forEach((g, m) => {
        var R;
        const S = g.textContent || "", p = t.cellsLookup.get(
          `${r.startRowIdx + h} ${r.startColIdx + m}`
        );
        p && ((R = p.onStringValueReceived) == null || R.call(p, S));
      });
    });
  let x;
  if (d.length === 1 && u.length === 1)
    x = {
      startRowIdx: r.startRowIdx,
      endRowIdx: r.endRowIdx,
      startColIdx: r.startColIdx,
      endColIdx: r.endColIdx
    };
  else {
    const f = Math.min(r.startRowIdx + d.length, t.rows.length), h = Math.min(r.startColIdx + d[0].querySelectorAll("td").length, t.columns.length);
    x = {
      startRowIdx: r.startRowIdx,
      endRowIdx: f,
      startColIdx: r.startColIdx,
      endColIdx: h
    };
  }
  return { ...t, selectedArea: x };
}, Ml = (e, t, r) => {
  var i, l;
  const n = Et(t, r);
  if (n) {
    const { rowIndex: d, colIndex: u } = Dn(n), x = e.getCellByIndexes(d, u);
    if (!x)
      return -1;
    const f = le(e, x);
    if (!f)
      return -1;
    if (x && x.colSpan) {
      const h = t - ((i = f == null ? void 0 : f.getBoundingClientRect) == null ? void 0 : i.call(f).left), I = ((l = f.getBoundingClientRect) == null ? void 0 : l.call(f).width) / x.colSpan, g = Math.floor(h / I);
      return u + g;
    }
    return u;
  }
  return -1;
}, Fl = (e, t, r) => {
  var i, l;
  const n = Et(t, r);
  if (n) {
    const { rowIndex: d, colIndex: u } = Dn(n), x = e.getCellByIndexes(d, u);
    if (!x)
      return -1;
    const f = le(e, x);
    if (!f)
      return -1;
    if (x && x.rowSpan) {
      const h = r - ((i = f == null ? void 0 : f.getBoundingClientRect) == null ? void 0 : i.call(f).top), I = ((l = f.getBoundingClientRect) == null ? void 0 : l.call(f).height) / x.rowSpan, g = Math.floor(h / I);
      return d + g;
    }
    return d;
  }
  return -1;
}, Hl = (e, t) => {
  const r = Fl(e, t.clientX, t.clientY), n = Ml(e, t.clientX, t.clientY), i = e.getCellByIndexes(e.focusedLocation.rowIndex, e.focusedLocation.colIndex);
  if (r === -1 || n === -1)
    return;
  const l = e.selectedArea, d = e.selectedArea.startRowIdx !== -1;
  let u;
  d ? u = l : i ? u = J(e, i) : u = z;
  const x = r >= u.endRowIdx ? Math.abs(r + 1 - u.endRowIdx) : 0, f = r <= u.startRowIdx ? Math.abs(r - u.startRowIdx) : 0, h = n >= u.endColIdx ? Math.abs(n + 1 - u.endColIdx) : 0, I = n <= u.startColIdx ? Math.abs(n - u.startColIdx) : 0;
  if (r >= u.endRowIdx && x >= h && x >= I)
    return {
      direction: "down",
      value: r
    };
  if (r <= u.startRowIdx && f >= h && f >= I)
    return {
      direction: "up",
      value: r
    };
  if (n >= u.endColIdx && h > f && h > x)
    return {
      direction: "right",
      value: n
    };
  if (n <= u.startColIdx && I > f && I > x)
    return {
      direction: "left",
      value: n
    };
};
function zl(e) {
  const { fillHandleArea: t, selectedArea: r, getFocusedCell: n } = e, i = n(), l = i ? J(e, i) : z, d = Ce(r, z) ? l : r;
  return t.startRowIdx === d.endRowIdx ? "bottom" : t.endRowIdx === d.startRowIdx ? "top" : t.startColIdx === d.endColIdx ? "right" : t.endColIdx === d.startColIdx ? "left" : "";
}
qt();
const Co = {
  id: "FillHandle",
  handlePointerDown: function(e, t) {
    return t;
  },
  handlePointerMove: function(e, t) {
    return ii(t, e);
  },
  handlePointerUp: function(e, t) {
    return ai(t);
  },
  handlePointerDownTouch: function(e, t) {
    return t;
  },
  handlePointerMoveTouch: function(e, t) {
    return ii(t, e);
  },
  handlePointerUpTouch: function(e, t) {
    return ai(t);
  }
}, ii = (e, t) => {
  const { clientX: r, clientY: n } = t, i = jn(r, n), l = e.getCellByIndexes(i.rowIndex, i.colIndex);
  let d;
  Ce(e.selectedArea, z) ? d = $n(e, e.getFocusedCell()) : d = $n(
    e,
    e.getCellByIndexes(e.selectedArea.endRowIdx - 1, e.selectedArea.endColIdx - 1)
  ), l && (d === "Center" && rt(e, l, i), (d === "Left" || d === "Right") && rt(e, l, i, !1, !0), (d === "TopCenter" || d === "BottomCenter") && rt(e, l, i, !0));
  const u = Hl(e, t), x = e.getCellByIndexes(e.focusedLocation.rowIndex, e.focusedLocation.colIndex), f = e.selectedArea, h = e.selectedArea.startRowIdx !== -1, I = x ? J(e, x) : z;
  if (!u || u.value === null)
    return {
      fillHandleArea: z
    };
  switch (u == null ? void 0 : u.direction) {
    case "up":
      return {
        fillHandleArea: {
          startColIdx: h ? f.startColIdx : I.startColIdx,
          startRowIdx: u.value,
          endColIdx: h ? f.endColIdx : I.endColIdx,
          endRowIdx: h ? f.startRowIdx : I.startRowIdx
        }
      };
    case "right":
      return {
        fillHandleArea: {
          startColIdx: h ? f.endColIdx : I.endColIdx,
          startRowIdx: h ? f.startRowIdx : I.startRowIdx,
          endColIdx: u.value + 1,
          endRowIdx: h ? f.endRowIdx : I.endRowIdx
        }
      };
    case "down":
      return {
        fillHandleArea: {
          startColIdx: h ? f.startColIdx : I.startColIdx,
          startRowIdx: h ? f.endRowIdx : I.endRowIdx,
          endColIdx: h ? f.endColIdx : I.endColIdx,
          endRowIdx: u.value + 1
        }
      };
    case "left":
      return {
        fillHandleArea: {
          startColIdx: u.value,
          startRowIdx: h ? f.startRowIdx : I.startRowIdx,
          endColIdx: h ? f.startColIdx : I.startColIdx,
          endRowIdx: h ? f.endRowIdx : I.endRowIdx
        }
      };
  }
  return e;
}, ai = (e) => {
  const t = zl(e), r = e.getCellByIndexes(e.focusedLocation.rowIndex, e.focusedLocation.colIndex), n = e.selectedArea, i = e.cellsLookup;
  if (e.fillHandleArea.startRowIdx !== -1) {
    let u;
    e.selectedArea.startRowIdx !== -1 ? u = e.selectedArea : u = r ? J(e, r) : z, e.onFillHandle && e.onFillHandle(u, e.fillHandleArea, i) || li(u, e.fillHandleArea, i);
  }
  const l = n.startRowIdx !== -1, d = e.fillHandleArea;
  return Ce(d, z) ? {
    ...e,
    fillHandleArea: z,
    currentBehavior: e.getBehavior("Default")
  } : (t === "bottom" ? l ? d.startRowIdx = e.selectedArea.startRowIdx : d.startRowIdx = d.startRowIdx - (((r == null ? void 0 : r.rowSpan) ?? 1) || 1) : t === "top" ? l ? d.endRowIdx = e.selectedArea.endRowIdx : d.endRowIdx = d.endRowIdx + (((r == null ? void 0 : r.rowSpan) ?? 1) || 1) : t === "right" ? l ? d.startColIdx = e.selectedArea.startColIdx : d.startColIdx = d.startColIdx - (((r == null ? void 0 : r.colSpan) ?? 1) || 1) : t === "left" && (l ? d.endColIdx = e.selectedArea.endColIdx : d.endColIdx = d.endColIdx + (((r == null ? void 0 : r.colSpan) ?? 1) || 1)), {
    ...e,
    selectedArea: d,
    fillHandleArea: z,
    currentBehavior: e.getBehavior("Default")
  });
}, li = (e, t, r) => {
  const n = t.startRowIdx < e.startRowIdx, i = e.endRowIdx - e.startRowIdx, l = e.endColIdx - e.startColIdx;
  for (let d = t.startRowIdx; d < t.endRowIdx; d++)
    for (let u = t.startColIdx; u < t.endColIdx; u++) {
      const x = r.get(`${d} ${u}`);
      if (!x || d === 0)
        continue;
      const f = n ? (e.endRowIdx - d - 1) % i : (d - t.startRowIdx) % i, h = (u - t.startColIdx) % l, I = r.get(
        `${e.startRowIdx + f} ${e.startColIdx + h}`
      ), g = (m) => !!m && Object.keys(m).length > 0;
      if (g(I) && g(x)) {
        const m = I.onStringValueRequested();
        x.onStringValueReceived(m);
      }
    }
};
qt();
let Tr = 0, Ro = 0, mo = 0;
const ki = {
  id: "ResizeColumn",
  handlePointerDown: function(e, t) {
    return di(e, t);
  },
  handlePointerMove: (e, t) => ci(e, t),
  handlePointerUp: function(e, t) {
    return si(e, t);
  },
  handlePointerHold: function(e, t) {
    return t;
  },
  handlePointerHoldTouch: function(e, t) {
    return t;
  },
  handlePointerDownTouch: function(e, t) {
    return di(e, t);
  },
  handlePointerMoveTouch: function(e, t) {
    return ci(e, t);
  },
  handlePointerUpTouch: function(e, t) {
    return si(e, t);
  }
}, di = (e, t) => {
  const n = e.target.parentNode, i = n.offsetWidth;
  return Tr = n.offsetLeft, mo = i, Ro = e.clientX, {
    ...t,
    lineOrientation: "vertical",
    linePosition: n.offsetLeft + n.offsetWidth
  };
}, ci = (e, t) => {
  const r = t.reactGridRef;
  if (!r)
    return t;
  const i = r.getBoundingClientRect().left, l = e.clientX - i, d = t.getCellByIndexes(0, t.resizingColIdx ?? 0), x = (d.colSpan ? Array.from({ length: d.colSpan }, (f, h) => h + d.colIndex) : [d.colIndex]).reduce((f, h) => {
    const I = t.getColumnByIdx(h);
    return f + Nn((I == null ? void 0 : I.minWidth) ?? 0);
  }, 0);
  return {
    ...t,
    linePosition: l > Tr + x ? l : Tr + x
  };
}, si = (e, t) => {
  var g, m;
  const r = e.clientX - Ro;
  if (t.resizingColIdx === void 0)
    return t;
  const n = mo + r, i = t.reactGridRef;
  if (!i)
    return t;
  const l = t.getColumnByIdx(t.resizingColIdx), d = Nn((l == null ? void 0 : l.minWidth) ?? 0), x = i.getBoundingClientRect().left, f = e.clientX - x, h = t.getCellByIndexes(0, t.resizingColIdx), I = h.colSpan ? Array.from({ length: h.colSpan }, (S, p) => p + h.colIndex) : [h.colIndex];
  return f <= Tr + d ? (g = t.onResizeColumn) == null || g.call(t, d, I) : (m = t.onResizeColumn) == null || m.call(t, n, I), Tr = 0, Ro = 0, mo = 0, {
    ...t,
    linePosition: void 0,
    currentBehavior: t.getBehavior("Default"),
    resizingColIdx: void 0
  };
}, Xt = gl(() => ({})), ui = {
  id: "",
  // fields passed by the user
  rows: [],
  columns: [],
  cells: /* @__PURE__ */ new Map(),
  cellsLookup: /* @__PURE__ */ new Map(),
  paneRanges: {
    TopLeft: { startRowIdx: 0, endRowIdx: 0, startColIdx: 0, endColIdx: 0 },
    TopCenter: { startRowIdx: 0, endRowIdx: 0, startColIdx: 0, endColIdx: 0 },
    TopRight: { startRowIdx: 0, endRowIdx: 0, startColIdx: 0, endColIdx: 0 },
    Left: { startRowIdx: 0, endRowIdx: 0, startColIdx: 0, endColIdx: 0 },
    Center: { startRowIdx: 0, endRowIdx: 0, startColIdx: 0, endColIdx: 0 },
    Right: { startRowIdx: 0, endRowIdx: 0, startColIdx: 0, endColIdx: 0 },
    BottomLeft: { startRowIdx: 0, endRowIdx: 0, startColIdx: 0, endColIdx: 0 },
    BottomCenter: { startRowIdx: 0, endRowIdx: 0, startColIdx: 0, endColIdx: 0 },
    BottomRight: { startRowIdx: 0, endRowIdx: 0, startColIdx: 0, endColIdx: 0 }
  },
  behaviors: {
    Default: wo(),
    CellSelection: Hi,
    ColumnReorder: wn,
    RowReorder: _t,
    ResizeColumn: ki,
    FillHandle: Co
  },
  styledRanges: [],
  onFillHandle: void 0,
  onAreaSelected: void 0,
  onCellFocused: void 0,
  onCut: void 0,
  onPaste: void 0,
  moveRightOnEnter: !1,
  // internal state
  rowMeasurements: [],
  colMeasurements: [],
  focusedLocation: { rowIndex: -1, colIndex: -1 },
  changedFocusedLocation: void 0,
  // used from reorder behaviors
  selectedArea: { startRowIdx: -1, endRowIdx: -1, startColIdx: -1, endColIdx: -1 },
  fillHandleArea: { startRowIdx: -1, endRowIdx: -1, startColIdx: -1, endColIdx: -1 },
  reactGridRef: void 0,
  resizingColIdx: void 0,
  lineOrientation: "vertical",
  linePosition: void 0,
  shadowPosition: void 0,
  shadowSize: void 0,
  pointerStartIdx: { rowIndex: -1, colIndex: -1 },
  // used for cell selection behavior
  currentBehavior: wo()
};
function jl(e, t) {
  Xt.setState((r) => r[e] ? r : {
    ...r,
    [e]: Mi()((n, i) => ({
      ...ui,
      ...t,
      id: e,
      behaviors: { ...ui.behaviors, ...t == null ? void 0 : t.behaviors },
      getRowAmount: () => i().rows.length,
      getColumnByIdx: (l) => i().columns[l],
      setExternalData: (l) => n(() => ({ ...l, behaviors: { ...i().behaviors, ...l.behaviors } })),
      setCellsLookup: (l) => n(() => ({ cellsLookup: l })),
      getCellsLookup: () => i().cellsLookup,
      getColumnAmount: () => i().columns.length,
      getColumnCells: (l) => {
        const { cells: d } = i();
        return Array.from(d.values()).flat().filter((u) => Be(u) ? u.originColIndex === l : u.colIndex === l);
      },
      setStyles: (l) => n(() => ({ styles: l })),
      getCellByIndexes: (l, d) => {
        const { cells: u } = i();
        if (l === -1 || d === -1)
          return null;
        const x = u.get(`${l} ${d}`);
        return x ? Be(x) ? u.get(`${x.originRowIndex} ${x.originColIndex}`) : x : null;
      },
      getCellOrSpanMemberByIndexes: (l, d) => {
        const { rows: u, columns: x, cells: f } = i(), h = u[l], I = x[d];
        if (!h || !I)
          return null;
        const g = f.get(`${l} ${d}`);
        return g || null;
      },
      setRowMeasurements: (l) => n(() => ({ rowMeasurements: l })),
      setColMeasurements: (l) => n(() => ({ colMeasurements: l })),
      setPaneRanges: (l) => n(() => ({ paneRanges: l })),
      getPaneRanges: () => {
        const { paneRanges: l } = i();
        return l;
      },
      setFocusedLocation: (l, d) => {
        var u;
        (u = oe(e, l, d)) == null || u.focus(), n(() => ({ focusedLocation: { rowIndex: l, colIndex: d } }));
      },
      getFocusedCell: () => {
        const { focusedLocation: l } = i(), d = i().getCellByIndexes(l.rowIndex, l.colIndex);
        return d ? { ...d, ...l } : null;
      },
      getSelectedArea: () => {
        const { selectedArea: l } = i();
        return l;
      },
      setSelectedArea: (l) => n(() => ({ selectedArea: l })),
      setSelectedColumns: (l, d) => {
        const { setSelectedArea: u } = i();
        u({ startRowIdx: 0, endRowIdx: i().getRowAmount(), startColIdx: l, endColIdx: d });
      },
      setSelectedRows: (l, d) => {
        const { setSelectedArea: u } = i();
        u({ startRowIdx: l, endRowIdx: d, startColIdx: 0, endColIdx: i().getColumnAmount() });
      },
      setFillHandleArea: (l) => n(() => ({ fillHandleArea: l })),
      setCurrentBehavior: (l) => n(() => ({ currentBehavior: l })),
      setResizingColIdx: (l) => n(() => ({ resizingColIdx: l })),
      setLineOrientation: (l) => n(() => ({ lineOrientation: l })),
      setLinePosition: (l) => n(() => ({ linePosition: l })),
      assignReactGridRef: (l) => n(() => ({ reactGridRef: l })),
      getBehavior: (l) => {
        var u;
        const d = (u = i().behaviors) == null ? void 0 : u[l];
        if (!d)
          throw new Error(`Behavior with id "${l}" doesn't exist!`);
        return d;
      },
      getStyledRanges: (l) => {
        const d = i().styledRanges;
        if (l) {
          const u = d.find((x) => {
            JSON.stringify(x.range), JSON.stringify(l);
          });
          return u ? [u] : [];
        } else
          return d || [];
      }
    }))
  });
}
function G(e, t) {
  const r = Xt()[e];
  if ((r == null ? void 0 : r.getState()) === void 0)
    throw new Error(`ReactGridStore with id "${e}" doesn't exist!`);
  return bo(r, t);
}
const Nl = (e, t) => {
  const r = bo(Xt, (i) => i[e]), n = r == null ? void 0 : r.getState();
  if (n)
    return t(n);
}, Gl = [
  ["focuschange", "focusedLocation"],
  ["selectionchange", "selectedArea"]
], Ul = ["focusedLocation", "selectedArea"], Ki = (e, t, r) => {
  const n = e.getState();
  if (r) {
    const i = r(t, n), l = kl(n, i, Ul);
    return Ce(n, i) ? void 0 : (Vl(l), e.setState(i), i);
  }
};
function Wl(e) {
  const t = Gl.find(([r, n]) => n === e);
  if (t) {
    const [r, n] = t;
    return r;
  } else
    return null;
}
function kl(e, t, r) {
  const n = {};
  return r.forEach((i) => {
    const l = e[i], d = t[i];
    d !== void 0 && Kl(l, d) && (n[i] = { after: d, before: l });
  }), n;
}
function Kl(e, t) {
  return JSON.stringify(e) !== JSON.stringify(t);
}
function Vl(e) {
  Object.entries(e).forEach(([t, r]) => {
    const n = Wl(t);
    if (n)
      Wn(n, { [t]: r });
    else
      return;
  });
}
const Yl = (e, t) => {
  const r = e.pointerType !== "mouse";
  let n;
  (e.button === 2 || r) && (n = setTimeout(() => {
    const m = r ? l().currentBehavior.handlePointerHoldTouch : l().currentBehavior.handlePointerHold;
    d(e, m);
  }, 500));
  function l() {
    return t.getState();
  }
  const d = (m, S) => Ki(t, m, S), u = t.getState();
  let x = null;
  const f = (m) => {
    const S = r ? l().currentBehavior.handlePointerMoveTouch : l().currentBehavior.handlePointerMove;
    d(m, S);
    const p = Et(m.clientX, m.clientY);
    p && (x && !zi(p, x) && h(m), x = p);
  }, h = (m) => {
    const S = r ? l().currentBehavior.handlePointerEnterTouch : l().currentBehavior.handlePointerEnter;
    d(m, S);
  }, I = (m) => {
    window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", I), n && clearTimeout(n);
    const S = r ? l().currentBehavior.handlePointerUpTouch : l().currentBehavior.handlePointerUp;
    d(m, S);
  };
  window.addEventListener("pointermove", f), window.addEventListener("pointerup", I);
  const g = r ? u.currentBehavior.handlePointerDownTouch : u.currentBehavior.handlePointerDown;
  d(e, g);
}, Vi = gi(""), ql = ({ id: e, children: t }) => /* @__PURE__ */ N(Vi.Provider, { value: e, children: t }), It = () => Yt.useContext(Vi), mn = () => {
  const e = It(), t = G(e, (n) => n.styles), r = Ao(Ni);
  return ji(r, tl(), t);
}, Xl = () => {
  const e = It(), t = G(e, (d) => d.lineOrientation), r = G(e, (d) => d.linePosition), n = G(e, (d) => d.reactGridRef), i = mn(), l = t === "vertical";
  return /* @__PURE__ */ N(
    "div",
    {
      className: `rg-line ${l ? "rg-line-vertical" : "rg-line-horizontal"}`,
      style: {
        position: "absolute",
        height: l ? n == null ? void 0 : n.clientHeight : i.line.size,
        top: l ? 0 : r,
        left: l ? r : 0,
        width: l ? i.line.size : n == null ? void 0 : n.scrollWidth,
        backgroundColor: i.line.backgroundColor,
        pointerEvents: "none"
      }
    }
  );
}, Jl = () => {
  const e = It(), t = G(e, (u) => u.lineOrientation), r = G(e, (u) => u.shadowPosition), n = G(e, (u) => u.shadowSize), i = G(e, (u) => u.reactGridRef), l = mn(), d = t === "vertical";
  return /* @__PURE__ */ N(
    "div",
    {
      className: `rg-line ${d ? "rg-shadow-vertical" : "rg-shadow-horizontal"}`,
      style: {
        position: "absolute",
        height: d ? i == null ? void 0 : i.clientHeight : n,
        top: d ? 0 : r,
        left: d ? r : 0,
        width: d ? n : i == null ? void 0 : i.scrollWidth,
        backgroundColor: l.shadow.backgroundColor,
        pointerEvents: "none"
      }
    }
  );
}, Zl = ({ reactGridId: e, style: t, children: r }) => {
  const n = Xt()[e], i = G(e, (g) => g.currentBehavior), l = qe(null), d = G(e, (g) => g.assignReactGridRef), u = G(e, (g) => g.styledRanges), [x, f] = Kt(Di({})), h = G(e, (g) => g.linePosition);
  be(() => {
    l.current && d(l.current);
  }, [l]);
  const I = (g, m) => Ki(n, g, m);
  return be(() => {
    const g = ll(n.getState(), u);
    g && f(g);
  }, [u.length]), /* @__PURE__ */ N(Qr, { children: /* @__PURE__ */ Vt(
    "div",
    {
      css: x,
      id: `ReactGrid-${e}`,
      className: "ReactGrid",
      ref: l,
      style: t,
      onPointerDown: (g) => {
        g.preventDefault(), Yl(g, n);
      },
      onFocus: (g) => I(g, i == null ? void 0 : i.handleFocus),
      onKeyDown: (g) => I(g, i == null ? void 0 : i.handleKeyDown),
      onKeyUp: (g) => I(g, i == null ? void 0 : i.handleKeyUp),
      onCompositionStart: (g) => I(g, i == null ? void 0 : i.handleCompositionStart),
      onCompositionUpdate: (g) => I(g, i == null ? void 0 : i.handleCompositionUpdate),
      onCompositionEnd: (g) => I(g, i == null ? void 0 : i.handleCompositionEnd),
      onCut: (g) => I(g, i == null ? void 0 : i.handleCut),
      onCopy: (g) => I(g, i == null ? void 0 : i.handleCopy),
      onPaste: (g) => I(g, i == null ? void 0 : i.handlePaste),
      onContextMenu: (g) => I(g, i == null ? void 0 : i.handleContextMenu),
      children: [
        r,
        h !== void 0 && /* @__PURE__ */ N(Xl, {}),
        go(i.id) && /* @__PURE__ */ N(Jl, {})
      ]
    }
  ) });
}, Yi = (e, t) => {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && typeof t == "function")
    return e.toString() === t.toString();
  if (e === null || t === null || typeof e != "object" || typeof t != "object")
    return !1;
  const r = Object.keys(e), n = Object.keys(t);
  if (r.length !== n.length)
    return !1;
  for (const i of r)
    if (!Yi(e[i], t[i]))
      return !1;
  return !0;
}, qi = gi({
  realRowIndex: -1,
  realColumnIndex: -1,
  isSelected: !1,
  isFocused: !1,
  containerStyle: {}
}), eo = () => {
  const e = pi(qi);
  if (!e)
    throw new Error("CellContext is unavailable! Did you use this hook outside of ReactGrid's PaneGridRenderer?");
  return e;
}, Ql = ta(
  ({
    rowIndex: e,
    colIndex: t,
    realRowIndex: r,
    realColumnIndex: n,
    rowSpan: i,
    colSpan: l,
    getCellOffset: d = () => ({}),
    cell: u,
    isSelected: x,
    isFocused: f
  }) => {
    const { Template: h, props: I } = u;
    return /* @__PURE__ */ N(
      qi.Provider,
      {
        value: {
          realRowIndex: r,
          realColumnIndex: n,
          isSelected: x,
          isFocused: f,
          containerStyle: {
            ...i && {
              gridRowEnd: `span ${i}`
            },
            ...l && {
              gridColumnEnd: `span ${l}`
            },
            ...d == null ? void 0 : d(e, t, i ?? 1, l ?? 1),
            gridRowStart: r + 1,
            gridColumnStart: n + 1
          }
        },
        children: /* @__PURE__ */ N(h, { ...I })
      }
    );
  },
  (e, t) => !t.shouldRenderReorderedCells && Yi(e.cell, t.cell) && e.isSelected === t.isSelected && e.isFocused === t.isFocused && e.getCellOffset === t.getCellOffset
), ed = (e, t) => {
  const {
    startRowIdx: r,
    endRowIdx: n,
    startColIdx: i,
    endColIdx: l
  } = e.areaRange, {
    startRowIdx: d,
    endRowIdx: u,
    startColIdx: x,
    endColIdx: f
  } = t.areaRange;
  return !(r !== d || n !== u || i !== x || l !== f || e.getCellOffset !== t.getCellOffset);
}, co = Yt.memo(
  ({
    areaRange: e,
    parentPaneName: t,
    parentPaneRange: r,
    getCellOffset: n,
    isFocusedCellPartial: i = !1,
    isFillHandlePartial: l = !1,
    border: d,
    style: u,
    className: x
  }) => {
    const f = mn(), h = {}, I = d ?? f.area.border, g = It(), m = Xt()[g].getState(), S = G(g, (M) => M.currentBehavior), p = G(g, (M) => M.setCurrentBehavior), R = G(g, (M) => M.selectedArea), b = G(g, (M) => M.paneRanges), y = G(g, (M) => M.fillHandleArea), _ = G(g, (M) => M.disableFillHandle), A = m.getCellByIndexes(m.focusedLocation.rowIndex, m.focusedLocation.colIndex) ?? void 0, C = A ? J(m, A) : z, E = G(g, (M) => M.focusedLocation);
    if (e.startRowIdx < 0 || e.startColIdx < 0 || e.endRowIdx < 0 || e.endColIdx < 0)
      return null;
    if (e.startRowIdx > e.endRowIdx)
      throw new Error("Invalid range! Start row index is greater than end row index!");
    if (e.startColIdx > e.endColIdx)
      throw new Error("Invalid range! Start column index is greater than end column index!");
    if (e.startColIdx >= r.endColIdx || e.startRowIdx >= r.endRowIdx || e.endColIdx <= r.startColIdx || e.endRowIdx <= r.startRowIdx)
      return null;
    let L = !1;
    e.startRowIdx >= r.startRowIdx && (l ? (R.startRowIdx > C.endRowIdx && !Ce(R, z) && !de(m, A, R) && y.startRowIdx < R.startRowIdx || y.startRowIdx !== C.endRowIdx && y.startRowIdx !== R.endRowIdx) && (L = !0) : L = !0);
    let j = !1;
    e.endColIdx <= r.endColIdx && (l ? (R.startColIdx < C.endColIdx && !Ce(R, z) && !de(m, A, R) && y.endColIdx > R.endColIdx || y.endColIdx !== C.startColIdx && y.endColIdx !== R.startColIdx) && (j = !0) : j = !0);
    let F = !1;
    e.endRowIdx <= r.endRowIdx && (l ? (R.startRowIdx < C.endRowIdx && !Ce(R, z) && !de(m, A, R) && y.endRowIdx > R.endRowIdx || y.endRowIdx !== C.startRowIdx && y.endRowIdx !== R.startRowIdx) && (F = !0) : F = !0);
    let W = !1;
    e.startColIdx >= r.startColIdx && (l ? (R.startColIdx > C.endColIdx && !Ce(R, z) && !de(m, A, R) && y.startColIdx < R.startColIdx || y.startColIdx !== C.endColIdx && y.startColIdx !== R.endColIdx) && (W = !0) : W = !0);
    let Y = "100%", T = "100%";
    const B = {
      gridRowStart: e.startRowIdx < r.startRowIdx ? r.startRowIdx + 1 : e.startRowIdx + 1,
      gridRowEnd: e.endRowIdx > r.endRowIdx ? r.endRowIdx + 1 : e.endRowIdx + 1,
      gridColumnStart: e.startColIdx < r.startColIdx ? r.startColIdx + 1 : e.startColIdx + 1,
      gridColumnEnd: e.endColIdx > r.endColIdx ? r.endColIdx + 1 : e.endColIdx + 1
    };
    (t === "TopLeft" || t === "TopCenter" || t === "TopRight") && (B.position = "sticky", h.top = n == null ? void 0 : n(e.startRowIdx, e.startColIdx, 1, 1).top, F || (T = `calc(100% - (${I.width} - ${f.gap.width}))`)), (t === "TopRight" || t === "Right" || t === "BottomRight") && (B.position = "sticky", h.right = n == null ? void 0 : n(
      e.startRowIdx,
      e.endColIdx - r.startColIdx - 1,
      1,
      1
    ).right, W || (Y = `calc(100% - (${I.width} - ${f.gap.width}))`)), (t === "BottomLeft" || t === "BottomCenter" || t === "BottomRight") && (B.position = "sticky", h.bottom = n == null ? void 0 : n(
      e.endRowIdx - r.startRowIdx - 1,
      e.startColIdx,
      1,
      1
    ).bottom, L || (T = `calc(100% - (${I.width} - ${f.gap.width}))`)), (t === "TopLeft" || t === "Left" || t === "BottomLeft") && (B.position = "sticky", h.left = n == null ? void 0 : n(e.startRowIdx, e.startColIdx, 1, 1).left, j || (Y = `calc(100% - (${I.width} - ${f.gap.width}))`));
    let H = !1;
    if (!_) {
      const M = ["TopLeft", "TopCenter", "TopRight"].includes(t), V = ["Left", "Center", "Right"].includes(t), Q = M && R.endRowIdx > b.TopCenter.endRowIdx || V && R.endRowIdx > b.Center.endRowIdx, Ae = t === "TopLeft" && R.endColIdx > b.TopLeft.endColIdx || t === "TopCenter" && R.endColIdx > b.TopCenter.endColIdx || t === "Left" && R.endColIdx > b.Left.endColIdx || t === "Center" && R.endColIdx > b.Center.endColIdx || t === "BottomLeft" && R.endColIdx > b.BottomLeft.endColIdx || t === "BottomCenter" && R.endColIdx > b.BottomCenter.endColIdx;
      Ce(R, z) ? i && (H = !0) : (i && ue(R, C) || !i && !l) && (Q || Ae || (H = !0));
    }
    return /* @__PURE__ */ N(Qr, { children: /* @__PURE__ */ Vt(
      "div",
      {
        className: `rgPartialArea ${x ?? ""}`,
        style: {
          ...u,
          width: Y,
          height: T,
          boxSizing: "border-box",
          position: "sticky",
          pointerEvents: "none",
          ...h,
          ...B
        },
        children: [
          /* @__PURE__ */ N(
            "div",
            {
              style: {
                position: "absolute",
                top: `-${f.gap.width}`,
                right: `-${f.gap.width}`,
                bottom: `-${f.gap.width}`,
                left: `-${f.gap.width}`,
                ...L && {
                  borderTop: `${I.width} ${I.style} ${I.color}`
                },
                ...j && {
                  borderRight: `${I.width} ${I.style} ${I.color}`
                },
                ...F && {
                  borderBottom: `${I.width} ${I.style} ${I.color}`
                },
                ...W && {
                  borderLeft: `${I.width} ${I.style} ${I.color}`
                }
              }
            }
          ),
          S.id !== Hi.id && H && /* @__PURE__ */ N(
            "div",
            {
              className: "rg-touch-fill-handle",
              style: {
                position: "absolute",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                right: `calc(-${f.gap.width} - 15px)`,
                bottom: `calc(-${f.gap.width} - 15px)`,
                width: 30,
                height: 30,
                pointerEvents: "auto",
                touchAction: "none"
              },
              onPointerDown: (M) => {
                M.pointerType !== "mouse" && p(Co);
              },
              children: /* @__PURE__ */ N(
                "div",
                {
                  className: "rg-fill-handle",
                  style: {
                    width: 6.5,
                    height: 6.5,
                    backgroundColor: l ? I.color : f.focusIndicator.border.color,
                    cursor: "crosshair",
                    boxSizing: "content-box",
                    pointerEvents: "auto",
                    border: "2px solid #fff",
                    borderRadius: "50%"
                  },
                  onPointerDown: () => {
                    var M;
                    (M = oe(g, E.rowIndex, E.colIndex)) == null || M.focus(), p(Co);
                  }
                }
              )
            }
          )
        ]
      }
    ) });
  },
  ed
), td = (e, t) => {
  const {
    startRowIdx: r,
    endRowIdx: n,
    startColIdx: i,
    endColIdx: l
  } = e.range, {
    startRowIdx: d,
    endRowIdx: u,
    startColIdx: x,
    endColIdx: f
  } = t.range;
  return !(r !== d || n !== u || i !== x || l !== f || e.getCellOffset !== t.getCellOffset);
}, nd = Yt.memo(
  ({ range: e, getCellOffset: t = () => ({}), stickyOffsets: r }) => {
    const { startRowIdx: n, endRowIdx: i, startColIdx: l, endColIdx: d } = e, u = It(), x = Xt()[u].getState(), f = G(u, (y) => y.rows).slice(n, i), h = G(u, (y) => y.columns).slice(l, d), I = G(u, (y) => y.cells), g = G(u, (y) => y.focusedLocation), m = G(u, (y) => y.selectedArea), S = G(u, (y) => y.currentBehavior), p = qe(S.id), R = qe(m);
    be(() => () => {
      p.current = S.id, R.current = m;
    }, [S.id, m]);
    const b = na(t, [r]);
    return f.map((y, _) => h.map((A, C) => {
      const E = I.get(`${n + _} ${l + C}`);
      if (!E || Be(E))
        return null;
      const L = n + _, j = l + C;
      let F = !1;
      if ((p.current === _t.id || p.current === wn.id) && S.id === wo().id) {
        const T = R.current, B = m;
        F = de(x, E, {
          startRowIdx: Math.min(T.startRowIdx, B.startRowIdx),
          endRowIdx: Math.max(T.endRowIdx, B.endRowIdx),
          startColIdx: Math.min(T.startColIdx, B.startColIdx),
          endColIdx: Math.max(T.endColIdx, B.endColIdx)
        });
      }
      const W = de(x, E, m), Y = g.rowIndex === L && g.colIndex === j;
      return /* @__PURE__ */ N(
        Ql,
        {
          rowIndex: _,
          colIndex: C,
          cell: E,
          rowSpan: E.rowSpan,
          colSpan: E.colSpan,
          realRowIndex: L,
          realColumnIndex: j,
          getCellOffset: b,
          shouldRenderReorderedCells: F,
          isSelected: W,
          isFocused: Y
        },
        `${L}-${j}`
      );
    }));
  },
  td
), rd = (e, t, r) => {
  let n = {
    position: "sticky",
    gridRowStart: t.startRowIdx + 1,
    gridRowEnd: t.endRowIdx + 1,
    gridColumnStart: t.startColIdx + 1,
    gridColumnEnd: t.endColIdx + 1,
    backgroundColor: r.color
  };
  return (e === "TopLeft" || e === "TopCenter" || e === "TopRight") && (n = {
    ...n,
    top: 0,
    height: `calc(100% + 2*${r.width})`,
    marginTop: `-${r.width}`
  }), (e === "TopRight" || e === "Right" || e === "BottomRight") && (n = {
    ...n,
    right: 0,
    width: `calc(100% + 2*${r.width})`,
    marginLeft: `-${r.width}`
  }), (e === "BottomLeft" || e === "BottomCenter" || e === "BottomRight") && (n = {
    ...n,
    bottom: 0,
    height: `calc(100% + 2*${r.width})`,
    marginTop: `-${r.width}`
  }), (e === "TopLeft" || e === "Left" || e === "BottomLeft") && (n = {
    ...n,
    left: 0,
    width: `calc(100% + 2*${r.width})`,
    marginLeft: `-${r.width}`
  }), n;
}, At = ({
  paneName: e,
  style: t,
  gridContentRange: r,
  getCellOffset: n,
  stickyOffsets: i,
  shouldRender: l = !0
}) => {
  const d = mn(), u = It(), x = G(u, (m) => m.getFocusedCell()), f = x ? {
    startRowIdx: x.rowIndex,
    endRowIdx: x.rowIndex + (x.rowSpan ?? 1),
    startColIdx: x.colIndex,
    endColIdx: x.colIndex + (x.colSpan ?? 1)
  } : z, h = G(u, (m) => m.selectedArea), I = G(u, (m) => m.fillHandleArea), g = !Ce(I, z);
  return l ? /* @__PURE__ */ Vt("div", { className: `rgPane rgPane-${e}`, style: { display: "contents", ...t }, children: [
    e !== "Center" && /* @__PURE__ */ N(
      "div",
      {
        className: `rgPaneBackground rgPaneBackground-${e}`,
        style: rd(e, r, d.gap)
      }
    ),
    /* @__PURE__ */ N(nd, { range: r, getCellOffset: n, stickyOffsets: i }),
    g && /* @__PURE__ */ N(
      co,
      {
        areaRange: I,
        parentPaneRange: r,
        parentPaneName: e,
        getCellOffset: n,
        isFillHandlePartial: !0,
        border: d.fillHandle.border,
        style: { background: d.focusIndicator.background },
        className: "rgFillHandleIndicator"
      }
    ),
    h && !ue(f, h) && /* @__PURE__ */ N(
      co,
      {
        areaRange: {
          startRowIdx: h.startRowIdx,
          endRowIdx: h.endRowIdx,
          startColIdx: h.startColIdx,
          endColIdx: h.endColIdx
        },
        parentPaneRange: r,
        parentPaneName: e,
        getCellOffset: n,
        border: d.selectionIndicator.border,
        style: { background: d.selectionIndicator.background },
        className: "rgSelectionIndicator"
      }
    ),
    x && /* @__PURE__ */ N(
      co,
      {
        areaRange: f,
        parentPaneRange: r,
        parentPaneName: e,
        getCellOffset: n,
        isFocusedCellPartial: !0,
        border: d.focusIndicator.border,
        style: { background: d.focusIndicator.background },
        className: "rgFocusIndicator"
      }
    )
  ] }) : null;
}, fi = (e, t, r = "forward") => {
  if (!e.length)
    return [];
  const n = e[0].offsetTop, i = [n];
  if (r === "forward")
    for (let l = 1; l < t; l++)
      i.push(e[l].offsetTop);
  else {
    const l = e.length - 1;
    for (let d = l - 1; d >= e.length - t; d--) {
      const u = i[l - d - 1] + e[d + 1].height + n;
      i.push(u + n);
    }
  }
  return i;
}, xi = (e, t, r = "forward") => {
  if (!e.length)
    return [];
  const n = e[0].offsetLeft, i = [n];
  if (r === "forward")
    for (let l = 1; l < t; l++)
      i.push(e[l].offsetLeft);
  else {
    const l = e.length - 1;
    for (let d = l - 1; d >= e.length - t; d--) {
      const u = i[l - d - 1] + e[d + 1].width + n;
      i.push(u);
    }
  }
  return i;
}, od = (e, t, r) => {
  let n = {
    position: "sticky",
    gridRowStart: t.startRowIdx + 1,
    gridRowEnd: t.endRowIdx + 1,
    gridColumnStart: t.startColIdx + 1,
    gridColumnEnd: t.endColIdx + 1
  };
  return e === "Top" && (n = {
    ...n,
    top: 0,
    height: `calc(100% + 2*${r.width})`,
    marginTop: `-${r.width}`
  }), e === "Right" && (n = {
    ...n,
    right: 0,
    width: `calc(100% + 2*${r.width})`,
    marginLeft: `-${r.width}`
  }), e === "Bottom" && (n = {
    ...n,
    bottom: 0,
    height: `calc(100% + 2*${r.width})`,
    marginTop: `-${r.width}`
  }), e === "Left" && (n = {
    ...n,
    left: 0,
    width: `calc(100% + 2*${r.width})`,
    marginLeft: `-${r.width}`
  }), n;
}, Fr = ({
  paneShadowName: e,
  style: t,
  gridContentRange: r,
  shouldRender: n = !0
}) => {
  const i = mn();
  if (!n)
    return null;
  let l;
  return e === "Left" ? l = i.paneContainer.left.boxShadow : e === "Right" ? l = i.paneContainer.right.boxShadow : e === "Top" ? l = i.paneContainer.top.boxShadow : e === "Bottom" && (l = i.paneContainer.bottom.boxShadow), /* @__PURE__ */ N("div", { className: `rgPaneShadow rgPaneShadow-${e}`, style: { ...t, display: "contents" }, children: /* @__PURE__ */ N(
    "div",
    {
      className: `rgPaneShadowOverlay rgPaneShadowOverlay-${e}`,
      style: {
        ...od(e, r, i.gap),
        boxShadow: l
      }
    }
  ) });
}, id = ({
  stickyTopRows: e,
  stickyBottomRows: t,
  stickyLeftColumns: r,
  stickyRightColumns: n
}) => {
  const i = It(), l = Xt()[i].getState(), d = G(i, (T) => T.rows), u = G(i, (T) => T.columns), x = G(i, (T) => T.cells), f = mn(), h = G(i, (T) => T.focusedLocation), I = G(i, (T) => T.setPaneRanges), g = G(i, (T) => T.setRowMeasurements), m = G(i, (T) => T.setColMeasurements), S = G(i, (T) => T.onCellFocused), p = d.length, R = u.length, b = ra(
    () => ({
      TopLeft: {
        startRowIdx: 0,
        endRowIdx: e,
        startColIdx: 0,
        endColIdx: r
      },
      TopCenter: {
        startRowIdx: 0,
        endRowIdx: e,
        startColIdx: r,
        endColIdx: R - n
      },
      TopRight: {
        startRowIdx: 0,
        endRowIdx: e,
        startColIdx: R - n,
        endColIdx: R
      },
      Left: {
        startRowIdx: e,
        endRowIdx: p - t,
        startColIdx: 0,
        endColIdx: r
      },
      Center: {
        startRowIdx: e,
        endRowIdx: p - t,
        startColIdx: r,
        endColIdx: R - n
      },
      Right: {
        startRowIdx: e,
        endRowIdx: p - t,
        startColIdx: R - n,
        endColIdx: R
      },
      BottomLeft: {
        startRowIdx: p - t,
        endRowIdx: p,
        startColIdx: 0,
        endColIdx: r
      },
      BottomCenter: {
        startRowIdx: p - t,
        endRowIdx: p,
        startColIdx: r,
        endColIdx: R - n
      },
      BottomRight: {
        startRowIdx: p - t,
        endRowIdx: p,
        startColIdx: R - n,
        endColIdx: R
      }
    }),
    [e, r, n, p, R, t]
  );
  be(() => {
    S == null || S(h);
  }, [h]), be(() => {
    x == null || x.forEach((T) => {
      const B = J(l, T);
      Be(T) || (B.startRowIdx < b.TopCenter.endRowIdx && B.endRowIdx > b.TopCenter.endRowIdx, B.endRowIdx > b.BottomCenter.startRowIdx && B.startRowIdx < b.BottomCenter.startRowIdx, B.startColIdx < b.Left.endColIdx && B.endColIdx > b.Left.endColIdx, B.endColIdx > b.Right.startColIdx && B.startColIdx < b.Right.startColIdx);
    }), I(b);
  }, [b]);
  const [y, _] = Kt({
    topRows: [],
    bottomRows: [],
    leftColumns: [],
    rightColumns: []
  }), A = qe(null), C = qe(
    new ResizeObserver(() => {
      const T = E(), B = L();
      g(T), m(B), _(() => ({
        topRows: fi(T, e, "forward"),
        bottomRows: fi(T, t, "backward"),
        leftColumns: xi(B, r, "forward"),
        rightColumns: xi(B, n, "backward")
      }));
    })
  );
  be(() => {
    if (!A.current)
      return;
    const T = C.current;
    return T.observe(A.current), () => T.disconnect();
  }, []);
  const E = () => {
    if (p === 0 || !A.current)
      return [];
    const T = parseFloat(window.getComputedStyle(A.current).gap ?? "0"), B = [];
    let H = 0, M = 0;
    do {
      const V = l.getCellByIndexes(H, M);
      if (!V) {
        M++;
        continue;
      }
      const Q = A.current.getElementsByClassName(
        `rgRowIdx-${V.rowIndex} rgColIdx-${V.colIndex}`
      )[0];
      if (Q) {
        const Ae = Q.getBoundingClientRect().height, Xe = H === 0 ? T : B[H - 1].offsetTop + B[H - 1].height + T;
        B.push({ height: Ae, offsetTop: Xe }), M = 0, H++, C.current.observe(Q);
        continue;
      }
      M++;
    } while (H < p && M < R);
    return B;
  }, L = () => {
    if (R === 0 || !A.current)
      return [];
    const T = parseFloat(window.getComputedStyle(A.current).gap ?? "0"), B = [];
    let H = 0, M = 0;
    do {
      const V = l.getCellByIndexes(M, H);
      if (!V) {
        M++;
        continue;
      }
      const Q = A.current.getElementsByClassName(
        `rgColIdx-${V.colIndex} rgRowIdx-${V.rowIndex}`
      )[0];
      if (Q) {
        const Ae = Q.getBoundingClientRect().width, Xe = H === 0 ? T : B[H - 1].offsetLeft + B[H - 1].width + T;
        B.push({ width: Ae, offsetLeft: Xe }), M = 0, H++, C.current.observe(Q);
        continue;
      }
      M++;
    } while (H < R && M < p);
    return B;
  }, j = f.paneContainer.top.background, F = f.paneContainer.bottom.background, W = f.paneContainer.left.background, Y = f.paneContainer.right.background;
  return /* @__PURE__ */ N(
    "div",
    {
      css: {
        display: "flex",
        userSelect: "none",
        ".rgCellContainer": {
          paddingTop: f.cellContainer.padding.top,
          paddingLeft: f.cellContainer.padding.left,
          paddingBottom: f.cellContainer.padding.bottom,
          paddingRight: f.cellContainer.padding.right,
          backgroundColor: f.cellContainer.background
        }
      },
      children: /* @__PURE__ */ Vt(
        "div",
        {
          className: "rgGridContent",
          style: {
            display: "grid",
            gridTemplateColumns: u.map(({ width: T, minWidth: B }) => {
              const H = Nn(T), M = Nn(B ?? 0);
              return H < M ? `${M}px` : `${H}px`;
            }).join(" "),
            gridTemplateRows: d.map(({ height: T }) => typeof T == "number" ? `${T}px` : T).join(" "),
            gap: f.gap.width,
            backgroundColor: f.gap.color,
            padding: f.gap.width
          },
          ref: A,
          children: [
            /* @__PURE__ */ N(At, { paneName: "Center", gridContentRange: b.Center }),
            /* @__PURE__ */ N(
              Fr,
              {
                paneShadowName: "Bottom",
                gridContentRange: { ...b.BottomCenter, startColIdx: 0, endColIdx: R },
                shouldRender: t > 0 && !!f.paneContainer.bottom.boxShadow
              }
            ),
            /* @__PURE__ */ N(
              At,
              {
                paneName: "BottomCenter",
                gridContentRange: b.BottomCenter,
                stickyOffsets: y,
                getCellOffset: (T, B, H) => ({
                  position: "sticky",
                  ...F && { backgroundColor: F },
                  bottom: y.bottomRows.at(-T - H)
                }),
                shouldRender: t > 0
              }
            ),
            /* @__PURE__ */ N(
              Fr,
              {
                paneShadowName: "Top",
                gridContentRange: { ...b.TopCenter, startColIdx: 0, endColIdx: R },
                shouldRender: e > 0 && !!f.paneContainer.top.boxShadow
              }
            ),
            /* @__PURE__ */ N(
              At,
              {
                paneName: "TopCenter",
                gridContentRange: b.TopCenter,
                stickyOffsets: y,
                getCellOffset: (T) => ({
                  position: "sticky",
                  ...j && { backgroundColor: j },
                  top: y.topRows[T]
                }),
                shouldRender: e > 0
              }
            ),
            /* @__PURE__ */ N(
              Fr,
              {
                paneShadowName: "Right",
                gridContentRange: { ...b.Right, startRowIdx: 0, endRowIdx: p },
                shouldRender: n > 0 && !!f.paneContainer.right.boxShadow
              }
            ),
            /* @__PURE__ */ N(
              At,
              {
                paneName: "Right",
                gridContentRange: b.Right,
                stickyOffsets: y,
                getCellOffset: (T, B, H, M) => ({
                  position: "sticky",
                  ...Y && { backgroundColor: Y },
                  right: y.rightColumns.at(-B - M)
                }),
                shouldRender: n > 0
              }
            ),
            /* @__PURE__ */ N(
              Fr,
              {
                paneShadowName: "Left",
                gridContentRange: { ...b.Left, startRowIdx: 0, endRowIdx: p },
                shouldRender: r > 0 && !!f.paneContainer.left.boxShadow
              }
            ),
            /* @__PURE__ */ N(
              At,
              {
                paneName: "Left",
                gridContentRange: b.Left,
                stickyOffsets: y,
                getCellOffset: (T, B) => ({
                  position: "sticky",
                  ...W && { backgroundColor: W },
                  left: y.leftColumns[B]
                }),
                shouldRender: r > 0
              }
            ),
            /* @__PURE__ */ N(
              At,
              {
                paneName: "BottomRight",
                gridContentRange: b.BottomRight,
                stickyOffsets: y,
                getCellOffset: (T, B, H, M) => ({
                  position: "sticky",
                  ...F && { backgroundColor: F },
                  bottom: y.bottomRows.at(-T - H),
                  right: y.rightColumns.at(-B - M)
                }),
                shouldRender: t > 0 && n > 0
              }
            ),
            /* @__PURE__ */ N(
              At,
              {
                paneName: "BottomLeft",
                gridContentRange: b.BottomLeft,
                stickyOffsets: y,
                getCellOffset: (T, B, H) => ({
                  position: "sticky",
                  ...F && { backgroundColor: F },
                  bottom: y.bottomRows.at(-T - H),
                  left: y.leftColumns[B]
                }),
                shouldRender: t > 0 && r > 0
              }
            ),
            /* @__PURE__ */ N(
              At,
              {
                paneName: "TopRight",
                gridContentRange: b.TopRight,
                stickyOffsets: y,
                getCellOffset: (T, B, H, M) => ({
                  position: "sticky",
                  ...j && { backgroundColor: j },
                  top: y.topRows[T],
                  right: y.rightColumns.at(-B - M)
                }),
                shouldRender: e > 0 && n > 0
              }
            ),
            /* @__PURE__ */ N(
              At,
              {
                paneName: "TopLeft",
                gridContentRange: b.TopLeft,
                stickyOffsets: y,
                getCellOffset: (T, B) => ({
                  position: "sticky",
                  ...j && { backgroundColor: j },
                  top: y.topRows[T],
                  left: y.leftColumns[B]
                }),
                shouldRender: e > 0 && r > 0
              }
            )
          ]
        }
      )
    }
  );
}, ad = ({ rowIdx: e, colIdx: t }) => {
  const r = It(), n = G(r, (i) => i.changedFocusedLocation);
  return be(() => {
    var i;
    n && ((i = oe(r, n.rowIndex, n.colIndex)) == null || i.focus());
  }, [n]), /* @__PURE__ */ N("div", { style: { position: "absolute", bottom: 0, right: "50%" }, children: /* @__PURE__ */ N(
    "input",
    {
      onKeyDown: (i) => {
        i.key === "Tab" && i.preventDefault();
      },
      className: `rgHiddenFocusTarget rgFocusRowIdx-${e} rgFocusColIdx-${t}`,
      style: { width: 1, height: 1, opacity: 0, cursor: "default" },
      inputMode: "none"
    }
  ) });
}, ld = () => {
  const e = mn(), t = It(), r = eo(), n = G(t, (I) => I.resizingColIdx), i = G(t, (I) => I.columns), l = G(t, (I) => I.shadowSize), d = G(t, (I) => I.onResizeColumn), u = G(t, (I) => I.setCurrentBehavior), x = G(t, (I) => I.setResizingColIdx), f = i[r.realColumnIndex];
  return n === void 0 && d && (f == null ? void 0 : f.resizable) && !l && /* @__PURE__ */ N(
    "div",
    {
      className: "rg-resize-column",
      onPointerDown: () => {
        x(r.realColumnIndex), u(ki);
      },
      css: {
        cursor: "col-resize",
        ...e.resizeColumn.default,
        "&:hover": {
          ...e.resizeColumn.hover
        }
      }
    }
  );
}, To = ({
  children: e,
  onStringValueRequested: t,
  onStringValueReceived: r,
  ...n
}) => {
  const { className: i, style: l } = n, d = eo(), u = It(), x = G(u, (g) => g.enableColumnSelectionOnFirstRow), f = G(u, (g) => g.enableRowSelectionOnFirstColumn), h = d.isFocused || d.realRowIndex === 0 && x || // if column selection is enabled on first row
  d.realColumnIndex === 0 && f;
  return G(u, (g) => g.cellsLookup).set(`${d.realRowIndex} ${d.realColumnIndex}`, {
    rowIndex: d.realRowIndex,
    colIndex: d.realColumnIndex,
    onStringValueRequested: t,
    onStringValueReceived: r
  }), /* @__PURE__ */ Vt(
    "div",
    {
      ...n,
      className: `rgCellContainer rgRowIdx-${d.realRowIndex} rgColIdx-${d.realColumnIndex} ${i ?? ""}`,
      style: {
        minHeight: 0,
        padding: ".2rem",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        outline: "none",
        overflow: "hidden",
        touchAction: h ? "none" : "auto",
        ...l,
        ...d.containerStyle,
        ...(l == null ? void 0 : l.backgroundColor) && { backgroundColor: l.backgroundColor }
      },
      children: [
        d.realRowIndex === 0 && /* @__PURE__ */ N(ld, {}),
        e,
        /* @__PURE__ */ N(ad, { colIdx: d.realColumnIndex, rowIdx: d.realRowIndex })
      ]
    }
  );
}, dd = ({ value: e, style: t }) => /* @__PURE__ */ N(To, { onStringValueRequested: () => (e == null ? void 0 : e.toString()) || "", onStringValueReceived: () => {
}, style: t, children: e }), cd = (e, t, r) => {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  r({ setCell: (x, f, h, I, { ...g }) => {
    if (x === -1)
      throw new Error(`Row with id "${x}" isn't defined in rows array`);
    if (f === -1)
      throw new Error(`Column with id "${f}" isn't defined in columns array`);
    if (n.has(`${x} ${f}`)) {
      process.env.NODE_ENV;
      return;
    }
    const m = {
      rowIndex: x,
      colIndex: f,
      Template: h,
      props: I,
      ...Object.fromEntries(Object.entries(g).filter(([R, b]) => b !== void 0))
    }, S = g.rowSpan ?? 1, p = g.colSpan ?? 1;
    for (let R = 0; R < S; R++) {
      const b = x + R;
      for (let y = 0; y < p; y++) {
        const _ = f + y;
        if (R === 0 && y === 0)
          continue;
        const A = {
          originRowIndex: x,
          originColIndex: f
        };
        i.set(`${b} ${_}`, {}), n.set(`${b} ${_}`, A);
      }
    }
    i.set(`${x} ${f}`, {}), n.set(`${x} ${f}`, m);
  } });
  const d = Math.max(...Array.from(n.values()).map((x) => x.rowIndex ?? -1)), u = Math.max(...Array.from(n.values()).map((x) => x.colIndex ?? -1));
  for (let x = 0; x <= d; x++)
    for (let f = 0; f <= u; f++) {
      const h = `${x} ${f}`;
      n.has(h) || n.set(h, {
        rowIndex: x,
        colIndex: f,
        Template: dd,
        props: {
          value: ""
        }
      });
    }
  return {
    cellsLookup: i,
    cells: n,
    rows: sd(d, e),
    columns: ud(u, t)
  };
}, sd = (e, t) => {
  const r = /* @__PURE__ */ new Map();
  return t && t.forEach((n) => {
    r.set(n.rowIndex, n);
  }), Array.from({ length: e + 1 }).map((n, i) => {
    const l = r.get(i);
    return {
      rowIndex: i,
      height: (l == null ? void 0 : l.height) ?? 25,
      reorderable: (l == null ? void 0 : l.reorderable) ?? !0
    };
  });
}, ud = (e, t) => {
  const r = /* @__PURE__ */ new Map();
  return t && t.forEach((n) => {
    r.set(n.colIndex, n);
  }), Array.from({ length: e + 1 }).map((n, i) => {
    const l = r.get(i);
    return {
      colIndex: i,
      resizable: (l == null ? void 0 : l.resizable) ?? !0,
      reorderable: (l == null ? void 0 : l.reorderable) ?? !0,
      width: (l == null ? void 0 : l.width) ?? 150,
      minWidth: (l == null ? void 0 : l.minWidth) ?? 150
    };
  });
};
function fd(e, t) {
  const r = qe(), n = qe();
  return Ce(r.current, t) || (r.current = Ao(t), n.current = e()), n.current;
}
const xd = (e, t, r) => {
  be(() => {
    var n;
    if (e && t.initialFocusLocation) {
      const { rowIndex: i, colIndex: l } = t.initialFocusLocation;
      if (!e.getCellByIndexes(i, l))
        return;
      e.getCellOrSpanMemberByIndexes(i, l), (n = oe(e.id, i, l)) == null || n.focus();
    }
  }, []);
}, Id = (e, t, r) => {
  be(() => {
    if (!(!e || !t.initialSelectedRange)) {
      t.initialFocusLocation && r && e.getCellByIndexes(
        t.initialFocusLocation.rowIndex,
        t.initialFocusLocation.colIndex
      );
      const n = $i(e, t.initialSelectedRange);
      e.setSelectedArea(n);
    }
  }, []);
};
var Re = [];
for (var so = 0; so < 256; ++so)
  Re.push((so + 256).toString(16).slice(1));
function hd(e, t = 0) {
  return (Re[e[t + 0]] + Re[e[t + 1]] + Re[e[t + 2]] + Re[e[t + 3]] + "-" + Re[e[t + 4]] + Re[e[t + 5]] + "-" + Re[e[t + 6]] + Re[e[t + 7]] + "-" + Re[e[t + 8]] + Re[e[t + 9]] + "-" + Re[e[t + 10]] + Re[e[t + 11]] + Re[e[t + 12]] + Re[e[t + 13]] + Re[e[t + 14]] + Re[e[t + 15]]).toLowerCase();
}
var Hr, pd = new Uint8Array(16);
function gd() {
  if (!Hr && (Hr = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !Hr))
    throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
  return Hr(pd);
}
var wd = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto);
const Ii = {
  randomUUID: wd
};
function Cd(e, t, r) {
  if (Ii.randomUUID && !t && !e)
    return Ii.randomUUID();
  e = e || {};
  var n = e.random || (e.rng || gd)();
  if (n[6] = n[6] & 15 | 64, n[8] = n[8] & 63 | 128, t) {
    r = r || 0;
    for (var i = 0; i < 16; ++i)
      t[r + i] = n[i];
    return t;
  }
  return hd(n);
}
const Rd = (e, t, r) => {
  be(() => {
    e == null || e.setExternalData({ ...r });
  }, [r]), be(() => {
    e && !Ce(t.rows, e.rows) && e.setExternalData({ rows: t.rows });
  }, [t.rows]), be(() => {
    e && !Ce(t.columns, e.columns) && e.setExternalData({ columns: t.columns });
  }, [t.columns]), be(() => {
    e && !Ce(t.cells, e.cells) && e.setExternalData({ cells: t.cells });
  }, [t.cells]);
}, hi = qt(), vd = ({
  id: e,
  stickyTopRows: t,
  stickyBottomRows: r,
  stickyLeftColumns: n,
  stickyRightColumns: i,
  rows: l,
  columns: d,
  cells: u,
  ...x
}) => {
  var p;
  const f = qe(e ?? `rg-${Cd()}`), h = fd(() => cd(l, d, ({ setCell: R }) => {
    u.forEach((b) => {
      if (b === null)
        return;
      const { Template: y, rowIndex: _, colIndex: A, props: C, ...E } = b;
      R(_, A, y, C, E);
    });
  }), [l, d, u]);
  be(() => {
    jl(f.current, {
      ...x,
      ...h
    });
  });
  const I = Xt()[f.current];
  let g;
  I && (g = I.getState()), Rd(g, h, x), Id(g, x, hi), xd(g, x);
  const [m, S] = Kt(!1);
  return hi && !m && h.rows.length * h.columns.length > 25e3 ? /* @__PURE__ */ Vt(Qr, { children: [
    /* @__PURE__ */ N("h1", { children: "You're about to render a huge grid!" }),
    /* @__PURE__ */ N("p", { children: "The grid you provided exceeds 25 000 cells. You might experience performance problems. This message is displayed only in development environment." }),
    /* @__PURE__ */ N("p", { children: "Are you sure you want to render it all?" }),
    /* @__PURE__ */ N("button", { onClick: () => S(!0), children: "I understand, proceed anyway." })
  ] }) : g ? /* @__PURE__ */ N(ql, { id: f.current, children: /* @__PURE__ */ N(ol, { children: /* @__PURE__ */ N(Zl, { reactGridId: f.current, style: { position: "relative", ...(p = x.styles) == null ? void 0 : p.gridWrapper }, children: /* @__PURE__ */ N(
    id,
    {
      stickyTopRows: t ?? 0,
      stickyBottomRows: r ?? 0,
      stickyLeftColumns: n ?? 0,
      stickyRightColumns: i ?? 0
    }
  ) }) }) }) : null;
}, Xi = (e, t) => {
  const [r, n] = Kt(0);
  return { handleDoubleTouch: () => {
    if (!e.isFocused)
      return;
    const l = (/* @__PURE__ */ new Date()).getTime(), d = l - r;
    d < 300 && d > 0 && t(!0), n(l);
  } };
}, md = (e, t = []) => {
  const n = [...[
    "Shift",
    "Alt",
    // Modifiers
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    // Arrow keys
    " ",
    // Space key
    "Tab",
    "PageDown",
    "PageUp",
    "Home",
    "End",
    "Insert",
    "Delete",
    "Backspace",
    "Escape",
    "CapsLock",
    "Enter",
    // Other keys
    "F1",
    "F2",
    "F3",
    "F4",
    "F5",
    "F6",
    "F7",
    "F8",
    "F9",
    "F10",
    "F11",
    "F12"
    // Function keys
  ], ...t], i = e.ctrlKey || e.metaKey;
  return !(n.includes(e.key) || n.some((d) => e[d]) || i);
}, bd = ({ text: e, onTextChanged: t, style: r }) => {
  const n = eo(), i = qe(null), [l, d] = Kt(!1), [u, x] = Kt(e || ""), f = qe(!1), { handleDoubleTouch: h } = Xi(n, d);
  return be(() => {
    x(e);
  }, [e]), /* @__PURE__ */ N(
    To,
    {
      onStringValueRequested: () => e,
      onStringValueReceived: (I) => t == null ? void 0 : t(I),
      onTouchEnd: h,
      style: r,
      onDoubleClick: () => {
        n.isFocused && (x(e || ""), d(!0));
      },
      onKeyDown: (I) => {
        !l && md(I, []) ? (I.stopPropagation(), x(""), d(!0)) : !l && !n.isSelected && (I.key === "Enter" || I.key === "F2") && (I.stopPropagation(), x(e || ""), d(!0));
      },
      children: l ? /* @__PURE__ */ N(
        "input",
        {
          className: "rg-input",
          value: u,
          onChange: (I) => x(I.currentTarget.value),
          onBlur: (I) => {
            f.current || t == null || t(I.currentTarget.value), d(!1), f.current && (f.current = !1);
          },
          onCut: (I) => I.stopPropagation(),
          onCopy: (I) => I.stopPropagation(),
          onPaste: (I) => I.stopPropagation(),
          onPointerDown: (I) => I.stopPropagation(),
          onKeyDown: (I) => {
            ["Escape", "Enter", "Tab"].includes(I.key) || I.stopPropagation(), I.key === "Escape" ? (f.current = !0, d(!1)) : I.key === "Enter" && d(!1);
          },
          autoFocus: !0,
          ref: i
        }
      ) : e
    }
  );
}, Ad = ({
  value: e,
  style: t,
  onValueChanged: r,
  validator: n,
  errorMessage: i,
  hideZero: l,
  allowSeparators: d = !0,
  format: u
}) => {
  const x = e == null ? void 0 : e.toString(), f = eo(), h = qe(null), [I, g] = Kt(!1), [m, S] = Kt(x || "0"), p = qe(!1), { handleDoubleTouch: R } = Xi(f, g), b = n ? n(Number(e)) : !0, y = () => Number.isNaN(Number(e)) || l && e === 0 ? "" : u ? u.format(e) : !b && i ? i : x;
  be(() => {
    S(x);
  }, [e]);
  const _ = "0123456789", A = [".", ","];
  return /* @__PURE__ */ N(
    To,
    {
      onTouchEnd: R,
      onStringValueRequested: () => x,
      onStringValueReceived: (C) => {
        const E = C === "" ? NaN : Number(C);
        r == null || r(E);
      },
      style: t,
      onDoubleClick: () => {
        f.isFocused && (S(x || "0"), g(!0));
      },
      onKeyDown: (C) => {
        !I && _.includes(C.key) || d && A.includes(C.key) ? (S(""), g(!0)) : !I && !f.isSelected && (C.key === "Enter" || C.key === "F2") && (C.stopPropagation(), S(x || "0"), g(!0));
      },
      children: I ? /* @__PURE__ */ N(
        "input",
        {
          className: "rg-input",
          value: m,
          onChange: (C) => {
            let E = C.currentTarget.value.replace(d ? /[^0-9,.]/g : /[^0-9]/g, "");
            A.includes(E) && (E = "0" + E), S(E);
          },
          onPointerDown: (C) => C.stopPropagation(),
          onBlur: (C) => {
            if (!p.current) {
              const E = C.currentTarget.value.replace(/,/g, ".");
              r == null || r(Number(E));
            }
            g(!1), p.current && (p.current = !1);
          },
          onCut: (C) => C.stopPropagation(),
          onCopy: (C) => C.stopPropagation(),
          onPaste: (C) => C.stopPropagation(),
          onKeyDown: (C) => {
            ["Escape", "Enter", "Tab"].includes(C.key) || C.stopPropagation(), C.key === "Escape" ? (p.current = !0, g(!1)) : C.key === "Enter" && g(!1);
          },
          autoFocus: !0,
          ref: h
        }
      ) : y()
    }
  );
};
qt();
function _d(e) {
  return Nl(e, (t) => ({
    // Setters
    /**
     * Set the selected area in the ReactGrid.
     * @param range - The range to be selected.
     */
    setSelectedArea: (r) => t.setSelectedArea(r),
    /**
     * Set the focused cell in the ReactGrid.
     * @param location - The id-based location of the cell to be focused.
     */
    setFocusedCell: ({ rowIndex: r, colIndex: n }) => (t.getCellByIndexes(r, n), t.setFocusedLocation(r, n)),
    /**
     * Set the selected columns in the ReactGrid.
     * @param startColId
     * @param endColId
     */
    setSelectedColumns: (r, n) => t.setSelectedColumns(r, n),
    /**
     * Set selected rows in the ReactGrid.
     * @param startRowId
     * @param endRowId
     */
    setSelectedRows: (r, n) => t.setSelectedRows(r, n),
    // Getters
    /**
     * Get the currently focused cell in the ReactGrid.
     * @returns The location of the focused cell.
     */
    getFocusedCell: t.getFocusedCell,
    /**
     * Get the cell at the specified indexes in the ReactGrid.
     * @param rowIndex - The row index of the cell.
     * @param colIndex - The column index of the cell.
     * @returns The cell at the specified indexes.
     */
    getCellByIndexes: t.getCellByIndexes,
    /**
     * Get the cell or span member at the specified indexes in the ReactGrid.
     * @param rowIndex - The row index of the cell.
     * @param colIndex - The column index of the cell.
     * @returns The cell or span member at the specified indexes.
     */
    getCellOrSpanMemberByIndexes: t.getCellOrSpanMemberByIndexes,
    /**
     * Get the pane ranges in the ReactGrid.
     * @returns The pane ranges.
     */
    getPaneRanges: t.getPaneRanges,
    /**
     * Get the cells lookup in the ReactGrid.
     * @returns The cells lookup.
     */
    getCellsLookup: t.getCellsLookup,
    /**
     * Get the selected area in the ReactGrid.
     * @returns The selected area.
     */
    getSelectedArea: t.getSelectedArea,
    /**
     * Get the rows in the ReactGrid.
     * @returns Row[]
     */
    getRows: () => t.rows,
    /**
     * Get the columns in the ReactGrid.
     * @returns Column[]
     */
    getColumns: () => t.columns
  }));
}
export {
  To as CellWrapper,
  dd as NonEditableCell,
  Ad as NumberCell,
  vd as ReactGrid,
  bd as TextCell,
  md as isValidKey,
  eo as useCellContext,
  Xi as useDoubleTouch,
  _d as useReactGridAPI
};

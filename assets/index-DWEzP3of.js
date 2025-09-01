(function () {
  const c = document.createElement("link").relList;
  if (c && c.supports && c.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) f(s);
  new MutationObserver((s) => {
    for (const d of s)
      if (d.type === "childList")
        for (const m of d.addedNodes)
          m.tagName === "LINK" && m.rel === "modulepreload" && f(m);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(s) {
    const d = {};
    return (
      s.integrity && (d.integrity = s.integrity),
      s.referrerPolicy && (d.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : s.crossOrigin === "anonymous"
        ? (d.credentials = "omit")
        : (d.credentials = "same-origin"),
      d
    );
  }
  function f(s) {
    if (s.ep) return;
    s.ep = !0;
    const d = r(s);
    fetch(s.href, d);
  }
})();
function xu(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default")
    ? u.default
    : u;
}
var yr = { exports: {} },
  ou = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var th;
function p0() {
  if (th) return ou;
  th = 1;
  var u = Symbol.for("react.transitional.element"),
    c = Symbol.for("react.fragment");
  function r(f, s, d) {
    var m = null;
    if (
      (d !== void 0 && (m = "" + d),
      s.key !== void 0 && (m = "" + s.key),
      "key" in s)
    ) {
      d = {};
      for (var y in s) y !== "key" && (d[y] = s[y]);
    } else d = s;
    return (
      (s = d.ref),
      { $$typeof: u, type: f, key: m, ref: s !== void 0 ? s : null, props: d }
    );
  }
  return (ou.Fragment = c), (ou.jsx = r), (ou.jsxs = r), ou;
}
var eh;
function m0() {
  return eh || ((eh = 1), (yr.exports = p0())), yr.exports;
}
var q = m0(),
  gr = { exports: {} },
  st = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var nh;
function y0() {
  if (nh) return st;
  nh = 1;
  var u = Symbol.for("react.transitional.element"),
    c = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    f = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    m = Symbol.for("react.context"),
    y = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    h = Symbol.for("react.memo"),
    b = Symbol.for("react.lazy"),
    R = Symbol.iterator;
  function C(S) {
    return S === null || typeof S != "object"
      ? null
      : ((S = (R && S[R]) || S["@@iterator"]),
        typeof S == "function" ? S : null);
  }
  var w = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    B = Object.assign,
    X = {};
  function H(S, U, K) {
    (this.props = S),
      (this.context = U),
      (this.refs = X),
      (this.updater = K || w);
  }
  (H.prototype.isReactComponent = {}),
    (H.prototype.setState = function (S, U) {
      if (typeof S != "object" && typeof S != "function" && S != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, S, U, "setState");
    }),
    (H.prototype.forceUpdate = function (S) {
      this.updater.enqueueForceUpdate(this, S, "forceUpdate");
    });
  function k() {}
  k.prototype = H.prototype;
  function W(S, U, K) {
    (this.props = S),
      (this.context = U),
      (this.refs = X),
      (this.updater = K || w);
  }
  var G = (W.prototype = new k());
  (G.constructor = W), B(G, H.prototype), (G.isPureReactComponent = !0);
  var Z = Array.isArray,
    Y = { H: null, A: null, T: null, S: null, V: null },
    V = Object.prototype.hasOwnProperty;
  function F(S, U, K, Q, J, it) {
    return (
      (K = it.ref),
      { $$typeof: u, type: S, key: U, ref: K !== void 0 ? K : null, props: it }
    );
  }
  function I(S, U) {
    return F(S.type, U, void 0, void 0, void 0, S.props);
  }
  function ft(S) {
    return typeof S == "object" && S !== null && S.$$typeof === u;
  }
  function vt(S) {
    var U = { "=": "=0", ":": "=2" };
    return (
      "$" +
      S.replace(/[=:]/g, function (K) {
        return U[K];
      })
    );
  }
  var nt = /\/+/g;
  function et(S, U) {
    return typeof S == "object" && S !== null && S.key != null
      ? vt("" + S.key)
      : U.toString(36);
  }
  function rt() {}
  function Et(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (
          (typeof S.status == "string"
            ? S.then(rt, rt)
            : ((S.status = "pending"),
              S.then(
                function (U) {
                  S.status === "pending" &&
                    ((S.status = "fulfilled"), (S.value = U));
                },
                function (U) {
                  S.status === "pending" &&
                    ((S.status = "rejected"), (S.reason = U));
                }
              )),
          S.status)
        ) {
          case "fulfilled":
            return S.value;
          case "rejected":
            throw S.reason;
        }
    }
    throw S;
  }
  function yt(S, U, K, Q, J) {
    var it = typeof S;
    (it === "undefined" || it === "boolean") && (S = null);
    var lt = !1;
    if (S === null) lt = !0;
    else
      switch (it) {
        case "bigint":
        case "string":
        case "number":
          lt = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case u:
            case c:
              lt = !0;
              break;
            case b:
              return (lt = S._init), yt(lt(S._payload), U, K, Q, J);
          }
      }
    if (lt)
      return (
        (J = J(S)),
        (lt = Q === "" ? "." + et(S, 0) : Q),
        Z(J)
          ? ((K = ""),
            lt != null && (K = lt.replace(nt, "$&/") + "/"),
            yt(J, U, K, "", function (Pt) {
              return Pt;
            }))
          : J != null &&
            (ft(J) &&
              (J = I(
                J,
                K +
                  (J.key == null || (S && S.key === J.key)
                    ? ""
                    : ("" + J.key).replace(nt, "$&/") + "/") +
                  lt
              )),
            U.push(J)),
        1
      );
    lt = 0;
    var Yt = Q === "" ? "." : Q + ":";
    if (Z(S))
      for (var gt = 0; gt < S.length; gt++)
        (Q = S[gt]), (it = Yt + et(Q, gt)), (lt += yt(Q, U, K, it, J));
    else if (((gt = C(S)), typeof gt == "function"))
      for (S = gt.call(S), gt = 0; !(Q = S.next()).done; )
        (Q = Q.value), (it = Yt + et(Q, gt++)), (lt += yt(Q, U, K, it, J));
    else if (it === "object") {
      if (typeof S.then == "function") return yt(Et(S), U, K, Q, J);
      throw (
        ((U = String(S)),
        Error(
          "Objects are not valid as a React child (found: " +
            (U === "[object Object]"
              ? "object with keys {" + Object.keys(S).join(", ") + "}"
              : U) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    }
    return lt;
  }
  function M(S, U, K) {
    if (S == null) return S;
    var Q = [],
      J = 0;
    return (
      yt(S, Q, "", "", function (it) {
        return U.call(K, it, J++);
      }),
      Q
    );
  }
  function L(S) {
    if (S._status === -1) {
      var U = S._result;
      (U = U()),
        U.then(
          function (K) {
            (S._status === 0 || S._status === -1) &&
              ((S._status = 1), (S._result = K));
          },
          function (K) {
            (S._status === 0 || S._status === -1) &&
              ((S._status = 2), (S._result = K));
          }
        ),
        S._status === -1 && ((S._status = 0), (S._result = U));
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var $ =
    typeof reportError == "function"
      ? reportError
      : function (S) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var U = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof S == "object" &&
                S !== null &&
                typeof S.message == "string"
                  ? String(S.message)
                  : String(S),
              error: S,
            });
            if (!window.dispatchEvent(U)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", S);
            return;
          }
          console.error(S);
        };
  function ot() {}
  return (
    (st.Children = {
      map: M,
      forEach: function (S, U, K) {
        M(
          S,
          function () {
            U.apply(this, arguments);
          },
          K
        );
      },
      count: function (S) {
        var U = 0;
        return (
          M(S, function () {
            U++;
          }),
          U
        );
      },
      toArray: function (S) {
        return (
          M(S, function (U) {
            return U;
          }) || []
        );
      },
      only: function (S) {
        if (!ft(S))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return S;
      },
    }),
    (st.Component = H),
    (st.Fragment = r),
    (st.Profiler = s),
    (st.PureComponent = W),
    (st.StrictMode = f),
    (st.Suspense = p),
    (st.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y),
    (st.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (S) {
        return Y.H.useMemoCache(S);
      },
    }),
    (st.cache = function (S) {
      return function () {
        return S.apply(null, arguments);
      };
    }),
    (st.cloneElement = function (S, U, K) {
      if (S == null)
        throw Error(
          "The argument must be a React element, but you passed " + S + "."
        );
      var Q = B({}, S.props),
        J = S.key,
        it = void 0;
      if (U != null)
        for (lt in (U.ref !== void 0 && (it = void 0),
        U.key !== void 0 && (J = "" + U.key),
        U))
          !V.call(U, lt) ||
            lt === "key" ||
            lt === "__self" ||
            lt === "__source" ||
            (lt === "ref" && U.ref === void 0) ||
            (Q[lt] = U[lt]);
      var lt = arguments.length - 2;
      if (lt === 1) Q.children = K;
      else if (1 < lt) {
        for (var Yt = Array(lt), gt = 0; gt < lt; gt++)
          Yt[gt] = arguments[gt + 2];
        Q.children = Yt;
      }
      return F(S.type, J, void 0, void 0, it, Q);
    }),
    (st.createContext = function (S) {
      return (
        (S = {
          $$typeof: m,
          _currentValue: S,
          _currentValue2: S,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (S.Provider = S),
        (S.Consumer = { $$typeof: d, _context: S }),
        S
      );
    }),
    (st.createElement = function (S, U, K) {
      var Q,
        J = {},
        it = null;
      if (U != null)
        for (Q in (U.key !== void 0 && (it = "" + U.key), U))
          V.call(U, Q) &&
            Q !== "key" &&
            Q !== "__self" &&
            Q !== "__source" &&
            (J[Q] = U[Q]);
      var lt = arguments.length - 2;
      if (lt === 1) J.children = K;
      else if (1 < lt) {
        for (var Yt = Array(lt), gt = 0; gt < lt; gt++)
          Yt[gt] = arguments[gt + 2];
        J.children = Yt;
      }
      if (S && S.defaultProps)
        for (Q in ((lt = S.defaultProps), lt))
          J[Q] === void 0 && (J[Q] = lt[Q]);
      return F(S, it, void 0, void 0, null, J);
    }),
    (st.createRef = function () {
      return { current: null };
    }),
    (st.forwardRef = function (S) {
      return { $$typeof: y, render: S };
    }),
    (st.isValidElement = ft),
    (st.lazy = function (S) {
      return { $$typeof: b, _payload: { _status: -1, _result: S }, _init: L };
    }),
    (st.memo = function (S, U) {
      return { $$typeof: h, type: S, compare: U === void 0 ? null : U };
    }),
    (st.startTransition = function (S) {
      var U = Y.T,
        K = {};
      Y.T = K;
      try {
        var Q = S(),
          J = Y.S;
        J !== null && J(K, Q),
          typeof Q == "object" &&
            Q !== null &&
            typeof Q.then == "function" &&
            Q.then(ot, $);
      } catch (it) {
        $(it);
      } finally {
        Y.T = U;
      }
    }),
    (st.unstable_useCacheRefresh = function () {
      return Y.H.useCacheRefresh();
    }),
    (st.use = function (S) {
      return Y.H.use(S);
    }),
    (st.useActionState = function (S, U, K) {
      return Y.H.useActionState(S, U, K);
    }),
    (st.useCallback = function (S, U) {
      return Y.H.useCallback(S, U);
    }),
    (st.useContext = function (S) {
      return Y.H.useContext(S);
    }),
    (st.useDebugValue = function () {}),
    (st.useDeferredValue = function (S, U) {
      return Y.H.useDeferredValue(S, U);
    }),
    (st.useEffect = function (S, U, K) {
      var Q = Y.H;
      if (typeof K == "function")
        throw Error(
          "useEffect CRUD overload is not enabled in this build of React."
        );
      return Q.useEffect(S, U);
    }),
    (st.useId = function () {
      return Y.H.useId();
    }),
    (st.useImperativeHandle = function (S, U, K) {
      return Y.H.useImperativeHandle(S, U, K);
    }),
    (st.useInsertionEffect = function (S, U) {
      return Y.H.useInsertionEffect(S, U);
    }),
    (st.useLayoutEffect = function (S, U) {
      return Y.H.useLayoutEffect(S, U);
    }),
    (st.useMemo = function (S, U) {
      return Y.H.useMemo(S, U);
    }),
    (st.useOptimistic = function (S, U) {
      return Y.H.useOptimistic(S, U);
    }),
    (st.useReducer = function (S, U, K) {
      return Y.H.useReducer(S, U, K);
    }),
    (st.useRef = function (S) {
      return Y.H.useRef(S);
    }),
    (st.useState = function (S) {
      return Y.H.useState(S);
    }),
    (st.useSyncExternalStore = function (S, U, K) {
      return Y.H.useSyncExternalStore(S, U, K);
    }),
    (st.useTransition = function () {
      return Y.H.useTransition();
    }),
    (st.version = "19.1.1"),
    st
  );
}
var lh;
function Zr() {
  return lh || ((lh = 1), (gr.exports = y0())), gr.exports;
}
var T = Zr();
const ae = xu(T);
var br = { exports: {} },
  su = {},
  Sr = { exports: {} },
  Er = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ah;
function g0() {
  return (
    ah ||
      ((ah = 1),
      (function (u) {
        function c(M, L) {
          var $ = M.length;
          M.push(L);
          t: for (; 0 < $; ) {
            var ot = ($ - 1) >>> 1,
              S = M[ot];
            if (0 < s(S, L)) (M[ot] = L), (M[$] = S), ($ = ot);
            else break t;
          }
        }
        function r(M) {
          return M.length === 0 ? null : M[0];
        }
        function f(M) {
          if (M.length === 0) return null;
          var L = M[0],
            $ = M.pop();
          if ($ !== L) {
            M[0] = $;
            t: for (var ot = 0, S = M.length, U = S >>> 1; ot < U; ) {
              var K = 2 * (ot + 1) - 1,
                Q = M[K],
                J = K + 1,
                it = M[J];
              if (0 > s(Q, $))
                J < S && 0 > s(it, Q)
                  ? ((M[ot] = it), (M[J] = $), (ot = J))
                  : ((M[ot] = Q), (M[K] = $), (ot = K));
              else if (J < S && 0 > s(it, $))
                (M[ot] = it), (M[J] = $), (ot = J);
              else break t;
            }
          }
          return L;
        }
        function s(M, L) {
          var $ = M.sortIndex - L.sortIndex;
          return $ !== 0 ? $ : M.id - L.id;
        }
        if (
          ((u.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          u.unstable_now = function () {
            return d.now();
          };
        } else {
          var m = Date,
            y = m.now();
          u.unstable_now = function () {
            return m.now() - y;
          };
        }
        var p = [],
          h = [],
          b = 1,
          R = null,
          C = 3,
          w = !1,
          B = !1,
          X = !1,
          H = !1,
          k = typeof setTimeout == "function" ? setTimeout : null,
          W = typeof clearTimeout == "function" ? clearTimeout : null,
          G = typeof setImmediate < "u" ? setImmediate : null;
        function Z(M) {
          for (var L = r(h); L !== null; ) {
            if (L.callback === null) f(h);
            else if (L.startTime <= M)
              f(h), (L.sortIndex = L.expirationTime), c(p, L);
            else break;
            L = r(h);
          }
        }
        function Y(M) {
          if (((X = !1), Z(M), !B))
            if (r(p) !== null) (B = !0), V || ((V = !0), et());
            else {
              var L = r(h);
              L !== null && yt(Y, L.startTime - M);
            }
        }
        var V = !1,
          F = -1,
          I = 5,
          ft = -1;
        function vt() {
          return H ? !0 : !(u.unstable_now() - ft < I);
        }
        function nt() {
          if (((H = !1), V)) {
            var M = u.unstable_now();
            ft = M;
            var L = !0;
            try {
              t: {
                (B = !1), X && ((X = !1), W(F), (F = -1)), (w = !0);
                var $ = C;
                try {
                  e: {
                    for (
                      Z(M), R = r(p);
                      R !== null && !(R.expirationTime > M && vt());

                    ) {
                      var ot = R.callback;
                      if (typeof ot == "function") {
                        (R.callback = null), (C = R.priorityLevel);
                        var S = ot(R.expirationTime <= M);
                        if (((M = u.unstable_now()), typeof S == "function")) {
                          (R.callback = S), Z(M), (L = !0);
                          break e;
                        }
                        R === r(p) && f(p), Z(M);
                      } else f(p);
                      R = r(p);
                    }
                    if (R !== null) L = !0;
                    else {
                      var U = r(h);
                      U !== null && yt(Y, U.startTime - M), (L = !1);
                    }
                  }
                  break t;
                } finally {
                  (R = null), (C = $), (w = !1);
                }
                L = void 0;
              }
            } finally {
              L ? et() : (V = !1);
            }
          }
        }
        var et;
        if (typeof G == "function")
          et = function () {
            G(nt);
          };
        else if (typeof MessageChannel < "u") {
          var rt = new MessageChannel(),
            Et = rt.port2;
          (rt.port1.onmessage = nt),
            (et = function () {
              Et.postMessage(null);
            });
        } else
          et = function () {
            k(nt, 0);
          };
        function yt(M, L) {
          F = k(function () {
            M(u.unstable_now());
          }, L);
        }
        (u.unstable_IdlePriority = 5),
          (u.unstable_ImmediatePriority = 1),
          (u.unstable_LowPriority = 4),
          (u.unstable_NormalPriority = 3),
          (u.unstable_Profiling = null),
          (u.unstable_UserBlockingPriority = 2),
          (u.unstable_cancelCallback = function (M) {
            M.callback = null;
          }),
          (u.unstable_forceFrameRate = function (M) {
            0 > M || 125 < M
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (I = 0 < M ? Math.floor(1e3 / M) : 5);
          }),
          (u.unstable_getCurrentPriorityLevel = function () {
            return C;
          }),
          (u.unstable_next = function (M) {
            switch (C) {
              case 1:
              case 2:
              case 3:
                var L = 3;
                break;
              default:
                L = C;
            }
            var $ = C;
            C = L;
            try {
              return M();
            } finally {
              C = $;
            }
          }),
          (u.unstable_requestPaint = function () {
            H = !0;
          }),
          (u.unstable_runWithPriority = function (M, L) {
            switch (M) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                M = 3;
            }
            var $ = C;
            C = M;
            try {
              return L();
            } finally {
              C = $;
            }
          }),
          (u.unstable_scheduleCallback = function (M, L, $) {
            var ot = u.unstable_now();
            switch (
              (typeof $ == "object" && $ !== null
                ? (($ = $.delay),
                  ($ = typeof $ == "number" && 0 < $ ? ot + $ : ot))
                : ($ = ot),
              M)
            ) {
              case 1:
                var S = -1;
                break;
              case 2:
                S = 250;
                break;
              case 5:
                S = 1073741823;
                break;
              case 4:
                S = 1e4;
                break;
              default:
                S = 5e3;
            }
            return (
              (S = $ + S),
              (M = {
                id: b++,
                callback: L,
                priorityLevel: M,
                startTime: $,
                expirationTime: S,
                sortIndex: -1,
              }),
              $ > ot
                ? ((M.sortIndex = $),
                  c(h, M),
                  r(p) === null &&
                    M === r(h) &&
                    (X ? (W(F), (F = -1)) : (X = !0), yt(Y, $ - ot)))
                : ((M.sortIndex = S),
                  c(p, M),
                  B || w || ((B = !0), V || ((V = !0), et()))),
              M
            );
          }),
          (u.unstable_shouldYield = vt),
          (u.unstable_wrapCallback = function (M) {
            var L = C;
            return function () {
              var $ = C;
              C = L;
              try {
                return M.apply(this, arguments);
              } finally {
                C = $;
              }
            };
          });
      })(Er)),
    Er
  );
}
var uh;
function b0() {
  return uh || ((uh = 1), (Sr.exports = g0())), Sr.exports;
}
var Tr = { exports: {} },
  ne = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ih;
function S0() {
  if (ih) return ne;
  ih = 1;
  var u = Zr();
  function c(p) {
    var h = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        h += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return (
      "Minified React error #" +
      p +
      "; visit " +
      h +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function r() {}
  var f = {
      d: {
        f: r,
        r: function () {
          throw Error(c(522));
        },
        D: r,
        C: r,
        L: r,
        m: r,
        X: r,
        S: r,
        M: r,
      },
      p: 0,
      findDOMNode: null,
    },
    s = Symbol.for("react.portal");
  function d(p, h, b) {
    var R =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: R == null ? null : "" + R,
      children: p,
      containerInfo: h,
      implementation: b,
    };
  }
  var m = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(p, h) {
    if (p === "font") return "";
    if (typeof h == "string") return h === "use-credentials" ? h : "";
  }
  return (
    (ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f),
    (ne.createPortal = function (p, h) {
      var b =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!h || (h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11))
        throw Error(c(299));
      return d(p, h, null, b);
    }),
    (ne.flushSync = function (p) {
      var h = m.T,
        b = f.p;
      try {
        if (((m.T = null), (f.p = 2), p)) return p();
      } finally {
        (m.T = h), (f.p = b), f.d.f();
      }
    }),
    (ne.preconnect = function (p, h) {
      typeof p == "string" &&
        (h
          ? ((h = h.crossOrigin),
            (h =
              typeof h == "string"
                ? h === "use-credentials"
                  ? h
                  : ""
                : void 0))
          : (h = null),
        f.d.C(p, h));
    }),
    (ne.prefetchDNS = function (p) {
      typeof p == "string" && f.d.D(p);
    }),
    (ne.preinit = function (p, h) {
      if (typeof p == "string" && h && typeof h.as == "string") {
        var b = h.as,
          R = y(b, h.crossOrigin),
          C = typeof h.integrity == "string" ? h.integrity : void 0,
          w = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
        b === "style"
          ? f.d.S(p, typeof h.precedence == "string" ? h.precedence : void 0, {
              crossOrigin: R,
              integrity: C,
              fetchPriority: w,
            })
          : b === "script" &&
            f.d.X(p, {
              crossOrigin: R,
              integrity: C,
              fetchPriority: w,
              nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            });
      }
    }),
    (ne.preinitModule = function (p, h) {
      if (typeof p == "string")
        if (typeof h == "object" && h !== null) {
          if (h.as == null || h.as === "script") {
            var b = y(h.as, h.crossOrigin);
            f.d.M(p, {
              crossOrigin: b,
              integrity: typeof h.integrity == "string" ? h.integrity : void 0,
              nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            });
          }
        } else h == null && f.d.M(p);
    }),
    (ne.preload = function (p, h) {
      if (
        typeof p == "string" &&
        typeof h == "object" &&
        h !== null &&
        typeof h.as == "string"
      ) {
        var b = h.as,
          R = y(b, h.crossOrigin);
        f.d.L(p, b, {
          crossOrigin: R,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          type: typeof h.type == "string" ? h.type : void 0,
          fetchPriority:
            typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
          referrerPolicy:
            typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
          imageSrcSet:
            typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
          imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
          media: typeof h.media == "string" ? h.media : void 0,
        });
      }
    }),
    (ne.preloadModule = function (p, h) {
      if (typeof p == "string")
        if (h) {
          var b = y(h.as, h.crossOrigin);
          f.d.m(p, {
            as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
            crossOrigin: b,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          });
        } else f.d.m(p);
    }),
    (ne.requestFormReset = function (p) {
      f.d.r(p);
    }),
    (ne.unstable_batchedUpdates = function (p, h) {
      return p(h);
    }),
    (ne.useFormState = function (p, h, b) {
      return m.H.useFormState(p, h, b);
    }),
    (ne.useFormStatus = function () {
      return m.H.useHostTransitionStatus();
    }),
    (ne.version = "19.1.1"),
    ne
  );
}
var ch;
function Xh() {
  if (ch) return Tr.exports;
  ch = 1;
  function u() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (c) {
        console.error(c);
      }
  }
  return u(), (Tr.exports = S0()), Tr.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var fh;
function E0() {
  if (fh) return su;
  fh = 1;
  var u = b0(),
    c = Zr(),
    r = Xh();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function d(t) {
    var e = t,
      n = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do (e = t), (e.flags & 4098) !== 0 && (n = e.return), (t = e.return);
      while (t);
    }
    return e.tag === 3 ? n : null;
  }
  function m(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (d(t) !== t) throw Error(f(188));
  }
  function p(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = d(t)), e === null)) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var n = t, l = e; ; ) {
      var a = n.return;
      if (a === null) break;
      var i = a.alternate;
      if (i === null) {
        if (((l = a.return), l !== null)) {
          n = l;
          continue;
        }
        break;
      }
      if (a.child === i.child) {
        for (i = a.child; i; ) {
          if (i === n) return y(a), t;
          if (i === l) return y(a), e;
          i = i.sibling;
        }
        throw Error(f(188));
      }
      if (n.return !== l.return) (n = a), (l = i);
      else {
        for (var o = !1, v = a.child; v; ) {
          if (v === n) {
            (o = !0), (n = a), (l = i);
            break;
          }
          if (v === l) {
            (o = !0), (l = a), (n = i);
            break;
          }
          v = v.sibling;
        }
        if (!o) {
          for (v = i.child; v; ) {
            if (v === n) {
              (o = !0), (n = i), (l = a);
              break;
            }
            if (v === l) {
              (o = !0), (l = i), (n = a);
              break;
            }
            v = v.sibling;
          }
          if (!o) throw Error(f(189));
        }
      }
      if (n.alternate !== l) throw Error(f(190));
    }
    if (n.tag !== 3) throw Error(f(188));
    return n.stateNode.current === n ? t : e;
  }
  function h(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (((e = h(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var b = Object.assign,
    R = Symbol.for("react.element"),
    C = Symbol.for("react.transitional.element"),
    w = Symbol.for("react.portal"),
    B = Symbol.for("react.fragment"),
    X = Symbol.for("react.strict_mode"),
    H = Symbol.for("react.profiler"),
    k = Symbol.for("react.provider"),
    W = Symbol.for("react.consumer"),
    G = Symbol.for("react.context"),
    Z = Symbol.for("react.forward_ref"),
    Y = Symbol.for("react.suspense"),
    V = Symbol.for("react.suspense_list"),
    F = Symbol.for("react.memo"),
    I = Symbol.for("react.lazy"),
    ft = Symbol.for("react.activity"),
    vt = Symbol.for("react.memo_cache_sentinel"),
    nt = Symbol.iterator;
  function et(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (nt && t[nt]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var rt = Symbol.for("react.client.reference");
  function Et(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === rt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case B:
        return "Fragment";
      case H:
        return "Profiler";
      case X:
        return "StrictMode";
      case Y:
        return "Suspense";
      case V:
        return "SuspenseList";
      case ft:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case w:
          return "Portal";
        case G:
          return (t.displayName || "Context") + ".Provider";
        case W:
          return (t._context.displayName || "Context") + ".Consumer";
        case Z:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case F:
          return (
            (e = t.displayName || null), e !== null ? e : Et(t.type) || "Memo"
          );
        case I:
          (e = t._payload), (t = t._init);
          try {
            return Et(t(e));
          } catch {}
      }
    return null;
  }
  var yt = Array.isArray,
    M = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    L = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    $ = { pending: !1, data: null, method: null, action: null },
    ot = [],
    S = -1;
  function U(t) {
    return { current: t };
  }
  function K(t) {
    0 > S || ((t.current = ot[S]), (ot[S] = null), S--);
  }
  function Q(t, e) {
    S++, (ot[S] = t.current), (t.current = e);
  }
  var J = U(null),
    it = U(null),
    lt = U(null),
    Yt = U(null);
  function gt(t, e) {
    switch ((Q(lt, e), Q(it, t), Q(J, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Mv(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          (e = Mv(e)), (t = Nv(e, t));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    K(J), Q(J, t);
  }
  function Pt() {
    K(J), K(it), K(lt);
  }
  function ke(t) {
    t.memoizedState !== null && Q(Yt, t);
    var e = J.current,
      n = Nv(e, t.type);
    e !== n && (Q(it, t), Q(J, n));
  }
  function qe(t) {
    it.current === t && (K(J), K(it)),
      Yt.current === t && (K(Yt), (uu._currentValue = $));
  }
  var gn = Object.prototype.hasOwnProperty,
    Ye = u.unstable_scheduleCallback,
    Le = u.unstable_cancelCallback,
    zt = u.unstable_shouldYield,
    $n = u.unstable_requestPaint,
    Jt = u.unstable_now,
    ac = u.unstable_getCurrentPriorityLevel,
    Mu = u.unstable_ImmediatePriority,
    Ge = u.unstable_UserBlockingPriority,
    We = u.unstable_NormalPriority,
    Nu = u.unstable_LowPriority,
    da = u.unstable_IdlePriority,
    va = u.log,
    Cu = u.unstable_setDisableYieldValue,
    bn = null,
    It = null;
  function Ue(t) {
    if (
      (typeof va == "function" && Cu(t),
      It && typeof It.setStrictMode == "function")
    )
      try {
        It.setStrictMode(bn, t);
      } catch {}
  }
  var ve = Math.clz32 ? Math.clz32 : em,
    Ip = Math.log,
    tm = Math.LN2;
  function em(t) {
    return (t >>>= 0), t === 0 ? 32 : (31 - ((Ip(t) / tm) | 0)) | 0;
  }
  var zu = 256,
    _u = 4194304;
  function Jn(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Uu(t, e, n) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var a = 0,
      i = t.suspendedLanes,
      o = t.pingedLanes;
    t = t.warmLanes;
    var v = l & 134217727;
    return (
      v !== 0
        ? ((l = v & ~i),
          l !== 0
            ? (a = Jn(l))
            : ((o &= v),
              o !== 0
                ? (a = Jn(o))
                : n || ((n = v & ~t), n !== 0 && (a = Jn(n)))))
        : ((v = l & ~i),
          v !== 0
            ? (a = Jn(v))
            : o !== 0
            ? (a = Jn(o))
            : n || ((n = l & ~t), n !== 0 && (a = Jn(n)))),
      a === 0
        ? 0
        : e !== 0 &&
          e !== a &&
          (e & i) === 0 &&
          ((i = a & -a),
          (n = e & -e),
          i >= n || (i === 32 && (n & 4194048) !== 0))
        ? e
        : a
    );
  }
  function ha(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function nm(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function oo() {
    var t = zu;
    return (zu <<= 1), (zu & 4194048) === 0 && (zu = 256), t;
  }
  function so() {
    var t = _u;
    return (_u <<= 1), (_u & 62914560) === 0 && (_u = 4194304), t;
  }
  function uc(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function pa(t, e) {
    (t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0));
  }
  function lm(t, e, n, l, a, i) {
    var o = t.pendingLanes;
    (t.pendingLanes = n),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= n),
      (t.entangledLanes &= n),
      (t.errorRecoveryDisabledLanes &= n),
      (t.shellSuspendCounter = 0);
    var v = t.entanglements,
      g = t.expirationTimes,
      A = t.hiddenUpdates;
    for (n = o & ~n; 0 < n; ) {
      var z = 31 - ve(n),
        j = 1 << z;
      (v[z] = 0), (g[z] = -1);
      var D = A[z];
      if (D !== null)
        for (A[z] = null, z = 0; z < D.length; z++) {
          var N = D[z];
          N !== null && (N.lane &= -536870913);
        }
      n &= ~j;
    }
    l !== 0 && vo(t, l, 0),
      i !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function vo(t, e, n) {
    (t.pendingLanes |= e), (t.suspendedLanes &= ~e);
    var l = 31 - ve(e);
    (t.entangledLanes |= e),
      (t.entanglements[l] = t.entanglements[l] | 1073741824 | (n & 4194090));
  }
  function ho(t, e) {
    var n = (t.entangledLanes |= e);
    for (t = t.entanglements; n; ) {
      var l = 31 - ve(n),
        a = 1 << l;
      (a & e) | (t[l] & e) && (t[l] |= e), (n &= ~a);
    }
  }
  function ic(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function cc(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function po() {
    var t = L.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Jv(t.type));
  }
  function am(t, e) {
    var n = L.p;
    try {
      return (L.p = t), e();
    } finally {
      L.p = n;
    }
  }
  var Sn = Math.random().toString(36).slice(2),
    te = "__reactFiber$" + Sn,
    ie = "__reactProps$" + Sn,
    yl = "__reactContainer$" + Sn,
    fc = "__reactEvents$" + Sn,
    um = "__reactListeners$" + Sn,
    im = "__reactHandles$" + Sn,
    mo = "__reactResources$" + Sn,
    ma = "__reactMarker$" + Sn;
  function rc(t) {
    delete t[te], delete t[ie], delete t[fc], delete t[um], delete t[im];
  }
  function gl(t) {
    var e = t[te];
    if (e) return e;
    for (var n = t.parentNode; n; ) {
      if ((e = n[yl] || n[te])) {
        if (
          ((n = e.alternate),
          e.child !== null || (n !== null && n.child !== null))
        )
          for (t = Uv(t); t !== null; ) {
            if ((n = t[te])) return n;
            t = Uv(t);
          }
        return e;
      }
      (t = n), (n = t.parentNode);
    }
    return null;
  }
  function bl(t) {
    if ((t = t[te] || t[yl])) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function ya(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Sl(t) {
    var e = t[mo];
    return (
      e ||
        (e = t[mo] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function Zt(t) {
    t[ma] = !0;
  }
  var yo = new Set(),
    go = {};
  function kn(t, e) {
    El(t, e), El(t + "Capture", e);
  }
  function El(t, e) {
    for (go[t] = e, t = 0; t < e.length; t++) yo.add(e[t]);
  }
  var cm = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ),
    bo = {},
    So = {};
  function fm(t) {
    return gn.call(So, t)
      ? !0
      : gn.call(bo, t)
      ? !1
      : cm.test(t)
      ? (So[t] = !0)
      : ((bo[t] = !0), !1);
  }
  function ju(t, e, n) {
    if (fm(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var l = e.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + n);
      }
  }
  function wu(t, e, n) {
    if (n === null) t.removeAttribute(e);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + n);
    }
  }
  function Fe(t, e, n, l) {
    if (l === null) t.removeAttribute(n);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, "" + l);
    }
  }
  var oc, Eo;
  function Tl(t) {
    if (oc === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        (oc = (e && e[1]) || ""),
          (Eo =
            -1 <
            n.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < n.stack.indexOf("@")
              ? "@unknown:0:0"
              : "");
      }
    return (
      `
` +
      oc +
      t +
      Eo
    );
  }
  var sc = !1;
  function dc(t, e) {
    if (!t || sc) return "";
    sc = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var j = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(j.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(j, []);
                } catch (N) {
                  var D = N;
                }
                Reflect.construct(t, [], j);
              } else {
                try {
                  j.call();
                } catch (N) {
                  D = N;
                }
                t.call(j.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (N) {
                D = N;
              }
              (j = t()) &&
                typeof j.catch == "function" &&
                j.catch(function () {});
            }
          } catch (N) {
            if (N && D && typeof N.stack == "string") return [N.stack, D.stack];
          }
          return [null, null];
        },
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      a &&
        a.configurable &&
        Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = l.DetermineComponentFrameRoot(),
        o = i[0],
        v = i[1];
      if (o && v) {
        var g = o.split(`
`),
          A = v.split(`
`);
        for (
          a = l = 0;
          l < g.length && !g[l].includes("DetermineComponentFrameRoot");

        )
          l++;
        for (; a < A.length && !A[a].includes("DetermineComponentFrameRoot"); )
          a++;
        if (l === g.length || a === A.length)
          for (
            l = g.length - 1, a = A.length - 1;
            1 <= l && 0 <= a && g[l] !== A[a];

          )
            a--;
        for (; 1 <= l && 0 <= a; l--, a--)
          if (g[l] !== A[a]) {
            if (l !== 1 || a !== 1)
              do
                if ((l--, a--, 0 > a || g[l] !== A[a])) {
                  var z =
                    `
` + g[l].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      z.includes("<anonymous>") &&
                      (z = z.replace("<anonymous>", t.displayName)),
                    z
                  );
                }
              while (1 <= l && 0 <= a);
            break;
          }
      }
    } finally {
      (sc = !1), (Error.prepareStackTrace = n);
    }
    return (n = t ? t.displayName || t.name : "") ? Tl(n) : "";
  }
  function rm(t) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Tl(t.type);
      case 16:
        return Tl("Lazy");
      case 13:
        return Tl("Suspense");
      case 19:
        return Tl("SuspenseList");
      case 0:
      case 15:
        return dc(t.type, !1);
      case 11:
        return dc(t.type.render, !1);
      case 1:
        return dc(t.type, !0);
      case 31:
        return Tl("Activity");
      default:
        return "";
    }
  }
  function To(t) {
    try {
      var e = "";
      do (e += rm(t)), (t = t.return);
      while (t);
      return e;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  function Te(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function xo(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function om(t) {
    var e = xo(t) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e),
      l = "" + t[e];
    if (
      !t.hasOwnProperty(e) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var a = n.get,
        i = n.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return a.call(this);
          },
          set: function (o) {
            (l = "" + o), i.call(this, o);
          },
        }),
        Object.defineProperty(t, e, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (o) {
            l = "" + o;
          },
          stopTracking: function () {
            (t._valueTracker = null), delete t[e];
          },
        }
      );
    }
  }
  function Hu(t) {
    t._valueTracker || (t._valueTracker = om(t));
  }
  function Oo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(),
      l = "";
    return (
      t && (l = xo(t) ? (t.checked ? "true" : "false") : t.value),
      (t = l),
      t !== n ? (e.setValue(t), !0) : !1
    );
  }
  function Bu(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var sm = /[\n"\\]/g;
  function xe(t) {
    return t.replace(sm, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function vc(t, e, n, l, a, i, o, v) {
    (t.name = ""),
      o != null &&
      typeof o != "function" &&
      typeof o != "symbol" &&
      typeof o != "boolean"
        ? (t.type = o)
        : t.removeAttribute("type"),
      e != null
        ? o === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Te(e))
          : t.value !== "" + Te(e) && (t.value = "" + Te(e))
        : (o !== "submit" && o !== "reset") || t.removeAttribute("value"),
      e != null
        ? hc(t, o, Te(e))
        : n != null
        ? hc(t, o, Te(n))
        : l != null && t.removeAttribute("value"),
      a == null && i != null && (t.defaultChecked = !!i),
      a != null &&
        (t.checked = a && typeof a != "function" && typeof a != "symbol"),
      v != null &&
      typeof v != "function" &&
      typeof v != "symbol" &&
      typeof v != "boolean"
        ? (t.name = "" + Te(v))
        : t.removeAttribute("name");
  }
  function Ao(t, e, n, l, a, i, o, v) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (t.type = i),
      e != null || n != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || e != null)) return;
      (n = n != null ? "" + Te(n) : ""),
        (e = e != null ? "" + Te(e) : n),
        v || e === t.value || (t.value = e),
        (t.defaultValue = e);
    }
    (l = l ?? a),
      (l = typeof l != "function" && typeof l != "symbol" && !!l),
      (t.checked = v ? t.checked : !!l),
      (t.defaultChecked = !!l),
      o != null &&
        typeof o != "function" &&
        typeof o != "symbol" &&
        typeof o != "boolean" &&
        (t.name = o);
  }
  function hc(t, e, n) {
    (e === "number" && Bu(t.ownerDocument) === t) ||
      t.defaultValue === "" + n ||
      (t.defaultValue = "" + n);
  }
  function xl(t, e, n, l) {
    if (((t = t.options), e)) {
      e = {};
      for (var a = 0; a < n.length; a++) e["$" + n[a]] = !0;
      for (n = 0; n < t.length; n++)
        (a = e.hasOwnProperty("$" + t[n].value)),
          t[n].selected !== a && (t[n].selected = a),
          a && l && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + Te(n), e = null, a = 0; a < t.length; a++) {
        if (t[a].value === n) {
          (t[a].selected = !0), l && (t[a].defaultSelected = !0);
          return;
        }
        e !== null || t[a].disabled || (e = t[a]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Ro(t, e, n) {
    if (
      e != null &&
      ((e = "" + Te(e)), e !== t.value && (t.value = e), n == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + Te(n) : "";
  }
  function Do(t, e, n, l) {
    if (e == null) {
      if (l != null) {
        if (n != null) throw Error(f(92));
        if (yt(l)) {
          if (1 < l.length) throw Error(f(93));
          l = l[0];
        }
        n = l;
      }
      n == null && (n = ""), (e = n);
    }
    (n = Te(e)),
      (t.defaultValue = n),
      (l = t.textContent),
      l === n && l !== "" && l !== null && (t.value = l);
  }
  function Ol(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var dm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Mo(t, e, n) {
    var l = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === ""
      ? l
        ? t.setProperty(e, "")
        : e === "float"
        ? (t.cssFloat = "")
        : (t[e] = "")
      : l
      ? t.setProperty(e, n)
      : typeof n != "number" || n === 0 || dm.has(e)
      ? e === "float"
        ? (t.cssFloat = n)
        : (t[e] = ("" + n).trim())
      : (t[e] = n + "px");
  }
  function No(t, e, n) {
    if (e != null && typeof e != "object") throw Error(f(62));
    if (((t = t.style), n != null)) {
      for (var l in n)
        !n.hasOwnProperty(l) ||
          (e != null && e.hasOwnProperty(l)) ||
          (l.indexOf("--") === 0
            ? t.setProperty(l, "")
            : l === "float"
            ? (t.cssFloat = "")
            : (t[l] = ""));
      for (var a in e)
        (l = e[a]), e.hasOwnProperty(a) && n[a] !== l && Mo(t, a, l);
    } else for (var i in e) e.hasOwnProperty(i) && Mo(t, i, e[i]);
  }
  function pc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var vm = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    hm =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function qu(t) {
    return hm.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  var mc = null;
  function yc(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Al = null,
    Rl = null;
  function Co(t) {
    var e = bl(t);
    if (e && (t = e.stateNode)) {
      var n = t[ie] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (vc(
              t,
              n.value,
              n.defaultValue,
              n.defaultValue,
              n.checked,
              n.defaultChecked,
              n.type,
              n.name
            ),
            (e = n.name),
            n.type === "radio" && e != null)
          ) {
            for (n = t; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                'input[name="' + xe("" + e) + '"][type="radio"]'
              ),
                e = 0;
              e < n.length;
              e++
            ) {
              var l = n[e];
              if (l !== t && l.form === t.form) {
                var a = l[ie] || null;
                if (!a) throw Error(f(90));
                vc(
                  l,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              (l = n[e]), l.form === t.form && Oo(l);
          }
          break t;
        case "textarea":
          Ro(t, n.value, n.defaultValue);
          break t;
        case "select":
          (e = n.value), e != null && xl(t, !!n.multiple, e, !1);
      }
    }
  }
  var gc = !1;
  function zo(t, e, n) {
    if (gc) return t(e, n);
    gc = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (
        ((gc = !1),
        (Al !== null || Rl !== null) &&
          (xi(), Al && ((e = Al), (t = Rl), (Rl = Al = null), Co(e), t)))
      )
        for (e = 0; e < t.length; e++) Co(t[e]);
    }
  }
  function ga(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var l = n[ie] || null;
    if (l === null) return null;
    n = l[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (l = !l.disabled) ||
          ((t = t.type),
          (l = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !l);
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function") throw Error(f(231, e, typeof n));
    return n;
  }
  var Pe = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    bc = !1;
  if (Pe)
    try {
      var ba = {};
      Object.defineProperty(ba, "passive", {
        get: function () {
          bc = !0;
        },
      }),
        window.addEventListener("test", ba, ba),
        window.removeEventListener("test", ba, ba);
    } catch {
      bc = !1;
    }
  var En = null,
    Sc = null,
    Yu = null;
  function _o() {
    if (Yu) return Yu;
    var t,
      e = Sc,
      n = e.length,
      l,
      a = "value" in En ? En.value : En.textContent,
      i = a.length;
    for (t = 0; t < n && e[t] === a[t]; t++);
    var o = n - t;
    for (l = 1; l <= o && e[n - l] === a[i - l]; l++);
    return (Yu = a.slice(t, 1 < l ? 1 - l : void 0));
  }
  function Lu(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Gu() {
    return !0;
  }
  function Uo() {
    return !1;
  }
  function ce(t) {
    function e(n, l, a, i, o) {
      (this._reactName = n),
        (this._targetInst = a),
        (this.type = l),
        (this.nativeEvent = i),
        (this.target = o),
        (this.currentTarget = null);
      for (var v in t)
        t.hasOwnProperty(v) && ((n = t[v]), (this[v] = n ? n(i) : i[v]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? Gu
          : Uo),
        (this.isPropagationStopped = Uo),
        this
      );
    }
    return (
      b(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Gu));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Gu));
        },
        persist: function () {},
        isPersistent: Gu,
      }),
      e
    );
  }
  var Wn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Xu = ce(Wn),
    Sa = b({}, Wn, { view: 0, detail: 0 }),
    pm = ce(Sa),
    Ec,
    Tc,
    Ea,
    Qu = b({}, Sa, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Oc,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Ea &&
              (Ea && t.type === "mousemove"
                ? ((Ec = t.screenX - Ea.screenX), (Tc = t.screenY - Ea.screenY))
                : (Tc = Ec = 0),
              (Ea = t)),
            Ec);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Tc;
      },
    }),
    jo = ce(Qu),
    mm = b({}, Qu, { dataTransfer: 0 }),
    ym = ce(mm),
    gm = b({}, Sa, { relatedTarget: 0 }),
    xc = ce(gm),
    bm = b({}, Wn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Sm = ce(bm),
    Em = b({}, Wn, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    Tm = ce(Em),
    xm = b({}, Wn, { data: 0 }),
    wo = ce(xm),
    Om = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    Am = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Rm = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Dm(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = Rm[t])
      ? !!e[t]
      : !1;
  }
  function Oc() {
    return Dm;
  }
  var Mm = b({}, Sa, {
      key: function (t) {
        if (t.key) {
          var e = Om[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Lu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
          ? Am[t.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Oc,
      charCode: function (t) {
        return t.type === "keypress" ? Lu(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Lu(t)
          : t.type === "keydown" || t.type === "keyup"
          ? t.keyCode
          : 0;
      },
    }),
    Nm = ce(Mm),
    Cm = b({}, Qu, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Ho = ce(Cm),
    zm = b({}, Sa, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Oc,
    }),
    _m = ce(zm),
    Um = b({}, Wn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    jm = ce(Um),
    wm = b({}, Qu, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
          ? -t.wheelDeltaX
          : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
          ? -t.wheelDeltaY
          : "wheelDelta" in t
          ? -t.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Hm = ce(wm),
    Bm = b({}, Wn, { newState: 0, oldState: 0 }),
    qm = ce(Bm),
    Ym = [9, 13, 27, 32],
    Ac = Pe && "CompositionEvent" in window,
    Ta = null;
  Pe && "documentMode" in document && (Ta = document.documentMode);
  var Lm = Pe && "TextEvent" in window && !Ta,
    Bo = Pe && (!Ac || (Ta && 8 < Ta && 11 >= Ta)),
    qo = " ",
    Yo = !1;
  function Lo(t, e) {
    switch (t) {
      case "keyup":
        return Ym.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Go(t) {
    return (t = t.detail), typeof t == "object" && "data" in t ? t.data : null;
  }
  var Dl = !1;
  function Gm(t, e) {
    switch (t) {
      case "compositionend":
        return Go(e);
      case "keypress":
        return e.which !== 32 ? null : ((Yo = !0), qo);
      case "textInput":
        return (t = e.data), t === qo && Yo ? null : t;
      default:
        return null;
    }
  }
  function Xm(t, e) {
    if (Dl)
      return t === "compositionend" || (!Ac && Lo(t, e))
        ? ((t = _o()), (Yu = Sc = En = null), (Dl = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Bo && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Qm = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Xo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Qm[t.type] : e === "textarea";
  }
  function Qo(t, e, n, l) {
    Al ? (Rl ? Rl.push(l) : (Rl = [l])) : (Al = l),
      (e = Ni(e, "onChange")),
      0 < e.length &&
        ((n = new Xu("onChange", "change", null, n, l)),
        t.push({ event: n, listeners: e }));
  }
  var xa = null,
    Oa = null;
  function Zm(t) {
    xv(t, 0);
  }
  function Zu(t) {
    var e = ya(t);
    if (Oo(e)) return t;
  }
  function Zo(t, e) {
    if (t === "change") return e;
  }
  var Vo = !1;
  if (Pe) {
    var Rc;
    if (Pe) {
      var Dc = "oninput" in document;
      if (!Dc) {
        var Ko = document.createElement("div");
        Ko.setAttribute("oninput", "return;"),
          (Dc = typeof Ko.oninput == "function");
      }
      Rc = Dc;
    } else Rc = !1;
    Vo = Rc && (!document.documentMode || 9 < document.documentMode);
  }
  function $o() {
    xa && (xa.detachEvent("onpropertychange", Jo), (Oa = xa = null));
  }
  function Jo(t) {
    if (t.propertyName === "value" && Zu(Oa)) {
      var e = [];
      Qo(e, Oa, t, yc(t)), zo(Zm, e);
    }
  }
  function Vm(t, e, n) {
    t === "focusin"
      ? ($o(), (xa = e), (Oa = n), xa.attachEvent("onpropertychange", Jo))
      : t === "focusout" && $o();
  }
  function Km(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Zu(Oa);
  }
  function $m(t, e) {
    if (t === "click") return Zu(e);
  }
  function Jm(t, e) {
    if (t === "input" || t === "change") return Zu(e);
  }
  function km(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var he = typeof Object.is == "function" ? Object.is : km;
  function Aa(t, e) {
    if (he(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var n = Object.keys(t),
      l = Object.keys(e);
    if (n.length !== l.length) return !1;
    for (l = 0; l < n.length; l++) {
      var a = n[l];
      if (!gn.call(e, a) || !he(t[a], e[a])) return !1;
    }
    return !0;
  }
  function ko(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Wo(t, e) {
    var n = ko(t);
    t = 0;
    for (var l; n; ) {
      if (n.nodeType === 3) {
        if (((l = t + n.textContent.length), t <= e && l >= e))
          return { node: n, offset: e - t };
        t = l;
      }
      t: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break t;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = ko(n);
    }
  }
  function Fo(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
        ? !1
        : e && e.nodeType === 3
        ? Fo(t, e.parentNode)
        : "contains" in t
        ? t.contains(e)
        : t.compareDocumentPosition
        ? !!(t.compareDocumentPosition(e) & 16)
        : !1
      : !1;
  }
  function Po(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Bu(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Bu(t.document);
    }
    return e;
  }
  function Mc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var Wm = Pe && "documentMode" in document && 11 >= document.documentMode,
    Ml = null,
    Nc = null,
    Ra = null,
    Cc = !1;
  function Io(t, e, n) {
    var l =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Cc ||
      Ml == null ||
      Ml !== Bu(l) ||
      ((l = Ml),
      "selectionStart" in l && Mc(l)
        ? (l = { start: l.selectionStart, end: l.selectionEnd })
        : ((l = (
            (l.ownerDocument && l.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset,
          })),
      (Ra && Aa(Ra, l)) ||
        ((Ra = l),
        (l = Ni(Nc, "onSelect")),
        0 < l.length &&
          ((e = new Xu("onSelect", "select", null, e, n)),
          t.push({ event: e, listeners: l }),
          (e.target = Ml))));
  }
  function Fn(t, e) {
    var n = {};
    return (
      (n[t.toLowerCase()] = e.toLowerCase()),
      (n["Webkit" + t] = "webkit" + e),
      (n["Moz" + t] = "moz" + e),
      n
    );
  }
  var Nl = {
      animationend: Fn("Animation", "AnimationEnd"),
      animationiteration: Fn("Animation", "AnimationIteration"),
      animationstart: Fn("Animation", "AnimationStart"),
      transitionrun: Fn("Transition", "TransitionRun"),
      transitionstart: Fn("Transition", "TransitionStart"),
      transitioncancel: Fn("Transition", "TransitionCancel"),
      transitionend: Fn("Transition", "TransitionEnd"),
    },
    zc = {},
    ts = {};
  Pe &&
    ((ts = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Nl.animationend.animation,
      delete Nl.animationiteration.animation,
      delete Nl.animationstart.animation),
    "TransitionEvent" in window || delete Nl.transitionend.transition);
  function Pn(t) {
    if (zc[t]) return zc[t];
    if (!Nl[t]) return t;
    var e = Nl[t],
      n;
    for (n in e) if (e.hasOwnProperty(n) && n in ts) return (zc[t] = e[n]);
    return t;
  }
  var es = Pn("animationend"),
    ns = Pn("animationiteration"),
    ls = Pn("animationstart"),
    Fm = Pn("transitionrun"),
    Pm = Pn("transitionstart"),
    Im = Pn("transitioncancel"),
    as = Pn("transitionend"),
    us = new Map(),
    _c =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  _c.push("scrollEnd");
  function je(t, e) {
    us.set(t, e), kn(e, [t]);
  }
  var is = new WeakMap();
  function Oe(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = is.get(t);
      return n !== void 0
        ? n
        : ((e = { value: t, source: e, stack: To(e) }), is.set(t, e), e);
    }
    return { value: t, source: e, stack: To(e) };
  }
  var Ae = [],
    Cl = 0,
    Uc = 0;
  function Vu() {
    for (var t = Cl, e = (Uc = Cl = 0); e < t; ) {
      var n = Ae[e];
      Ae[e++] = null;
      var l = Ae[e];
      Ae[e++] = null;
      var a = Ae[e];
      Ae[e++] = null;
      var i = Ae[e];
      if (((Ae[e++] = null), l !== null && a !== null)) {
        var o = l.pending;
        o === null ? (a.next = a) : ((a.next = o.next), (o.next = a)),
          (l.pending = a);
      }
      i !== 0 && cs(n, a, i);
    }
  }
  function Ku(t, e, n, l) {
    (Ae[Cl++] = t),
      (Ae[Cl++] = e),
      (Ae[Cl++] = n),
      (Ae[Cl++] = l),
      (Uc |= l),
      (t.lanes |= l),
      (t = t.alternate),
      t !== null && (t.lanes |= l);
  }
  function jc(t, e, n, l) {
    return Ku(t, e, n, l), $u(t);
  }
  function zl(t, e) {
    return Ku(t, null, null, e), $u(t);
  }
  function cs(t, e, n) {
    t.lanes |= n;
    var l = t.alternate;
    l !== null && (l.lanes |= n);
    for (var a = !1, i = t.return; i !== null; )
      (i.childLanes |= n),
        (l = i.alternate),
        l !== null && (l.childLanes |= n),
        i.tag === 22 &&
          ((t = i.stateNode), t === null || t._visibility & 1 || (a = !0)),
        (t = i),
        (i = i.return);
    return t.tag === 3
      ? ((i = t.stateNode),
        a &&
          e !== null &&
          ((a = 31 - ve(n)),
          (t = i.hiddenUpdates),
          (l = t[a]),
          l === null ? (t[a] = [e]) : l.push(e),
          (e.lane = n | 536870912)),
        i)
      : null;
  }
  function $u(t) {
    if (50 < Fa) throw ((Fa = 0), (Gf = null), Error(f(185)));
    for (var e = t.return; e !== null; ) (t = e), (e = t.return);
    return t.tag === 3 ? t.stateNode : null;
  }
  var _l = {};
  function ty(t, e, n, l) {
    (this.tag = t),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = l),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function pe(t, e, n, l) {
    return new ty(t, e, n, l);
  }
  function wc(t) {
    return (t = t.prototype), !(!t || !t.isReactComponent);
  }
  function Ie(t, e) {
    var n = t.alternate;
    return (
      n === null
        ? ((n = pe(t.tag, e, t.key, t.mode)),
          (n.elementType = t.elementType),
          (n.type = t.type),
          (n.stateNode = t.stateNode),
          (n.alternate = t),
          (t.alternate = n))
        : ((n.pendingProps = e),
          (n.type = t.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = t.flags & 65011712),
      (n.childLanes = t.childLanes),
      (n.lanes = t.lanes),
      (n.child = t.child),
      (n.memoizedProps = t.memoizedProps),
      (n.memoizedState = t.memoizedState),
      (n.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (n.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (n.sibling = t.sibling),
      (n.index = t.index),
      (n.ref = t.ref),
      (n.refCleanup = t.refCleanup),
      n
    );
  }
  function fs(t, e) {
    t.flags &= 65011714;
    var n = t.alternate;
    return (
      n === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = n.childLanes),
          (t.lanes = n.lanes),
          (t.child = n.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = n.memoizedProps),
          (t.memoizedState = n.memoizedState),
          (t.updateQueue = n.updateQueue),
          (t.type = n.type),
          (e = n.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function Ju(t, e, n, l, a, i) {
    var o = 0;
    if (((l = t), typeof t == "function")) wc(t) && (o = 1);
    else if (typeof t == "string")
      o = n0(t, n, J.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
        ? 27
        : 5;
    else
      t: switch (t) {
        case ft:
          return (t = pe(31, n, e, a)), (t.elementType = ft), (t.lanes = i), t;
        case B:
          return In(n.children, a, i, e);
        case X:
          (o = 8), (a |= 24);
          break;
        case H:
          return (
            (t = pe(12, n, e, a | 2)), (t.elementType = H), (t.lanes = i), t
          );
        case Y:
          return (t = pe(13, n, e, a)), (t.elementType = Y), (t.lanes = i), t;
        case V:
          return (t = pe(19, n, e, a)), (t.elementType = V), (t.lanes = i), t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case k:
              case G:
                o = 10;
                break t;
              case W:
                o = 9;
                break t;
              case Z:
                o = 11;
                break t;
              case F:
                o = 14;
                break t;
              case I:
                (o = 16), (l = null);
                break t;
            }
          (o = 29),
            (n = Error(f(130, t === null ? "null" : typeof t, ""))),
            (l = null);
      }
    return (
      (e = pe(o, n, e, a)), (e.elementType = t), (e.type = l), (e.lanes = i), e
    );
  }
  function In(t, e, n, l) {
    return (t = pe(7, t, l, e)), (t.lanes = n), t;
  }
  function Hc(t, e, n) {
    return (t = pe(6, t, null, e)), (t.lanes = n), t;
  }
  function Bc(t, e, n) {
    return (
      (e = pe(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = n),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var Ul = [],
    jl = 0,
    ku = null,
    Wu = 0,
    Re = [],
    De = 0,
    tl = null,
    tn = 1,
    en = "";
  function el(t, e) {
    (Ul[jl++] = Wu), (Ul[jl++] = ku), (ku = t), (Wu = e);
  }
  function rs(t, e, n) {
    (Re[De++] = tn), (Re[De++] = en), (Re[De++] = tl), (tl = t);
    var l = tn;
    t = en;
    var a = 32 - ve(l) - 1;
    (l &= ~(1 << a)), (n += 1);
    var i = 32 - ve(e) + a;
    if (30 < i) {
      var o = a - (a % 5);
      (i = (l & ((1 << o) - 1)).toString(32)),
        (l >>= o),
        (a -= o),
        (tn = (1 << (32 - ve(e) + a)) | (n << a) | l),
        (en = i + t);
    } else (tn = (1 << i) | (n << a) | l), (en = t);
  }
  function qc(t) {
    t.return !== null && (el(t, 1), rs(t, 1, 0));
  }
  function Yc(t) {
    for (; t === ku; )
      (ku = Ul[--jl]), (Ul[jl] = null), (Wu = Ul[--jl]), (Ul[jl] = null);
    for (; t === tl; )
      (tl = Re[--De]),
        (Re[De] = null),
        (en = Re[--De]),
        (Re[De] = null),
        (tn = Re[--De]),
        (Re[De] = null);
  }
  var ue = null,
    wt = null,
    Tt = !1,
    nl = null,
    Xe = !1,
    Lc = Error(f(519));
  function ll(t) {
    var e = Error(f(418, ""));
    throw (Na(Oe(e, t)), Lc);
  }
  function os(t) {
    var e = t.stateNode,
      n = t.type,
      l = t.memoizedProps;
    switch (((e[te] = t), (e[ie] = l), n)) {
      case "dialog":
        mt("cancel", e), mt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        mt("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Ia.length; n++) mt(Ia[n], e);
        break;
      case "source":
        mt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        mt("error", e), mt("load", e);
        break;
      case "details":
        mt("toggle", e);
        break;
      case "input":
        mt("invalid", e),
          Ao(
            e,
            l.value,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name,
            !0
          ),
          Hu(e);
        break;
      case "select":
        mt("invalid", e);
        break;
      case "textarea":
        mt("invalid", e), Do(e, l.value, l.defaultValue, l.children), Hu(e);
    }
    (n = l.children),
      (typeof n != "string" && typeof n != "number" && typeof n != "bigint") ||
      e.textContent === "" + n ||
      l.suppressHydrationWarning === !0 ||
      Dv(e.textContent, n)
        ? (l.popover != null && (mt("beforetoggle", e), mt("toggle", e)),
          l.onScroll != null && mt("scroll", e),
          l.onScrollEnd != null && mt("scrollend", e),
          l.onClick != null && (e.onclick = Ci),
          (e = !0))
        : (e = !1),
      e || ll(t);
  }
  function ss(t) {
    for (ue = t.return; ue; )
      switch (ue.tag) {
        case 5:
        case 13:
          Xe = !1;
          return;
        case 27:
        case 3:
          Xe = !0;
          return;
        default:
          ue = ue.return;
      }
  }
  function Da(t) {
    if (t !== ue) return !1;
    if (!Tt) return ss(t), (Tt = !0), !1;
    var e = t.tag,
      n;
    if (
      ((n = e !== 3 && e !== 27) &&
        ((n = e === 5) &&
          ((n = t.type),
          (n =
            !(n !== "form" && n !== "button") || lr(t.type, t.memoizedProps))),
        (n = !n)),
      n && wt && ll(t),
      ss(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(f(317));
      t: {
        for (t = t.nextSibling, e = 0; t; ) {
          if (t.nodeType === 8)
            if (((n = t.data), n === "/$")) {
              if (e === 0) {
                wt = He(t.nextSibling);
                break t;
              }
              e--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || e++;
          t = t.nextSibling;
        }
        wt = null;
      }
    } else
      e === 27
        ? ((e = wt), Bn(t.type) ? ((t = cr), (cr = null), (wt = t)) : (wt = e))
        : (wt = ue ? He(t.stateNode.nextSibling) : null);
    return !0;
  }
  function Ma() {
    (wt = ue = null), (Tt = !1);
  }
  function ds() {
    var t = nl;
    return (
      t !== null &&
        (oe === null ? (oe = t) : oe.push.apply(oe, t), (nl = null)),
      t
    );
  }
  function Na(t) {
    nl === null ? (nl = [t]) : nl.push(t);
  }
  var Gc = U(null),
    al = null,
    nn = null;
  function Tn(t, e, n) {
    Q(Gc, e._currentValue), (e._currentValue = n);
  }
  function ln(t) {
    (t._currentValue = Gc.current), K(Gc);
  }
  function Xc(t, e, n) {
    for (; t !== null; ) {
      var l = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), l !== null && (l.childLanes |= e))
          : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e),
        t === n)
      )
        break;
      t = t.return;
    }
  }
  function Qc(t, e, n, l) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null; ) {
      var i = a.dependencies;
      if (i !== null) {
        var o = a.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var v = i;
          i = a;
          for (var g = 0; g < e.length; g++)
            if (v.context === e[g]) {
              (i.lanes |= n),
                (v = i.alternate),
                v !== null && (v.lanes |= n),
                Xc(i.return, n, t),
                l || (o = null);
              break t;
            }
          i = v.next;
        }
      } else if (a.tag === 18) {
        if (((o = a.return), o === null)) throw Error(f(341));
        (o.lanes |= n),
          (i = o.alternate),
          i !== null && (i.lanes |= n),
          Xc(o, n, t),
          (o = null);
      } else o = a.child;
      if (o !== null) o.return = a;
      else
        for (o = a; o !== null; ) {
          if (o === t) {
            o = null;
            break;
          }
          if (((a = o.sibling), a !== null)) {
            (a.return = o.return), (o = a);
            break;
          }
          o = o.return;
        }
      a = o;
    }
  }
  function Ca(t, e, n, l) {
    t = null;
    for (var a = e, i = !1; a !== null; ) {
      if (!i) {
        if ((a.flags & 524288) !== 0) i = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var o = a.alternate;
        if (o === null) throw Error(f(387));
        if (((o = o.memoizedProps), o !== null)) {
          var v = a.type;
          he(a.pendingProps.value, o.value) ||
            (t !== null ? t.push(v) : (t = [v]));
        }
      } else if (a === Yt.current) {
        if (((o = a.alternate), o === null)) throw Error(f(387));
        o.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
          (t !== null ? t.push(uu) : (t = [uu]));
      }
      a = a.return;
    }
    t !== null && Qc(e, t, n, l), (e.flags |= 262144);
  }
  function Fu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!he(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function ul(t) {
    (al = t),
      (nn = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null);
  }
  function ee(t) {
    return vs(al, t);
  }
  function Pu(t, e) {
    return al === null && ul(t), vs(t, e);
  }
  function vs(t, e) {
    var n = e._currentValue;
    if (((e = { context: e, memoizedValue: n, next: null }), nn === null)) {
      if (t === null) throw Error(f(308));
      (nn = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288);
    } else nn = nn.next = e;
    return n;
  }
  var ey =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (n, l) {
                  t.push(l);
                },
              });
            this.abort = function () {
              (e.aborted = !0),
                t.forEach(function (n) {
                  return n();
                });
            };
          },
    ny = u.unstable_scheduleCallback,
    ly = u.unstable_NormalPriority,
    Xt = {
      $$typeof: G,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Zc() {
    return { controller: new ey(), data: new Map(), refCount: 0 };
  }
  function za(t) {
    t.refCount--,
      t.refCount === 0 &&
        ny(ly, function () {
          t.controller.abort();
        });
  }
  var _a = null,
    Vc = 0,
    wl = 0,
    Hl = null;
  function ay(t, e) {
    if (_a === null) {
      var n = (_a = []);
      (Vc = 0),
        (wl = Jf()),
        (Hl = {
          status: "pending",
          value: void 0,
          then: function (l) {
            n.push(l);
          },
        });
    }
    return Vc++, e.then(hs, hs), e;
  }
  function hs() {
    if (--Vc === 0 && _a !== null) {
      Hl !== null && (Hl.status = "fulfilled");
      var t = _a;
      (_a = null), (wl = 0), (Hl = null);
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function uy(t, e) {
    var n = [],
      l = {
        status: "pending",
        value: null,
        reason: null,
        then: function (a) {
          n.push(a);
        },
      };
    return (
      t.then(
        function () {
          (l.status = "fulfilled"), (l.value = e);
          for (var a = 0; a < n.length; a++) (0, n[a])(e);
        },
        function (a) {
          for (l.status = "rejected", l.reason = a, a = 0; a < n.length; a++)
            (0, n[a])(void 0);
        }
      ),
      l
    );
  }
  var ps = M.S;
  M.S = function (t, e) {
    typeof e == "object" &&
      e !== null &&
      typeof e.then == "function" &&
      ay(t, e),
      ps !== null && ps(t, e);
  };
  var il = U(null);
  function Kc() {
    var t = il.current;
    return t !== null ? t : Ct.pooledCache;
  }
  function Iu(t, e) {
    e === null ? Q(il, il.current) : Q(il, e.pool);
  }
  function ms() {
    var t = Kc();
    return t === null ? null : { parent: Xt._currentValue, pool: t };
  }
  var Ua = Error(f(460)),
    ys = Error(f(474)),
    ti = Error(f(542)),
    $c = { then: function () {} };
  function gs(t) {
    return (t = t.status), t === "fulfilled" || t === "rejected";
  }
  function ei() {}
  function bs(t, e, n) {
    switch (
      ((n = t[n]),
      n === void 0 ? t.push(e) : n !== e && (e.then(ei, ei), (e = n)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), Es(t), t);
      default:
        if (typeof e.status == "string") e.then(ei, ei);
        else {
          if (((t = Ct), t !== null && 100 < t.shellSuspendCounter))
            throw Error(f(482));
          (t = e),
            (t.status = "pending"),
            t.then(
              function (l) {
                if (e.status === "pending") {
                  var a = e;
                  (a.status = "fulfilled"), (a.value = l);
                }
              },
              function (l) {
                if (e.status === "pending") {
                  var a = e;
                  (a.status = "rejected"), (a.reason = l);
                }
              }
            );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), Es(t), t);
        }
        throw ((ja = e), Ua);
    }
  }
  var ja = null;
  function Ss() {
    if (ja === null) throw Error(f(459));
    var t = ja;
    return (ja = null), t;
  }
  function Es(t) {
    if (t === Ua || t === ti) throw Error(f(483));
  }
  var xn = !1;
  function Jc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function kc(t, e) {
    (t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        });
  }
  function On(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function An(t, e, n) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (((l = l.shared), (xt & 2) !== 0)) {
      var a = l.pending;
      return (
        a === null ? (e.next = e) : ((e.next = a.next), (a.next = e)),
        (l.pending = e),
        (e = $u(t)),
        cs(t, null, n),
        e
      );
    }
    return Ku(t, l, e, n), $u(t);
  }
  function wa(t, e, n) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (n & 4194048) !== 0))
    ) {
      var l = e.lanes;
      (l &= t.pendingLanes), (n |= l), (e.lanes = n), ho(t, n);
    }
  }
  function Wc(t, e) {
    var n = t.updateQueue,
      l = t.alternate;
    if (l !== null && ((l = l.updateQueue), n === l)) {
      var a = null,
        i = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var o = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null,
          };
          i === null ? (a = i = o) : (i = i.next = o), (n = n.next);
        } while (n !== null);
        i === null ? (a = i = e) : (i = i.next = e);
      } else a = i = e;
      (n = {
        baseState: l.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: i,
        shared: l.shared,
        callbacks: l.callbacks,
      }),
        (t.updateQueue = n);
      return;
    }
    (t = n.lastBaseUpdate),
      t === null ? (n.firstBaseUpdate = e) : (t.next = e),
      (n.lastBaseUpdate = e);
  }
  var Fc = !1;
  function Ha() {
    if (Fc) {
      var t = Hl;
      if (t !== null) throw t;
    }
  }
  function Ba(t, e, n, l) {
    Fc = !1;
    var a = t.updateQueue;
    xn = !1;
    var i = a.firstBaseUpdate,
      o = a.lastBaseUpdate,
      v = a.shared.pending;
    if (v !== null) {
      a.shared.pending = null;
      var g = v,
        A = g.next;
      (g.next = null), o === null ? (i = A) : (o.next = A), (o = g);
      var z = t.alternate;
      z !== null &&
        ((z = z.updateQueue),
        (v = z.lastBaseUpdate),
        v !== o &&
          (v === null ? (z.firstBaseUpdate = A) : (v.next = A),
          (z.lastBaseUpdate = g)));
    }
    if (i !== null) {
      var j = a.baseState;
      (o = 0), (z = A = g = null), (v = i);
      do {
        var D = v.lane & -536870913,
          N = D !== v.lane;
        if (N ? (bt & D) === D : (l & D) === D) {
          D !== 0 && D === wl && (Fc = !0),
            z !== null &&
              (z = z.next =
                {
                  lane: 0,
                  tag: v.tag,
                  payload: v.payload,
                  callback: null,
                  next: null,
                });
          t: {
            var ct = t,
              at = v;
            D = e;
            var Dt = n;
            switch (at.tag) {
              case 1:
                if (((ct = at.payload), typeof ct == "function")) {
                  j = ct.call(Dt, j, D);
                  break t;
                }
                j = ct;
                break t;
              case 3:
                ct.flags = (ct.flags & -65537) | 128;
              case 0:
                if (
                  ((ct = at.payload),
                  (D = typeof ct == "function" ? ct.call(Dt, j, D) : ct),
                  D == null)
                )
                  break t;
                j = b({}, j, D);
                break t;
              case 2:
                xn = !0;
            }
          }
          (D = v.callback),
            D !== null &&
              ((t.flags |= 64),
              N && (t.flags |= 8192),
              (N = a.callbacks),
              N === null ? (a.callbacks = [D]) : N.push(D));
        } else
          (N = {
            lane: D,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null,
          }),
            z === null ? ((A = z = N), (g = j)) : (z = z.next = N),
            (o |= D);
        if (((v = v.next), v === null)) {
          if (((v = a.shared.pending), v === null)) break;
          (N = v),
            (v = N.next),
            (N.next = null),
            (a.lastBaseUpdate = N),
            (a.shared.pending = null);
        }
      } while (!0);
      z === null && (g = j),
        (a.baseState = g),
        (a.firstBaseUpdate = A),
        (a.lastBaseUpdate = z),
        i === null && (a.shared.lanes = 0),
        (Un |= o),
        (t.lanes = o),
        (t.memoizedState = j);
    }
  }
  function Ts(t, e) {
    if (typeof t != "function") throw Error(f(191, t));
    t.call(e);
  }
  function xs(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++) Ts(n[t], e);
  }
  var Bl = U(null),
    ni = U(0);
  function Os(t, e) {
    (t = sn), Q(ni, t), Q(Bl, e), (sn = t | e.baseLanes);
  }
  function Pc() {
    Q(ni, sn), Q(Bl, Bl.current);
  }
  function Ic() {
    (sn = ni.current), K(Bl), K(ni);
  }
  var Rn = 0,
    dt = null,
    At = null,
    Lt = null,
    li = !1,
    ql = !1,
    cl = !1,
    ai = 0,
    qa = 0,
    Yl = null,
    iy = 0;
  function Bt() {
    throw Error(f(321));
  }
  function tf(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!he(t[n], e[n])) return !1;
    return !0;
  }
  function ef(t, e, n, l, a, i) {
    return (
      (Rn = i),
      (dt = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (M.H = t === null || t.memoizedState === null ? cd : fd),
      (cl = !1),
      (i = n(l, a)),
      (cl = !1),
      ql && (i = Rs(e, n, l, a)),
      As(t),
      i
    );
  }
  function As(t) {
    M.H = oi;
    var e = At !== null && At.next !== null;
    if (((Rn = 0), (Lt = At = dt = null), (li = !1), (qa = 0), (Yl = null), e))
      throw Error(f(300));
    t === null ||
      Vt ||
      ((t = t.dependencies), t !== null && Fu(t) && (Vt = !0));
  }
  function Rs(t, e, n, l) {
    dt = t;
    var a = 0;
    do {
      if ((ql && (Yl = null), (qa = 0), (ql = !1), 25 <= a))
        throw Error(f(301));
      if (((a += 1), (Lt = At = null), t.updateQueue != null)) {
        var i = t.updateQueue;
        (i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0);
      }
      (M.H = vy), (i = e(n, l));
    } while (ql);
    return i;
  }
  function cy() {
    var t = M.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Ya(e) : e),
      (t = t.useState()[0]),
      (At !== null ? At.memoizedState : null) !== t && (dt.flags |= 1024),
      e
    );
  }
  function nf() {
    var t = ai !== 0;
    return (ai = 0), t;
  }
  function lf(t, e, n) {
    (e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~n);
  }
  function af(t) {
    if (li) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), (t = t.next);
      }
      li = !1;
    }
    (Rn = 0), (Lt = At = dt = null), (ql = !1), (qa = ai = 0), (Yl = null);
  }
  function fe() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Lt === null ? (dt.memoizedState = Lt = t) : (Lt = Lt.next = t), Lt;
  }
  function Gt() {
    if (At === null) {
      var t = dt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = At.next;
    var e = Lt === null ? dt.memoizedState : Lt.next;
    if (e !== null) (Lt = e), (At = t);
    else {
      if (t === null)
        throw dt.alternate === null ? Error(f(467)) : Error(f(310));
      (At = t),
        (t = {
          memoizedState: At.memoizedState,
          baseState: At.baseState,
          baseQueue: At.baseQueue,
          queue: At.queue,
          next: null,
        }),
        Lt === null ? (dt.memoizedState = Lt = t) : (Lt = Lt.next = t);
    }
    return Lt;
  }
  function uf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ya(t) {
    var e = qa;
    return (
      (qa += 1),
      Yl === null && (Yl = []),
      (t = bs(Yl, t, e)),
      (e = dt),
      (Lt === null ? e.memoizedState : Lt.next) === null &&
        ((e = e.alternate),
        (M.H = e === null || e.memoizedState === null ? cd : fd)),
      t
    );
  }
  function ui(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Ya(t);
      if (t.$$typeof === G) return ee(t);
    }
    throw Error(f(438, String(t)));
  }
  function cf(t) {
    var e = null,
      n = dt.updateQueue;
    if ((n !== null && (e = n.memoCache), e == null)) {
      var l = dt.alternate;
      l !== null &&
        ((l = l.updateQueue),
        l !== null &&
          ((l = l.memoCache),
          l != null &&
            (e = {
              data: l.data.map(function (a) {
                return a.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      n === null && ((n = uf()), (dt.updateQueue = n)),
      (n.memoCache = e),
      (n = e.data[e.index]),
      n === void 0)
    )
      for (n = e.data[e.index] = Array(t), l = 0; l < t; l++) n[l] = vt;
    return e.index++, n;
  }
  function an(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ii(t) {
    var e = Gt();
    return ff(e, At, t);
  }
  function ff(t, e, n) {
    var l = t.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = n;
    var a = t.baseQueue,
      i = l.pending;
    if (i !== null) {
      if (a !== null) {
        var o = a.next;
        (a.next = i.next), (i.next = o);
      }
      (e.baseQueue = a = i), (l.pending = null);
    }
    if (((i = t.baseState), a === null)) t.memoizedState = i;
    else {
      e = a.next;
      var v = (o = null),
        g = null,
        A = e,
        z = !1;
      do {
        var j = A.lane & -536870913;
        if (j !== A.lane ? (bt & j) === j : (Rn & j) === j) {
          var D = A.revertLane;
          if (D === 0)
            g !== null &&
              (g = g.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: A.action,
                  hasEagerState: A.hasEagerState,
                  eagerState: A.eagerState,
                  next: null,
                }),
              j === wl && (z = !0);
          else if ((Rn & D) === D) {
            (A = A.next), D === wl && (z = !0);
            continue;
          } else
            (j = {
              lane: 0,
              revertLane: A.revertLane,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null,
            }),
              g === null ? ((v = g = j), (o = i)) : (g = g.next = j),
              (dt.lanes |= D),
              (Un |= D);
          (j = A.action),
            cl && n(i, j),
            (i = A.hasEagerState ? A.eagerState : n(i, j));
        } else
          (D = {
            lane: j,
            revertLane: A.revertLane,
            action: A.action,
            hasEagerState: A.hasEagerState,
            eagerState: A.eagerState,
            next: null,
          }),
            g === null ? ((v = g = D), (o = i)) : (g = g.next = D),
            (dt.lanes |= j),
            (Un |= j);
        A = A.next;
      } while (A !== null && A !== e);
      if (
        (g === null ? (o = i) : (g.next = v),
        !he(i, t.memoizedState) && ((Vt = !0), z && ((n = Hl), n !== null)))
      )
        throw n;
      (t.memoizedState = i),
        (t.baseState = o),
        (t.baseQueue = g),
        (l.lastRenderedState = i);
    }
    return a === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function rf(t) {
    var e = Gt(),
      n = e.queue;
    if (n === null) throw Error(f(311));
    n.lastRenderedReducer = t;
    var l = n.dispatch,
      a = n.pending,
      i = e.memoizedState;
    if (a !== null) {
      n.pending = null;
      var o = (a = a.next);
      do (i = t(i, o.action)), (o = o.next);
      while (o !== a);
      he(i, e.memoizedState) || (Vt = !0),
        (e.memoizedState = i),
        e.baseQueue === null && (e.baseState = i),
        (n.lastRenderedState = i);
    }
    return [i, l];
  }
  function Ds(t, e, n) {
    var l = dt,
      a = Gt(),
      i = Tt;
    if (i) {
      if (n === void 0) throw Error(f(407));
      n = n();
    } else n = e();
    var o = !he((At || a).memoizedState, n);
    o && ((a.memoizedState = n), (Vt = !0)), (a = a.queue);
    var v = Cs.bind(null, l, a, t);
    if (
      (La(2048, 8, v, [t]),
      a.getSnapshot !== e || o || (Lt !== null && Lt.memoizedState.tag & 1))
    ) {
      if (
        ((l.flags |= 2048),
        Ll(9, ci(), Ns.bind(null, l, a, n, e), null),
        Ct === null)
      )
        throw Error(f(349));
      i || (Rn & 124) !== 0 || Ms(l, e, n);
    }
    return n;
  }
  function Ms(t, e, n) {
    (t.flags |= 16384),
      (t = { getSnapshot: e, value: n }),
      (e = dt.updateQueue),
      e === null
        ? ((e = uf()), (dt.updateQueue = e), (e.stores = [t]))
        : ((n = e.stores), n === null ? (e.stores = [t]) : n.push(t));
  }
  function Ns(t, e, n, l) {
    (e.value = n), (e.getSnapshot = l), zs(e) && _s(t);
  }
  function Cs(t, e, n) {
    return n(function () {
      zs(e) && _s(t);
    });
  }
  function zs(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !he(t, n);
    } catch {
      return !0;
    }
  }
  function _s(t) {
    var e = zl(t, 2);
    e !== null && Se(e, t, 2);
  }
  function of(t) {
    var e = fe();
    if (typeof t == "function") {
      var n = t;
      if (((t = n()), cl)) {
        Ue(!0);
        try {
          n();
        } finally {
          Ue(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: an,
        lastRenderedState: t,
      }),
      e
    );
  }
  function Us(t, e, n, l) {
    return (t.baseState = n), ff(t, At, typeof l == "function" ? l : an);
  }
  function fy(t, e, n, l, a) {
    if (ri(t)) throw Error(f(485));
    if (((t = e.action), t !== null)) {
      var i = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (o) {
          i.listeners.push(o);
        },
      };
      M.T !== null ? n(!0) : (i.isTransition = !1),
        l(i),
        (n = e.pending),
        n === null
          ? ((i.next = e.pending = i), js(e, i))
          : ((i.next = n.next), (e.pending = n.next = i));
    }
  }
  function js(t, e) {
    var n = e.action,
      l = e.payload,
      a = t.state;
    if (e.isTransition) {
      var i = M.T,
        o = {};
      M.T = o;
      try {
        var v = n(a, l),
          g = M.S;
        g !== null && g(o, v), ws(t, e, v);
      } catch (A) {
        sf(t, e, A);
      } finally {
        M.T = i;
      }
    } else
      try {
        (i = n(a, l)), ws(t, e, i);
      } catch (A) {
        sf(t, e, A);
      }
  }
  function ws(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function"
      ? n.then(
          function (l) {
            Hs(t, e, l);
          },
          function (l) {
            return sf(t, e, l);
          }
        )
      : Hs(t, e, n);
  }
  function Hs(t, e, n) {
    (e.status = "fulfilled"),
      (e.value = n),
      Bs(e),
      (t.state = n),
      (e = t.pending),
      e !== null &&
        ((n = e.next),
        n === e ? (t.pending = null) : ((n = n.next), (e.next = n), js(t, n)));
  }
  function sf(t, e, n) {
    var l = t.pending;
    if (((t.pending = null), l !== null)) {
      l = l.next;
      do (e.status = "rejected"), (e.reason = n), Bs(e), (e = e.next);
      while (e !== l);
    }
    t.action = null;
  }
  function Bs(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function qs(t, e) {
    return e;
  }
  function Ys(t, e) {
    if (Tt) {
      var n = Ct.formState;
      if (n !== null) {
        t: {
          var l = dt;
          if (Tt) {
            if (wt) {
              e: {
                for (var a = wt, i = Xe; a.nodeType !== 8; ) {
                  if (!i) {
                    a = null;
                    break e;
                  }
                  if (((a = He(a.nextSibling)), a === null)) {
                    a = null;
                    break e;
                  }
                }
                (i = a.data), (a = i === "F!" || i === "F" ? a : null);
              }
              if (a) {
                (wt = He(a.nextSibling)), (l = a.data === "F!");
                break t;
              }
            }
            ll(l);
          }
          l = !1;
        }
        l && (e = n[0]);
      }
    }
    return (
      (n = fe()),
      (n.memoizedState = n.baseState = e),
      (l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: qs,
        lastRenderedState: e,
      }),
      (n.queue = l),
      (n = ad.bind(null, dt, l)),
      (l.dispatch = n),
      (l = of(!1)),
      (i = mf.bind(null, dt, !1, l.queue)),
      (l = fe()),
      (a = { state: e, dispatch: null, action: t, pending: null }),
      (l.queue = a),
      (n = fy.bind(null, dt, a, i, n)),
      (a.dispatch = n),
      (l.memoizedState = t),
      [e, n, !1]
    );
  }
  function Ls(t) {
    var e = Gt();
    return Gs(e, At, t);
  }
  function Gs(t, e, n) {
    if (
      ((e = ff(t, e, qs)[0]),
      (t = ii(an)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var l = Ya(e);
      } catch (o) {
        throw o === Ua ? ti : o;
      }
    else l = e;
    e = Gt();
    var a = e.queue,
      i = a.dispatch;
    return (
      n !== e.memoizedState &&
        ((dt.flags |= 2048), Ll(9, ci(), ry.bind(null, a, n), null)),
      [l, i, t]
    );
  }
  function ry(t, e) {
    t.action = e;
  }
  function Xs(t) {
    var e = Gt(),
      n = At;
    if (n !== null) return Gs(e, n, t);
    Gt(), (e = e.memoizedState), (n = Gt());
    var l = n.queue.dispatch;
    return (n.memoizedState = t), [e, l, !1];
  }
  function Ll(t, e, n, l) {
    return (
      (t = { tag: t, create: n, deps: l, inst: e, next: null }),
      (e = dt.updateQueue),
      e === null && ((e = uf()), (dt.updateQueue = e)),
      (n = e.lastEffect),
      n === null
        ? (e.lastEffect = t.next = t)
        : ((l = n.next), (n.next = t), (t.next = l), (e.lastEffect = t)),
      t
    );
  }
  function ci() {
    return { destroy: void 0, resource: void 0 };
  }
  function Qs() {
    return Gt().memoizedState;
  }
  function fi(t, e, n, l) {
    var a = fe();
    (l = l === void 0 ? null : l),
      (dt.flags |= t),
      (a.memoizedState = Ll(1 | e, ci(), n, l));
  }
  function La(t, e, n, l) {
    var a = Gt();
    l = l === void 0 ? null : l;
    var i = a.memoizedState.inst;
    At !== null && l !== null && tf(l, At.memoizedState.deps)
      ? (a.memoizedState = Ll(e, i, n, l))
      : ((dt.flags |= t), (a.memoizedState = Ll(1 | e, i, n, l)));
  }
  function Zs(t, e) {
    fi(8390656, 8, t, e);
  }
  function Vs(t, e) {
    La(2048, 8, t, e);
  }
  function Ks(t, e) {
    return La(4, 2, t, e);
  }
  function $s(t, e) {
    return La(4, 4, t, e);
  }
  function Js(t, e) {
    if (typeof e == "function") {
      t = t();
      var n = e(t);
      return function () {
        typeof n == "function" ? n() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function ks(t, e, n) {
    (n = n != null ? n.concat([t]) : null), La(4, 4, Js.bind(null, e, t), n);
  }
  function df() {}
  function Ws(t, e) {
    var n = Gt();
    e = e === void 0 ? null : e;
    var l = n.memoizedState;
    return e !== null && tf(e, l[1]) ? l[0] : ((n.memoizedState = [t, e]), t);
  }
  function Fs(t, e) {
    var n = Gt();
    e = e === void 0 ? null : e;
    var l = n.memoizedState;
    if (e !== null && tf(e, l[1])) return l[0];
    if (((l = t()), cl)) {
      Ue(!0);
      try {
        t();
      } finally {
        Ue(!1);
      }
    }
    return (n.memoizedState = [l, e]), l;
  }
  function vf(t, e, n) {
    return n === void 0 || (Rn & 1073741824) !== 0
      ? (t.memoizedState = e)
      : ((t.memoizedState = n), (t = tv()), (dt.lanes |= t), (Un |= t), n);
  }
  function Ps(t, e, n, l) {
    return he(n, e)
      ? n
      : Bl.current !== null
      ? ((t = vf(t, n, l)), he(t, e) || (Vt = !0), t)
      : (Rn & 42) === 0
      ? ((Vt = !0), (t.memoizedState = n))
      : ((t = tv()), (dt.lanes |= t), (Un |= t), e);
  }
  function Is(t, e, n, l, a) {
    var i = L.p;
    L.p = i !== 0 && 8 > i ? i : 8;
    var o = M.T,
      v = {};
    (M.T = v), mf(t, !1, e, n);
    try {
      var g = a(),
        A = M.S;
      if (
        (A !== null && A(v, g),
        g !== null && typeof g == "object" && typeof g.then == "function")
      ) {
        var z = uy(g, l);
        Ga(t, e, z, be(t));
      } else Ga(t, e, l, be(t));
    } catch (j) {
      Ga(t, e, { then: function () {}, status: "rejected", reason: j }, be());
    } finally {
      (L.p = i), (M.T = o);
    }
  }
  function oy() {}
  function hf(t, e, n, l) {
    if (t.tag !== 5) throw Error(f(476));
    var a = td(t).queue;
    Is(
      t,
      a,
      e,
      $,
      n === null
        ? oy
        : function () {
            return ed(t), n(l);
          }
    );
  }
  function td(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: $,
      baseState: $,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: an,
        lastRenderedState: $,
      },
      next: null,
    };
    var n = {};
    return (
      (e.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: an,
          lastRenderedState: n,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function ed(t) {
    var e = td(t).next.queue;
    Ga(t, e, {}, be());
  }
  function pf() {
    return ee(uu);
  }
  function nd() {
    return Gt().memoizedState;
  }
  function ld() {
    return Gt().memoizedState;
  }
  function sy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = be();
          t = On(n);
          var l = An(e, t, n);
          l !== null && (Se(l, e, n), wa(l, e, n)),
            (e = { cache: Zc() }),
            (t.payload = e);
          return;
      }
      e = e.return;
    }
  }
  function dy(t, e, n) {
    var l = be();
    (n = {
      lane: l,
      revertLane: 0,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      ri(t)
        ? ud(e, n)
        : ((n = jc(t, e, n, l)), n !== null && (Se(n, t, l), id(n, e, l)));
  }
  function ad(t, e, n) {
    var l = be();
    Ga(t, e, n, l);
  }
  function Ga(t, e, n, l) {
    var a = {
      lane: l,
      revertLane: 0,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (ri(t)) ud(e, a);
    else {
      var i = t.alternate;
      if (
        t.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = e.lastRenderedReducer), i !== null)
      )
        try {
          var o = e.lastRenderedState,
            v = i(o, n);
          if (((a.hasEagerState = !0), (a.eagerState = v), he(v, o)))
            return Ku(t, e, a, 0), Ct === null && Vu(), !1;
        } catch {
        } finally {
        }
      if (((n = jc(t, e, a, l)), n !== null))
        return Se(n, t, l), id(n, e, l), !0;
    }
    return !1;
  }
  function mf(t, e, n, l) {
    if (
      ((l = {
        lane: 2,
        revertLane: Jf(),
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      ri(t))
    ) {
      if (e) throw Error(f(479));
    } else (e = jc(t, n, l, 2)), e !== null && Se(e, t, 2);
  }
  function ri(t) {
    var e = t.alternate;
    return t === dt || (e !== null && e === dt);
  }
  function ud(t, e) {
    ql = li = !0;
    var n = t.pending;
    n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
      (t.pending = e);
  }
  function id(t, e, n) {
    if ((n & 4194048) !== 0) {
      var l = e.lanes;
      (l &= t.pendingLanes), (n |= l), (e.lanes = n), ho(t, n);
    }
  }
  var oi = {
      readContext: ee,
      use: ui,
      useCallback: Bt,
      useContext: Bt,
      useEffect: Bt,
      useImperativeHandle: Bt,
      useLayoutEffect: Bt,
      useInsertionEffect: Bt,
      useMemo: Bt,
      useReducer: Bt,
      useRef: Bt,
      useState: Bt,
      useDebugValue: Bt,
      useDeferredValue: Bt,
      useTransition: Bt,
      useSyncExternalStore: Bt,
      useId: Bt,
      useHostTransitionStatus: Bt,
      useFormState: Bt,
      useActionState: Bt,
      useOptimistic: Bt,
      useMemoCache: Bt,
      useCacheRefresh: Bt,
    },
    cd = {
      readContext: ee,
      use: ui,
      useCallback: function (t, e) {
        return (fe().memoizedState = [t, e === void 0 ? null : e]), t;
      },
      useContext: ee,
      useEffect: Zs,
      useImperativeHandle: function (t, e, n) {
        (n = n != null ? n.concat([t]) : null),
          fi(4194308, 4, Js.bind(null, e, t), n);
      },
      useLayoutEffect: function (t, e) {
        return fi(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        fi(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var n = fe();
        e = e === void 0 ? null : e;
        var l = t();
        if (cl) {
          Ue(!0);
          try {
            t();
          } finally {
            Ue(!1);
          }
        }
        return (n.memoizedState = [l, e]), l;
      },
      useReducer: function (t, e, n) {
        var l = fe();
        if (n !== void 0) {
          var a = n(e);
          if (cl) {
            Ue(!0);
            try {
              n(e);
            } finally {
              Ue(!1);
            }
          }
        } else a = e;
        return (
          (l.memoizedState = l.baseState = a),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: a,
          }),
          (l.queue = t),
          (t = t.dispatch = dy.bind(null, dt, t)),
          [l.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = fe();
        return (t = { current: t }), (e.memoizedState = t);
      },
      useState: function (t) {
        t = of(t);
        var e = t.queue,
          n = ad.bind(null, dt, e);
        return (e.dispatch = n), [t.memoizedState, n];
      },
      useDebugValue: df,
      useDeferredValue: function (t, e) {
        var n = fe();
        return vf(n, t, e);
      },
      useTransition: function () {
        var t = of(!1);
        return (
          (t = Is.bind(null, dt, t.queue, !0, !1)),
          (fe().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, n) {
        var l = dt,
          a = fe();
        if (Tt) {
          if (n === void 0) throw Error(f(407));
          n = n();
        } else {
          if (((n = e()), Ct === null)) throw Error(f(349));
          (bt & 124) !== 0 || Ms(l, e, n);
        }
        a.memoizedState = n;
        var i = { value: n, getSnapshot: e };
        return (
          (a.queue = i),
          Zs(Cs.bind(null, l, i, t), [t]),
          (l.flags |= 2048),
          Ll(9, ci(), Ns.bind(null, l, i, n, e), null),
          n
        );
      },
      useId: function () {
        var t = fe(),
          e = Ct.identifierPrefix;
        if (Tt) {
          var n = en,
            l = tn;
          (n = (l & ~(1 << (32 - ve(l) - 1))).toString(32) + n),
            (e = "«" + e + "R" + n),
            (n = ai++),
            0 < n && (e += "H" + n.toString(32)),
            (e += "»");
        } else (n = iy++), (e = "«" + e + "r" + n.toString(32) + "»");
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: pf,
      useFormState: Ys,
      useActionState: Ys,
      useOptimistic: function (t) {
        var e = fe();
        e.memoizedState = e.baseState = t;
        var n = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = n),
          (e = mf.bind(null, dt, !0, n)),
          (n.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: cf,
      useCacheRefresh: function () {
        return (fe().memoizedState = sy.bind(null, dt));
      },
    },
    fd = {
      readContext: ee,
      use: ui,
      useCallback: Ws,
      useContext: ee,
      useEffect: Vs,
      useImperativeHandle: ks,
      useInsertionEffect: Ks,
      useLayoutEffect: $s,
      useMemo: Fs,
      useReducer: ii,
      useRef: Qs,
      useState: function () {
        return ii(an);
      },
      useDebugValue: df,
      useDeferredValue: function (t, e) {
        var n = Gt();
        return Ps(n, At.memoizedState, t, e);
      },
      useTransition: function () {
        var t = ii(an)[0],
          e = Gt().memoizedState;
        return [typeof t == "boolean" ? t : Ya(t), e];
      },
      useSyncExternalStore: Ds,
      useId: nd,
      useHostTransitionStatus: pf,
      useFormState: Ls,
      useActionState: Ls,
      useOptimistic: function (t, e) {
        var n = Gt();
        return Us(n, At, t, e);
      },
      useMemoCache: cf,
      useCacheRefresh: ld,
    },
    vy = {
      readContext: ee,
      use: ui,
      useCallback: Ws,
      useContext: ee,
      useEffect: Vs,
      useImperativeHandle: ks,
      useInsertionEffect: Ks,
      useLayoutEffect: $s,
      useMemo: Fs,
      useReducer: rf,
      useRef: Qs,
      useState: function () {
        return rf(an);
      },
      useDebugValue: df,
      useDeferredValue: function (t, e) {
        var n = Gt();
        return At === null ? vf(n, t, e) : Ps(n, At.memoizedState, t, e);
      },
      useTransition: function () {
        var t = rf(an)[0],
          e = Gt().memoizedState;
        return [typeof t == "boolean" ? t : Ya(t), e];
      },
      useSyncExternalStore: Ds,
      useId: nd,
      useHostTransitionStatus: pf,
      useFormState: Xs,
      useActionState: Xs,
      useOptimistic: function (t, e) {
        var n = Gt();
        return At !== null
          ? Us(n, At, t, e)
          : ((n.baseState = t), [t, n.queue.dispatch]);
      },
      useMemoCache: cf,
      useCacheRefresh: ld,
    },
    Gl = null,
    Xa = 0;
  function si(t) {
    var e = Xa;
    return (Xa += 1), Gl === null && (Gl = []), bs(Gl, t, e);
  }
  function Qa(t, e) {
    (e = e.props.ref), (t.ref = e !== void 0 ? e : null);
  }
  function di(t, e) {
    throw e.$$typeof === R
      ? Error(f(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          f(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t
          )
        ));
  }
  function rd(t) {
    var e = t._init;
    return e(t._payload);
  }
  function od(t) {
    function e(x, E) {
      if (t) {
        var O = x.deletions;
        O === null ? ((x.deletions = [E]), (x.flags |= 16)) : O.push(E);
      }
    }
    function n(x, E) {
      if (!t) return null;
      for (; E !== null; ) e(x, E), (E = E.sibling);
      return null;
    }
    function l(x) {
      for (var E = new Map(); x !== null; )
        x.key !== null ? E.set(x.key, x) : E.set(x.index, x), (x = x.sibling);
      return E;
    }
    function a(x, E) {
      return (x = Ie(x, E)), (x.index = 0), (x.sibling = null), x;
    }
    function i(x, E, O) {
      return (
        (x.index = O),
        t
          ? ((O = x.alternate),
            O !== null
              ? ((O = O.index), O < E ? ((x.flags |= 67108866), E) : O)
              : ((x.flags |= 67108866), E))
          : ((x.flags |= 1048576), E)
      );
    }
    function o(x) {
      return t && x.alternate === null && (x.flags |= 67108866), x;
    }
    function v(x, E, O, _) {
      return E === null || E.tag !== 6
        ? ((E = Hc(O, x.mode, _)), (E.return = x), E)
        : ((E = a(E, O)), (E.return = x), E);
    }
    function g(x, E, O, _) {
      var P = O.type;
      return P === B
        ? z(x, E, O.props.children, _, O.key)
        : E !== null &&
          (E.elementType === P ||
            (typeof P == "object" &&
              P !== null &&
              P.$$typeof === I &&
              rd(P) === E.type))
        ? ((E = a(E, O.props)), Qa(E, O), (E.return = x), E)
        : ((E = Ju(O.type, O.key, O.props, null, x.mode, _)),
          Qa(E, O),
          (E.return = x),
          E);
    }
    function A(x, E, O, _) {
      return E === null ||
        E.tag !== 4 ||
        E.stateNode.containerInfo !== O.containerInfo ||
        E.stateNode.implementation !== O.implementation
        ? ((E = Bc(O, x.mode, _)), (E.return = x), E)
        : ((E = a(E, O.children || [])), (E.return = x), E);
    }
    function z(x, E, O, _, P) {
      return E === null || E.tag !== 7
        ? ((E = In(O, x.mode, _, P)), (E.return = x), E)
        : ((E = a(E, O)), (E.return = x), E);
    }
    function j(x, E, O) {
      if (
        (typeof E == "string" && E !== "") ||
        typeof E == "number" ||
        typeof E == "bigint"
      )
        return (E = Hc("" + E, x.mode, O)), (E.return = x), E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case C:
            return (
              (O = Ju(E.type, E.key, E.props, null, x.mode, O)),
              Qa(O, E),
              (O.return = x),
              O
            );
          case w:
            return (E = Bc(E, x.mode, O)), (E.return = x), E;
          case I:
            var _ = E._init;
            return (E = _(E._payload)), j(x, E, O);
        }
        if (yt(E) || et(E))
          return (E = In(E, x.mode, O, null)), (E.return = x), E;
        if (typeof E.then == "function") return j(x, si(E), O);
        if (E.$$typeof === G) return j(x, Pu(x, E), O);
        di(x, E);
      }
      return null;
    }
    function D(x, E, O, _) {
      var P = E !== null ? E.key : null;
      if (
        (typeof O == "string" && O !== "") ||
        typeof O == "number" ||
        typeof O == "bigint"
      )
        return P !== null ? null : v(x, E, "" + O, _);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case C:
            return O.key === P ? g(x, E, O, _) : null;
          case w:
            return O.key === P ? A(x, E, O, _) : null;
          case I:
            return (P = O._init), (O = P(O._payload)), D(x, E, O, _);
        }
        if (yt(O) || et(O)) return P !== null ? null : z(x, E, O, _, null);
        if (typeof O.then == "function") return D(x, E, si(O), _);
        if (O.$$typeof === G) return D(x, E, Pu(x, O), _);
        di(x, O);
      }
      return null;
    }
    function N(x, E, O, _, P) {
      if (
        (typeof _ == "string" && _ !== "") ||
        typeof _ == "number" ||
        typeof _ == "bigint"
      )
        return (x = x.get(O) || null), v(E, x, "" + _, P);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case C:
            return (
              (x = x.get(_.key === null ? O : _.key) || null), g(E, x, _, P)
            );
          case w:
            return (
              (x = x.get(_.key === null ? O : _.key) || null), A(E, x, _, P)
            );
          case I:
            var ht = _._init;
            return (_ = ht(_._payload)), N(x, E, O, _, P);
        }
        if (yt(_) || et(_)) return (x = x.get(O) || null), z(E, x, _, P, null);
        if (typeof _.then == "function") return N(x, E, O, si(_), P);
        if (_.$$typeof === G) return N(x, E, O, Pu(E, _), P);
        di(E, _);
      }
      return null;
    }
    function ct(x, E, O, _) {
      for (
        var P = null, ht = null, tt = E, ut = (E = 0), $t = null;
        tt !== null && ut < O.length;
        ut++
      ) {
        tt.index > ut ? (($t = tt), (tt = null)) : ($t = tt.sibling);
        var St = D(x, tt, O[ut], _);
        if (St === null) {
          tt === null && (tt = $t);
          break;
        }
        t && tt && St.alternate === null && e(x, tt),
          (E = i(St, E, ut)),
          ht === null ? (P = St) : (ht.sibling = St),
          (ht = St),
          (tt = $t);
      }
      if (ut === O.length) return n(x, tt), Tt && el(x, ut), P;
      if (tt === null) {
        for (; ut < O.length; ut++)
          (tt = j(x, O[ut], _)),
            tt !== null &&
              ((E = i(tt, E, ut)),
              ht === null ? (P = tt) : (ht.sibling = tt),
              (ht = tt));
        return Tt && el(x, ut), P;
      }
      for (tt = l(tt); ut < O.length; ut++)
        ($t = N(tt, x, ut, O[ut], _)),
          $t !== null &&
            (t &&
              $t.alternate !== null &&
              tt.delete($t.key === null ? ut : $t.key),
            (E = i($t, E, ut)),
            ht === null ? (P = $t) : (ht.sibling = $t),
            (ht = $t));
      return (
        t &&
          tt.forEach(function (Xn) {
            return e(x, Xn);
          }),
        Tt && el(x, ut),
        P
      );
    }
    function at(x, E, O, _) {
      if (O == null) throw Error(f(151));
      for (
        var P = null, ht = null, tt = E, ut = (E = 0), $t = null, St = O.next();
        tt !== null && !St.done;
        ut++, St = O.next()
      ) {
        tt.index > ut ? (($t = tt), (tt = null)) : ($t = tt.sibling);
        var Xn = D(x, tt, St.value, _);
        if (Xn === null) {
          tt === null && (tt = $t);
          break;
        }
        t && tt && Xn.alternate === null && e(x, tt),
          (E = i(Xn, E, ut)),
          ht === null ? (P = Xn) : (ht.sibling = Xn),
          (ht = Xn),
          (tt = $t);
      }
      if (St.done) return n(x, tt), Tt && el(x, ut), P;
      if (tt === null) {
        for (; !St.done; ut++, St = O.next())
          (St = j(x, St.value, _)),
            St !== null &&
              ((E = i(St, E, ut)),
              ht === null ? (P = St) : (ht.sibling = St),
              (ht = St));
        return Tt && el(x, ut), P;
      }
      for (tt = l(tt); !St.done; ut++, St = O.next())
        (St = N(tt, x, ut, St.value, _)),
          St !== null &&
            (t &&
              St.alternate !== null &&
              tt.delete(St.key === null ? ut : St.key),
            (E = i(St, E, ut)),
            ht === null ? (P = St) : (ht.sibling = St),
            (ht = St));
      return (
        t &&
          tt.forEach(function (h0) {
            return e(x, h0);
          }),
        Tt && el(x, ut),
        P
      );
    }
    function Dt(x, E, O, _) {
      if (
        (typeof O == "object" &&
          O !== null &&
          O.type === B &&
          O.key === null &&
          (O = O.props.children),
        typeof O == "object" && O !== null)
      ) {
        switch (O.$$typeof) {
          case C:
            t: {
              for (var P = O.key; E !== null; ) {
                if (E.key === P) {
                  if (((P = O.type), P === B)) {
                    if (E.tag === 7) {
                      n(x, E.sibling),
                        (_ = a(E, O.props.children)),
                        (_.return = x),
                        (x = _);
                      break t;
                    }
                  } else if (
                    E.elementType === P ||
                    (typeof P == "object" &&
                      P !== null &&
                      P.$$typeof === I &&
                      rd(P) === E.type)
                  ) {
                    n(x, E.sibling),
                      (_ = a(E, O.props)),
                      Qa(_, O),
                      (_.return = x),
                      (x = _);
                    break t;
                  }
                  n(x, E);
                  break;
                } else e(x, E);
                E = E.sibling;
              }
              O.type === B
                ? ((_ = In(O.props.children, x.mode, _, O.key)),
                  (_.return = x),
                  (x = _))
                : ((_ = Ju(O.type, O.key, O.props, null, x.mode, _)),
                  Qa(_, O),
                  (_.return = x),
                  (x = _));
            }
            return o(x);
          case w:
            t: {
              for (P = O.key; E !== null; ) {
                if (E.key === P)
                  if (
                    E.tag === 4 &&
                    E.stateNode.containerInfo === O.containerInfo &&
                    E.stateNode.implementation === O.implementation
                  ) {
                    n(x, E.sibling),
                      (_ = a(E, O.children || [])),
                      (_.return = x),
                      (x = _);
                    break t;
                  } else {
                    n(x, E);
                    break;
                  }
                else e(x, E);
                E = E.sibling;
              }
              (_ = Bc(O, x.mode, _)), (_.return = x), (x = _);
            }
            return o(x);
          case I:
            return (P = O._init), (O = P(O._payload)), Dt(x, E, O, _);
        }
        if (yt(O)) return ct(x, E, O, _);
        if (et(O)) {
          if (((P = et(O)), typeof P != "function")) throw Error(f(150));
          return (O = P.call(O)), at(x, E, O, _);
        }
        if (typeof O.then == "function") return Dt(x, E, si(O), _);
        if (O.$$typeof === G) return Dt(x, E, Pu(x, O), _);
        di(x, O);
      }
      return (typeof O == "string" && O !== "") ||
        typeof O == "number" ||
        typeof O == "bigint"
        ? ((O = "" + O),
          E !== null && E.tag === 6
            ? (n(x, E.sibling), (_ = a(E, O)), (_.return = x), (x = _))
            : (n(x, E), (_ = Hc(O, x.mode, _)), (_.return = x), (x = _)),
          o(x))
        : n(x, E);
    }
    return function (x, E, O, _) {
      try {
        Xa = 0;
        var P = Dt(x, E, O, _);
        return (Gl = null), P;
      } catch (tt) {
        if (tt === Ua || tt === ti) throw tt;
        var ht = pe(29, tt, null, x.mode);
        return (ht.lanes = _), (ht.return = x), ht;
      } finally {
      }
    };
  }
  var Xl = od(!0),
    sd = od(!1),
    Me = U(null),
    Qe = null;
  function Dn(t) {
    var e = t.alternate;
    Q(Qt, Qt.current & 1),
      Q(Me, t),
      Qe === null &&
        (e === null || Bl.current !== null || e.memoizedState !== null) &&
        (Qe = t);
  }
  function dd(t) {
    if (t.tag === 22) {
      if ((Q(Qt, Qt.current), Q(Me, t), Qe === null)) {
        var e = t.alternate;
        e !== null && e.memoizedState !== null && (Qe = t);
      }
    } else Mn();
  }
  function Mn() {
    Q(Qt, Qt.current), Q(Me, Me.current);
  }
  function un(t) {
    K(Me), Qe === t && (Qe = null), K(Qt);
  }
  var Qt = U(0);
  function vi(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || ir(n))
        )
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        (e.child.return = e), (e = e.child);
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      (e.sibling.return = e.return), (e = e.sibling);
    }
    return null;
  }
  function yf(t, e, n, l) {
    (e = t.memoizedState),
      (n = n(l, e)),
      (n = n == null ? e : b({}, e, n)),
      (t.memoizedState = n),
      t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var gf = {
    enqueueSetState: function (t, e, n) {
      t = t._reactInternals;
      var l = be(),
        a = On(l);
      (a.payload = e),
        n != null && (a.callback = n),
        (e = An(t, a, l)),
        e !== null && (Se(e, t, l), wa(e, t, l));
    },
    enqueueReplaceState: function (t, e, n) {
      t = t._reactInternals;
      var l = be(),
        a = On(l);
      (a.tag = 1),
        (a.payload = e),
        n != null && (a.callback = n),
        (e = An(t, a, l)),
        e !== null && (Se(e, t, l), wa(e, t, l));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var n = be(),
        l = On(n);
      (l.tag = 2),
        e != null && (l.callback = e),
        (e = An(t, l, n)),
        e !== null && (Se(e, t, n), wa(e, t, n));
    },
  };
  function vd(t, e, n, l, a, i, o) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(l, i, o)
        : e.prototype && e.prototype.isPureReactComponent
        ? !Aa(n, l) || !Aa(a, i)
        : !0
    );
  }
  function hd(t, e, n, l) {
    (t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(n, l),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(n, l),
      e.state !== t && gf.enqueueReplaceState(e, e.state, null);
  }
  function fl(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var l in e) l !== "ref" && (n[l] = e[l]);
    }
    if ((t = t.defaultProps)) {
      n === e && (n = b({}, n));
      for (var a in t) n[a] === void 0 && (n[a] = t[a]);
    }
    return n;
  }
  var hi =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var e = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof t == "object" &&
                t !== null &&
                typeof t.message == "string"
                  ? String(t.message)
                  : String(t),
              error: t,
            });
            if (!window.dispatchEvent(e)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", t);
            return;
          }
          console.error(t);
        };
  function pd(t) {
    hi(t);
  }
  function md(t) {
    console.error(t);
  }
  function yd(t) {
    hi(t);
  }
  function pi(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function gd(t, e, n) {
    try {
      var l = t.onCaughtError;
      l(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function bf(t, e, n) {
    return (
      (n = On(n)),
      (n.tag = 3),
      (n.payload = { element: null }),
      (n.callback = function () {
        pi(t, e);
      }),
      n
    );
  }
  function bd(t) {
    return (t = On(t)), (t.tag = 3), t;
  }
  function Sd(t, e, n, l) {
    var a = n.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var i = l.value;
      (t.payload = function () {
        return a(i);
      }),
        (t.callback = function () {
          gd(e, n, l);
        });
    }
    var o = n.stateNode;
    o !== null &&
      typeof o.componentDidCatch == "function" &&
      (t.callback = function () {
        gd(e, n, l),
          typeof a != "function" &&
            (jn === null ? (jn = new Set([this])) : jn.add(this));
        var v = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: v !== null ? v : "",
        });
      });
  }
  function hy(t, e, n, l, a) {
    if (
      ((n.flags |= 32768),
      l !== null && typeof l == "object" && typeof l.then == "function")
    ) {
      if (
        ((e = n.alternate),
        e !== null && Ca(e, n, a, !0),
        (n = Me.current),
        n !== null)
      ) {
        switch (n.tag) {
          case 13:
            return (
              Qe === null ? Qf() : n.alternate === null && Ht === 0 && (Ht = 3),
              (n.flags &= -257),
              (n.flags |= 65536),
              (n.lanes = a),
              l === $c
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null ? (n.updateQueue = new Set([l])) : e.add(l),
                  Vf(t, l, a)),
              !1
            );
          case 22:
            return (
              (n.flags |= 65536),
              l === $c
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([l]),
                      }),
                      (n.updateQueue = e))
                    : ((n = e.retryQueue),
                      n === null ? (e.retryQueue = new Set([l])) : n.add(l)),
                  Vf(t, l, a)),
              !1
            );
        }
        throw Error(f(435, n.tag));
      }
      return Vf(t, l, a), Qf(), !1;
    }
    if (Tt)
      return (
        (e = Me.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = a),
            l !== Lc && ((t = Error(f(422), { cause: l })), Na(Oe(t, n))))
          : (l !== Lc && ((e = Error(f(423), { cause: l })), Na(Oe(e, n))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (a &= -a),
            (t.lanes |= a),
            (l = Oe(l, n)),
            (a = bf(t.stateNode, l, a)),
            Wc(t, a),
            Ht !== 4 && (Ht = 2)),
        !1
      );
    var i = Error(f(520), { cause: l });
    if (
      ((i = Oe(i, n)),
      Wa === null ? (Wa = [i]) : Wa.push(i),
      Ht !== 4 && (Ht = 2),
      e === null)
    )
      return !0;
    (l = Oe(l, n)), (n = e);
    do {
      switch (n.tag) {
        case 3:
          return (
            (n.flags |= 65536),
            (t = a & -a),
            (n.lanes |= t),
            (t = bf(n.stateNode, l, t)),
            Wc(n, t),
            !1
          );
        case 1:
          if (
            ((e = n.type),
            (i = n.stateNode),
            (n.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (jn === null || !jn.has(i)))))
          )
            return (
              (n.flags |= 65536),
              (a &= -a),
              (n.lanes |= a),
              (a = bd(a)),
              Sd(a, t, n, l),
              Wc(n, a),
              !1
            );
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Ed = Error(f(461)),
    Vt = !1;
  function kt(t, e, n, l) {
    e.child = t === null ? sd(e, null, n, l) : Xl(e, t.child, n, l);
  }
  function Td(t, e, n, l, a) {
    n = n.render;
    var i = e.ref;
    if ("ref" in l) {
      var o = {};
      for (var v in l) v !== "ref" && (o[v] = l[v]);
    } else o = l;
    return (
      ul(e),
      (l = ef(t, e, n, o, i, a)),
      (v = nf()),
      t !== null && !Vt
        ? (lf(t, e, a), cn(t, e, a))
        : (Tt && v && qc(e), (e.flags |= 1), kt(t, e, l, a), e.child)
    );
  }
  function xd(t, e, n, l, a) {
    if (t === null) {
      var i = n.type;
      return typeof i == "function" &&
        !wc(i) &&
        i.defaultProps === void 0 &&
        n.compare === null
        ? ((e.tag = 15), (e.type = i), Od(t, e, i, l, a))
        : ((t = Ju(n.type, null, l, e, e.mode, a)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((i = t.child), !Df(t, a))) {
      var o = i.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : Aa), n(o, l) && t.ref === e.ref)
      )
        return cn(t, e, a);
    }
    return (
      (e.flags |= 1),
      (t = Ie(i, l)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function Od(t, e, n, l, a) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Aa(i, l) && t.ref === e.ref)
        if (((Vt = !1), (e.pendingProps = l = i), Df(t, a)))
          (t.flags & 131072) !== 0 && (Vt = !0);
        else return (e.lanes = t.lanes), cn(t, e, a);
    }
    return Sf(t, e, n, l, a);
  }
  function Ad(t, e, n) {
    var l = e.pendingProps,
      a = l.children,
      i = t !== null ? t.memoizedState : null;
    if (l.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (((l = i !== null ? i.baseLanes | n : n), t !== null)) {
          for (a = e.child = t.child, i = 0; a !== null; )
            (i = i | a.lanes | a.childLanes), (a = a.sibling);
          e.childLanes = i & ~l;
        } else (e.childLanes = 0), (e.child = null);
        return Rd(t, e, l, n);
      }
      if ((n & 536870912) !== 0)
        (e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && Iu(e, i !== null ? i.cachePool : null),
          i !== null ? Os(e, i) : Pc(),
          dd(e);
      else
        return (
          (e.lanes = e.childLanes = 536870912),
          Rd(t, e, i !== null ? i.baseLanes | n : n, n)
        );
    } else
      i !== null
        ? (Iu(e, i.cachePool), Os(e, i), Mn(), (e.memoizedState = null))
        : (t !== null && Iu(e, null), Pc(), Mn());
    return kt(t, e, a, n), e.child;
  }
  function Rd(t, e, n, l) {
    var a = Kc();
    return (
      (a = a === null ? null : { parent: Xt._currentValue, pool: a }),
      (e.memoizedState = { baseLanes: n, cachePool: a }),
      t !== null && Iu(e, null),
      Pc(),
      dd(e),
      t !== null && Ca(t, e, l, !0),
      null
    );
  }
  function mi(t, e) {
    var n = e.ref;
    if (n === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object") throw Error(f(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Sf(t, e, n, l, a) {
    return (
      ul(e),
      (n = ef(t, e, n, l, void 0, a)),
      (l = nf()),
      t !== null && !Vt
        ? (lf(t, e, a), cn(t, e, a))
        : (Tt && l && qc(e), (e.flags |= 1), kt(t, e, n, a), e.child)
    );
  }
  function Dd(t, e, n, l, a, i) {
    return (
      ul(e),
      (e.updateQueue = null),
      (n = Rs(e, l, n, a)),
      As(t),
      (l = nf()),
      t !== null && !Vt
        ? (lf(t, e, i), cn(t, e, i))
        : (Tt && l && qc(e), (e.flags |= 1), kt(t, e, n, i), e.child)
    );
  }
  function Md(t, e, n, l, a) {
    if ((ul(e), e.stateNode === null)) {
      var i = _l,
        o = n.contextType;
      typeof o == "object" && o !== null && (i = ee(o)),
        (i = new n(l, i)),
        (e.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = gf),
        (e.stateNode = i),
        (i._reactInternals = e),
        (i = e.stateNode),
        (i.props = l),
        (i.state = e.memoizedState),
        (i.refs = {}),
        Jc(e),
        (o = n.contextType),
        (i.context = typeof o == "object" && o !== null ? ee(o) : _l),
        (i.state = e.memoizedState),
        (o = n.getDerivedStateFromProps),
        typeof o == "function" && (yf(e, n, o, l), (i.state = e.memoizedState)),
        typeof n.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((o = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          o !== i.state && gf.enqueueReplaceState(i, i.state, null),
          Ba(e, l, i, a),
          Ha(),
          (i.state = e.memoizedState)),
        typeof i.componentDidMount == "function" && (e.flags |= 4194308),
        (l = !0);
    } else if (t === null) {
      i = e.stateNode;
      var v = e.memoizedProps,
        g = fl(n, v);
      i.props = g;
      var A = i.context,
        z = n.contextType;
      (o = _l), typeof z == "object" && z !== null && (o = ee(z));
      var j = n.getDerivedStateFromProps;
      (z =
        typeof j == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (v = e.pendingProps !== v),
        z ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((v || A !== o) && hd(e, i, l, o)),
        (xn = !1);
      var D = e.memoizedState;
      (i.state = D),
        Ba(e, l, i, a),
        Ha(),
        (A = e.memoizedState),
        v || D !== A || xn
          ? (typeof j == "function" && (yf(e, n, j, l), (A = e.memoizedState)),
            (g = xn || vd(e, n, g, l, D, A, o))
              ? (z ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = l),
                (e.memoizedState = A)),
            (i.props = l),
            (i.state = A),
            (i.context = o),
            (l = g))
          : (typeof i.componentDidMount == "function" && (e.flags |= 4194308),
            (l = !1));
    } else {
      (i = e.stateNode),
        kc(t, e),
        (o = e.memoizedProps),
        (z = fl(n, o)),
        (i.props = z),
        (j = e.pendingProps),
        (D = i.context),
        (A = n.contextType),
        (g = _l),
        typeof A == "object" && A !== null && (g = ee(A)),
        (v = n.getDerivedStateFromProps),
        (A =
          typeof v == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((o !== j || D !== g) && hd(e, i, l, g)),
        (xn = !1),
        (D = e.memoizedState),
        (i.state = D),
        Ba(e, l, i, a),
        Ha();
      var N = e.memoizedState;
      o !== j ||
      D !== N ||
      xn ||
      (t !== null && t.dependencies !== null && Fu(t.dependencies))
        ? (typeof v == "function" && (yf(e, n, v, l), (N = e.memoizedState)),
          (z =
            xn ||
            vd(e, n, z, l, D, N, g) ||
            (t !== null && t.dependencies !== null && Fu(t.dependencies)))
            ? (A ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(l, N, g),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(l, N, g)),
              typeof i.componentDidUpdate == "function" && (e.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (o === t.memoizedProps && D === t.memoizedState) ||
                (e.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (o === t.memoizedProps && D === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = l),
              (e.memoizedState = N)),
          (i.props = l),
          (i.state = N),
          (i.context = g),
          (l = z))
        : (typeof i.componentDidUpdate != "function" ||
            (o === t.memoizedProps && D === t.memoizedState) ||
            (e.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (o === t.memoizedProps && D === t.memoizedState) ||
            (e.flags |= 1024),
          (l = !1));
    }
    return (
      (i = l),
      mi(t, e),
      (l = (e.flags & 128) !== 0),
      i || l
        ? ((i = e.stateNode),
          (n =
            l && typeof n.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (e.flags |= 1),
          t !== null && l
            ? ((e.child = Xl(e, t.child, null, a)),
              (e.child = Xl(e, null, n, a)))
            : kt(t, e, n, a),
          (e.memoizedState = i.state),
          (t = e.child))
        : (t = cn(t, e, a)),
      t
    );
  }
  function Nd(t, e, n, l) {
    return Ma(), (e.flags |= 256), kt(t, e, n, l), e.child;
  }
  var Ef = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Tf(t) {
    return { baseLanes: t, cachePool: ms() };
  }
  function xf(t, e, n) {
    return (t = t !== null ? t.childLanes & ~n : 0), e && (t |= Ne), t;
  }
  function Cd(t, e, n) {
    var l = e.pendingProps,
      a = !1,
      i = (e.flags & 128) !== 0,
      o;
    if (
      ((o = i) ||
        (o =
          t !== null && t.memoizedState === null ? !1 : (Qt.current & 2) !== 0),
      o && ((a = !0), (e.flags &= -129)),
      (o = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (Tt) {
        if ((a ? Dn(e) : Mn(), Tt)) {
          var v = wt,
            g;
          if ((g = v)) {
            t: {
              for (g = v, v = Xe; g.nodeType !== 8; ) {
                if (!v) {
                  v = null;
                  break t;
                }
                if (((g = He(g.nextSibling)), g === null)) {
                  v = null;
                  break t;
                }
              }
              v = g;
            }
            v !== null
              ? ((e.memoizedState = {
                  dehydrated: v,
                  treeContext: tl !== null ? { id: tn, overflow: en } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (g = pe(18, null, null, 0)),
                (g.stateNode = v),
                (g.return = e),
                (e.child = g),
                (ue = e),
                (wt = null),
                (g = !0))
              : (g = !1);
          }
          g || ll(e);
        }
        if (
          ((v = e.memoizedState),
          v !== null && ((v = v.dehydrated), v !== null))
        )
          return ir(v) ? (e.lanes = 32) : (e.lanes = 536870912), null;
        un(e);
      }
      return (
        (v = l.children),
        (l = l.fallback),
        a
          ? (Mn(),
            (a = e.mode),
            (v = yi({ mode: "hidden", children: v }, a)),
            (l = In(l, a, n, null)),
            (v.return = e),
            (l.return = e),
            (v.sibling = l),
            (e.child = v),
            (a = e.child),
            (a.memoizedState = Tf(n)),
            (a.childLanes = xf(t, o, n)),
            (e.memoizedState = Ef),
            l)
          : (Dn(e), Of(e, v))
      );
    }
    if (
      ((g = t.memoizedState), g !== null && ((v = g.dehydrated), v !== null))
    ) {
      if (i)
        e.flags & 256
          ? (Dn(e), (e.flags &= -257), (e = Af(t, e, n)))
          : e.memoizedState !== null
          ? (Mn(), (e.child = t.child), (e.flags |= 128), (e = null))
          : (Mn(),
            (a = l.fallback),
            (v = e.mode),
            (l = yi({ mode: "visible", children: l.children }, v)),
            (a = In(a, v, n, null)),
            (a.flags |= 2),
            (l.return = e),
            (a.return = e),
            (l.sibling = a),
            (e.child = l),
            Xl(e, t.child, null, n),
            (l = e.child),
            (l.memoizedState = Tf(n)),
            (l.childLanes = xf(t, o, n)),
            (e.memoizedState = Ef),
            (e = a));
      else if ((Dn(e), ir(v))) {
        if (((o = v.nextSibling && v.nextSibling.dataset), o)) var A = o.dgst;
        (o = A),
          (l = Error(f(419))),
          (l.stack = ""),
          (l.digest = o),
          Na({ value: l, source: null, stack: null }),
          (e = Af(t, e, n));
      } else if (
        (Vt || Ca(t, e, n, !1), (o = (n & t.childLanes) !== 0), Vt || o)
      ) {
        if (
          ((o = Ct),
          o !== null &&
            ((l = n & -n),
            (l = (l & 42) !== 0 ? 1 : ic(l)),
            (l = (l & (o.suspendedLanes | n)) !== 0 ? 0 : l),
            l !== 0 && l !== g.retryLane))
        )
          throw ((g.retryLane = l), zl(t, l), Se(o, t, l), Ed);
        v.data === "$?" || Qf(), (e = Af(t, e, n));
      } else
        v.data === "$?"
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = g.treeContext),
            (wt = He(v.nextSibling)),
            (ue = e),
            (Tt = !0),
            (nl = null),
            (Xe = !1),
            t !== null &&
              ((Re[De++] = tn),
              (Re[De++] = en),
              (Re[De++] = tl),
              (tn = t.id),
              (en = t.overflow),
              (tl = e)),
            (e = Of(e, l.children)),
            (e.flags |= 4096));
      return e;
    }
    return a
      ? (Mn(),
        (a = l.fallback),
        (v = e.mode),
        (g = t.child),
        (A = g.sibling),
        (l = Ie(g, { mode: "hidden", children: l.children })),
        (l.subtreeFlags = g.subtreeFlags & 65011712),
        A !== null ? (a = Ie(A, a)) : ((a = In(a, v, n, null)), (a.flags |= 2)),
        (a.return = e),
        (l.return = e),
        (l.sibling = a),
        (e.child = l),
        (l = a),
        (a = e.child),
        (v = t.child.memoizedState),
        v === null
          ? (v = Tf(n))
          : ((g = v.cachePool),
            g !== null
              ? ((A = Xt._currentValue),
                (g = g.parent !== A ? { parent: A, pool: A } : g))
              : (g = ms()),
            (v = { baseLanes: v.baseLanes | n, cachePool: g })),
        (a.memoizedState = v),
        (a.childLanes = xf(t, o, n)),
        (e.memoizedState = Ef),
        l)
      : (Dn(e),
        (n = t.child),
        (t = n.sibling),
        (n = Ie(n, { mode: "visible", children: l.children })),
        (n.return = e),
        (n.sibling = null),
        t !== null &&
          ((o = e.deletions),
          o === null ? ((e.deletions = [t]), (e.flags |= 16)) : o.push(t)),
        (e.child = n),
        (e.memoizedState = null),
        n);
  }
  function Of(t, e) {
    return (
      (e = yi({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function yi(t, e) {
    return (
      (t = pe(22, t, null, e)),
      (t.lanes = 0),
      (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      t
    );
  }
  function Af(t, e, n) {
    return (
      Xl(e, t.child, null, n),
      (t = Of(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function zd(t, e, n) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), Xc(t.return, e, n);
  }
  function Rf(t, e, n, l, a) {
    var i = t.memoizedState;
    i === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: l,
          tail: n,
          tailMode: a,
        })
      : ((i.isBackwards = e),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = l),
        (i.tail = n),
        (i.tailMode = a));
  }
  function _d(t, e, n) {
    var l = e.pendingProps,
      a = l.revealOrder,
      i = l.tail;
    if ((kt(t, e, l.children, n), (l = Qt.current), (l & 2) !== 0))
      (l = (l & 1) | 2), (e.flags |= 128);
    else {
      if (t !== null && (t.flags & 128) !== 0)
        t: for (t = e.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && zd(t, n, e);
          else if (t.tag === 19) zd(t, n, e);
          else if (t.child !== null) {
            (t.child.return = t), (t = t.child);
            continue;
          }
          if (t === e) break t;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) break t;
            t = t.return;
          }
          (t.sibling.return = t.return), (t = t.sibling);
        }
      l &= 1;
    }
    switch ((Q(Qt, l), a)) {
      case "forwards":
        for (n = e.child, a = null; n !== null; )
          (t = n.alternate),
            t !== null && vi(t) === null && (a = n),
            (n = n.sibling);
        (n = a),
          n === null
            ? ((a = e.child), (e.child = null))
            : ((a = n.sibling), (n.sibling = null)),
          Rf(e, !1, a, n, i);
        break;
      case "backwards":
        for (n = null, a = e.child, e.child = null; a !== null; ) {
          if (((t = a.alternate), t !== null && vi(t) === null)) {
            e.child = a;
            break;
          }
          (t = a.sibling), (a.sibling = n), (n = a), (a = t);
        }
        Rf(e, !0, n, null, i);
        break;
      case "together":
        Rf(e, !1, null, null, void 0);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function cn(t, e, n) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Un |= e.lanes),
      (n & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((Ca(t, e, n, !1), (n & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(f(153));
    if (e.child !== null) {
      for (
        t = e.child, n = Ie(t, t.pendingProps), e.child = n, n.return = e;
        t.sibling !== null;

      )
        (t = t.sibling),
          (n = n.sibling = Ie(t, t.pendingProps)),
          (n.return = e);
      n.sibling = null;
    }
    return e.child;
  }
  function Df(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Fu(t)));
  }
  function py(t, e, n) {
    switch (e.tag) {
      case 3:
        gt(e, e.stateNode.containerInfo),
          Tn(e, Xt, t.memoizedState.cache),
          Ma();
        break;
      case 27:
      case 5:
        ke(e);
        break;
      case 4:
        gt(e, e.stateNode.containerInfo);
        break;
      case 10:
        Tn(e, e.type, e.memoizedProps.value);
        break;
      case 13:
        var l = e.memoizedState;
        if (l !== null)
          return l.dehydrated !== null
            ? (Dn(e), (e.flags |= 128), null)
            : (n & e.child.childLanes) !== 0
            ? Cd(t, e, n)
            : (Dn(e), (t = cn(t, e, n)), t !== null ? t.sibling : null);
        Dn(e);
        break;
      case 19:
        var a = (t.flags & 128) !== 0;
        if (
          ((l = (n & e.childLanes) !== 0),
          l || (Ca(t, e, n, !1), (l = (n & e.childLanes) !== 0)),
          a)
        ) {
          if (l) return _d(t, e, n);
          e.flags |= 128;
        }
        if (
          ((a = e.memoizedState),
          a !== null &&
            ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
          Q(Qt, Qt.current),
          l)
        )
          break;
        return null;
      case 22:
      case 23:
        return (e.lanes = 0), Ad(t, e, n);
      case 24:
        Tn(e, Xt, t.memoizedState.cache);
    }
    return cn(t, e, n);
  }
  function Ud(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Vt = !0;
      else {
        if (!Df(t, n) && (e.flags & 128) === 0) return (Vt = !1), py(t, e, n);
        Vt = (t.flags & 131072) !== 0;
      }
    else (Vt = !1), Tt && (e.flags & 1048576) !== 0 && rs(e, Wu, e.index);
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          t = e.pendingProps;
          var l = e.elementType,
            a = l._init;
          if (((l = a(l._payload)), (e.type = l), typeof l == "function"))
            wc(l)
              ? ((t = fl(l, t)), (e.tag = 1), (e = Md(null, e, l, t, n)))
              : ((e.tag = 0), (e = Sf(null, e, l, t, n)));
          else {
            if (l != null) {
              if (((a = l.$$typeof), a === Z)) {
                (e.tag = 11), (e = Td(null, e, l, t, n));
                break t;
              } else if (a === F) {
                (e.tag = 14), (e = xd(null, e, l, t, n));
                break t;
              }
            }
            throw ((e = Et(l) || l), Error(f(306, e, "")));
          }
        }
        return e;
      case 0:
        return Sf(t, e, e.type, e.pendingProps, n);
      case 1:
        return (l = e.type), (a = fl(l, e.pendingProps)), Md(t, e, l, a, n);
      case 3:
        t: {
          if ((gt(e, e.stateNode.containerInfo), t === null))
            throw Error(f(387));
          l = e.pendingProps;
          var i = e.memoizedState;
          (a = i.element), kc(t, e), Ba(e, l, null, n);
          var o = e.memoizedState;
          if (
            ((l = o.cache),
            Tn(e, Xt, l),
            l !== i.cache && Qc(e, [Xt], n, !0),
            Ha(),
            (l = o.element),
            i.isDehydrated)
          )
            if (
              ((i = { element: l, isDehydrated: !1, cache: o.cache }),
              (e.updateQueue.baseState = i),
              (e.memoizedState = i),
              e.flags & 256)
            ) {
              e = Nd(t, e, l, n);
              break t;
            } else if (l !== a) {
              (a = Oe(Error(f(424)), e)), Na(a), (e = Nd(t, e, l, n));
              break t;
            } else {
              switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (
                wt = He(t.firstChild),
                  ue = e,
                  Tt = !0,
                  nl = null,
                  Xe = !0,
                  n = sd(e, null, l, n),
                  e.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
            }
          else {
            if ((Ma(), l === a)) {
              e = cn(t, e, n);
              break t;
            }
            kt(t, e, l, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          mi(t, e),
          t === null
            ? (n = Bv(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = n)
              : Tt ||
                ((n = e.type),
                (t = e.pendingProps),
                (l = zi(lt.current).createElement(n)),
                (l[te] = e),
                (l[ie] = t),
                Ft(l, n, t),
                Zt(l),
                (e.stateNode = l))
            : (e.memoizedState = Bv(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState
              )),
          null
        );
      case 27:
        return (
          ke(e),
          t === null &&
            Tt &&
            ((l = e.stateNode = jv(e.type, e.pendingProps, lt.current)),
            (ue = e),
            (Xe = !0),
            (a = wt),
            Bn(e.type) ? ((cr = a), (wt = He(l.firstChild))) : (wt = a)),
          kt(t, e, e.pendingProps.children, n),
          mi(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            Tt &&
            ((a = l = wt) &&
              ((l = Qy(l, e.type, e.pendingProps, Xe)),
              l !== null
                ? ((e.stateNode = l),
                  (ue = e),
                  (wt = He(l.firstChild)),
                  (Xe = !1),
                  (a = !0))
                : (a = !1)),
            a || ll(e)),
          ke(e),
          (a = e.type),
          (i = e.pendingProps),
          (o = t !== null ? t.memoizedProps : null),
          (l = i.children),
          lr(a, i) ? (l = null) : o !== null && lr(a, o) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((a = ef(t, e, cy, null, null, n)), (uu._currentValue = a)),
          mi(t, e),
          kt(t, e, l, n),
          e.child
        );
      case 6:
        return (
          t === null &&
            Tt &&
            ((t = n = wt) &&
              ((n = Zy(n, e.pendingProps, Xe)),
              n !== null
                ? ((e.stateNode = n), (ue = e), (wt = null), (t = !0))
                : (t = !1)),
            t || ll(e)),
          null
        );
      case 13:
        return Cd(t, e, n);
      case 4:
        return (
          gt(e, e.stateNode.containerInfo),
          (l = e.pendingProps),
          t === null ? (e.child = Xl(e, null, l, n)) : kt(t, e, l, n),
          e.child
        );
      case 11:
        return Td(t, e, e.type, e.pendingProps, n);
      case 7:
        return kt(t, e, e.pendingProps, n), e.child;
      case 8:
        return kt(t, e, e.pendingProps.children, n), e.child;
      case 12:
        return kt(t, e, e.pendingProps.children, n), e.child;
      case 10:
        return (
          (l = e.pendingProps),
          Tn(e, e.type, l.value),
          kt(t, e, l.children, n),
          e.child
        );
      case 9:
        return (
          (a = e.type._context),
          (l = e.pendingProps.children),
          ul(e),
          (a = ee(a)),
          (l = l(a)),
          (e.flags |= 1),
          kt(t, e, l, n),
          e.child
        );
      case 14:
        return xd(t, e, e.type, e.pendingProps, n);
      case 15:
        return Od(t, e, e.type, e.pendingProps, n);
      case 19:
        return _d(t, e, n);
      case 31:
        return (
          (l = e.pendingProps),
          (n = e.mode),
          (l = { mode: l.mode, children: l.children }),
          t === null
            ? ((n = yi(l, n)),
              (n.ref = e.ref),
              (e.child = n),
              (n.return = e),
              (e = n))
            : ((n = Ie(t.child, l)),
              (n.ref = e.ref),
              (e.child = n),
              (n.return = e),
              (e = n)),
          e
        );
      case 22:
        return Ad(t, e, n);
      case 24:
        return (
          ul(e),
          (l = ee(Xt)),
          t === null
            ? ((a = Kc()),
              a === null &&
                ((a = Ct),
                (i = Zc()),
                (a.pooledCache = i),
                i.refCount++,
                i !== null && (a.pooledCacheLanes |= n),
                (a = i)),
              (e.memoizedState = { parent: l, cache: a }),
              Jc(e),
              Tn(e, Xt, a))
            : ((t.lanes & n) !== 0 && (kc(t, e), Ba(e, null, null, n), Ha()),
              (a = t.memoizedState),
              (i = e.memoizedState),
              a.parent !== l
                ? ((a = { parent: l, cache: l }),
                  (e.memoizedState = a),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = a),
                  Tn(e, Xt, l))
                : ((l = i.cache),
                  Tn(e, Xt, l),
                  l !== a.cache && Qc(e, [Xt], n, !0))),
          kt(t, e, e.pendingProps.children, n),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function fn(t) {
    t.flags |= 4;
  }
  function jd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Xv(e))) {
      if (
        ((e = Me.current),
        e !== null &&
          ((bt & 4194048) === bt
            ? Qe !== null
            : ((bt & 62914560) !== bt && (bt & 536870912) === 0) || e !== Qe))
      )
        throw ((ja = $c), ys);
      t.flags |= 8192;
    }
  }
  function gi(t, e) {
    e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? so() : 536870912), (t.lanes |= e), (Kl |= e));
  }
  function Za(t, e) {
    if (!Tt)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var n = null; e !== null; )
            e.alternate !== null && (n = e), (e = e.sibling);
          n === null ? (t.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = t.tail;
          for (var l = null; n !== null; )
            n.alternate !== null && (l = n), (n = n.sibling);
          l === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (l.sibling = null);
      }
  }
  function Ut(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      n = 0,
      l = 0;
    if (e)
      for (var a = t.child; a !== null; )
        (n |= a.lanes | a.childLanes),
          (l |= a.subtreeFlags & 65011712),
          (l |= a.flags & 65011712),
          (a.return = t),
          (a = a.sibling);
    else
      for (a = t.child; a !== null; )
        (n |= a.lanes | a.childLanes),
          (l |= a.subtreeFlags),
          (l |= a.flags),
          (a.return = t),
          (a = a.sibling);
    return (t.subtreeFlags |= l), (t.childLanes = n), e;
  }
  function my(t, e, n) {
    var l = e.pendingProps;
    switch ((Yc(e), e.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ut(e), null;
      case 1:
        return Ut(e), null;
      case 3:
        return (
          (n = e.stateNode),
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          ln(Xt),
          Pt(),
          n.pendingContext &&
            ((n.context = n.pendingContext), (n.pendingContext = null)),
          (t === null || t.child === null) &&
            (Da(e)
              ? fn(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), ds())),
          Ut(e),
          null
        );
      case 26:
        return (
          (n = e.memoizedState),
          t === null
            ? (fn(e),
              n !== null ? (Ut(e), jd(e, n)) : (Ut(e), (e.flags &= -16777217)))
            : n
            ? n !== t.memoizedState
              ? (fn(e), Ut(e), jd(e, n))
              : (Ut(e), (e.flags &= -16777217))
            : (t.memoizedProps !== l && fn(e), Ut(e), (e.flags &= -16777217)),
          null
        );
      case 27:
        qe(e), (n = lt.current);
        var a = e.type;
        if (t !== null && e.stateNode != null) t.memoizedProps !== l && fn(e);
        else {
          if (!l) {
            if (e.stateNode === null) throw Error(f(166));
            return Ut(e), null;
          }
          (t = J.current),
            Da(e) ? os(e) : ((t = jv(a, l, n)), (e.stateNode = t), fn(e));
        }
        return Ut(e), null;
      case 5:
        if ((qe(e), (n = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== l && fn(e);
        else {
          if (!l) {
            if (e.stateNode === null) throw Error(f(166));
            return Ut(e), null;
          }
          if (((t = J.current), Da(e))) os(e);
          else {
            switch (((a = zi(lt.current)), t)) {
              case 1:
                t = a.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                t = a.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    t = a.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    t = a.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    (t = a.createElement("div")),
                      (t.innerHTML = "<script></script>"),
                      (t = t.removeChild(t.firstChild));
                    break;
                  case "select":
                    (t =
                      typeof l.is == "string"
                        ? a.createElement("select", { is: l.is })
                        : a.createElement("select")),
                      l.multiple
                        ? (t.multiple = !0)
                        : l.size && (t.size = l.size);
                    break;
                  default:
                    t =
                      typeof l.is == "string"
                        ? a.createElement(n, { is: l.is })
                        : a.createElement(n);
                }
            }
            (t[te] = e), (t[ie] = l);
            t: for (a = e.child; a !== null; ) {
              if (a.tag === 5 || a.tag === 6) t.appendChild(a.stateNode);
              else if (a.tag !== 4 && a.tag !== 27 && a.child !== null) {
                (a.child.return = a), (a = a.child);
                continue;
              }
              if (a === e) break t;
              for (; a.sibling === null; ) {
                if (a.return === null || a.return === e) break t;
                a = a.return;
              }
              (a.sibling.return = a.return), (a = a.sibling);
            }
            e.stateNode = t;
            t: switch ((Ft(t, n, l), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!l.autoFocus;
                break t;
              case "img":
                t = !0;
                break t;
              default:
                t = !1;
            }
            t && fn(e);
          }
        }
        return Ut(e), (e.flags &= -16777217), null;
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== l && fn(e);
        else {
          if (typeof l != "string" && e.stateNode === null) throw Error(f(166));
          if (((t = lt.current), Da(e))) {
            if (
              ((t = e.stateNode),
              (n = e.memoizedProps),
              (l = null),
              (a = ue),
              a !== null)
            )
              switch (a.tag) {
                case 27:
                case 5:
                  l = a.memoizedProps;
              }
            (t[te] = e),
              (t = !!(
                t.nodeValue === n ||
                (l !== null && l.suppressHydrationWarning === !0) ||
                Dv(t.nodeValue, n)
              )),
              t || ll(e);
          } else (t = zi(t).createTextNode(l)), (t[te] = e), (e.stateNode = t);
        }
        return Ut(e), null;
      case 13:
        if (
          ((l = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((a = Da(e)), l !== null && l.dehydrated !== null)) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (
                ((a = e.memoizedState),
                (a = a !== null ? a.dehydrated : null),
                !a)
              )
                throw Error(f(317));
              a[te] = e;
            } else
              Ma(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4);
            Ut(e), (a = !1);
          } else
            (a = ds()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = a),
              (a = !0);
          if (!a) return e.flags & 256 ? (un(e), e) : (un(e), null);
        }
        if ((un(e), (e.flags & 128) !== 0)) return (e.lanes = n), e;
        if (
          ((n = l !== null), (t = t !== null && t.memoizedState !== null), n)
        ) {
          (l = e.child),
            (a = null),
            l.alternate !== null &&
              l.alternate.memoizedState !== null &&
              l.alternate.memoizedState.cachePool !== null &&
              (a = l.alternate.memoizedState.cachePool.pool);
          var i = null;
          l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (i = l.memoizedState.cachePool.pool),
            i !== a && (l.flags |= 2048);
        }
        return (
          n !== t && n && (e.child.flags |= 8192),
          gi(e, e.updateQueue),
          Ut(e),
          null
        );
      case 4:
        return Pt(), t === null && Pf(e.stateNode.containerInfo), Ut(e), null;
      case 10:
        return ln(e.type), Ut(e), null;
      case 19:
        if ((K(Qt), (a = e.memoizedState), a === null)) return Ut(e), null;
        if (((l = (e.flags & 128) !== 0), (i = a.rendering), i === null))
          if (l) Za(a, !1);
          else {
            if (Ht !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null; ) {
                if (((i = vi(t)), i !== null)) {
                  for (
                    e.flags |= 128,
                      Za(a, !1),
                      t = i.updateQueue,
                      e.updateQueue = t,
                      gi(e, t),
                      e.subtreeFlags = 0,
                      t = n,
                      n = e.child;
                    n !== null;

                  )
                    fs(n, t), (n = n.sibling);
                  return Q(Qt, (Qt.current & 1) | 2), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null &&
              Jt() > Ei &&
              ((e.flags |= 128), (l = !0), Za(a, !1), (e.lanes = 4194304));
          }
        else {
          if (!l)
            if (((t = vi(i)), t !== null)) {
              if (
                ((e.flags |= 128),
                (l = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                gi(e, t),
                Za(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !i.alternate &&
                  !Tt)
              )
                return Ut(e), null;
            } else
              2 * Jt() - a.renderingStartTime > Ei &&
                n !== 536870912 &&
                ((e.flags |= 128), (l = !0), Za(a, !1), (e.lanes = 4194304));
          a.isBackwards
            ? ((i.sibling = e.child), (e.child = i))
            : ((t = a.last),
              t !== null ? (t.sibling = i) : (e.child = i),
              (a.last = i));
        }
        return a.tail !== null
          ? ((e = a.tail),
            (a.rendering = e),
            (a.tail = e.sibling),
            (a.renderingStartTime = Jt()),
            (e.sibling = null),
            (t = Qt.current),
            Q(Qt, l ? (t & 1) | 2 : t & 1),
            e)
          : (Ut(e), null);
      case 22:
      case 23:
        return (
          un(e),
          Ic(),
          (l = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== l && (e.flags |= 8192)
            : l && (e.flags |= 8192),
          l
            ? (n & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (Ut(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : Ut(e),
          (n = e.updateQueue),
          n !== null && gi(e, n.retryQueue),
          (n = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          (l = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (l = e.memoizedState.cachePool.pool),
          l !== n && (e.flags |= 2048),
          t !== null && K(il),
          null
        );
      case 24:
        return (
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          ln(Xt),
          Ut(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(f(156, e.tag));
  }
  function yy(t, e) {
    switch ((Yc(e), e.tag)) {
      case 1:
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          ln(Xt),
          Pt(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return qe(e), null;
      case 13:
        if (
          (un(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(f(340));
          Ma();
        }
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return K(Qt), null;
      case 4:
        return Pt(), null;
      case 10:
        return ln(e.type), null;
      case 22:
      case 23:
        return (
          un(e),
          Ic(),
          t !== null && K(il),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return ln(Xt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function wd(t, e) {
    switch ((Yc(e), e.tag)) {
      case 3:
        ln(Xt), Pt();
        break;
      case 26:
      case 27:
      case 5:
        qe(e);
        break;
      case 4:
        Pt();
        break;
      case 13:
        un(e);
        break;
      case 19:
        K(Qt);
        break;
      case 10:
        ln(e.type);
        break;
      case 22:
      case 23:
        un(e), Ic(), t !== null && K(il);
        break;
      case 24:
        ln(Xt);
    }
  }
  function Va(t, e) {
    try {
      var n = e.updateQueue,
        l = n !== null ? n.lastEffect : null;
      if (l !== null) {
        var a = l.next;
        n = a;
        do {
          if ((n.tag & t) === t) {
            l = void 0;
            var i = n.create,
              o = n.inst;
            (l = i()), (o.destroy = l);
          }
          n = n.next;
        } while (n !== a);
      }
    } catch (v) {
      Mt(e, e.return, v);
    }
  }
  function Nn(t, e, n) {
    try {
      var l = e.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        l = i;
        do {
          if ((l.tag & t) === t) {
            var o = l.inst,
              v = o.destroy;
            if (v !== void 0) {
              (o.destroy = void 0), (a = e);
              var g = n,
                A = v;
              try {
                A();
              } catch (z) {
                Mt(a, g, z);
              }
            }
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (z) {
      Mt(e, e.return, z);
    }
  }
  function Hd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        xs(e, n);
      } catch (l) {
        Mt(t, t.return, l);
      }
    }
  }
  function Bd(t, e, n) {
    (n.props = fl(t.type, t.memoizedProps)), (n.state = t.memoizedState);
    try {
      n.componentWillUnmount();
    } catch (l) {
      Mt(t, e, l);
    }
  }
  function Ka(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof n == "function" ? (t.refCleanup = n(l)) : (n.current = l);
      }
    } catch (a) {
      Mt(t, e, a);
    }
  }
  function Ze(t, e) {
    var n = t.ref,
      l = t.refCleanup;
    if (n !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (a) {
          Mt(t, e, a);
        } finally {
          (t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (a) {
          Mt(t, e, a);
        }
      else n.current = null;
  }
  function qd(t) {
    var e = t.type,
      n = t.memoizedProps,
      l = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && l.focus();
          break t;
        case "img":
          n.src ? (l.src = n.src) : n.srcSet && (l.srcset = n.srcSet);
      }
    } catch (a) {
      Mt(t, t.return, a);
    }
  }
  function Mf(t, e, n) {
    try {
      var l = t.stateNode;
      qy(l, t.type, n, e), (l[ie] = e);
    } catch (a) {
      Mt(t, t.return, a);
    }
  }
  function Yd(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Bn(t.type)) ||
      t.tag === 4
    );
  }
  function Nf(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || Yd(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

      ) {
        if (
          (t.tag === 27 && Bn(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        (t.child.return = t), (t = t.child);
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Cf(t, e, n) {
    var l = t.tag;
    if (l === 5 || l === 6)
      (t = t.stateNode),
        e
          ? (n.nodeType === 9
              ? n.body
              : n.nodeName === "HTML"
              ? n.ownerDocument.body
              : n
            ).insertBefore(t, e)
          : ((e =
              n.nodeType === 9
                ? n.body
                : n.nodeName === "HTML"
                ? n.ownerDocument.body
                : n),
            e.appendChild(t),
            (n = n._reactRootContainer),
            n != null || e.onclick !== null || (e.onclick = Ci));
    else if (
      l !== 4 &&
      (l === 27 && Bn(t.type) && ((n = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (Cf(t, e, n), t = t.sibling; t !== null; )
        Cf(t, e, n), (t = t.sibling);
  }
  function bi(t, e, n) {
    var l = t.tag;
    if (l === 5 || l === 6)
      (t = t.stateNode), e ? n.insertBefore(t, e) : n.appendChild(t);
    else if (
      l !== 4 &&
      (l === 27 && Bn(t.type) && (n = t.stateNode), (t = t.child), t !== null)
    )
      for (bi(t, e, n), t = t.sibling; t !== null; )
        bi(t, e, n), (t = t.sibling);
  }
  function Ld(t) {
    var e = t.stateNode,
      n = t.memoizedProps;
    try {
      for (var l = t.type, a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      Ft(e, l, n), (e[te] = t), (e[ie] = n);
    } catch (i) {
      Mt(t, t.return, i);
    }
  }
  var rn = !1,
    qt = !1,
    zf = !1,
    Gd = typeof WeakSet == "function" ? WeakSet : Set,
    Kt = null;
  function gy(t, e) {
    if (((t = t.containerInfo), (er = Bi), (t = Po(t)), Mc(t))) {
      if ("selectionStart" in t)
        var n = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          n = ((n = t.ownerDocument) && n.defaultView) || window;
          var l = n.getSelection && n.getSelection();
          if (l && l.rangeCount !== 0) {
            n = l.anchorNode;
            var a = l.anchorOffset,
              i = l.focusNode;
            l = l.focusOffset;
            try {
              n.nodeType, i.nodeType;
            } catch {
              n = null;
              break t;
            }
            var o = 0,
              v = -1,
              g = -1,
              A = 0,
              z = 0,
              j = t,
              D = null;
            e: for (;;) {
              for (
                var N;
                j !== n || (a !== 0 && j.nodeType !== 3) || (v = o + a),
                  j !== i || (l !== 0 && j.nodeType !== 3) || (g = o + l),
                  j.nodeType === 3 && (o += j.nodeValue.length),
                  (N = j.firstChild) !== null;

              )
                (D = j), (j = N);
              for (;;) {
                if (j === t) break e;
                if (
                  (D === n && ++A === a && (v = o),
                  D === i && ++z === l && (g = o),
                  (N = j.nextSibling) !== null)
                )
                  break;
                (j = D), (D = j.parentNode);
              }
              j = N;
            }
            n = v === -1 || g === -1 ? null : { start: v, end: g };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      nr = { focusedElem: t, selectionRange: n }, Bi = !1, Kt = e;
      Kt !== null;

    )
      if (
        ((e = Kt), (t = e.child), (e.subtreeFlags & 1024) !== 0 && t !== null)
      )
        (t.return = e), (Kt = t);
      else
        for (; Kt !== null; ) {
          switch (((e = Kt), (i = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && i !== null) {
                (t = void 0),
                  (n = e),
                  (a = i.memoizedProps),
                  (i = i.memoizedState),
                  (l = n.stateNode);
                try {
                  var ct = fl(n.type, a, n.elementType === n.type);
                  (t = l.getSnapshotBeforeUpdate(ct, i)),
                    (l.__reactInternalSnapshotBeforeUpdate = t);
                } catch (at) {
                  Mt(n, n.return, at);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (n = t.nodeType), n === 9)
                )
                  ur(t);
                else if (n === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      ur(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(f(163));
          }
          if (((t = e.sibling), t !== null)) {
            (t.return = e.return), (Kt = t);
            break;
          }
          Kt = e.return;
        }
  }
  function Xd(t, e, n) {
    var l = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Cn(t, n), l & 4 && Va(5, n);
        break;
      case 1:
        if ((Cn(t, n), l & 4))
          if (((t = n.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (o) {
              Mt(n, n.return, o);
            }
          else {
            var a = fl(n.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(a, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (o) {
              Mt(n, n.return, o);
            }
          }
        l & 64 && Hd(n), l & 512 && Ka(n, n.return);
        break;
      case 3:
        if ((Cn(t, n), l & 64 && ((t = n.updateQueue), t !== null))) {
          if (((e = null), n.child !== null))
            switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
          try {
            xs(t, e);
          } catch (o) {
            Mt(n, n.return, o);
          }
        }
        break;
      case 27:
        e === null && l & 4 && Ld(n);
      case 26:
      case 5:
        Cn(t, n), e === null && l & 4 && qd(n), l & 512 && Ka(n, n.return);
        break;
      case 12:
        Cn(t, n);
        break;
      case 13:
        Cn(t, n),
          l & 4 && Vd(t, n),
          l & 64 &&
            ((t = n.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((n = Dy.bind(null, n)), Vy(t, n))));
        break;
      case 22:
        if (((l = n.memoizedState !== null || rn), !l)) {
          (e = (e !== null && e.memoizedState !== null) || qt), (a = rn);
          var i = qt;
          (rn = l),
            (qt = e) && !i ? zn(t, n, (n.subtreeFlags & 8772) !== 0) : Cn(t, n),
            (rn = a),
            (qt = i);
        }
        break;
      case 30:
        break;
      default:
        Cn(t, n);
    }
  }
  function Qd(t) {
    var e = t.alternate;
    e !== null && ((t.alternate = null), Qd(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && rc(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null);
  }
  var _t = null,
    re = !1;
  function on(t, e, n) {
    for (n = n.child; n !== null; ) Zd(t, e, n), (n = n.sibling);
  }
  function Zd(t, e, n) {
    if (It && typeof It.onCommitFiberUnmount == "function")
      try {
        It.onCommitFiberUnmount(bn, n);
      } catch {}
    switch (n.tag) {
      case 26:
        qt || Ze(n, e),
          on(t, e, n),
          n.memoizedState
            ? n.memoizedState.count--
            : n.stateNode && ((n = n.stateNode), n.parentNode.removeChild(n));
        break;
      case 27:
        qt || Ze(n, e);
        var l = _t,
          a = re;
        Bn(n.type) && ((_t = n.stateNode), (re = !1)),
          on(t, e, n),
          eu(n.stateNode),
          (_t = l),
          (re = a);
        break;
      case 5:
        qt || Ze(n, e);
      case 6:
        if (
          ((l = _t),
          (a = re),
          (_t = null),
          on(t, e, n),
          (_t = l),
          (re = a),
          _t !== null)
        )
          if (re)
            try {
              (_t.nodeType === 9
                ? _t.body
                : _t.nodeName === "HTML"
                ? _t.ownerDocument.body
                : _t
              ).removeChild(n.stateNode);
            } catch (i) {
              Mt(n, e, i);
            }
          else
            try {
              _t.removeChild(n.stateNode);
            } catch (i) {
              Mt(n, e, i);
            }
        break;
      case 18:
        _t !== null &&
          (re
            ? ((t = _t),
              _v(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t,
                n.stateNode
              ),
              ru(t))
            : _v(_t, n.stateNode));
        break;
      case 4:
        (l = _t),
          (a = re),
          (_t = n.stateNode.containerInfo),
          (re = !0),
          on(t, e, n),
          (_t = l),
          (re = a);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qt || Nn(2, n, e), qt || Nn(4, n, e), on(t, e, n);
        break;
      case 1:
        qt ||
          (Ze(n, e),
          (l = n.stateNode),
          typeof l.componentWillUnmount == "function" && Bd(n, e, l)),
          on(t, e, n);
        break;
      case 21:
        on(t, e, n);
        break;
      case 22:
        (qt = (l = qt) || n.memoizedState !== null), on(t, e, n), (qt = l);
        break;
      default:
        on(t, e, n);
    }
  }
  function Vd(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        ru(t);
      } catch (n) {
        Mt(e, e.return, n);
      }
  }
  function by(t) {
    switch (t.tag) {
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Gd()), e;
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new Gd()),
          e
        );
      default:
        throw Error(f(435, t.tag));
    }
  }
  function _f(t, e) {
    var n = by(t);
    e.forEach(function (l) {
      var a = My.bind(null, t, l);
      n.has(l) || (n.add(l), l.then(a, a));
    });
  }
  function me(t, e) {
    var n = e.deletions;
    if (n !== null)
      for (var l = 0; l < n.length; l++) {
        var a = n[l],
          i = t,
          o = e,
          v = o;
        t: for (; v !== null; ) {
          switch (v.tag) {
            case 27:
              if (Bn(v.type)) {
                (_t = v.stateNode), (re = !1);
                break t;
              }
              break;
            case 5:
              (_t = v.stateNode), (re = !1);
              break t;
            case 3:
            case 4:
              (_t = v.stateNode.containerInfo), (re = !0);
              break t;
          }
          v = v.return;
        }
        if (_t === null) throw Error(f(160));
        Zd(i, o, a),
          (_t = null),
          (re = !1),
          (i = a.alternate),
          i !== null && (i.return = null),
          (a.return = null);
      }
    if (e.subtreeFlags & 13878)
      for (e = e.child; e !== null; ) Kd(e, t), (e = e.sibling);
  }
  var we = null;
  function Kd(t, e) {
    var n = t.alternate,
      l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        me(e, t),
          ye(t),
          l & 4 && (Nn(3, t, t.return), Va(3, t), Nn(5, t, t.return));
        break;
      case 1:
        me(e, t),
          ye(t),
          l & 512 && (qt || n === null || Ze(n, n.return)),
          l & 64 &&
            rn &&
            ((t = t.updateQueue),
            t !== null &&
              ((l = t.callbacks),
              l !== null &&
                ((n = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = n === null ? l : n.concat(l)))));
        break;
      case 26:
        var a = we;
        if (
          (me(e, t),
          ye(t),
          l & 512 && (qt || n === null || Ze(n, n.return)),
          l & 4)
        ) {
          var i = n !== null ? n.memoizedState : null;
          if (((l = t.memoizedState), n === null))
            if (l === null)
              if (t.stateNode === null) {
                t: {
                  (l = t.type),
                    (n = t.memoizedProps),
                    (a = a.ownerDocument || a);
                  e: switch (l) {
                    case "title":
                      (i = a.getElementsByTagName("title")[0]),
                        (!i ||
                          i[ma] ||
                          i[te] ||
                          i.namespaceURI === "http://www.w3.org/2000/svg" ||
                          i.hasAttribute("itemprop")) &&
                          ((i = a.createElement(l)),
                          a.head.insertBefore(
                            i,
                            a.querySelector("head > title")
                          )),
                        Ft(i, l, n),
                        (i[te] = t),
                        Zt(i),
                        (l = i);
                      break t;
                    case "link":
                      var o = Lv("link", "href", a).get(l + (n.href || ""));
                      if (o) {
                        for (var v = 0; v < o.length; v++)
                          if (
                            ((i = o[v]),
                            i.getAttribute("href") ===
                              (n.href == null || n.href === ""
                                ? null
                                : n.href) &&
                              i.getAttribute("rel") ===
                                (n.rel == null ? null : n.rel) &&
                              i.getAttribute("title") ===
                                (n.title == null ? null : n.title) &&
                              i.getAttribute("crossorigin") ===
                                (n.crossOrigin == null ? null : n.crossOrigin))
                          ) {
                            o.splice(v, 1);
                            break e;
                          }
                      }
                      (i = a.createElement(l)),
                        Ft(i, l, n),
                        a.head.appendChild(i);
                      break;
                    case "meta":
                      if (
                        (o = Lv("meta", "content", a).get(
                          l + (n.content || "")
                        ))
                      ) {
                        for (v = 0; v < o.length; v++)
                          if (
                            ((i = o[v]),
                            i.getAttribute("content") ===
                              (n.content == null ? null : "" + n.content) &&
                              i.getAttribute("name") ===
                                (n.name == null ? null : n.name) &&
                              i.getAttribute("property") ===
                                (n.property == null ? null : n.property) &&
                              i.getAttribute("http-equiv") ===
                                (n.httpEquiv == null ? null : n.httpEquiv) &&
                              i.getAttribute("charset") ===
                                (n.charSet == null ? null : n.charSet))
                          ) {
                            o.splice(v, 1);
                            break e;
                          }
                      }
                      (i = a.createElement(l)),
                        Ft(i, l, n),
                        a.head.appendChild(i);
                      break;
                    default:
                      throw Error(f(468, l));
                  }
                  (i[te] = t), Zt(i), (l = i);
                }
                t.stateNode = l;
              } else Gv(a, t.type, t.stateNode);
            else t.stateNode = Yv(a, l, t.memoizedProps);
          else
            i !== l
              ? (i === null
                  ? n.stateNode !== null &&
                    ((n = n.stateNode), n.parentNode.removeChild(n))
                  : i.count--,
                l === null
                  ? Gv(a, t.type, t.stateNode)
                  : Yv(a, l, t.memoizedProps))
              : l === null &&
                t.stateNode !== null &&
                Mf(t, t.memoizedProps, n.memoizedProps);
        }
        break;
      case 27:
        me(e, t),
          ye(t),
          l & 512 && (qt || n === null || Ze(n, n.return)),
          n !== null && l & 4 && Mf(t, t.memoizedProps, n.memoizedProps);
        break;
      case 5:
        if (
          (me(e, t),
          ye(t),
          l & 512 && (qt || n === null || Ze(n, n.return)),
          t.flags & 32)
        ) {
          a = t.stateNode;
          try {
            Ol(a, "");
          } catch (N) {
            Mt(t, t.return, N);
          }
        }
        l & 4 &&
          t.stateNode != null &&
          ((a = t.memoizedProps), Mf(t, a, n !== null ? n.memoizedProps : a)),
          l & 1024 && (zf = !0);
        break;
      case 6:
        if ((me(e, t), ye(t), l & 4)) {
          if (t.stateNode === null) throw Error(f(162));
          (l = t.memoizedProps), (n = t.stateNode);
          try {
            n.nodeValue = l;
          } catch (N) {
            Mt(t, t.return, N);
          }
        }
        break;
      case 3:
        if (
          ((ji = null),
          (a = we),
          (we = _i(e.containerInfo)),
          me(e, t),
          (we = a),
          ye(t),
          l & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            ru(e.containerInfo);
          } catch (N) {
            Mt(t, t.return, N);
          }
        zf && ((zf = !1), $d(t));
        break;
      case 4:
        (l = we),
          (we = _i(t.stateNode.containerInfo)),
          me(e, t),
          ye(t),
          (we = l);
        break;
      case 12:
        me(e, t), ye(t);
        break;
      case 13:
        me(e, t),
          ye(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (qf = Jt()),
          l & 4 &&
            ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), _f(t, l)));
        break;
      case 22:
        a = t.memoizedState !== null;
        var g = n !== null && n.memoizedState !== null,
          A = rn,
          z = qt;
        if (
          ((rn = A || a),
          (qt = z || g),
          me(e, t),
          (qt = z),
          (rn = A),
          ye(t),
          l & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = a ? e._visibility & -2 : e._visibility | 1,
              a && (n === null || g || rn || qt || rl(t)),
              n = null,
              e = t;
            ;

          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (n === null) {
                g = n = e;
                try {
                  if (((i = g.stateNode), a))
                    (o = i.style),
                      typeof o.setProperty == "function"
                        ? o.setProperty("display", "none", "important")
                        : (o.display = "none");
                  else {
                    v = g.stateNode;
                    var j = g.memoizedProps.style,
                      D =
                        j != null && j.hasOwnProperty("display")
                          ? j.display
                          : null;
                    v.style.display =
                      D == null || typeof D == "boolean" ? "" : ("" + D).trim();
                  }
                } catch (N) {
                  Mt(g, g.return, N);
                }
              }
            } else if (e.tag === 6) {
              if (n === null) {
                g = e;
                try {
                  g.stateNode.nodeValue = a ? "" : g.memoizedProps;
                } catch (N) {
                  Mt(g, g.return, N);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              (e.child.return = e), (e = e.child);
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              n === e && (n = null), (e = e.return);
            }
            n === e && (n = null),
              (e.sibling.return = e.return),
              (e = e.sibling);
          }
        l & 4 &&
          ((l = t.updateQueue),
          l !== null &&
            ((n = l.retryQueue),
            n !== null && ((l.retryQueue = null), _f(t, n))));
        break;
      case 19:
        me(e, t),
          ye(t),
          l & 4 &&
            ((l = t.updateQueue),
            l !== null && ((t.updateQueue = null), _f(t, l)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        me(e, t), ye(t);
    }
  }
  function ye(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, l = t.return; l !== null; ) {
          if (Yd(l)) {
            n = l;
            break;
          }
          l = l.return;
        }
        if (n == null) throw Error(f(160));
        switch (n.tag) {
          case 27:
            var a = n.stateNode,
              i = Nf(t);
            bi(t, i, a);
            break;
          case 5:
            var o = n.stateNode;
            n.flags & 32 && (Ol(o, ""), (n.flags &= -33));
            var v = Nf(t);
            bi(t, v, o);
            break;
          case 3:
          case 4:
            var g = n.stateNode.containerInfo,
              A = Nf(t);
            Cf(t, A, g);
            break;
          default:
            throw Error(f(161));
        }
      } catch (z) {
        Mt(t, t.return, z);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function $d(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        $d(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling);
      }
  }
  function Cn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; ) Xd(t, e.alternate, e), (e = e.sibling);
  }
  function rl(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Nn(4, e, e.return), rl(e);
          break;
        case 1:
          Ze(e, e.return);
          var n = e.stateNode;
          typeof n.componentWillUnmount == "function" && Bd(e, e.return, n),
            rl(e);
          break;
        case 27:
          eu(e.stateNode);
        case 26:
        case 5:
          Ze(e, e.return), rl(e);
          break;
        case 22:
          e.memoizedState === null && rl(e);
          break;
        case 30:
          rl(e);
          break;
        default:
          rl(e);
      }
      t = t.sibling;
    }
  }
  function zn(t, e, n) {
    for (n = n && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var l = e.alternate,
        a = t,
        i = e,
        o = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          zn(a, i, n), Va(4, i);
          break;
        case 1:
          if (
            (zn(a, i, n),
            (l = i),
            (a = l.stateNode),
            typeof a.componentDidMount == "function")
          )
            try {
              a.componentDidMount();
            } catch (A) {
              Mt(l, l.return, A);
            }
          if (((l = i), (a = l.updateQueue), a !== null)) {
            var v = l.stateNode;
            try {
              var g = a.shared.hiddenCallbacks;
              if (g !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < g.length; a++)
                  Ts(g[a], v);
            } catch (A) {
              Mt(l, l.return, A);
            }
          }
          n && o & 64 && Hd(i), Ka(i, i.return);
          break;
        case 27:
          Ld(i);
        case 26:
        case 5:
          zn(a, i, n), n && l === null && o & 4 && qd(i), Ka(i, i.return);
          break;
        case 12:
          zn(a, i, n);
          break;
        case 13:
          zn(a, i, n), n && o & 4 && Vd(a, i);
          break;
        case 22:
          i.memoizedState === null && zn(a, i, n), Ka(i, i.return);
          break;
        case 30:
          break;
        default:
          zn(a, i, n);
      }
      e = e.sibling;
    }
  }
  function Uf(t, e) {
    var n = null;
    t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (n = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== n && (t != null && t.refCount++, n != null && za(n));
  }
  function jf(t, e) {
    (t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && za(t));
  }
  function Ve(t, e, n, l) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) Jd(t, e, n, l), (e = e.sibling);
  }
  function Jd(t, e, n, l) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ve(t, e, n, l), a & 2048 && Va(9, e);
        break;
      case 1:
        Ve(t, e, n, l);
        break;
      case 3:
        Ve(t, e, n, l),
          a & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && za(t)));
        break;
      case 12:
        if (a & 2048) {
          Ve(t, e, n, l), (t = e.stateNode);
          try {
            var i = e.memoizedProps,
              o = i.id,
              v = i.onPostCommit;
            typeof v == "function" &&
              v(
                o,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0
              );
          } catch (g) {
            Mt(e, e.return, g);
          }
        } else Ve(t, e, n, l);
        break;
      case 13:
        Ve(t, e, n, l);
        break;
      case 23:
        break;
      case 22:
        (i = e.stateNode),
          (o = e.alternate),
          e.memoizedState !== null
            ? i._visibility & 2
              ? Ve(t, e, n, l)
              : $a(t, e)
            : i._visibility & 2
            ? Ve(t, e, n, l)
            : ((i._visibility |= 2),
              Ql(t, e, n, l, (e.subtreeFlags & 10256) !== 0)),
          a & 2048 && Uf(o, e);
        break;
      case 24:
        Ve(t, e, n, l), a & 2048 && jf(e.alternate, e);
        break;
      default:
        Ve(t, e, n, l);
    }
  }
  function Ql(t, e, n, l, a) {
    for (a = a && (e.subtreeFlags & 10256) !== 0, e = e.child; e !== null; ) {
      var i = t,
        o = e,
        v = n,
        g = l,
        A = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Ql(i, o, v, g, a), Va(8, o);
          break;
        case 23:
          break;
        case 22:
          var z = o.stateNode;
          o.memoizedState !== null
            ? z._visibility & 2
              ? Ql(i, o, v, g, a)
              : $a(i, o)
            : ((z._visibility |= 2), Ql(i, o, v, g, a)),
            a && A & 2048 && Uf(o.alternate, o);
          break;
        case 24:
          Ql(i, o, v, g, a), a && A & 2048 && jf(o.alternate, o);
          break;
        default:
          Ql(i, o, v, g, a);
      }
      e = e.sibling;
    }
  }
  function $a(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t,
          l = e,
          a = l.flags;
        switch (l.tag) {
          case 22:
            $a(n, l), a & 2048 && Uf(l.alternate, l);
            break;
          case 24:
            $a(n, l), a & 2048 && jf(l.alternate, l);
            break;
          default:
            $a(n, l);
        }
        e = e.sibling;
      }
  }
  var Ja = 8192;
  function Zl(t) {
    if (t.subtreeFlags & Ja)
      for (t = t.child; t !== null; ) kd(t), (t = t.sibling);
  }
  function kd(t) {
    switch (t.tag) {
      case 26:
        Zl(t),
          t.flags & Ja &&
            t.memoizedState !== null &&
            a0(we, t.memoizedState, t.memoizedProps);
        break;
      case 5:
        Zl(t);
        break;
      case 3:
      case 4:
        var e = we;
        (we = _i(t.stateNode.containerInfo)), Zl(t), (we = e);
        break;
      case 22:
        t.memoizedState === null &&
          ((e = t.alternate),
          e !== null && e.memoizedState !== null
            ? ((e = Ja), (Ja = 16777216), Zl(t), (Ja = e))
            : Zl(t));
        break;
      default:
        Zl(t);
    }
  }
  function Wd(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do (e = t.sibling), (t.sibling = null), (t = e);
      while (t !== null);
    }
  }
  function ka(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var l = e[n];
          (Kt = l), Pd(l, t);
        }
      Wd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) Fd(t), (t = t.sibling);
  }
  function Fd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ka(t), t.flags & 2048 && Nn(9, t, t.return);
        break;
      case 3:
        ka(t);
        break;
      case 12:
        ka(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), Si(t))
          : ka(t);
        break;
      default:
        ka(t);
    }
  }
  function Si(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var l = e[n];
          (Kt = l), Pd(l, t);
        }
      Wd(t);
    }
    for (t = t.child; t !== null; ) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          Nn(8, e, e.return), Si(e);
          break;
        case 22:
          (n = e.stateNode),
            n._visibility & 2 && ((n._visibility &= -3), Si(e));
          break;
        default:
          Si(e);
      }
      t = t.sibling;
    }
  }
  function Pd(t, e) {
    for (; Kt !== null; ) {
      var n = Kt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Nn(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var l = n.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          za(n.memoizedState.cache);
      }
      if (((l = n.child), l !== null)) (l.return = n), (Kt = l);
      else
        t: for (n = t; Kt !== null; ) {
          l = Kt;
          var a = l.sibling,
            i = l.return;
          if ((Qd(l), l === n)) {
            Kt = null;
            break t;
          }
          if (a !== null) {
            (a.return = i), (Kt = a);
            break t;
          }
          Kt = i;
        }
    }
  }
  var Sy = {
      getCacheForType: function (t) {
        var e = ee(Xt),
          n = e.data.get(t);
        return n === void 0 && ((n = t()), e.data.set(t, n)), n;
      },
    },
    Ey = typeof WeakMap == "function" ? WeakMap : Map,
    xt = 0,
    Ct = null,
    pt = null,
    bt = 0,
    Ot = 0,
    ge = null,
    _n = !1,
    Vl = !1,
    wf = !1,
    sn = 0,
    Ht = 0,
    Un = 0,
    ol = 0,
    Hf = 0,
    Ne = 0,
    Kl = 0,
    Wa = null,
    oe = null,
    Bf = !1,
    qf = 0,
    Ei = 1 / 0,
    Ti = null,
    jn = null,
    Wt = 0,
    wn = null,
    $l = null,
    Jl = 0,
    Yf = 0,
    Lf = null,
    Id = null,
    Fa = 0,
    Gf = null;
  function be() {
    if ((xt & 2) !== 0 && bt !== 0) return bt & -bt;
    if (M.T !== null) {
      var t = wl;
      return t !== 0 ? t : Jf();
    }
    return po();
  }
  function tv() {
    Ne === 0 && (Ne = (bt & 536870912) === 0 || Tt ? oo() : 536870912);
    var t = Me.current;
    return t !== null && (t.flags |= 32), Ne;
  }
  function Se(t, e, n) {
    ((t === Ct && (Ot === 2 || Ot === 9)) || t.cancelPendingCommit !== null) &&
      (kl(t, 0), Hn(t, bt, Ne, !1)),
      pa(t, n),
      ((xt & 2) === 0 || t !== Ct) &&
        (t === Ct &&
          ((xt & 2) === 0 && (ol |= n), Ht === 4 && Hn(t, bt, Ne, !1)),
        Ke(t));
  }
  function ev(t, e, n) {
    if ((xt & 6) !== 0) throw Error(f(327));
    var l = (!n && (e & 124) === 0 && (e & t.expiredLanes) === 0) || ha(t, e),
      a = l ? Oy(t, e) : Zf(t, e, !0),
      i = l;
    do {
      if (a === 0) {
        Vl && !l && Hn(t, e, 0, !1);
        break;
      } else {
        if (((n = t.current.alternate), i && !Ty(n))) {
          (a = Zf(t, e, !1)), (i = !1);
          continue;
        }
        if (a === 2) {
          if (((i = e), t.errorRecoveryDisabledLanes & i)) var o = 0;
          else
            (o = t.pendingLanes & -536870913),
              (o = o !== 0 ? o : o & 536870912 ? 536870912 : 0);
          if (o !== 0) {
            e = o;
            t: {
              var v = t;
              a = Wa;
              var g = v.current.memoizedState.isDehydrated;
              if ((g && (kl(v, o).flags |= 256), (o = Zf(v, o, !1)), o !== 2)) {
                if (wf && !g) {
                  (v.errorRecoveryDisabledLanes |= i), (ol |= i), (a = 4);
                  break t;
                }
                (i = oe),
                  (oe = a),
                  i !== null && (oe === null ? (oe = i) : oe.push.apply(oe, i));
              }
              a = o;
            }
            if (((i = !1), a !== 2)) continue;
          }
        }
        if (a === 1) {
          kl(t, 0), Hn(t, e, 0, !0);
          break;
        }
        t: {
          switch (((l = t), (i = a), i)) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              Hn(l, e, Ne, !_n);
              break t;
            case 2:
              oe = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && ((a = qf + 300 - Jt()), 10 < a)) {
            if ((Hn(l, e, Ne, !_n), Uu(l, 0, !0) !== 0)) break t;
            l.timeoutHandle = Cv(
              nv.bind(null, l, n, oe, Ti, Bf, e, Ne, ol, Kl, _n, i, 2, -0, 0),
              a
            );
            break t;
          }
          nv(l, n, oe, Ti, Bf, e, Ne, ol, Kl, _n, i, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    Ke(t);
  }
  function nv(t, e, n, l, a, i, o, v, g, A, z, j, D, N) {
    if (
      ((t.timeoutHandle = -1),
      (j = e.subtreeFlags),
      (j & 8192 || (j & 16785408) === 16785408) &&
        ((au = { stylesheets: null, count: 0, unsuspend: l0 }),
        kd(e),
        (j = u0()),
        j !== null))
    ) {
      (t.cancelPendingCommit = j(
        rv.bind(null, t, e, i, n, l, a, o, v, g, z, 1, D, N)
      )),
        Hn(t, i, o, !A);
      return;
    }
    rv(t, e, i, n, l, a, o, v, g);
  }
  function Ty(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if (
        (n === 0 || n === 11 || n === 15) &&
        e.flags & 16384 &&
        ((n = e.updateQueue), n !== null && ((n = n.stores), n !== null))
      )
        for (var l = 0; l < n.length; l++) {
          var a = n[l],
            i = a.getSnapshot;
          a = a.value;
          try {
            if (!he(i(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
        (n.return = e), (e = n);
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    }
    return !0;
  }
  function Hn(t, e, n, l) {
    (e &= ~Hf),
      (e &= ~ol),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      l && (t.warmLanes |= e),
      (l = t.expirationTimes);
    for (var a = e; 0 < a; ) {
      var i = 31 - ve(a),
        o = 1 << i;
      (l[i] = -1), (a &= ~o);
    }
    n !== 0 && vo(t, n, e);
  }
  function xi() {
    return (xt & 6) === 0 ? (Pa(0), !1) : !0;
  }
  function Xf() {
    if (pt !== null) {
      if (Ot === 0) var t = pt.return;
      else (t = pt), (nn = al = null), af(t), (Gl = null), (Xa = 0), (t = pt);
      for (; t !== null; ) wd(t.alternate, t), (t = t.return);
      pt = null;
    }
  }
  function kl(t, e) {
    var n = t.timeoutHandle;
    n !== -1 && ((t.timeoutHandle = -1), Ly(n)),
      (n = t.cancelPendingCommit),
      n !== null && ((t.cancelPendingCommit = null), n()),
      Xf(),
      (Ct = t),
      (pt = n = Ie(t.current, null)),
      (bt = e),
      (Ot = 0),
      (ge = null),
      (_n = !1),
      (Vl = ha(t, e)),
      (wf = !1),
      (Kl = Ne = Hf = ol = Un = Ht = 0),
      (oe = Wa = null),
      (Bf = !1),
      (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - ve(l),
          i = 1 << a;
        (e |= t[a]), (l &= ~i);
      }
    return (sn = e), Vu(), n;
  }
  function lv(t, e) {
    (dt = null),
      (M.H = oi),
      e === Ua || e === ti
        ? ((e = Ss()), (Ot = 3))
        : e === ys
        ? ((e = Ss()), (Ot = 4))
        : (Ot =
            e === Ed
              ? 8
              : e !== null &&
                typeof e == "object" &&
                typeof e.then == "function"
              ? 6
              : 1),
      (ge = e),
      pt === null && ((Ht = 1), pi(t, Oe(e, t.current)));
  }
  function av() {
    var t = M.H;
    return (M.H = oi), t === null ? oi : t;
  }
  function uv() {
    var t = M.A;
    return (M.A = Sy), t;
  }
  function Qf() {
    (Ht = 4),
      _n || ((bt & 4194048) !== bt && Me.current !== null) || (Vl = !0),
      ((Un & 134217727) === 0 && (ol & 134217727) === 0) ||
        Ct === null ||
        Hn(Ct, bt, Ne, !1);
  }
  function Zf(t, e, n) {
    var l = xt;
    xt |= 2;
    var a = av(),
      i = uv();
    (Ct !== t || bt !== e) && ((Ti = null), kl(t, e)), (e = !1);
    var o = Ht;
    t: do
      try {
        if (Ot !== 0 && pt !== null) {
          var v = pt,
            g = ge;
          switch (Ot) {
            case 8:
              Xf(), (o = 6);
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Me.current === null && (e = !0);
              var A = Ot;
              if (((Ot = 0), (ge = null), Wl(t, v, g, A), n && Vl)) {
                o = 0;
                break t;
              }
              break;
            default:
              (A = Ot), (Ot = 0), (ge = null), Wl(t, v, g, A);
          }
        }
        xy(), (o = Ht);
        break;
      } catch (z) {
        lv(t, z);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (nn = al = null),
      (xt = l),
      (M.H = a),
      (M.A = i),
      pt === null && ((Ct = null), (bt = 0), Vu()),
      o
    );
  }
  function xy() {
    for (; pt !== null; ) iv(pt);
  }
  function Oy(t, e) {
    var n = xt;
    xt |= 2;
    var l = av(),
      a = uv();
    Ct !== t || bt !== e
      ? ((Ti = null), (Ei = Jt() + 500), kl(t, e))
      : (Vl = ha(t, e));
    t: do
      try {
        if (Ot !== 0 && pt !== null) {
          e = pt;
          var i = ge;
          e: switch (Ot) {
            case 1:
              (Ot = 0), (ge = null), Wl(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (gs(i)) {
                (Ot = 0), (ge = null), cv(e);
                break;
              }
              (e = function () {
                (Ot !== 2 && Ot !== 9) || Ct !== t || (Ot = 7), Ke(t);
              }),
                i.then(e, e);
              break t;
            case 3:
              Ot = 7;
              break t;
            case 4:
              Ot = 5;
              break t;
            case 7:
              gs(i)
                ? ((Ot = 0), (ge = null), cv(e))
                : ((Ot = 0), (ge = null), Wl(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (pt.tag) {
                case 26:
                  o = pt.memoizedState;
                case 5:
                case 27:
                  var v = pt;
                  if (!o || Xv(o)) {
                    (Ot = 0), (ge = null);
                    var g = v.sibling;
                    if (g !== null) pt = g;
                    else {
                      var A = v.return;
                      A !== null ? ((pt = A), Oi(A)) : (pt = null);
                    }
                    break e;
                  }
              }
              (Ot = 0), (ge = null), Wl(t, e, i, 5);
              break;
            case 6:
              (Ot = 0), (ge = null), Wl(t, e, i, 6);
              break;
            case 8:
              Xf(), (Ht = 6);
              break t;
            default:
              throw Error(f(462));
          }
        }
        Ay();
        break;
      } catch (z) {
        lv(t, z);
      }
    while (!0);
    return (
      (nn = al = null),
      (M.H = l),
      (M.A = a),
      (xt = n),
      pt !== null ? 0 : ((Ct = null), (bt = 0), Vu(), Ht)
    );
  }
  function Ay() {
    for (; pt !== null && !zt(); ) iv(pt);
  }
  function iv(t) {
    var e = Ud(t.alternate, t, sn);
    (t.memoizedProps = t.pendingProps), e === null ? Oi(t) : (pt = e);
  }
  function cv(t) {
    var e = t,
      n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Dd(n, e, e.pendingProps, e.type, void 0, bt);
        break;
      case 11:
        e = Dd(n, e, e.pendingProps, e.type.render, e.ref, bt);
        break;
      case 5:
        af(e);
      default:
        wd(n, e), (e = pt = fs(e, sn)), (e = Ud(n, e, sn));
    }
    (t.memoizedProps = t.pendingProps), e === null ? Oi(t) : (pt = e);
  }
  function Wl(t, e, n, l) {
    (nn = al = null), af(e), (Gl = null), (Xa = 0);
    var a = e.return;
    try {
      if (hy(t, a, e, n, bt)) {
        (Ht = 1), pi(t, Oe(n, t.current)), (pt = null);
        return;
      }
    } catch (i) {
      if (a !== null) throw ((pt = a), i);
      (Ht = 1), pi(t, Oe(n, t.current)), (pt = null);
      return;
    }
    e.flags & 32768
      ? (Tt || l === 1
          ? (t = !0)
          : Vl || (bt & 536870912) !== 0
          ? (t = !1)
          : ((_n = t = !0),
            (l === 2 || l === 9 || l === 3 || l === 6) &&
              ((l = Me.current),
              l !== null && l.tag === 13 && (l.flags |= 16384))),
        fv(e, t))
      : Oi(e);
  }
  function Oi(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        fv(e, _n);
        return;
      }
      t = e.return;
      var n = my(e.alternate, e, sn);
      if (n !== null) {
        pt = n;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        pt = e;
        return;
      }
      pt = e = t;
    } while (e !== null);
    Ht === 0 && (Ht = 5);
  }
  function fv(t, e) {
    do {
      var n = yy(t.alternate, t);
      if (n !== null) {
        (n.flags &= 32767), (pt = n);
        return;
      }
      if (
        ((n = t.return),
        n !== null &&
          ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        pt = t;
        return;
      }
      pt = t = n;
    } while (t !== null);
    (Ht = 6), (pt = null);
  }
  function rv(t, e, n, l, a, i, o, v, g) {
    t.cancelPendingCommit = null;
    do Ai();
    while (Wt !== 0);
    if ((xt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      if (
        ((i = e.lanes | e.childLanes),
        (i |= Uc),
        lm(t, n, i, o, v, g),
        t === Ct && ((pt = Ct = null), (bt = 0)),
        ($l = e),
        (wn = t),
        (Jl = n),
        (Yf = i),
        (Lf = a),
        (Id = l),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            Ny(We, function () {
              return hv(), null;
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (l = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || l)
      ) {
        (l = M.T), (M.T = null), (a = L.p), (L.p = 2), (o = xt), (xt |= 4);
        try {
          gy(t, e, n);
        } finally {
          (xt = o), (L.p = a), (M.T = l);
        }
      }
      (Wt = 1), ov(), sv(), dv();
    }
  }
  function ov() {
    if (Wt === 1) {
      Wt = 0;
      var t = wn,
        e = $l,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        (n = M.T), (M.T = null);
        var l = L.p;
        L.p = 2;
        var a = xt;
        xt |= 4;
        try {
          Kd(e, t);
          var i = nr,
            o = Po(t.containerInfo),
            v = i.focusedElem,
            g = i.selectionRange;
          if (
            o !== v &&
            v &&
            v.ownerDocument &&
            Fo(v.ownerDocument.documentElement, v)
          ) {
            if (g !== null && Mc(v)) {
              var A = g.start,
                z = g.end;
              if ((z === void 0 && (z = A), "selectionStart" in v))
                (v.selectionStart = A),
                  (v.selectionEnd = Math.min(z, v.value.length));
              else {
                var j = v.ownerDocument || document,
                  D = (j && j.defaultView) || window;
                if (D.getSelection) {
                  var N = D.getSelection(),
                    ct = v.textContent.length,
                    at = Math.min(g.start, ct),
                    Dt = g.end === void 0 ? at : Math.min(g.end, ct);
                  !N.extend && at > Dt && ((o = Dt), (Dt = at), (at = o));
                  var x = Wo(v, at),
                    E = Wo(v, Dt);
                  if (
                    x &&
                    E &&
                    (N.rangeCount !== 1 ||
                      N.anchorNode !== x.node ||
                      N.anchorOffset !== x.offset ||
                      N.focusNode !== E.node ||
                      N.focusOffset !== E.offset)
                  ) {
                    var O = j.createRange();
                    O.setStart(x.node, x.offset),
                      N.removeAllRanges(),
                      at > Dt
                        ? (N.addRange(O), N.extend(E.node, E.offset))
                        : (O.setEnd(E.node, E.offset), N.addRange(O));
                  }
                }
              }
            }
            for (j = [], N = v; (N = N.parentNode); )
              N.nodeType === 1 &&
                j.push({ element: N, left: N.scrollLeft, top: N.scrollTop });
            for (
              typeof v.focus == "function" && v.focus(), v = 0;
              v < j.length;
              v++
            ) {
              var _ = j[v];
              (_.element.scrollLeft = _.left), (_.element.scrollTop = _.top);
            }
          }
          (Bi = !!er), (nr = er = null);
        } finally {
          (xt = a), (L.p = l), (M.T = n);
        }
      }
      (t.current = e), (Wt = 2);
    }
  }
  function sv() {
    if (Wt === 2) {
      Wt = 0;
      var t = wn,
        e = $l,
        n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        (n = M.T), (M.T = null);
        var l = L.p;
        L.p = 2;
        var a = xt;
        xt |= 4;
        try {
          Xd(t, e.alternate, e);
        } finally {
          (xt = a), (L.p = l), (M.T = n);
        }
      }
      Wt = 3;
    }
  }
  function dv() {
    if (Wt === 4 || Wt === 3) {
      (Wt = 0), $n();
      var t = wn,
        e = $l,
        n = Jl,
        l = Id;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (Wt = 5)
        : ((Wt = 0), ($l = wn = null), vv(t, t.pendingLanes));
      var a = t.pendingLanes;
      if (
        (a === 0 && (jn = null),
        cc(n),
        (e = e.stateNode),
        It && typeof It.onCommitFiberRoot == "function")
      )
        try {
          It.onCommitFiberRoot(bn, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (l !== null) {
        (e = M.T), (a = L.p), (L.p = 2), (M.T = null);
        try {
          for (var i = t.onRecoverableError, o = 0; o < l.length; o++) {
            var v = l[o];
            i(v.value, { componentStack: v.stack });
          }
        } finally {
          (M.T = e), (L.p = a);
        }
      }
      (Jl & 3) !== 0 && Ai(),
        Ke(t),
        (a = t.pendingLanes),
        (n & 4194090) !== 0 && (a & 42) !== 0
          ? t === Gf
            ? Fa++
            : ((Fa = 0), (Gf = t))
          : (Fa = 0),
        Pa(0);
    }
  }
  function vv(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), za(e)));
  }
  function Ai(t) {
    return ov(), sv(), dv(), hv();
  }
  function hv() {
    if (Wt !== 5) return !1;
    var t = wn,
      e = Yf;
    Yf = 0;
    var n = cc(Jl),
      l = M.T,
      a = L.p;
    try {
      (L.p = 32 > n ? 32 : n), (M.T = null), (n = Lf), (Lf = null);
      var i = wn,
        o = Jl;
      if (((Wt = 0), ($l = wn = null), (Jl = 0), (xt & 6) !== 0))
        throw Error(f(331));
      var v = xt;
      if (
        ((xt |= 4),
        Fd(i.current),
        Jd(i, i.current, o, n),
        (xt = v),
        Pa(0, !1),
        It && typeof It.onPostCommitFiberRoot == "function")
      )
        try {
          It.onPostCommitFiberRoot(bn, i);
        } catch {}
      return !0;
    } finally {
      (L.p = a), (M.T = l), vv(t, e);
    }
  }
  function pv(t, e, n) {
    (e = Oe(n, e)),
      (e = bf(t.stateNode, e, 2)),
      (t = An(t, e, 2)),
      t !== null && (pa(t, 2), Ke(t));
  }
  function Mt(t, e, n) {
    if (t.tag === 3) pv(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          pv(e, t, n);
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof l.componentDidCatch == "function" &&
              (jn === null || !jn.has(l)))
          ) {
            (t = Oe(n, t)),
              (n = bd(2)),
              (l = An(e, n, 2)),
              l !== null && (Sd(n, l, e, t), pa(l, 2), Ke(l));
            break;
          }
        }
        e = e.return;
      }
  }
  function Vf(t, e, n) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new Ey();
      var a = new Set();
      l.set(e, a);
    } else (a = l.get(e)), a === void 0 && ((a = new Set()), l.set(e, a));
    a.has(n) ||
      ((wf = !0), a.add(n), (t = Ry.bind(null, t, e, n)), e.then(t, t));
  }
  function Ry(t, e, n) {
    var l = t.pingCache;
    l !== null && l.delete(e),
      (t.pingedLanes |= t.suspendedLanes & n),
      (t.warmLanes &= ~n),
      Ct === t &&
        (bt & n) === n &&
        (Ht === 4 || (Ht === 3 && (bt & 62914560) === bt && 300 > Jt() - qf)
          ? (xt & 2) === 0 && kl(t, 0)
          : (Hf |= n),
        Kl === bt && (Kl = 0)),
      Ke(t);
  }
  function mv(t, e) {
    e === 0 && (e = so()), (t = zl(t, e)), t !== null && (pa(t, e), Ke(t));
  }
  function Dy(t) {
    var e = t.memoizedState,
      n = 0;
    e !== null && (n = e.retryLane), mv(t, n);
  }
  function My(t, e) {
    var n = 0;
    switch (t.tag) {
      case 13:
        var l = t.stateNode,
          a = t.memoizedState;
        a !== null && (n = a.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    l !== null && l.delete(e), mv(t, n);
  }
  function Ny(t, e) {
    return Ye(t, e);
  }
  var Ri = null,
    Fl = null,
    Kf = !1,
    Di = !1,
    $f = !1,
    sl = 0;
  function Ke(t) {
    t !== Fl &&
      t.next === null &&
      (Fl === null ? (Ri = Fl = t) : (Fl = Fl.next = t)),
      (Di = !0),
      Kf || ((Kf = !0), zy());
  }
  function Pa(t, e) {
    if (!$f && Di) {
      $f = !0;
      do
        for (var n = !1, l = Ri; l !== null; ) {
          if (t !== 0) {
            var a = l.pendingLanes;
            if (a === 0) var i = 0;
            else {
              var o = l.suspendedLanes,
                v = l.pingedLanes;
              (i = (1 << (31 - ve(42 | t) + 1)) - 1),
                (i &= a & ~(o & ~v)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0);
            }
            i !== 0 && ((n = !0), Sv(l, i));
          } else
            (i = bt),
              (i = Uu(
                l,
                l === Ct ? i : 0,
                l.cancelPendingCommit !== null || l.timeoutHandle !== -1
              )),
              (i & 3) === 0 || ha(l, i) || ((n = !0), Sv(l, i));
          l = l.next;
        }
      while (n);
      $f = !1;
    }
  }
  function Cy() {
    yv();
  }
  function yv() {
    Di = Kf = !1;
    var t = 0;
    sl !== 0 && (Yy() && (t = sl), (sl = 0));
    for (var e = Jt(), n = null, l = Ri; l !== null; ) {
      var a = l.next,
        i = gv(l, e);
      i === 0
        ? ((l.next = null),
          n === null ? (Ri = a) : (n.next = a),
          a === null && (Fl = n))
        : ((n = l), (t !== 0 || (i & 3) !== 0) && (Di = !0)),
        (l = a);
    }
    Pa(t);
  }
  function gv(t, e) {
    for (
      var n = t.suspendedLanes,
        l = t.pingedLanes,
        a = t.expirationTimes,
        i = t.pendingLanes & -62914561;
      0 < i;

    ) {
      var o = 31 - ve(i),
        v = 1 << o,
        g = a[o];
      g === -1
        ? ((v & n) === 0 || (v & l) !== 0) && (a[o] = nm(v, e))
        : g <= e && (t.expiredLanes |= v),
        (i &= ~v);
    }
    if (
      ((e = Ct),
      (n = bt),
      (n = Uu(
        t,
        t === e ? n : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      (l = t.callbackNode),
      n === 0 ||
        (t === e && (Ot === 2 || Ot === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        l !== null && l !== null && Le(l),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((n & 3) === 0 || ha(t, n)) {
      if (((e = n & -n), e === t.callbackPriority)) return e;
      switch ((l !== null && Le(l), cc(n))) {
        case 2:
        case 8:
          n = Ge;
          break;
        case 32:
          n = We;
          break;
        case 268435456:
          n = da;
          break;
        default:
          n = We;
      }
      return (
        (l = bv.bind(null, t)),
        (n = Ye(n, l)),
        (t.callbackPriority = e),
        (t.callbackNode = n),
        e
      );
    }
    return (
      l !== null && l !== null && Le(l),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function bv(t, e) {
    if (Wt !== 0 && Wt !== 5)
      return (t.callbackNode = null), (t.callbackPriority = 0), null;
    var n = t.callbackNode;
    if (Ai() && t.callbackNode !== n) return null;
    var l = bt;
    return (
      (l = Uu(
        t,
        t === Ct ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      l === 0
        ? null
        : (ev(t, l, e),
          gv(t, Jt()),
          t.callbackNode != null && t.callbackNode === n
            ? bv.bind(null, t)
            : null)
    );
  }
  function Sv(t, e) {
    if (Ai()) return null;
    ev(t, e, !0);
  }
  function zy() {
    Gy(function () {
      (xt & 6) !== 0 ? Ye(Mu, Cy) : yv();
    });
  }
  function Jf() {
    return sl === 0 && (sl = oo()), sl;
  }
  function Ev(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
      ? t
      : qu("" + t);
  }
  function Tv(t, e) {
    var n = e.ownerDocument.createElement("input");
    return (
      (n.name = e.name),
      (n.value = e.value),
      t.id && n.setAttribute("form", t.id),
      e.parentNode.insertBefore(n, e),
      (t = new FormData(t)),
      n.parentNode.removeChild(n),
      t
    );
  }
  function _y(t, e, n, l, a) {
    if (e === "submit" && n && n.stateNode === a) {
      var i = Ev((a[ie] || null).action),
        o = l.submitter;
      o &&
        ((e = (e = o[ie] || null)
          ? Ev(e.formAction)
          : o.getAttribute("formAction")),
        e !== null && ((i = e), (o = null)));
      var v = new Xu("action", "action", null, l, a);
      t.push({
        event: v,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (l.defaultPrevented) {
                if (sl !== 0) {
                  var g = o ? Tv(a, o) : new FormData(a);
                  hf(
                    n,
                    { pending: !0, data: g, method: a.method, action: i },
                    null,
                    g
                  );
                }
              } else
                typeof i == "function" &&
                  (v.preventDefault(),
                  (g = o ? Tv(a, o) : new FormData(a)),
                  hf(
                    n,
                    { pending: !0, data: g, method: a.method, action: i },
                    i,
                    g
                  ));
            },
            currentTarget: a,
          },
        ],
      });
    }
  }
  for (var kf = 0; kf < _c.length; kf++) {
    var Wf = _c[kf],
      Uy = Wf.toLowerCase(),
      jy = Wf[0].toUpperCase() + Wf.slice(1);
    je(Uy, "on" + jy);
  }
  je(es, "onAnimationEnd"),
    je(ns, "onAnimationIteration"),
    je(ls, "onAnimationStart"),
    je("dblclick", "onDoubleClick"),
    je("focusin", "onFocus"),
    je("focusout", "onBlur"),
    je(Fm, "onTransitionRun"),
    je(Pm, "onTransitionStart"),
    je(Im, "onTransitionCancel"),
    je(as, "onTransitionEnd"),
    El("onMouseEnter", ["mouseout", "mouseover"]),
    El("onMouseLeave", ["mouseout", "mouseover"]),
    El("onPointerEnter", ["pointerout", "pointerover"]),
    El("onPointerLeave", ["pointerout", "pointerover"]),
    kn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    kn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    kn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    kn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    kn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    kn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var Ia =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    wy = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Ia)
    );
  function xv(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var l = t[n],
        a = l.event;
      l = l.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var o = l.length - 1; 0 <= o; o--) {
            var v = l[o],
              g = v.instance,
              A = v.currentTarget;
            if (((v = v.listener), g !== i && a.isPropagationStopped()))
              break t;
            (i = v), (a.currentTarget = A);
            try {
              i(a);
            } catch (z) {
              hi(z);
            }
            (a.currentTarget = null), (i = g);
          }
        else
          for (o = 0; o < l.length; o++) {
            if (
              ((v = l[o]),
              (g = v.instance),
              (A = v.currentTarget),
              (v = v.listener),
              g !== i && a.isPropagationStopped())
            )
              break t;
            (i = v), (a.currentTarget = A);
            try {
              i(a);
            } catch (z) {
              hi(z);
            }
            (a.currentTarget = null), (i = g);
          }
      }
    }
  }
  function mt(t, e) {
    var n = e[fc];
    n === void 0 && (n = e[fc] = new Set());
    var l = t + "__bubble";
    n.has(l) || (Ov(e, t, 2, !1), n.add(l));
  }
  function Ff(t, e, n) {
    var l = 0;
    e && (l |= 4), Ov(n, t, l, e);
  }
  var Mi = "_reactListening" + Math.random().toString(36).slice(2);
  function Pf(t) {
    if (!t[Mi]) {
      (t[Mi] = !0),
        yo.forEach(function (n) {
          n !== "selectionchange" && (wy.has(n) || Ff(n, !1, t), Ff(n, !0, t));
        });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Mi] || ((e[Mi] = !0), Ff("selectionchange", !1, e));
    }
  }
  function Ov(t, e, n, l) {
    switch (Jv(e)) {
      case 2:
        var a = f0;
        break;
      case 8:
        a = r0;
        break;
      default:
        a = dr;
    }
    (n = a.bind(null, e, n, t)),
      (a = void 0),
      !bc ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (a = !0),
      l
        ? a !== void 0
          ? t.addEventListener(e, n, { capture: !0, passive: a })
          : t.addEventListener(e, n, !0)
        : a !== void 0
        ? t.addEventListener(e, n, { passive: a })
        : t.addEventListener(e, n, !1);
  }
  function If(t, e, n, l, a) {
    var i = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (;;) {
        if (l === null) return;
        var o = l.tag;
        if (o === 3 || o === 4) {
          var v = l.stateNode.containerInfo;
          if (v === a) break;
          if (o === 4)
            for (o = l.return; o !== null; ) {
              var g = o.tag;
              if ((g === 3 || g === 4) && o.stateNode.containerInfo === a)
                return;
              o = o.return;
            }
          for (; v !== null; ) {
            if (((o = gl(v)), o === null)) return;
            if (((g = o.tag), g === 5 || g === 6 || g === 26 || g === 27)) {
              l = i = o;
              continue t;
            }
            v = v.parentNode;
          }
        }
        l = l.return;
      }
    zo(function () {
      var A = i,
        z = yc(n),
        j = [];
      t: {
        var D = us.get(t);
        if (D !== void 0) {
          var N = Xu,
            ct = t;
          switch (t) {
            case "keypress":
              if (Lu(n) === 0) break t;
            case "keydown":
            case "keyup":
              N = Nm;
              break;
            case "focusin":
              (ct = "focus"), (N = xc);
              break;
            case "focusout":
              (ct = "blur"), (N = xc);
              break;
            case "beforeblur":
            case "afterblur":
              N = xc;
              break;
            case "click":
              if (n.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              N = jo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = ym;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = _m;
              break;
            case es:
            case ns:
            case ls:
              N = Sm;
              break;
            case as:
              N = jm;
              break;
            case "scroll":
            case "scrollend":
              N = pm;
              break;
            case "wheel":
              N = Hm;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = Tm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = Ho;
              break;
            case "toggle":
            case "beforetoggle":
              N = qm;
          }
          var at = (e & 4) !== 0,
            Dt = !at && (t === "scroll" || t === "scrollend"),
            x = at ? (D !== null ? D + "Capture" : null) : D;
          at = [];
          for (var E = A, O; E !== null; ) {
            var _ = E;
            if (
              ((O = _.stateNode),
              (_ = _.tag),
              (_ !== 5 && _ !== 26 && _ !== 27) ||
                O === null ||
                x === null ||
                ((_ = ga(E, x)), _ != null && at.push(tu(E, _, O))),
              Dt)
            )
              break;
            E = E.return;
          }
          0 < at.length &&
            ((D = new N(D, ct, null, n, z)),
            j.push({ event: D, listeners: at }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((D = t === "mouseover" || t === "pointerover"),
            (N = t === "mouseout" || t === "pointerout"),
            D &&
              n !== mc &&
              (ct = n.relatedTarget || n.fromElement) &&
              (gl(ct) || ct[yl]))
          )
            break t;
          if (
            (N || D) &&
            ((D =
              z.window === z
                ? z
                : (D = z.ownerDocument)
                ? D.defaultView || D.parentWindow
                : window),
            N
              ? ((ct = n.relatedTarget || n.toElement),
                (N = A),
                (ct = ct ? gl(ct) : null),
                ct !== null &&
                  ((Dt = d(ct)),
                  (at = ct.tag),
                  ct !== Dt || (at !== 5 && at !== 27 && at !== 6)) &&
                  (ct = null))
              : ((N = null), (ct = A)),
            N !== ct)
          ) {
            if (
              ((at = jo),
              (_ = "onMouseLeave"),
              (x = "onMouseEnter"),
              (E = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((at = Ho),
                (_ = "onPointerLeave"),
                (x = "onPointerEnter"),
                (E = "pointer")),
              (Dt = N == null ? D : ya(N)),
              (O = ct == null ? D : ya(ct)),
              (D = new at(_, E + "leave", N, n, z)),
              (D.target = Dt),
              (D.relatedTarget = O),
              (_ = null),
              gl(z) === A &&
                ((at = new at(x, E + "enter", ct, n, z)),
                (at.target = O),
                (at.relatedTarget = Dt),
                (_ = at)),
              (Dt = _),
              N && ct)
            )
              e: {
                for (at = N, x = ct, E = 0, O = at; O; O = Pl(O)) E++;
                for (O = 0, _ = x; _; _ = Pl(_)) O++;
                for (; 0 < E - O; ) (at = Pl(at)), E--;
                for (; 0 < O - E; ) (x = Pl(x)), O--;
                for (; E--; ) {
                  if (at === x || (x !== null && at === x.alternate)) break e;
                  (at = Pl(at)), (x = Pl(x));
                }
                at = null;
              }
            else at = null;
            N !== null && Av(j, D, N, at, !1),
              ct !== null && Dt !== null && Av(j, Dt, ct, at, !0);
          }
        }
        t: {
          if (
            ((D = A ? ya(A) : window),
            (N = D.nodeName && D.nodeName.toLowerCase()),
            N === "select" || (N === "input" && D.type === "file"))
          )
            var P = Zo;
          else if (Xo(D))
            if (Vo) P = Jm;
            else {
              P = Km;
              var ht = Vm;
            }
          else
            (N = D.nodeName),
              !N ||
              N.toLowerCase() !== "input" ||
              (D.type !== "checkbox" && D.type !== "radio")
                ? A && pc(A.elementType) && (P = Zo)
                : (P = $m);
          if (P && (P = P(t, A))) {
            Qo(j, P, n, z);
            break t;
          }
          ht && ht(t, D, A),
            t === "focusout" &&
              A &&
              D.type === "number" &&
              A.memoizedProps.value != null &&
              hc(D, "number", D.value);
        }
        switch (((ht = A ? ya(A) : window), t)) {
          case "focusin":
            (Xo(ht) || ht.contentEditable === "true") &&
              ((Ml = ht), (Nc = A), (Ra = null));
            break;
          case "focusout":
            Ra = Nc = Ml = null;
            break;
          case "mousedown":
            Cc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (Cc = !1), Io(j, n, z);
            break;
          case "selectionchange":
            if (Wm) break;
          case "keydown":
          case "keyup":
            Io(j, n, z);
        }
        var tt;
        if (Ac)
          t: {
            switch (t) {
              case "compositionstart":
                var ut = "onCompositionStart";
                break t;
              case "compositionend":
                ut = "onCompositionEnd";
                break t;
              case "compositionupdate":
                ut = "onCompositionUpdate";
                break t;
            }
            ut = void 0;
          }
        else
          Dl
            ? Lo(t, n) && (ut = "onCompositionEnd")
            : t === "keydown" &&
              n.keyCode === 229 &&
              (ut = "onCompositionStart");
        ut &&
          (Bo &&
            n.locale !== "ko" &&
            (Dl || ut !== "onCompositionStart"
              ? ut === "onCompositionEnd" && Dl && (tt = _o())
              : ((En = z),
                (Sc = "value" in En ? En.value : En.textContent),
                (Dl = !0))),
          (ht = Ni(A, ut)),
          0 < ht.length &&
            ((ut = new wo(ut, t, null, n, z)),
            j.push({ event: ut, listeners: ht }),
            tt
              ? (ut.data = tt)
              : ((tt = Go(n)), tt !== null && (ut.data = tt)))),
          (tt = Lm ? Gm(t, n) : Xm(t, n)) &&
            ((ut = Ni(A, "onBeforeInput")),
            0 < ut.length &&
              ((ht = new wo("onBeforeInput", "beforeinput", null, n, z)),
              j.push({ event: ht, listeners: ut }),
              (ht.data = tt))),
          _y(j, t, A, n, z);
      }
      xv(j, e);
    });
  }
  function tu(t, e, n) {
    return { instance: t, listener: e, currentTarget: n };
  }
  function Ni(t, e) {
    for (var n = e + "Capture", l = []; t !== null; ) {
      var a = t,
        i = a.stateNode;
      if (
        ((a = a.tag),
        (a !== 5 && a !== 26 && a !== 27) ||
          i === null ||
          ((a = ga(t, n)),
          a != null && l.unshift(tu(t, a, i)),
          (a = ga(t, e)),
          a != null && l.push(tu(t, a, i))),
        t.tag === 3)
      )
        return l;
      t = t.return;
    }
    return [];
  }
  function Pl(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Av(t, e, n, l, a) {
    for (var i = e._reactName, o = []; n !== null && n !== l; ) {
      var v = n,
        g = v.alternate,
        A = v.stateNode;
      if (((v = v.tag), g !== null && g === l)) break;
      (v !== 5 && v !== 26 && v !== 27) ||
        A === null ||
        ((g = A),
        a
          ? ((A = ga(n, i)), A != null && o.unshift(tu(n, A, g)))
          : a || ((A = ga(n, i)), A != null && o.push(tu(n, A, g)))),
        (n = n.return);
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var Hy = /\r\n?/g,
    By = /\u0000|\uFFFD/g;
  function Rv(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        Hy,
        `
`
      )
      .replace(By, "");
  }
  function Dv(t, e) {
    return (e = Rv(e)), Rv(t) === e;
  }
  function Ci() {}
  function Rt(t, e, n, l, a, i) {
    switch (n) {
      case "children":
        typeof l == "string"
          ? e === "body" || (e === "textarea" && l === "") || Ol(t, l)
          : (typeof l == "number" || typeof l == "bigint") &&
            e !== "body" &&
            Ol(t, "" + l);
        break;
      case "className":
        wu(t, "class", l);
        break;
      case "tabIndex":
        wu(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        wu(t, n, l);
        break;
      case "style":
        No(t, l, i);
        break;
      case "data":
        if (e !== "object") {
          wu(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          typeof l == "boolean"
        ) {
          t.removeAttribute(n);
          break;
        }
        (l = qu("" + l)), t.setAttribute(n, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" &&
            (n === "formAction"
              ? (e !== "input" && Rt(t, e, "name", a.name, a, null),
                Rt(t, e, "formEncType", a.formEncType, a, null),
                Rt(t, e, "formMethod", a.formMethod, a, null),
                Rt(t, e, "formTarget", a.formTarget, a, null))
              : (Rt(t, e, "encType", a.encType, a, null),
                Rt(t, e, "method", a.method, a, null),
                Rt(t, e, "target", a.target, a, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(n);
          break;
        }
        (l = qu("" + l)), t.setAttribute(n, l);
        break;
      case "onClick":
        l != null && (t.onclick = Ci);
        break;
      case "onScroll":
        l != null && mt("scroll", t);
        break;
      case "onScrollEnd":
        l != null && mt("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(f(61));
          if (((n = l.__html), n != null)) {
            if (a.children != null) throw Error(f(60));
            t.innerHTML = n;
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "boolean" ||
          typeof l == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        (n = qu("" + l)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol"
          ? t.setAttribute(n, "" + l)
          : t.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol"
          ? t.setAttribute(n, "")
          : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        l === !0
          ? t.setAttribute(n, "")
          : l !== !1 &&
            l != null &&
            typeof l != "function" &&
            typeof l != "symbol"
          ? t.setAttribute(n, l)
          : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null &&
        typeof l != "function" &&
        typeof l != "symbol" &&
        !isNaN(l) &&
        1 <= l
          ? t.setAttribute(n, l)
          : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l)
          ? t.removeAttribute(n)
          : t.setAttribute(n, l);
        break;
      case "popover":
        mt("beforetoggle", t), mt("toggle", t), ju(t, "popover", l);
        break;
      case "xlinkActuate":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
        break;
      case "xlinkArcrole":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
        break;
      case "xlinkRole":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
        break;
      case "xlinkShow":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
        break;
      case "xlinkTitle":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
        break;
      case "xlinkType":
        Fe(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
        break;
      case "xmlBase":
        Fe(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
        break;
      case "xmlLang":
        Fe(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
        break;
      case "xmlSpace":
        Fe(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
        break;
      case "is":
        ju(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) ||
          (n[0] !== "o" && n[0] !== "O") ||
          (n[1] !== "n" && n[1] !== "N")) &&
          ((n = vm.get(n) || n), ju(t, n, l));
    }
  }
  function tr(t, e, n, l, a, i) {
    switch (n) {
      case "style":
        No(t, l, i);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(f(61));
          if (((n = l.__html), n != null)) {
            if (a.children != null) throw Error(f(60));
            t.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof l == "string"
          ? Ol(t, l)
          : (typeof l == "number" || typeof l == "bigint") && Ol(t, "" + l);
        break;
      case "onScroll":
        l != null && mt("scroll", t);
        break;
      case "onScrollEnd":
        l != null && mt("scrollend", t);
        break;
      case "onClick":
        l != null && (t.onclick = Ci);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!go.hasOwnProperty(n))
          t: {
            if (
              n[0] === "o" &&
              n[1] === "n" &&
              ((a = n.endsWith("Capture")),
              (e = n.slice(2, a ? n.length - 7 : void 0)),
              (i = t[ie] || null),
              (i = i != null ? i[n] : null),
              typeof i == "function" && t.removeEventListener(e, i, a),
              typeof l == "function")
            ) {
              typeof i != "function" &&
                i !== null &&
                (n in t
                  ? (t[n] = null)
                  : t.hasAttribute(n) && t.removeAttribute(n)),
                t.addEventListener(e, l, a);
              break t;
            }
            n in t
              ? (t[n] = l)
              : l === !0
              ? t.setAttribute(n, "")
              : ju(t, n, l);
          }
    }
  }
  function Ft(t, e, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        mt("error", t), mt("load", t);
        var l = !1,
          a = !1,
          i;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var o = n[i];
            if (o != null)
              switch (i) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  Rt(t, e, i, o, n, null);
              }
          }
        a && Rt(t, e, "srcSet", n.srcSet, n, null),
          l && Rt(t, e, "src", n.src, n, null);
        return;
      case "input":
        mt("invalid", t);
        var v = (i = o = a = null),
          g = null,
          A = null;
        for (l in n)
          if (n.hasOwnProperty(l)) {
            var z = n[l];
            if (z != null)
              switch (l) {
                case "name":
                  a = z;
                  break;
                case "type":
                  o = z;
                  break;
                case "checked":
                  g = z;
                  break;
                case "defaultChecked":
                  A = z;
                  break;
                case "value":
                  i = z;
                  break;
                case "defaultValue":
                  v = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null) throw Error(f(137, e));
                  break;
                default:
                  Rt(t, e, l, z, n, null);
              }
          }
        Ao(t, i, v, g, A, o, a, !1), Hu(t);
        return;
      case "select":
        mt("invalid", t), (l = o = i = null);
        for (a in n)
          if (n.hasOwnProperty(a) && ((v = n[a]), v != null))
            switch (a) {
              case "value":
                i = v;
                break;
              case "defaultValue":
                o = v;
                break;
              case "multiple":
                l = v;
              default:
                Rt(t, e, a, v, n, null);
            }
        (e = i),
          (n = o),
          (t.multiple = !!l),
          e != null ? xl(t, !!l, e, !1) : n != null && xl(t, !!l, n, !0);
        return;
      case "textarea":
        mt("invalid", t), (i = a = l = null);
        for (o in n)
          if (n.hasOwnProperty(o) && ((v = n[o]), v != null))
            switch (o) {
              case "value":
                l = v;
                break;
              case "defaultValue":
                a = v;
                break;
              case "children":
                i = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(f(91));
                break;
              default:
                Rt(t, e, o, v, n, null);
            }
        Do(t, l, a, i), Hu(t);
        return;
      case "option":
        for (g in n)
          if (n.hasOwnProperty(g) && ((l = n[g]), l != null))
            switch (g) {
              case "selected":
                t.selected =
                  l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Rt(t, e, g, l, n, null);
            }
        return;
      case "dialog":
        mt("beforetoggle", t), mt("toggle", t), mt("cancel", t), mt("close", t);
        break;
      case "iframe":
      case "object":
        mt("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Ia.length; l++) mt(Ia[l], t);
        break;
      case "image":
        mt("error", t), mt("load", t);
        break;
      case "details":
        mt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        mt("error", t), mt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (A in n)
          if (n.hasOwnProperty(A) && ((l = n[A]), l != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                Rt(t, e, A, l, n, null);
            }
        return;
      default:
        if (pc(e)) {
          for (z in n)
            n.hasOwnProperty(z) &&
              ((l = n[z]), l !== void 0 && tr(t, e, z, l, n, void 0));
          return;
        }
    }
    for (v in n)
      n.hasOwnProperty(v) && ((l = n[v]), l != null && Rt(t, e, v, l, n, null));
  }
  function qy(t, e, n, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var a = null,
          i = null,
          o = null,
          v = null,
          g = null,
          A = null,
          z = null;
        for (N in n) {
          var j = n[N];
          if (n.hasOwnProperty(N) && j != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = j;
              default:
                l.hasOwnProperty(N) || Rt(t, e, N, null, l, j);
            }
        }
        for (var D in l) {
          var N = l[D];
          if (((j = n[D]), l.hasOwnProperty(D) && (N != null || j != null)))
            switch (D) {
              case "type":
                i = N;
                break;
              case "name":
                a = N;
                break;
              case "checked":
                A = N;
                break;
              case "defaultChecked":
                z = N;
                break;
              case "value":
                o = N;
                break;
              case "defaultValue":
                v = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null) throw Error(f(137, e));
                break;
              default:
                N !== j && Rt(t, e, D, N, l, j);
            }
        }
        vc(t, o, v, g, A, z, i, a);
        return;
      case "select":
        N = o = v = D = null;
        for (i in n)
          if (((g = n[i]), n.hasOwnProperty(i) && g != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                N = g;
              default:
                l.hasOwnProperty(i) || Rt(t, e, i, null, l, g);
            }
        for (a in l)
          if (
            ((i = l[a]),
            (g = n[a]),
            l.hasOwnProperty(a) && (i != null || g != null))
          )
            switch (a) {
              case "value":
                D = i;
                break;
              case "defaultValue":
                v = i;
                break;
              case "multiple":
                o = i;
              default:
                i !== g && Rt(t, e, a, i, l, g);
            }
        (e = v),
          (n = o),
          (l = N),
          D != null
            ? xl(t, !!n, D, !1)
            : !!l != !!n &&
              (e != null ? xl(t, !!n, e, !0) : xl(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        N = D = null;
        for (v in n)
          if (
            ((a = n[v]),
            n.hasOwnProperty(v) && a != null && !l.hasOwnProperty(v))
          )
            switch (v) {
              case "value":
                break;
              case "children":
                break;
              default:
                Rt(t, e, v, null, l, a);
            }
        for (o in l)
          if (
            ((a = l[o]),
            (i = n[o]),
            l.hasOwnProperty(o) && (a != null || i != null))
          )
            switch (o) {
              case "value":
                D = a;
                break;
              case "defaultValue":
                N = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(f(91));
                break;
              default:
                a !== i && Rt(t, e, o, a, l, i);
            }
        Ro(t, D, N);
        return;
      case "option":
        for (var ct in n)
          if (
            ((D = n[ct]),
            n.hasOwnProperty(ct) && D != null && !l.hasOwnProperty(ct))
          )
            switch (ct) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Rt(t, e, ct, null, l, D);
            }
        for (g in l)
          if (
            ((D = l[g]),
            (N = n[g]),
            l.hasOwnProperty(g) && D !== N && (D != null || N != null))
          )
            switch (g) {
              case "selected":
                t.selected =
                  D && typeof D != "function" && typeof D != "symbol";
                break;
              default:
                Rt(t, e, g, D, l, N);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var at in n)
          (D = n[at]),
            n.hasOwnProperty(at) &&
              D != null &&
              !l.hasOwnProperty(at) &&
              Rt(t, e, at, null, l, D);
        for (A in l)
          if (
            ((D = l[A]),
            (N = n[A]),
            l.hasOwnProperty(A) && D !== N && (D != null || N != null))
          )
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (D != null) throw Error(f(137, e));
                break;
              default:
                Rt(t, e, A, D, l, N);
            }
        return;
      default:
        if (pc(e)) {
          for (var Dt in n)
            (D = n[Dt]),
              n.hasOwnProperty(Dt) &&
                D !== void 0 &&
                !l.hasOwnProperty(Dt) &&
                tr(t, e, Dt, void 0, l, D);
          for (z in l)
            (D = l[z]),
              (N = n[z]),
              !l.hasOwnProperty(z) ||
                D === N ||
                (D === void 0 && N === void 0) ||
                tr(t, e, z, D, l, N);
          return;
        }
    }
    for (var x in n)
      (D = n[x]),
        n.hasOwnProperty(x) &&
          D != null &&
          !l.hasOwnProperty(x) &&
          Rt(t, e, x, null, l, D);
    for (j in l)
      (D = l[j]),
        (N = n[j]),
        !l.hasOwnProperty(j) ||
          D === N ||
          (D == null && N == null) ||
          Rt(t, e, j, D, l, N);
  }
  var er = null,
    nr = null;
  function zi(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Mv(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Nv(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function lr(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var ar = null;
  function Yy() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === ar
        ? !1
        : ((ar = t), !0)
      : ((ar = null), !1);
  }
  var Cv = typeof setTimeout == "function" ? setTimeout : void 0,
    Ly = typeof clearTimeout == "function" ? clearTimeout : void 0,
    zv = typeof Promise == "function" ? Promise : void 0,
    Gy =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof zv < "u"
        ? function (t) {
            return zv.resolve(null).then(t).catch(Xy);
          }
        : Cv;
  function Xy(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Bn(t) {
    return t === "head";
  }
  function _v(t, e) {
    var n = e,
      l = 0,
      a = 0;
    do {
      var i = n.nextSibling;
      if ((t.removeChild(n), i && i.nodeType === 8))
        if (((n = i.data), n === "/$")) {
          if (0 < l && 8 > l) {
            n = l;
            var o = t.ownerDocument;
            if ((n & 1 && eu(o.documentElement), n & 2 && eu(o.body), n & 4))
              for (n = o.head, eu(n), o = n.firstChild; o; ) {
                var v = o.nextSibling,
                  g = o.nodeName;
                o[ma] ||
                  g === "SCRIPT" ||
                  g === "STYLE" ||
                  (g === "LINK" && o.rel.toLowerCase() === "stylesheet") ||
                  n.removeChild(o),
                  (o = v);
              }
          }
          if (a === 0) {
            t.removeChild(i), ru(e);
            return;
          }
          a--;
        } else
          n === "$" || n === "$?" || n === "$!"
            ? a++
            : (l = n.charCodeAt(0) - 48);
      else l = 0;
      n = i;
    } while (n);
    ru(e);
  }
  function ur(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (((e = e.nextSibling), n.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ur(n), rc(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(n);
    }
  }
  function Qy(t, e, n, l) {
    for (; t.nodeType === 1; ) {
      var a = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (l) {
        if (!t[ma])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((i = t.getAttribute("rel")),
                i === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== a.rel ||
                t.getAttribute("href") !==
                  (a.href == null || a.href === "" ? null : a.href) ||
                t.getAttribute("crossorigin") !==
                  (a.crossOrigin == null ? null : a.crossOrigin) ||
                t.getAttribute("title") !== (a.title == null ? null : a.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((i = t.getAttribute("src")),
                (i !== (a.src == null ? null : a.src) ||
                  t.getAttribute("type") !== (a.type == null ? null : a.type) ||
                  t.getAttribute("crossorigin") !==
                    (a.crossOrigin == null ? null : a.crossOrigin)) &&
                  i &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === i) return t;
      } else return t;
      if (((t = He(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Zy(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !n) ||
        ((t = He(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function ir(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState === "complete")
    );
  }
  function Vy(t, e) {
    var n = t.ownerDocument;
    if (t.data !== "$?" || n.readyState === "complete") e();
    else {
      var l = function () {
        e(), n.removeEventListener("DOMContentLoaded", l);
      };
      n.addEventListener("DOMContentLoaded", l), (t._reactRetry = l);
    }
  }
  function He(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" || e === "$!" || e === "$?" || e === "F!" || e === "F")
        )
          break;
        if (e === "/$") return null;
      }
    }
    return t;
  }
  var cr = null;
  function Uv(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (e === 0) return t;
          e--;
        } else n === "/$" && e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function jv(t, e, n) {
    switch (((e = zi(n)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(f(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(f(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function eu(t) {
    for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
    rc(t);
  }
  var Ce = new Map(),
    wv = new Set();
  function _i(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
      ? t
      : t.ownerDocument;
  }
  var dn = L.d;
  L.d = { f: Ky, r: $y, D: Jy, C: ky, L: Wy, m: Fy, X: Iy, S: Py, M: t0 };
  function Ky() {
    var t = dn.f(),
      e = xi();
    return t || e;
  }
  function $y(t) {
    var e = bl(t);
    e !== null && e.tag === 5 && e.type === "form" ? ed(e) : dn.r(t);
  }
  var Il = typeof document > "u" ? null : document;
  function Hv(t, e, n) {
    var l = Il;
    if (l && typeof e == "string" && e) {
      var a = xe(e);
      (a = 'link[rel="' + t + '"][href="' + a + '"]'),
        typeof n == "string" && (a += '[crossorigin="' + n + '"]'),
        wv.has(a) ||
          (wv.add(a),
          (t = { rel: t, crossOrigin: n, href: e }),
          l.querySelector(a) === null &&
            ((e = l.createElement("link")),
            Ft(e, "link", t),
            Zt(e),
            l.head.appendChild(e)));
    }
  }
  function Jy(t) {
    dn.D(t), Hv("dns-prefetch", t, null);
  }
  function ky(t, e) {
    dn.C(t, e), Hv("preconnect", t, e);
  }
  function Wy(t, e, n) {
    dn.L(t, e, n);
    var l = Il;
    if (l && t && e) {
      var a = 'link[rel="preload"][as="' + xe(e) + '"]';
      e === "image" && n && n.imageSrcSet
        ? ((a += '[imagesrcset="' + xe(n.imageSrcSet) + '"]'),
          typeof n.imageSizes == "string" &&
            (a += '[imagesizes="' + xe(n.imageSizes) + '"]'))
        : (a += '[href="' + xe(t) + '"]');
      var i = a;
      switch (e) {
        case "style":
          i = ta(t);
          break;
        case "script":
          i = ea(t);
      }
      Ce.has(i) ||
        ((t = b(
          {
            rel: "preload",
            href: e === "image" && n && n.imageSrcSet ? void 0 : t,
            as: e,
          },
          n
        )),
        Ce.set(i, t),
        l.querySelector(a) !== null ||
          (e === "style" && l.querySelector(nu(i))) ||
          (e === "script" && l.querySelector(lu(i))) ||
          ((e = l.createElement("link")),
          Ft(e, "link", t),
          Zt(e),
          l.head.appendChild(e)));
    }
  }
  function Fy(t, e) {
    dn.m(t, e);
    var n = Il;
    if (n && t) {
      var l = e && typeof e.as == "string" ? e.as : "script",
        a =
          'link[rel="modulepreload"][as="' + xe(l) + '"][href="' + xe(t) + '"]',
        i = a;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = ea(t);
      }
      if (
        !Ce.has(i) &&
        ((t = b({ rel: "modulepreload", href: t }, e)),
        Ce.set(i, t),
        n.querySelector(a) === null)
      ) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(lu(i))) return;
        }
        (l = n.createElement("link")),
          Ft(l, "link", t),
          Zt(l),
          n.head.appendChild(l);
      }
    }
  }
  function Py(t, e, n) {
    dn.S(t, e, n);
    var l = Il;
    if (l && t) {
      var a = Sl(l).hoistableStyles,
        i = ta(t);
      e = e || "default";
      var o = a.get(i);
      if (!o) {
        var v = { loading: 0, preload: null };
        if ((o = l.querySelector(nu(i)))) v.loading = 5;
        else {
          (t = b({ rel: "stylesheet", href: t, "data-precedence": e }, n)),
            (n = Ce.get(i)) && fr(t, n);
          var g = (o = l.createElement("link"));
          Zt(g),
            Ft(g, "link", t),
            (g._p = new Promise(function (A, z) {
              (g.onload = A), (g.onerror = z);
            })),
            g.addEventListener("load", function () {
              v.loading |= 1;
            }),
            g.addEventListener("error", function () {
              v.loading |= 2;
            }),
            (v.loading |= 4),
            Ui(o, e, l);
        }
        (o = { type: "stylesheet", instance: o, count: 1, state: v }),
          a.set(i, o);
      }
    }
  }
  function Iy(t, e) {
    dn.X(t, e);
    var n = Il;
    if (n && t) {
      var l = Sl(n).hoistableScripts,
        a = ea(t),
        i = l.get(a);
      i ||
        ((i = n.querySelector(lu(a))),
        i ||
          ((t = b({ src: t, async: !0 }, e)),
          (e = Ce.get(a)) && rr(t, e),
          (i = n.createElement("script")),
          Zt(i),
          Ft(i, "link", t),
          n.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        l.set(a, i));
    }
  }
  function t0(t, e) {
    dn.M(t, e);
    var n = Il;
    if (n && t) {
      var l = Sl(n).hoistableScripts,
        a = ea(t),
        i = l.get(a);
      i ||
        ((i = n.querySelector(lu(a))),
        i ||
          ((t = b({ src: t, async: !0, type: "module" }, e)),
          (e = Ce.get(a)) && rr(t, e),
          (i = n.createElement("script")),
          Zt(i),
          Ft(i, "link", t),
          n.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        l.set(a, i));
    }
  }
  function Bv(t, e, n, l) {
    var a = (a = lt.current) ? _i(a) : null;
    if (!a) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string"
          ? ((e = ta(n.href)),
            (n = Sl(a).hoistableStyles),
            (l = n.get(e)),
            l ||
              ((l = { type: "style", instance: null, count: 0, state: null }),
              n.set(e, l)),
            l)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          n.rel === "stylesheet" &&
          typeof n.href == "string" &&
          typeof n.precedence == "string"
        ) {
          t = ta(n.href);
          var i = Sl(a).hoistableStyles,
            o = i.get(t);
          if (
            (o ||
              ((a = a.ownerDocument || a),
              (o = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              i.set(t, o),
              (i = a.querySelector(nu(t))) &&
                !i._p &&
                ((o.instance = i), (o.state.loading = 5)),
              Ce.has(t) ||
                ((n = {
                  rel: "preload",
                  as: "style",
                  href: n.href,
                  crossOrigin: n.crossOrigin,
                  integrity: n.integrity,
                  media: n.media,
                  hrefLang: n.hrefLang,
                  referrerPolicy: n.referrerPolicy,
                }),
                Ce.set(t, n),
                i || e0(a, t, n, o.state))),
            e && l === null)
          )
            throw Error(f(528, ""));
          return o;
        }
        if (e && l !== null) throw Error(f(529, ""));
        return null;
      case "script":
        return (
          (e = n.async),
          (n = n.src),
          typeof n == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = ea(n)),
              (n = Sl(a).hoistableScripts),
              (l = n.get(e)),
              l ||
                ((l = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                n.set(e, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(f(444, t));
    }
  }
  function ta(t) {
    return 'href="' + xe(t) + '"';
  }
  function nu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function qv(t) {
    return b({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function e0(t, e, n, l) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (l.loading = 1)
      : ((e = t.createElement("link")),
        (l.preload = e),
        e.addEventListener("load", function () {
          return (l.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (l.loading |= 2);
        }),
        Ft(e, "link", n),
        Zt(e),
        t.head.appendChild(e));
  }
  function ea(t) {
    return '[src="' + xe(t) + '"]';
  }
  function lu(t) {
    return "script[async]" + t;
  }
  function Yv(t, e, n) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var l = t.querySelector('style[data-href~="' + xe(n.href) + '"]');
          if (l) return (e.instance = l), Zt(l), l;
          var a = b({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null,
          });
          return (
            (l = (t.ownerDocument || t).createElement("style")),
            Zt(l),
            Ft(l, "style", a),
            Ui(l, n.precedence, t),
            (e.instance = l)
          );
        case "stylesheet":
          a = ta(n.href);
          var i = t.querySelector(nu(a));
          if (i) return (e.state.loading |= 4), (e.instance = i), Zt(i), i;
          (l = qv(n)),
            (a = Ce.get(a)) && fr(l, a),
            (i = (t.ownerDocument || t).createElement("link")),
            Zt(i);
          var o = i;
          return (
            (o._p = new Promise(function (v, g) {
              (o.onload = v), (o.onerror = g);
            })),
            Ft(i, "link", l),
            (e.state.loading |= 4),
            Ui(i, n.precedence, t),
            (e.instance = i)
          );
        case "script":
          return (
            (i = ea(n.src)),
            (a = t.querySelector(lu(i)))
              ? ((e.instance = a), Zt(a), a)
              : ((l = n),
                (a = Ce.get(i)) && ((l = b({}, n)), rr(l, a)),
                (t = t.ownerDocument || t),
                (a = t.createElement("script")),
                Zt(a),
                Ft(a, "link", l),
                t.head.appendChild(a),
                (e.instance = a))
          );
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((l = e.instance), (e.state.loading |= 4), Ui(l, n.precedence, t));
    return e.instance;
  }
  function Ui(t, e, n) {
    for (
      var l = n.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        a = l.length ? l[l.length - 1] : null,
        i = a,
        o = 0;
      o < l.length;
      o++
    ) {
      var v = l[o];
      if (v.dataset.precedence === e) i = v;
      else if (i !== a) break;
    }
    i
      ? i.parentNode.insertBefore(t, i.nextSibling)
      : ((e = n.nodeType === 9 ? n.head : n), e.insertBefore(t, e.firstChild));
  }
  function fr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title);
  }
  function rr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity);
  }
  var ji = null;
  function Lv(t, e, n) {
    if (ji === null) {
      var l = new Map(),
        a = (ji = new Map());
      a.set(n, l);
    } else (a = ji), (l = a.get(n)), l || ((l = new Map()), a.set(n, l));
    if (l.has(t)) return l;
    for (
      l.set(t, null), n = n.getElementsByTagName(t), a = 0;
      a < n.length;
      a++
    ) {
      var i = n[a];
      if (
        !(
          i[ma] ||
          i[te] ||
          (t === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var o = i.getAttribute(e) || "";
        o = t + o;
        var v = l.get(o);
        v ? v.push(i) : l.set(o, [i]);
      }
    }
    return l;
  }
  function Gv(t, e, n) {
    (t = t.ownerDocument || t),
      t.head.insertBefore(
        n,
        e === "title" ? t.querySelector("head > title") : null
      );
  }
  function n0(t, e, n) {
    if (n === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        switch (e.rel) {
          case "stylesheet":
            return (
              (t = e.disabled), typeof e.precedence == "string" && t == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Xv(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  var au = null;
  function l0() {}
  function a0(t, e, n) {
    if (au === null) throw Error(f(475));
    var l = au;
    if (
      e.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (e.state.loading & 4) === 0
    ) {
      if (e.instance === null) {
        var a = ta(n.href),
          i = t.querySelector(nu(a));
        if (i) {
          (t = i._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (l.count++, (l = wi.bind(l)), t.then(l, l)),
            (e.state.loading |= 4),
            (e.instance = i),
            Zt(i);
          return;
        }
        (i = t.ownerDocument || t),
          (n = qv(n)),
          (a = Ce.get(a)) && fr(n, a),
          (i = i.createElement("link")),
          Zt(i);
        var o = i;
        (o._p = new Promise(function (v, g) {
          (o.onload = v), (o.onerror = g);
        })),
          Ft(i, "link", n),
          (e.instance = i);
      }
      l.stylesheets === null && (l.stylesheets = new Map()),
        l.stylesheets.set(e, t),
        (t = e.state.preload) &&
          (e.state.loading & 3) === 0 &&
          (l.count++,
          (e = wi.bind(l)),
          t.addEventListener("load", e),
          t.addEventListener("error", e));
    }
  }
  function u0() {
    if (au === null) throw Error(f(475));
    var t = au;
    return (
      t.stylesheets && t.count === 0 && or(t, t.stylesheets),
      0 < t.count
        ? function (e) {
            var n = setTimeout(function () {
              if ((t.stylesheets && or(t, t.stylesheets), t.unsuspend)) {
                var l = t.unsuspend;
                (t.unsuspend = null), l();
              }
            }, 6e4);
            return (
              (t.unsuspend = e),
              function () {
                (t.unsuspend = null), clearTimeout(n);
              }
            );
          }
        : null
    );
  }
  function wi() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) or(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        (this.unsuspend = null), t();
      }
    }
  }
  var Hi = null;
  function or(t, e) {
    (t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Hi = new Map()),
        e.forEach(i0, t),
        (Hi = null),
        wi.call(t));
  }
  function i0(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Hi.get(t);
      if (n) var l = n.get(null);
      else {
        (n = new Map()), Hi.set(t, n);
        for (
          var a = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ),
            i = 0;
          i < a.length;
          i++
        ) {
          var o = a[i];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") &&
            (n.set(o.dataset.precedence, o), (l = o));
        }
        l && n.set(null, l);
      }
      (a = e.instance),
        (o = a.getAttribute("data-precedence")),
        (i = n.get(o) || l),
        i === l && n.set(null, a),
        n.set(o, a),
        this.count++,
        (l = wi.bind(this)),
        a.addEventListener("load", l),
        a.addEventListener("error", l),
        i
          ? i.parentNode.insertBefore(a, i.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(a, t.firstChild)),
        (e.state.loading |= 4);
    }
  }
  var uu = {
    $$typeof: G,
    Provider: null,
    Consumer: null,
    _currentValue: $,
    _currentValue2: $,
    _threadCount: 0,
  };
  function c0(t, e, n, l, a, i, o, v) {
    (this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = uc(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = uc(0)),
      (this.hiddenUpdates = uc(null)),
      (this.identifierPrefix = l),
      (this.onUncaughtError = a),
      (this.onCaughtError = i),
      (this.onRecoverableError = o),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = v),
      (this.incompleteTransitions = new Map());
  }
  function Qv(t, e, n, l, a, i, o, v, g, A, z, j) {
    return (
      (t = new c0(t, e, n, o, v, g, A, j)),
      (e = 1),
      i === !0 && (e |= 24),
      (i = pe(3, null, null, e)),
      (t.current = i),
      (i.stateNode = t),
      (e = Zc()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (i.memoizedState = { element: l, isDehydrated: n, cache: e }),
      Jc(i),
      t
    );
  }
  function Zv(t) {
    return t ? ((t = _l), t) : _l;
  }
  function Vv(t, e, n, l, a, i) {
    (a = Zv(a)),
      l.context === null ? (l.context = a) : (l.pendingContext = a),
      (l = On(e)),
      (l.payload = { element: n }),
      (i = i === void 0 ? null : i),
      i !== null && (l.callback = i),
      (n = An(t, l, e)),
      n !== null && (Se(n, t, e), wa(n, t, e));
  }
  function Kv(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function sr(t, e) {
    Kv(t, e), (t = t.alternate) && Kv(t, e);
  }
  function $v(t) {
    if (t.tag === 13) {
      var e = zl(t, 67108864);
      e !== null && Se(e, t, 67108864), sr(t, 67108864);
    }
  }
  var Bi = !0;
  function f0(t, e, n, l) {
    var a = M.T;
    M.T = null;
    var i = L.p;
    try {
      (L.p = 2), dr(t, e, n, l);
    } finally {
      (L.p = i), (M.T = a);
    }
  }
  function r0(t, e, n, l) {
    var a = M.T;
    M.T = null;
    var i = L.p;
    try {
      (L.p = 8), dr(t, e, n, l);
    } finally {
      (L.p = i), (M.T = a);
    }
  }
  function dr(t, e, n, l) {
    if (Bi) {
      var a = vr(l);
      if (a === null) If(t, e, l, qi, n), kv(t, l);
      else if (s0(a, t, e, n, l)) l.stopPropagation();
      else if ((kv(t, l), e & 4 && -1 < o0.indexOf(t))) {
        for (; a !== null; ) {
          var i = bl(a);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var o = Jn(i.pendingLanes);
                  if (o !== 0) {
                    var v = i;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; o; ) {
                      var g = 1 << (31 - ve(o));
                      (v.entanglements[1] |= g), (o &= ~g);
                    }
                    Ke(i), (xt & 6) === 0 && ((Ei = Jt() + 500), Pa(0));
                  }
                }
                break;
              case 13:
                (v = zl(i, 2)), v !== null && Se(v, i, 2), xi(), sr(i, 2);
            }
          if (((i = vr(l)), i === null && If(t, e, l, qi, n), i === a)) break;
          a = i;
        }
        a !== null && l.stopPropagation();
      } else If(t, e, l, null, n);
    }
  }
  function vr(t) {
    return (t = yc(t)), hr(t);
  }
  var qi = null;
  function hr(t) {
    if (((qi = null), (t = gl(t)), t !== null)) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (((t = m(e)), t !== null)) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return (qi = t), null;
  }
  function Jv(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (ac()) {
          case Mu:
            return 2;
          case Ge:
            return 8;
          case We:
          case Nu:
            return 32;
          case da:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var pr = !1,
    qn = null,
    Yn = null,
    Ln = null,
    iu = new Map(),
    cu = new Map(),
    Gn = [],
    o0 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function kv(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        qn = null;
        break;
      case "dragenter":
      case "dragleave":
        Yn = null;
        break;
      case "mouseover":
      case "mouseout":
        Ln = null;
        break;
      case "pointerover":
      case "pointerout":
        iu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cu.delete(e.pointerId);
    }
  }
  function fu(t, e, n, l, a, i) {
    return t === null || t.nativeEvent !== i
      ? ((t = {
          blockedOn: e,
          domEventName: n,
          eventSystemFlags: l,
          nativeEvent: i,
          targetContainers: [a],
        }),
        e !== null && ((e = bl(e)), e !== null && $v(e)),
        t)
      : ((t.eventSystemFlags |= l),
        (e = t.targetContainers),
        a !== null && e.indexOf(a) === -1 && e.push(a),
        t);
  }
  function s0(t, e, n, l, a) {
    switch (e) {
      case "focusin":
        return (qn = fu(qn, t, e, n, l, a)), !0;
      case "dragenter":
        return (Yn = fu(Yn, t, e, n, l, a)), !0;
      case "mouseover":
        return (Ln = fu(Ln, t, e, n, l, a)), !0;
      case "pointerover":
        var i = a.pointerId;
        return iu.set(i, fu(iu.get(i) || null, t, e, n, l, a)), !0;
      case "gotpointercapture":
        return (
          (i = a.pointerId), cu.set(i, fu(cu.get(i) || null, t, e, n, l, a)), !0
        );
    }
    return !1;
  }
  function Wv(t) {
    var e = gl(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (((e = n.tag), e === 13)) {
          if (((e = m(n)), e !== null)) {
            (t.blockedOn = e),
              am(t.priority, function () {
                if (n.tag === 13) {
                  var l = be();
                  l = ic(l);
                  var a = zl(n, l);
                  a !== null && Se(a, n, l), sr(n, l);
                }
              });
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Yi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = vr(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var l = new n.constructor(n.type, n);
        (mc = l), n.target.dispatchEvent(l), (mc = null);
      } else return (e = bl(n)), e !== null && $v(e), (t.blockedOn = n), !1;
      e.shift();
    }
    return !0;
  }
  function Fv(t, e, n) {
    Yi(t) && n.delete(e);
  }
  function d0() {
    (pr = !1),
      qn !== null && Yi(qn) && (qn = null),
      Yn !== null && Yi(Yn) && (Yn = null),
      Ln !== null && Yi(Ln) && (Ln = null),
      iu.forEach(Fv),
      cu.forEach(Fv);
  }
  function Li(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      pr ||
        ((pr = !0),
        u.unstable_scheduleCallback(u.unstable_NormalPriority, d0)));
  }
  var Gi = null;
  function Pv(t) {
    Gi !== t &&
      ((Gi = t),
      u.unstable_scheduleCallback(u.unstable_NormalPriority, function () {
        Gi === t && (Gi = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e],
            l = t[e + 1],
            a = t[e + 2];
          if (typeof l != "function") {
            if (hr(l || n) === null) continue;
            break;
          }
          var i = bl(n);
          i !== null &&
            (t.splice(e, 3),
            (e -= 3),
            hf(i, { pending: !0, data: a, method: n.method, action: l }, l, a));
        }
      }));
  }
  function ru(t) {
    function e(g) {
      return Li(g, t);
    }
    qn !== null && Li(qn, t),
      Yn !== null && Li(Yn, t),
      Ln !== null && Li(Ln, t),
      iu.forEach(e),
      cu.forEach(e);
    for (var n = 0; n < Gn.length; n++) {
      var l = Gn[n];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < Gn.length && ((n = Gn[0]), n.blockedOn === null); )
      Wv(n), n.blockedOn === null && Gn.shift();
    if (((n = (t.ownerDocument || t).$$reactFormReplay), n != null))
      for (l = 0; l < n.length; l += 3) {
        var a = n[l],
          i = n[l + 1],
          o = a[ie] || null;
        if (typeof i == "function") o || Pv(n);
        else if (o) {
          var v = null;
          if (i && i.hasAttribute("formAction")) {
            if (((a = i), (o = i[ie] || null))) v = o.formAction;
            else if (hr(a) !== null) continue;
          } else v = o.action;
          typeof v == "function" ? (n[l + 1] = v) : (n.splice(l, 3), (l -= 3)),
            Pv(n);
        }
      }
  }
  function mr(t) {
    this._internalRoot = t;
  }
  (Xi.prototype.render = mr.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(f(409));
      var n = e.current,
        l = be();
      Vv(n, l, t, e, null, null);
    }),
    (Xi.prototype.unmount = mr.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          Vv(t.current, 2, null, t, null, null), xi(), (e[yl] = null);
        }
      });
  function Xi(t) {
    this._internalRoot = t;
  }
  Xi.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = po();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < Gn.length && e !== 0 && e < Gn[n].priority; n++);
      Gn.splice(n, 0, t), n === 0 && Wv(t);
    }
  };
  var Iv = c.version;
  if (Iv !== "19.1.1") throw Error(f(527, Iv, "19.1.1"));
  L.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(f(188))
        : ((t = Object.keys(t).join(",")), Error(f(268, t)));
    return (
      (t = p(e)),
      (t = t !== null ? h(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var v0 = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: M,
    reconcilerVersion: "19.1.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Qi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Qi.isDisabled && Qi.supportsFiber)
      try {
        (bn = Qi.inject(v0)), (It = Qi);
      } catch {}
  }
  return (
    (su.createRoot = function (t, e) {
      if (!s(t)) throw Error(f(299));
      var n = !1,
        l = "",
        a = pd,
        i = md,
        o = yd,
        v = null;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (n = !0),
          e.identifierPrefix !== void 0 && (l = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (a = e.onUncaughtError),
          e.onCaughtError !== void 0 && (i = e.onCaughtError),
          e.onRecoverableError !== void 0 && (o = e.onRecoverableError),
          e.unstable_transitionCallbacks !== void 0 &&
            (v = e.unstable_transitionCallbacks)),
        (e = Qv(t, 1, !1, null, null, n, l, a, i, o, v, null)),
        (t[yl] = e.current),
        Pf(t),
        new mr(e)
      );
    }),
    (su.hydrateRoot = function (t, e, n) {
      if (!s(t)) throw Error(f(299));
      var l = !1,
        a = "",
        i = pd,
        o = md,
        v = yd,
        g = null,
        A = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (i = n.onUncaughtError),
          n.onCaughtError !== void 0 && (o = n.onCaughtError),
          n.onRecoverableError !== void 0 && (v = n.onRecoverableError),
          n.unstable_transitionCallbacks !== void 0 &&
            (g = n.unstable_transitionCallbacks),
          n.formState !== void 0 && (A = n.formState)),
        (e = Qv(t, 1, !0, e, n ?? null, l, a, i, o, v, g, A)),
        (e.context = Zv(null)),
        (n = e.current),
        (l = be()),
        (l = ic(l)),
        (a = On(l)),
        (a.callback = null),
        An(n, a, l),
        (n = l),
        (e.current.lanes = n),
        pa(e, n),
        Ke(e),
        (t[yl] = e.current),
        Pf(t),
        new Xi(e)
      );
    }),
    (su.version = "19.1.1"),
    su
  );
}
var rh;
function T0() {
  if (rh) return br.exports;
  rh = 1;
  function u() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (c) {
        console.error(c);
      }
  }
  return u(), (br.exports = E0()), br.exports;
}
var x0 = T0();
const O0 = "_h1_4g7t0_1",
  A0 = "_button_4g7t0_7",
  Qh = { h1: O0, button: A0 };
console.log(Qh);
const R0 = (u) => (
    console.log(u),
    q.jsxs("div", {
      children: [
        q.jsx("button", { children: "Click" }),
        q.jsxs("h1", { className: Qh.h1, children: ["Home ", u.x] }),
      ],
    })
  ),
  D0 = () => {
    console.log("js ");
    let [u, c] = T.useState("10");
    function r(f, s) {
      console.log("functii", f, s), c(u + 1);
    }
    return q.jsxs("div", {
      children: [
        console.log("ui"),
        q.jsxs("h1", { children: ["About ", u] }),
        q.jsx(R0, { x: u }),
        q.jsx("button", { onClick: () => r(10, 20), children: "incerement" }),
      ],
    });
  },
  M0 = "_dmeo_107vz_1",
  N0 = "_navbarbrand_107vz_7",
  C0 = "_nav_107vz_7",
  z0 = "_navlink_107vz_21",
  hu = { dmeo: M0, navbarbrand: N0, nav: C0, navlink: z0 };
var xr = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/ var oh;
function _0() {
  return (
    oh ||
      ((oh = 1),
      (function (u) {
        (function () {
          var c = {}.hasOwnProperty;
          function r() {
            for (var d = "", m = 0; m < arguments.length; m++) {
              var y = arguments[m];
              y && (d = s(d, f(y)));
            }
            return d;
          }
          function f(d) {
            if (typeof d == "string" || typeof d == "number") return d;
            if (typeof d != "object") return "";
            if (Array.isArray(d)) return r.apply(null, d);
            if (
              d.toString !== Object.prototype.toString &&
              !d.toString.toString().includes("[native code]")
            )
              return d.toString();
            var m = "";
            for (var y in d) c.call(d, y) && d[y] && (m = s(m, y));
            return m;
          }
          function s(d, m) {
            return m ? (d ? d + " " + m : d + m) : d;
          }
          u.exports
            ? ((r.default = r), (u.exports = r))
            : (window.classNames = r);
        })();
      })(xr)),
    xr.exports
  );
}
var U0 = _0();
const Nt = xu(U0),
  j0 = ["xxl", "xl", "lg", "md", "sm", "xs"],
  w0 = "xs",
  Vr = T.createContext({ prefixes: {}, breakpoints: j0, minBreakpoint: w0 }),
  { Consumer: Wb, Provider: Fb } = Vr;
function jt(u, c) {
  const { prefixes: r } = T.useContext(Vr);
  return u || r[c] || c;
}
function H0() {
  const { dir: u } = T.useContext(Vr);
  return u === "rtl";
}
const Zh = T.forwardRef(
  ({ bsPrefix: u, fluid: c = !1, as: r = "div", className: f, ...s }, d) => {
    const m = jt(u, "container"),
      y = typeof c == "string" ? `-${c}` : "-fluid";
    return q.jsx(r, { ref: d, ...s, className: Nt(f, c ? `${m}${y}` : m) });
  }
);
Zh.displayName = "Container";
function Br() {
  return (
    (Br = Object.assign
      ? Object.assign.bind()
      : function (u) {
          for (var c = 1; c < arguments.length; c++) {
            var r = arguments[c];
            for (var f in r) ({}).hasOwnProperty.call(r, f) && (u[f] = r[f]);
          }
          return u;
        }),
    Br.apply(null, arguments)
  );
}
function Vh(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) !== -1) continue;
      r[f] = u[f];
    }
  return r;
}
function sh(u) {
  return "default" + u.charAt(0).toUpperCase() + u.substr(1);
}
function B0(u) {
  var c = q0(u, "string");
  return typeof c == "symbol" ? c : String(c);
}
function q0(u, c) {
  if (typeof u != "object" || u === null) return u;
  var r = u[Symbol.toPrimitive];
  if (r !== void 0) {
    var f = r.call(u, c);
    if (typeof f != "object") return f;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(u);
}
function Y0(u, c, r) {
  var f = T.useRef(u !== void 0),
    s = T.useState(c),
    d = s[0],
    m = s[1],
    y = u !== void 0,
    p = f.current;
  return (
    (f.current = y),
    !y && p && d !== c && m(c),
    [
      y ? u : d,
      T.useCallback(
        function (h) {
          for (
            var b = arguments.length, R = new Array(b > 1 ? b - 1 : 0), C = 1;
            C < b;
            C++
          )
            R[C - 1] = arguments[C];
          r && r.apply(void 0, [h].concat(R)), m(h);
        },
        [r]
      ),
    ]
  );
}
function Kr(u, c) {
  return Object.keys(c).reduce(function (r, f) {
    var s,
      d = r,
      m = d[sh(f)],
      y = d[f],
      p = Vh(d, [sh(f), f].map(B0)),
      h = c[f],
      b = Y0(y, m, u[h]),
      R = b[0],
      C = b[1];
    return Br({}, p, ((s = {}), (s[f] = R), (s[h] = C), s));
  }, u);
}
function qr(u, c) {
  return (
    (qr = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (r, f) {
          return (r.__proto__ = f), r;
        }),
    qr(u, c)
  );
}
function L0(u, c) {
  (u.prototype = Object.create(c.prototype)),
    (u.prototype.constructor = u),
    qr(u, c);
}
var G0 = Function.prototype.bind.call(Function.prototype.call, [].slice);
function vn(u, c) {
  return G0(u.querySelectorAll(c));
}
function Kh() {
  const [, u] = T.useReducer((c) => c + 1, 0);
  return u;
}
const dh = (u) =>
  !u || typeof u == "function"
    ? u
    : (c) => {
        u.current = c;
      };
function X0(u, c) {
  const r = dh(u),
    f = dh(c);
  return (s) => {
    r && r(s), f && f(s);
  };
}
function Wi(u, c) {
  return T.useMemo(() => X0(u, c), [u, c]);
}
const Fi = T.createContext(null);
Fi.displayName = "NavContext";
const hl = T.createContext(null),
  bu = (u, c = null) => (u != null ? String(u) : c || null),
  $h = T.createContext(null),
  Q0 = "data-rr-ui-",
  Z0 = "rrUi";
function oa(u) {
  return `${Q0}${u}`;
}
function V0(u) {
  return `${Z0}${u}`;
}
function K0(u) {
  const c = T.useRef(u);
  return (
    T.useEffect(() => {
      c.current = u;
    }, [u]),
    c
  );
}
function le(u) {
  const c = K0(u);
  return T.useCallback(
    function (...r) {
      return c.current && c.current(...r);
    },
    [c]
  );
}
const $0 = ["as", "disabled"];
function J0(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
function k0(u) {
  return !u || u.trim() === "#";
}
function $r({
  tagName: u,
  disabled: c,
  href: r,
  target: f,
  rel: s,
  role: d,
  onClick: m,
  tabIndex: y = 0,
  type: p,
}) {
  u || (r != null || f != null || s != null ? (u = "a") : (u = "button"));
  const h = { tagName: u };
  if (u === "button") return [{ type: p || "button", disabled: c }, h];
  const b = (C) => {
      if (((c || (u === "a" && k0(r))) && C.preventDefault(), c)) {
        C.stopPropagation();
        return;
      }
      m?.(C);
    },
    R = (C) => {
      C.key === " " && (C.preventDefault(), b(C));
    };
  return (
    u === "a" && (r || (r = "#"), c && (r = void 0)),
    [
      {
        role: d ?? "button",
        disabled: void 0,
        tabIndex: c ? void 0 : y,
        href: r,
        target: u === "a" ? f : void 0,
        "aria-disabled": c || void 0,
        rel: u === "a" ? s : void 0,
        onClick: b,
        onKeyDown: R,
      },
      h,
    ]
  );
}
const Jr = T.forwardRef((u, c) => {
  let { as: r, disabled: f } = u,
    s = J0(u, $0);
  const [d, { tagName: m }] = $r(Object.assign({ tagName: r, disabled: f }, s));
  return q.jsx(m, Object.assign({}, s, d, { ref: c }));
});
Jr.displayName = "Button";
const W0 = ["as", "active", "eventKey"];
function F0(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
function Jh({ key: u, onClick: c, active: r, id: f, role: s, disabled: d }) {
  const m = T.useContext(hl),
    y = T.useContext(Fi),
    p = T.useContext($h);
  let h = r;
  const b = { role: s };
  if (y) {
    !s && y.role === "tablist" && (b.role = "tab");
    const R = y.getControllerId(u ?? null),
      C = y.getControlledId(u ?? null);
    (b[oa("event-key")] = u),
      (b.id = R || f),
      (h = r == null && u != null ? y.activeKey === u : r),
      (h ||
        (!(p != null && p.unmountOnExit) && !(p != null && p.mountOnEnter))) &&
        (b["aria-controls"] = C);
  }
  return (
    b.role === "tab" &&
      ((b["aria-selected"] = h),
      h || (b.tabIndex = -1),
      d && ((b.tabIndex = -1), (b["aria-disabled"] = !0))),
    (b.onClick = le((R) => {
      d || (c?.(R), u != null && m && !R.isPropagationStopped() && m(u, R));
    })),
    [b, { isActive: h }]
  );
}
const kh = T.forwardRef((u, c) => {
  let { as: r = Jr, active: f, eventKey: s } = u,
    d = F0(u, W0);
  const [m, y] = Jh(Object.assign({ key: bu(s, d.href), active: f }, d));
  return (
    (m[oa("active")] = y.isActive),
    q.jsx(r, Object.assign({}, d, m, { ref: c }))
  );
});
kh.displayName = "NavItem";
const P0 = ["as", "onSelect", "activeKey", "role", "onKeyDown"];
function I0(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
const vh = () => {},
  hh = oa("event-key"),
  Wh = T.forwardRef((u, c) => {
    let { as: r = "div", onSelect: f, activeKey: s, role: d, onKeyDown: m } = u,
      y = I0(u, P0);
    const p = Kh(),
      h = T.useRef(!1),
      b = T.useContext(hl),
      R = T.useContext($h);
    let C, w;
    R &&
      ((d = d || "tablist"),
      (s = R.activeKey),
      (C = R.getControlledId),
      (w = R.getControllerId));
    const B = T.useRef(null),
      X = (G) => {
        const Z = B.current;
        if (!Z) return null;
        const Y = vn(Z, `[${hh}]:not([aria-disabled=true])`),
          V = Z.querySelector("[aria-selected=true]");
        if (!V || V !== document.activeElement) return null;
        const F = Y.indexOf(V);
        if (F === -1) return null;
        let I = F + G;
        return I >= Y.length && (I = 0), I < 0 && (I = Y.length - 1), Y[I];
      },
      H = (G, Z) => {
        G != null && (f?.(G, Z), b?.(G, Z));
      },
      k = (G) => {
        if ((m?.(G), !R)) return;
        let Z;
        switch (G.key) {
          case "ArrowLeft":
          case "ArrowUp":
            Z = X(-1);
            break;
          case "ArrowRight":
          case "ArrowDown":
            Z = X(1);
            break;
          default:
            return;
        }
        Z &&
          (G.preventDefault(),
          H(Z.dataset[V0("EventKey")] || null, G),
          (h.current = !0),
          p());
      };
    T.useEffect(() => {
      if (B.current && h.current) {
        const G = B.current.querySelector(`[${hh}][aria-selected=true]`);
        G?.focus();
      }
      h.current = !1;
    });
    const W = Wi(c, B);
    return q.jsx(hl.Provider, {
      value: H,
      children: q.jsx(Fi.Provider, {
        value: {
          role: d,
          activeKey: bu(s),
          getControlledId: C || vh,
          getControllerId: w || vh,
        },
        children: q.jsx(
          r,
          Object.assign({}, y, { onKeyDown: k, ref: W, role: d })
        ),
      }),
    });
  });
Wh.displayName = "Nav";
const tg = Object.assign(Wh, { Item: kh }),
  ml = T.createContext(null);
ml.displayName = "NavbarContext";
const Fh = T.createContext(null);
Fh.displayName = "CardHeaderContext";
const Ph = T.forwardRef(
  ({ className: u, bsPrefix: c, as: r = "div", ...f }, s) => (
    (c = jt(c, "nav-item")), q.jsx(r, { ref: s, className: Nt(u, c), ...f })
  )
);
Ph.displayName = "NavItem";
function eg() {
  return T.useState(null);
}
function ng(u, c, r, f = !1) {
  const s = le(r);
  T.useEffect(() => {
    const d = typeof u == "function" ? u() : u;
    return d.addEventListener(c, s, f), () => d.removeEventListener(c, s, f);
  }, [u]);
}
function Ih() {
  const u = T.useRef(!0),
    c = T.useRef(() => u.current);
  return (
    T.useEffect(
      () => (
        (u.current = !0),
        () => {
          u.current = !1;
        }
      ),
      []
    ),
    c.current
  );
}
function tp(u) {
  const c = T.useRef(null);
  return (
    T.useEffect(() => {
      c.current = u;
    }),
    c.current
  );
}
const lg =
    typeof global < "u" &&
    global.navigator &&
    global.navigator.product === "ReactNative",
  ag = typeof document < "u",
  ph = ag || lg ? T.useLayoutEffect : T.useEffect,
  ug = ["onKeyDown"];
function ig(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
function cg(u) {
  return !u || u.trim() === "#";
}
const kr = T.forwardRef((u, c) => {
  let { onKeyDown: r } = u,
    f = ig(u, ug);
  const [s] = $r(Object.assign({ tagName: "a" }, f)),
    d = le((m) => {
      s.onKeyDown(m), r?.(m);
    });
  return cg(f.href) || f.role === "button"
    ? q.jsx("a", Object.assign({ ref: c }, f, s, { onKeyDown: d }))
    : q.jsx("a", Object.assign({ ref: c }, f, { onKeyDown: r }));
});
kr.displayName = "Anchor";
const Wr = T.forwardRef(
  (
    {
      bsPrefix: u,
      className: c,
      as: r = kr,
      active: f,
      eventKey: s,
      disabled: d = !1,
      ...m
    },
    y
  ) => {
    u = jt(u, "nav-link");
    const [p, h] = Jh({ key: bu(s, m.href), active: f, disabled: d, ...m });
    return q.jsx(r, {
      ...m,
      ...p,
      ref: y,
      disabled: d,
      className: Nt(c, u, d && "disabled", h.isActive && "active"),
    });
  }
);
Wr.displayName = "NavLink";
const ep = T.forwardRef((u, c) => {
  const {
      as: r = "div",
      bsPrefix: f,
      variant: s,
      fill: d = !1,
      justify: m = !1,
      navbar: y,
      navbarScroll: p,
      className: h,
      activeKey: b,
      ...R
    } = Kr(u, { activeKey: "onSelect" }),
    C = jt(f, "nav");
  let w,
    B,
    X = !1;
  const H = T.useContext(ml),
    k = T.useContext(Fh);
  return (
    H
      ? ((w = H.bsPrefix), (X = y ?? !0))
      : k && ({ cardHeaderBsPrefix: B } = k),
    q.jsx(tg, {
      as: r,
      ref: c,
      activeKey: b,
      className: Nt(h, {
        [C]: !X,
        [`${w}-nav`]: X,
        [`${w}-nav-scroll`]: X && p,
        [`${B}-${s}`]: !!B,
        [`${C}-${s}`]: !!s,
        [`${C}-fill`]: d,
        [`${C}-justified`]: m,
      }),
      ...R,
    })
  );
});
ep.displayName = "Nav";
const Or = Object.assign(ep, { Item: Ph, Link: Wr }),
  np = T.forwardRef(({ bsPrefix: u, className: c, as: r, ...f }, s) => {
    u = jt(u, "navbar-brand");
    const d = r || (f.href ? "a" : "span");
    return q.jsx(d, { ...f, ref: s, className: Nt(c, u) });
  });
np.displayName = "NavbarBrand";
function Pi(u) {
  return (u && u.ownerDocument) || document;
}
function fg(u) {
  var c = Pi(u);
  return (c && c.defaultView) || window;
}
function rg(u, c) {
  return fg(u).getComputedStyle(u, c);
}
var og = /([A-Z])/g;
function sg(u) {
  return u.replace(og, "-$1").toLowerCase();
}
var dg = /^ms-/;
function Zi(u) {
  return sg(u).replace(dg, "-ms-");
}
var vg =
  /^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;
function hg(u) {
  return !!(u && vg.test(u));
}
function pn(u, c) {
  var r = "",
    f = "";
  if (typeof c == "string")
    return u.style.getPropertyValue(Zi(c)) || rg(u).getPropertyValue(Zi(c));
  Object.keys(c).forEach(function (s) {
    var d = c[s];
    !d && d !== 0
      ? u.style.removeProperty(Zi(s))
      : hg(s)
      ? (f += s + "(" + d + ") ")
      : (r += Zi(s) + ": " + d + ";");
  }),
    f && (r += "transform: " + f + ";"),
    (u.style.cssText += ";" + r);
}
var Ar = { exports: {} },
  Rr,
  mh;
function pg() {
  if (mh) return Rr;
  mh = 1;
  var u = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return (Rr = u), Rr;
}
var Dr, yh;
function mg() {
  if (yh) return Dr;
  yh = 1;
  var u = pg();
  function c() {}
  function r() {}
  return (
    (r.resetWarningCache = c),
    (Dr = function () {
      function f(m, y, p, h, b, R) {
        if (R !== u) {
          var C = new Error(
            "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
          );
          throw ((C.name = "Invariant Violation"), C);
        }
      }
      f.isRequired = f;
      function s() {
        return f;
      }
      var d = {
        array: f,
        bigint: f,
        bool: f,
        func: f,
        number: f,
        object: f,
        string: f,
        symbol: f,
        any: f,
        arrayOf: s,
        element: f,
        elementType: f,
        instanceOf: s,
        node: f,
        objectOf: s,
        oneOf: s,
        oneOfType: s,
        shape: s,
        exact: s,
        checkPropTypes: r,
        resetWarningCache: c,
      };
      return (d.PropTypes = d), d;
    }),
    Dr
  );
}
var gh;
function yg() {
  return gh || ((gh = 1), (Ar.exports = mg()())), Ar.exports;
}
var gg = yg();
const Mr = xu(gg);
var bg = Xh();
const ua = xu(bg),
  bh = { disabled: !1 },
  lp = ae.createContext(null);
var Sg = function (c) {
    return c.scrollTop;
  },
  pu = "unmounted",
  Qn = "exited",
  Be = "entering",
  hn = "entered",
  Su = "exiting",
  yn = (function (u) {
    L0(c, u);
    function c(f, s) {
      var d;
      d = u.call(this, f, s) || this;
      var m = s,
        y = m && !m.isMounting ? f.enter : f.appear,
        p;
      return (
        (d.appearStatus = null),
        f.in
          ? y
            ? ((p = Qn), (d.appearStatus = Be))
            : (p = hn)
          : f.unmountOnExit || f.mountOnEnter
          ? (p = pu)
          : (p = Qn),
        (d.state = { status: p }),
        (d.nextCallback = null),
        d
      );
    }
    c.getDerivedStateFromProps = function (s, d) {
      var m = s.in;
      return m && d.status === pu ? { status: Qn } : null;
    };
    var r = c.prototype;
    return (
      (r.componentDidMount = function () {
        this.updateStatus(!0, this.appearStatus);
      }),
      (r.componentDidUpdate = function (s) {
        var d = null;
        if (s !== this.props) {
          var m = this.state.status;
          this.props.in
            ? m !== Be && m !== hn && (d = Be)
            : (m === Be || m === hn) && (d = Su);
        }
        this.updateStatus(!1, d);
      }),
      (r.componentWillUnmount = function () {
        this.cancelNextCallback();
      }),
      (r.getTimeouts = function () {
        var s = this.props.timeout,
          d,
          m,
          y;
        return (
          (d = m = y = s),
          s != null &&
            typeof s != "number" &&
            ((d = s.exit),
            (m = s.enter),
            (y = s.appear !== void 0 ? s.appear : m)),
          { exit: d, enter: m, appear: y }
        );
      }),
      (r.updateStatus = function (s, d) {
        if ((s === void 0 && (s = !1), d !== null))
          if ((this.cancelNextCallback(), d === Be)) {
            if (this.props.unmountOnExit || this.props.mountOnEnter) {
              var m = this.props.nodeRef
                ? this.props.nodeRef.current
                : ua.findDOMNode(this);
              m && Sg(m);
            }
            this.performEnter(s);
          } else this.performExit();
        else
          this.props.unmountOnExit &&
            this.state.status === Qn &&
            this.setState({ status: pu });
      }),
      (r.performEnter = function (s) {
        var d = this,
          m = this.props.enter,
          y = this.context ? this.context.isMounting : s,
          p = this.props.nodeRef ? [y] : [ua.findDOMNode(this), y],
          h = p[0],
          b = p[1],
          R = this.getTimeouts(),
          C = y ? R.appear : R.enter;
        if ((!s && !m) || bh.disabled) {
          this.safeSetState({ status: hn }, function () {
            d.props.onEntered(h);
          });
          return;
        }
        this.props.onEnter(h, b),
          this.safeSetState({ status: Be }, function () {
            d.props.onEntering(h, b),
              d.onTransitionEnd(C, function () {
                d.safeSetState({ status: hn }, function () {
                  d.props.onEntered(h, b);
                });
              });
          });
      }),
      (r.performExit = function () {
        var s = this,
          d = this.props.exit,
          m = this.getTimeouts(),
          y = this.props.nodeRef ? void 0 : ua.findDOMNode(this);
        if (!d || bh.disabled) {
          this.safeSetState({ status: Qn }, function () {
            s.props.onExited(y);
          });
          return;
        }
        this.props.onExit(y),
          this.safeSetState({ status: Su }, function () {
            s.props.onExiting(y),
              s.onTransitionEnd(m.exit, function () {
                s.safeSetState({ status: Qn }, function () {
                  s.props.onExited(y);
                });
              });
          });
      }),
      (r.cancelNextCallback = function () {
        this.nextCallback !== null &&
          (this.nextCallback.cancel(), (this.nextCallback = null));
      }),
      (r.safeSetState = function (s, d) {
        (d = this.setNextCallback(d)), this.setState(s, d);
      }),
      (r.setNextCallback = function (s) {
        var d = this,
          m = !0;
        return (
          (this.nextCallback = function (y) {
            m && ((m = !1), (d.nextCallback = null), s(y));
          }),
          (this.nextCallback.cancel = function () {
            m = !1;
          }),
          this.nextCallback
        );
      }),
      (r.onTransitionEnd = function (s, d) {
        this.setNextCallback(d);
        var m = this.props.nodeRef
            ? this.props.nodeRef.current
            : ua.findDOMNode(this),
          y = s == null && !this.props.addEndListener;
        if (!m || y) {
          setTimeout(this.nextCallback, 0);
          return;
        }
        if (this.props.addEndListener) {
          var p = this.props.nodeRef
              ? [this.nextCallback]
              : [m, this.nextCallback],
            h = p[0],
            b = p[1];
          this.props.addEndListener(h, b);
        }
        s != null && setTimeout(this.nextCallback, s);
      }),
      (r.render = function () {
        var s = this.state.status;
        if (s === pu) return null;
        var d = this.props,
          m = d.children;
        d.in,
          d.mountOnEnter,
          d.unmountOnExit,
          d.appear,
          d.enter,
          d.exit,
          d.timeout,
          d.addEndListener,
          d.onEnter,
          d.onEntering,
          d.onEntered,
          d.onExit,
          d.onExiting,
          d.onExited,
          d.nodeRef;
        var y = Vh(d, [
          "children",
          "in",
          "mountOnEnter",
          "unmountOnExit",
          "appear",
          "enter",
          "exit",
          "timeout",
          "addEndListener",
          "onEnter",
          "onEntering",
          "onEntered",
          "onExit",
          "onExiting",
          "onExited",
          "nodeRef",
        ]);
        return ae.createElement(
          lp.Provider,
          { value: null },
          typeof m == "function"
            ? m(s, y)
            : ae.cloneElement(ae.Children.only(m), y)
        );
      }),
      c
    );
  })(ae.Component);
yn.contextType = lp;
yn.propTypes = {};
function na() {}
yn.defaultProps = {
  in: !1,
  mountOnEnter: !1,
  unmountOnExit: !1,
  appear: !1,
  enter: !0,
  exit: !0,
  onEnter: na,
  onEntering: na,
  onEntered: na,
  onExit: na,
  onExiting: na,
  onExited: na,
};
yn.UNMOUNTED = pu;
yn.EXITED = Qn;
yn.ENTERING = Be;
yn.ENTERED = hn;
yn.EXITING = Su;
function Eg(u) {
  return u.code === "Escape" || u.keyCode === 27;
}
function Tg() {
  const u = T.version.split(".");
  return { major: +u[0], minor: +u[1], patch: +u[2] };
}
function sa(u) {
  if (!u || typeof u == "function") return null;
  const { major: c } = Tg();
  return c >= 19 ? u.props.ref : u.ref;
}
const Ii = !!(
  typeof window < "u" &&
  window.document &&
  window.document.createElement
);
var Yr = !1,
  Lr = !1;
try {
  var Nr = {
    get passive() {
      return (Yr = !0);
    },
    get once() {
      return (Lr = Yr = !0);
    },
  };
  Ii &&
    (window.addEventListener("test", Nr, Nr),
    window.removeEventListener("test", Nr, !0));
} catch {}
function ap(u, c, r, f) {
  if (f && typeof f != "boolean" && !Lr) {
    var s = f.once,
      d = f.capture,
      m = r;
    !Lr &&
      s &&
      ((m =
        r.__once ||
        function y(p) {
          this.removeEventListener(c, y, d), r.call(this, p);
        }),
      (r.__once = m)),
      u.addEventListener(c, m, Yr ? f : d);
  }
  u.addEventListener(c, r, f);
}
function xg(u, c, r, f) {
  var s = f && typeof f != "boolean" ? f.capture : f;
  u.removeEventListener(c, r, s),
    r.__once && u.removeEventListener(c, r.__once, s);
}
function Zn(u, c, r, f) {
  return (
    ap(u, c, r, f),
    function () {
      xg(u, c, r, f);
    }
  );
}
function Og(u, c, r, f) {
  if ((f === void 0 && (f = !0), u)) {
    var s = document.createEvent("HTMLEvents");
    s.initEvent(c, r, f), u.dispatchEvent(s);
  }
}
function Ag(u) {
  var c = pn(u, "transitionDuration") || "",
    r = c.indexOf("ms") === -1 ? 1e3 : 1;
  return parseFloat(c) * r;
}
function Rg(u, c, r) {
  r === void 0 && (r = 5);
  var f = !1,
    s = setTimeout(function () {
      f || Og(u, "transitionend", !0);
    }, c + r),
    d = Zn(
      u,
      "transitionend",
      function () {
        f = !0;
      },
      { once: !0 }
    );
  return function () {
    clearTimeout(s), d();
  };
}
function Dg(u, c, r, f) {
  r == null && (r = Ag(u) || 0);
  var s = Rg(u, r, f),
    d = Zn(u, "transitionend", c);
  return function () {
    s(), d();
  };
}
function Sh(u, c) {
  const r = pn(u, c) || "",
    f = r.indexOf("ms") === -1 ? 1e3 : 1;
  return parseFloat(r) * f;
}
function Fr(u, c) {
  const r = Sh(u, "transitionDuration"),
    f = Sh(u, "transitionDelay"),
    s = Dg(
      u,
      (d) => {
        d.target === u && (s(), c(d));
      },
      r + f
    );
}
function du(...u) {
  return u
    .filter((c) => c != null)
    .reduce((c, r) => {
      if (typeof r != "function")
        throw new Error(
          "Invalid Argument Type, must only provide functions, undefined, or null."
        );
      return c === null
        ? r
        : function (...s) {
            c.apply(this, s), r.apply(this, s);
          };
    }, null);
}
function up(u) {
  u.offsetHeight;
}
const Eh = (u) =>
  !u || typeof u == "function"
    ? u
    : (c) => {
        u.current = c;
      };
function Mg(u, c) {
  const r = Eh(u),
    f = Eh(c);
  return (s) => {
    r && r(s), f && f(s);
  };
}
function Pr(u, c) {
  return T.useMemo(() => Mg(u, c), [u, c]);
}
function Ng(u) {
  return u && "setState" in u ? ua.findDOMNode(u) : u ?? null;
}
const tc = ae.forwardRef(
  (
    {
      onEnter: u,
      onEntering: c,
      onEntered: r,
      onExit: f,
      onExiting: s,
      onExited: d,
      addEndListener: m,
      children: y,
      childRef: p,
      ...h
    },
    b
  ) => {
    const R = T.useRef(null),
      C = Pr(R, p),
      w = (V) => {
        C(Ng(V));
      },
      B = (V) => (F) => {
        V && R.current && V(R.current, F);
      },
      X = T.useCallback(B(u), [u]),
      H = T.useCallback(B(c), [c]),
      k = T.useCallback(B(r), [r]),
      W = T.useCallback(B(f), [f]),
      G = T.useCallback(B(s), [s]),
      Z = T.useCallback(B(d), [d]),
      Y = T.useCallback(B(m), [m]);
    return q.jsx(yn, {
      ref: b,
      ...h,
      onEnter: X,
      onEntered: k,
      onEntering: H,
      onExit: W,
      onExited: Z,
      onExiting: G,
      addEndListener: Y,
      nodeRef: R,
      children:
        typeof y == "function"
          ? (V, F) => y(V, { ...F, ref: w })
          : ae.cloneElement(y, { ref: w }),
    });
  }
);
tc.displayName = "TransitionWrapper";
const Cg = {
  height: ["marginTop", "marginBottom"],
  width: ["marginLeft", "marginRight"],
};
function zg(u, c) {
  const r = `offset${u[0].toUpperCase()}${u.slice(1)}`,
    f = c[r],
    s = Cg[u];
  return f + parseInt(pn(c, s[0]), 10) + parseInt(pn(c, s[1]), 10);
}
const _g = {
    [Qn]: "collapse",
    [Su]: "collapsing",
    [Be]: "collapsing",
    [hn]: "collapse show",
  },
  ip = ae.forwardRef(
    (
      {
        onEnter: u,
        onEntering: c,
        onEntered: r,
        onExit: f,
        onExiting: s,
        className: d,
        children: m,
        dimension: y = "height",
        in: p = !1,
        timeout: h = 300,
        mountOnEnter: b = !1,
        unmountOnExit: R = !1,
        appear: C = !1,
        getDimensionValue: w = zg,
        ...B
      },
      X
    ) => {
      const H = typeof y == "function" ? y() : y,
        k = T.useMemo(
          () =>
            du((V) => {
              V.style[H] = "0";
            }, u),
          [H, u]
        ),
        W = T.useMemo(
          () =>
            du((V) => {
              const F = `scroll${H[0].toUpperCase()}${H.slice(1)}`;
              V.style[H] = `${V[F]}px`;
            }, c),
          [H, c]
        ),
        G = T.useMemo(
          () =>
            du((V) => {
              V.style[H] = null;
            }, r),
          [H, r]
        ),
        Z = T.useMemo(
          () =>
            du((V) => {
              (V.style[H] = `${w(H, V)}px`), up(V);
            }, f),
          [f, w, H]
        ),
        Y = T.useMemo(
          () =>
            du((V) => {
              V.style[H] = null;
            }, s),
          [H, s]
        );
      return q.jsx(tc, {
        ref: X,
        addEndListener: Fr,
        ...B,
        "aria-expanded": B.role ? p : null,
        onEnter: k,
        onEntering: W,
        onEntered: G,
        onExit: Z,
        onExiting: Y,
        childRef: sa(m),
        in: p,
        timeout: h,
        mountOnEnter: b,
        unmountOnExit: R,
        appear: C,
        children: (V, F) =>
          ae.cloneElement(m, {
            ...F,
            className: Nt(
              d,
              m.props.className,
              _g[V],
              H === "width" && "collapse-horizontal"
            ),
          }),
      });
    }
  );
ip.displayName = "Collapse";
const cp = T.forwardRef(({ children: u, bsPrefix: c, ...r }, f) => {
  c = jt(c, "navbar-collapse");
  const s = T.useContext(ml);
  return q.jsx(ip, {
    in: !!(s && s.expanded),
    ...r,
    children: q.jsx("div", { ref: f, className: c, children: u }),
  });
});
cp.displayName = "NavbarCollapse";
function Ug(u) {
  const c = T.useRef(u);
  return (
    T.useEffect(() => {
      c.current = u;
    }, [u]),
    c
  );
}
function Ou(u) {
  const c = Ug(u);
  return T.useCallback(
    function (...r) {
      return c.current && c.current(...r);
    },
    [c]
  );
}
const fp = T.forwardRef(
  (
    {
      bsPrefix: u,
      className: c,
      children: r,
      label: f = "Toggle navigation",
      as: s = "button",
      onClick: d,
      ...m
    },
    y
  ) => {
    u = jt(u, "navbar-toggler");
    const { onToggle: p, expanded: h } = T.useContext(ml) || {},
      b = Ou((R) => {
        d && d(R), p && p();
      });
    return (
      s === "button" && (m.type = "button"),
      q.jsx(s, {
        ...m,
        ref: y,
        onClick: b,
        "aria-label": f,
        className: Nt(c, u, !h && "collapsed"),
        children: r || q.jsx("span", { className: `${u}-icon` }),
      })
    );
  }
);
fp.displayName = "NavbarToggle";
const jg =
    typeof global < "u" &&
    global.navigator &&
    global.navigator.product === "ReactNative",
  wg = typeof document < "u",
  rp = wg || jg ? T.useLayoutEffect : T.useEffect,
  Gr = new WeakMap(),
  Th = (u, c) => {
    if (!u || !c) return;
    const r = Gr.get(c) || new Map();
    Gr.set(c, r);
    let f = r.get(u);
    return f || ((f = c.matchMedia(u)), (f.refCount = 0), r.set(f.media, f)), f;
  };
function Hg(u, c = typeof window > "u" ? void 0 : window) {
  const r = Th(u, c),
    [f, s] = T.useState(() => (r ? r.matches : !1));
  return (
    rp(() => {
      let d = Th(u, c);
      if (!d) return s(!1);
      let m = Gr.get(c);
      const y = () => {
        s(d.matches);
      };
      return (
        d.refCount++,
        d.addListener(y),
        y(),
        () => {
          d.removeListener(y),
            d.refCount--,
            d.refCount <= 0 && m?.delete(d.media),
            (d = void 0);
        }
      );
    }, [u]),
    f
  );
}
function Bg(u) {
  const c = Object.keys(u);
  function r(y, p) {
    return y === p ? p : y ? `${y} and ${p}` : p;
  }
  function f(y) {
    return c[Math.min(c.indexOf(y) + 1, c.length - 1)];
  }
  function s(y) {
    const p = f(y);
    let h = u[p];
    return (
      typeof h == "number" ? (h = `${h - 0.2}px`) : (h = `calc(${h} - 0.2px)`),
      `(max-width: ${h})`
    );
  }
  function d(y) {
    let p = u[y];
    return typeof p == "number" && (p = `${p}px`), `(min-width: ${p})`;
  }
  function m(y, p, h) {
    let b;
    typeof y == "object"
      ? ((b = y), (h = p), (p = !0))
      : ((p = p || !0), (b = { [y]: p }));
    let R = T.useMemo(
      () =>
        Object.entries(b).reduce(
          (C, [w, B]) => (
            (B === "up" || B === !0) && (C = r(C, d(w))),
            (B === "down" || B === !0) && (C = r(C, s(w))),
            C
          ),
          ""
        ),
      [JSON.stringify(b)]
    );
    return Hg(R, h);
  }
  return m;
}
const qg = Bg({ xs: 0, sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400 });
function Cr(u) {
  u === void 0 && (u = Pi());
  try {
    var c = u.activeElement;
    return !c || !c.nodeName ? null : c;
  } catch {
    return u.body;
  }
}
function Ji(u, c) {
  if (u.contains) return u.contains(c);
  if (u.compareDocumentPosition)
    return u === c || !!(u.compareDocumentPosition(c) & 16);
}
function Yg(u) {
  const c = T.useRef(u);
  return (c.current = u), c;
}
function Lg(u) {
  const c = Yg(u);
  T.useEffect(() => () => c.current(), []);
}
function Gg(u = document) {
  const c = u.defaultView;
  return Math.abs(c.innerWidth - u.documentElement.clientWidth);
}
const xh = oa("modal-open");
class Ir {
  constructor({
    ownerDocument: c,
    handleContainerOverflow: r = !0,
    isRTL: f = !1,
  } = {}) {
    (this.handleContainerOverflow = r),
      (this.isRTL = f),
      (this.modals = []),
      (this.ownerDocument = c);
  }
  getScrollbarWidth() {
    return Gg(this.ownerDocument);
  }
  getElement() {
    return (this.ownerDocument || document).body;
  }
  setModalAttributes(c) {}
  removeModalAttributes(c) {}
  setContainerStyle(c) {
    const r = { overflow: "hidden" },
      f = this.isRTL ? "paddingLeft" : "paddingRight",
      s = this.getElement();
    (c.style = { overflow: s.style.overflow, [f]: s.style[f] }),
      c.scrollBarWidth &&
        (r[f] = `${parseInt(pn(s, f) || "0", 10) + c.scrollBarWidth}px`),
      s.setAttribute(xh, ""),
      pn(s, r);
  }
  reset() {
    [...this.modals].forEach((c) => this.remove(c));
  }
  removeContainerStyle(c) {
    const r = this.getElement();
    r.removeAttribute(xh), Object.assign(r.style, c.style);
  }
  add(c) {
    let r = this.modals.indexOf(c);
    return (
      r !== -1 ||
        ((r = this.modals.length),
        this.modals.push(c),
        this.setModalAttributes(c),
        r !== 0) ||
        ((this.state = { scrollBarWidth: this.getScrollbarWidth(), style: {} }),
        this.handleContainerOverflow && this.setContainerStyle(this.state)),
      r
    );
  }
  remove(c) {
    const r = this.modals.indexOf(c);
    r !== -1 &&
      (this.modals.splice(r, 1),
      !this.modals.length &&
        this.handleContainerOverflow &&
        this.removeContainerStyle(this.state),
      this.removeModalAttributes(c));
  }
  isTopModal(c) {
    return !!this.modals.length && this.modals[this.modals.length - 1] === c;
  }
}
const op = T.createContext(Ii ? window : void 0);
op.Provider;
function ec() {
  return T.useContext(op);
}
const zr = (u, c) =>
  Ii
    ? u == null
      ? (c || Pi()).body
      : (typeof u == "function" && (u = u()),
        u && "current" in u && (u = u.current),
        u && ("nodeType" in u || u.getBoundingClientRect) ? u : null)
    : null;
function Xg(u, c) {
  const r = ec(),
    [f, s] = T.useState(() => zr(u, r?.document));
  if (!f) {
    const d = zr(u);
    d && s(d);
  }
  return (
    T.useEffect(() => {}, [c, f]),
    T.useEffect(() => {
      const d = zr(u);
      d !== f && s(d);
    }, [u, f]),
    f
  );
}
function Qg({
  children: u,
  in: c,
  onExited: r,
  mountOnEnter: f,
  unmountOnExit: s,
}) {
  const d = T.useRef(null),
    m = T.useRef(c),
    y = le(r);
  T.useEffect(() => {
    c ? (m.current = !0) : y(d.current);
  }, [c, y]);
  const p = Wi(d, sa(u)),
    h = T.cloneElement(u, { ref: p });
  return c ? h : s || (!m.current && f) ? null : h;
}
const Zg = [
  "onEnter",
  "onEntering",
  "onEntered",
  "onExit",
  "onExiting",
  "onExited",
  "addEndListener",
  "children",
];
function Vg(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
function Kg(u) {
  let {
      onEnter: c,
      onEntering: r,
      onEntered: f,
      onExit: s,
      onExiting: d,
      onExited: m,
      addEndListener: y,
      children: p,
    } = u,
    h = Vg(u, Zg);
  const b = T.useRef(null),
    R = Wi(b, sa(p)),
    C = (Z) => (Y) => {
      Z && b.current && Z(b.current, Y);
    },
    w = T.useCallback(C(c), [c]),
    B = T.useCallback(C(r), [r]),
    X = T.useCallback(C(f), [f]),
    H = T.useCallback(C(s), [s]),
    k = T.useCallback(C(d), [d]),
    W = T.useCallback(C(m), [m]),
    G = T.useCallback(C(y), [y]);
  return Object.assign(
    {},
    h,
    { nodeRef: b },
    c && { onEnter: w },
    r && { onEntering: B },
    f && { onEntered: X },
    s && { onExit: H },
    d && { onExiting: k },
    m && { onExited: W },
    y && { addEndListener: G },
    {
      children:
        typeof p == "function"
          ? (Z, Y) => p(Z, Object.assign({}, Y, { ref: R }))
          : T.cloneElement(p, { ref: R }),
    }
  );
}
const $g = ["component"];
function Jg(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
const kg = T.forwardRef((u, c) => {
  let { component: r } = u,
    f = Jg(u, $g);
  const s = Kg(f);
  return q.jsx(r, Object.assign({ ref: c }, s));
});
function Wg({ in: u, onTransition: c }) {
  const r = T.useRef(null),
    f = T.useRef(!0),
    s = le(c);
  return (
    ph(() => {
      if (!r.current) return;
      let d = !1;
      return (
        s({ in: u, element: r.current, initial: f.current, isStale: () => d }),
        () => {
          d = !0;
        }
      );
    }, [u, s]),
    ph(
      () => (
        (f.current = !1),
        () => {
          f.current = !0;
        }
      ),
      []
    ),
    r
  );
}
function Fg({ children: u, in: c, onExited: r, onEntered: f, transition: s }) {
  const [d, m] = T.useState(!c);
  c && d && m(!1);
  const y = Wg({
      in: !!c,
      onTransition: (h) => {
        const b = () => {
          h.isStale() ||
            (h.in ? f?.(h.element, h.initial) : (m(!0), r?.(h.element)));
        };
        Promise.resolve(s(h)).then(b, (R) => {
          throw (h.in || m(!0), R);
        });
      },
    }),
    p = Wi(y, sa(u));
  return d && !c ? null : T.cloneElement(u, { ref: p });
}
function Oh(u, c, r) {
  return u
    ? q.jsx(kg, Object.assign({}, r, { component: u }))
    : c
    ? q.jsx(Fg, Object.assign({}, r, { transition: c }))
    : q.jsx(Qg, Object.assign({}, r));
}
const Pg = [
  "show",
  "role",
  "className",
  "style",
  "children",
  "backdrop",
  "keyboard",
  "onBackdropClick",
  "onEscapeKeyDown",
  "transition",
  "runTransition",
  "backdropTransition",
  "runBackdropTransition",
  "autoFocus",
  "enforceFocus",
  "restoreFocus",
  "restoreFocusOptions",
  "renderDialog",
  "renderBackdrop",
  "manager",
  "container",
  "onShow",
  "onHide",
  "onExit",
  "onExited",
  "onExiting",
  "onEnter",
  "onEntering",
  "onEntered",
];
function Ig(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
let _r;
function t1(u) {
  return _r || (_r = new Ir({ ownerDocument: u?.document })), _r;
}
function e1(u) {
  const c = ec(),
    r = u || t1(c),
    f = T.useRef({ dialog: null, backdrop: null });
  return Object.assign(f.current, {
    add: () => r.add(f.current),
    remove: () => r.remove(f.current),
    isTopModal: () => r.isTopModal(f.current),
    setDialogRef: T.useCallback((s) => {
      f.current.dialog = s;
    }, []),
    setBackdropRef: T.useCallback((s) => {
      f.current.backdrop = s;
    }, []),
  });
}
const sp = T.forwardRef((u, c) => {
  let {
      show: r = !1,
      role: f = "dialog",
      className: s,
      style: d,
      children: m,
      backdrop: y = !0,
      keyboard: p = !0,
      onBackdropClick: h,
      onEscapeKeyDown: b,
      transition: R,
      runTransition: C,
      backdropTransition: w,
      runBackdropTransition: B,
      autoFocus: X = !0,
      enforceFocus: H = !0,
      restoreFocus: k = !0,
      restoreFocusOptions: W,
      renderDialog: G,
      renderBackdrop: Z = (zt) => q.jsx("div", Object.assign({}, zt)),
      manager: Y,
      container: V,
      onShow: F,
      onHide: I = () => {},
      onExit: ft,
      onExited: vt,
      onExiting: nt,
      onEnter: et,
      onEntering: rt,
      onEntered: Et,
    } = u,
    yt = Ig(u, Pg);
  const M = ec(),
    L = Xg(V),
    $ = e1(Y),
    ot = Ih(),
    S = tp(r),
    [U, K] = T.useState(!r),
    Q = T.useRef(null);
  T.useImperativeHandle(c, () => $, [$]),
    Ii && !S && r && (Q.current = Cr(M?.document)),
    r && U && K(!1);
  const J = le(() => {
      if (
        ($.add(),
        (ke.current = Zn(document, "keydown", gt)),
        (Pt.current = Zn(document, "focus", () => setTimeout(lt), !0)),
        F && F(),
        X)
      ) {
        var zt, $n;
        const Jt = Cr(
          (zt = ($n = $.dialog) == null ? void 0 : $n.ownerDocument) != null
            ? zt
            : M?.document
        );
        $.dialog &&
          Jt &&
          !Ji($.dialog, Jt) &&
          ((Q.current = Jt), $.dialog.focus());
      }
    }),
    it = le(() => {
      if (
        ($.remove(),
        ke.current == null || ke.current(),
        Pt.current == null || Pt.current(),
        k)
      ) {
        var zt;
        (zt = Q.current) == null || zt.focus == null || zt.focus(W),
          (Q.current = null);
      }
    });
  T.useEffect(() => {
    !r || !L || J();
  }, [r, L, J]),
    T.useEffect(() => {
      U && it();
    }, [U, it]),
    Lg(() => {
      it();
    });
  const lt = le(() => {
      if (!H || !ot() || !$.isTopModal()) return;
      const zt = Cr(M?.document);
      $.dialog && zt && !Ji($.dialog, zt) && $.dialog.focus();
    }),
    Yt = le((zt) => {
      zt.target === zt.currentTarget && (h?.(zt), y === !0 && I());
    }),
    gt = le((zt) => {
      p && Eg(zt) && $.isTopModal() && (b?.(zt), zt.defaultPrevented || I());
    }),
    Pt = T.useRef(),
    ke = T.useRef(),
    qe = (...zt) => {
      K(!0), vt?.(...zt);
    };
  if (!L) return null;
  const gn = Object.assign(
    {
      role: f,
      ref: $.setDialogRef,
      "aria-modal": f === "dialog" ? !0 : void 0,
    },
    yt,
    { style: d, className: s, tabIndex: -1 }
  );
  let Ye = G
    ? G(gn)
    : q.jsx(
        "div",
        Object.assign({}, gn, {
          children: T.cloneElement(m, { role: "document" }),
        })
      );
  Ye = Oh(R, C, {
    unmountOnExit: !0,
    mountOnEnter: !0,
    appear: !0,
    in: !!r,
    onExit: ft,
    onExiting: nt,
    onExited: qe,
    onEnter: et,
    onEntering: rt,
    onEntered: Et,
    children: Ye,
  });
  let Le = null;
  return (
    y &&
      ((Le = Z({ ref: $.setBackdropRef, onClick: Yt })),
      (Le = Oh(w, B, {
        in: !!r,
        appear: !0,
        mountOnEnter: !0,
        unmountOnExit: !0,
        children: Le,
      }))),
    q.jsx(q.Fragment, {
      children: ua.createPortal(q.jsxs(q.Fragment, { children: [Le, Ye] }), L),
    })
  );
});
sp.displayName = "Modal";
const n1 = Object.assign(sp, { Manager: Ir }),
  l1 = { [Be]: "show", [hn]: "show" },
  dp = T.forwardRef(
    (
      {
        className: u,
        children: c,
        transitionClasses: r = {},
        onEnter: f,
        ...s
      },
      d
    ) => {
      const m = {
          in: !1,
          timeout: 300,
          mountOnEnter: !1,
          unmountOnExit: !1,
          appear: !1,
          ...s,
        },
        y = T.useCallback(
          (p, h) => {
            up(p), f?.(p, h);
          },
          [f]
        );
      return q.jsx(tc, {
        ref: d,
        addEndListener: Fr,
        ...m,
        onEnter: y,
        childRef: sa(c),
        children: (p, h) =>
          T.cloneElement(c, {
            ...h,
            className: Nt("fade", u, c.props.className, l1[p], r[p]),
          }),
      });
    }
  );
dp.displayName = "Fade";
const vp = T.forwardRef(
  ({ className: u, bsPrefix: c, as: r = "div", ...f }, s) => (
    (c = jt(c, "offcanvas-body")),
    q.jsx(r, { ref: s, className: Nt(u, c), ...f })
  )
);
vp.displayName = "OffcanvasBody";
const a1 = { [Be]: "show", [hn]: "show" },
  hp = T.forwardRef(
    (
      {
        bsPrefix: u,
        className: c,
        children: r,
        in: f = !1,
        mountOnEnter: s = !1,
        unmountOnExit: d = !1,
        appear: m = !1,
        ...y
      },
      p
    ) => (
      (u = jt(u, "offcanvas")),
      q.jsx(tc, {
        ref: p,
        addEndListener: Fr,
        in: f,
        mountOnEnter: s,
        unmountOnExit: d,
        appear: m,
        ...y,
        childRef: sa(r),
        children: (h, b) =>
          T.cloneElement(r, {
            ...b,
            className: Nt(
              c,
              r.props.className,
              (h === Be || h === Su) && `${u}-toggling`,
              a1[h]
            ),
          }),
      })
    )
  );
hp.displayName = "OffcanvasToggling";
const pp = T.createContext({ onHide() {} }),
  u1 = {
    "aria-label": Mr.string,
    onClick: Mr.func,
    variant: Mr.oneOf(["white"]),
  },
  to = T.forwardRef(
    ({ className: u, variant: c, "aria-label": r = "Close", ...f }, s) =>
      q.jsx("button", {
        ref: s,
        type: "button",
        className: Nt("btn-close", c && `btn-close-${c}`, u),
        "aria-label": r,
        ...f,
      })
  );
to.displayName = "CloseButton";
to.propTypes = u1;
const mp = T.forwardRef(
  (
    {
      closeLabel: u = "Close",
      closeVariant: c,
      closeButton: r = !1,
      onHide: f,
      children: s,
      ...d
    },
    m
  ) => {
    const y = T.useContext(pp),
      p = Ou(() => {
        y?.onHide(), f?.();
      });
    return q.jsxs("div", {
      ref: m,
      ...d,
      children: [
        s,
        r && q.jsx(to, { "aria-label": u, variant: c, onClick: p }),
      ],
    });
  }
);
mp.displayName = "AbstractModalHeader";
const yp = T.forwardRef(
  (
    {
      bsPrefix: u,
      className: c,
      closeLabel: r = "Close",
      closeButton: f = !1,
      ...s
    },
    d
  ) => (
    (u = jt(u, "offcanvas-header")),
    q.jsx(mp, {
      ref: d,
      ...s,
      className: Nt(c, u),
      closeLabel: r,
      closeButton: f,
    })
  )
);
yp.displayName = "OffcanvasHeader";
const i1 = (u) =>
    T.forwardRef((c, r) =>
      q.jsx("div", { ...c, ref: r, className: Nt(c.className, u) })
    ),
  c1 = i1("h5"),
  gp = T.forwardRef(
    ({ className: u, bsPrefix: c, as: r = c1, ...f }, s) => (
      (c = jt(c, "offcanvas-title")),
      q.jsx(r, { ref: s, className: Nt(u, c), ...f })
    )
  );
gp.displayName = "OffcanvasTitle";
function f1(u, c) {
  return u.classList
    ? u.classList.contains(c)
    : (" " + (u.className.baseVal || u.className) + " ").indexOf(
        " " + c + " "
      ) !== -1;
}
function r1(u, c) {
  u.classList
    ? u.classList.add(c)
    : f1(u, c) ||
      (typeof u.className == "string"
        ? (u.className = u.className + " " + c)
        : u.setAttribute(
            "class",
            ((u.className && u.className.baseVal) || "") + " " + c
          ));
}
function Ah(u, c) {
  return u
    .replace(new RegExp("(^|\\s)" + c + "(?:\\s|$)", "g"), "$1")
    .replace(/\s+/g, " ")
    .replace(/^\s*|\s*$/g, "");
}
function o1(u, c) {
  u.classList
    ? u.classList.remove(c)
    : typeof u.className == "string"
    ? (u.className = Ah(u.className, c))
    : u.setAttribute(
        "class",
        Ah((u.className && u.className.baseVal) || "", c)
      );
}
const la = {
  FIXED_CONTENT: ".fixed-top, .fixed-bottom, .is-fixed, .sticky-top",
  STICKY_CONTENT: ".sticky-top",
  NAVBAR_TOGGLER: ".navbar-toggler",
};
class bp extends Ir {
  adjustAndStore(c, r, f) {
    const s = r.style[c];
    (r.dataset[c] = s), pn(r, { [c]: `${parseFloat(pn(r, c)) + f}px` });
  }
  restore(c, r) {
    const f = r.dataset[c];
    f !== void 0 && (delete r.dataset[c], pn(r, { [c]: f }));
  }
  setContainerStyle(c) {
    super.setContainerStyle(c);
    const r = this.getElement();
    if ((r1(r, "modal-open"), !c.scrollBarWidth)) return;
    const f = this.isRTL ? "paddingLeft" : "paddingRight",
      s = this.isRTL ? "marginLeft" : "marginRight";
    vn(r, la.FIXED_CONTENT).forEach((d) =>
      this.adjustAndStore(f, d, c.scrollBarWidth)
    ),
      vn(r, la.STICKY_CONTENT).forEach((d) =>
        this.adjustAndStore(s, d, -c.scrollBarWidth)
      ),
      vn(r, la.NAVBAR_TOGGLER).forEach((d) =>
        this.adjustAndStore(s, d, c.scrollBarWidth)
      );
  }
  removeContainerStyle(c) {
    super.removeContainerStyle(c);
    const r = this.getElement();
    o1(r, "modal-open");
    const f = this.isRTL ? "paddingLeft" : "paddingRight",
      s = this.isRTL ? "marginLeft" : "marginRight";
    vn(r, la.FIXED_CONTENT).forEach((d) => this.restore(f, d)),
      vn(r, la.STICKY_CONTENT).forEach((d) => this.restore(s, d)),
      vn(r, la.NAVBAR_TOGGLER).forEach((d) => this.restore(s, d));
  }
}
let Ur;
function s1(u) {
  return Ur || (Ur = new bp(u)), Ur;
}
function d1(u) {
  return q.jsx(hp, { ...u });
}
function v1(u) {
  return q.jsx(dp, { ...u });
}
const Sp = T.forwardRef(
  (
    {
      bsPrefix: u,
      className: c,
      children: r,
      "aria-labelledby": f,
      placement: s = "start",
      responsive: d,
      show: m = !1,
      backdrop: y = !0,
      keyboard: p = !0,
      scroll: h = !1,
      onEscapeKeyDown: b,
      onShow: R,
      onHide: C,
      container: w,
      autoFocus: B = !0,
      enforceFocus: X = !0,
      restoreFocus: H = !0,
      restoreFocusOptions: k,
      onEntered: W,
      onExit: G,
      onExiting: Z,
      onEnter: Y,
      onEntering: V,
      onExited: F,
      backdropClassName: I,
      manager: ft,
      renderStaticNode: vt = !1,
      ...nt
    },
    et
  ) => {
    const rt = T.useRef();
    u = jt(u, "offcanvas");
    const [Et, yt] = T.useState(!1),
      M = Ou(C),
      L = qg(d || "xs", "up");
    T.useEffect(() => {
      yt(d ? m && !L : m);
    }, [m, d, L]);
    const $ = T.useMemo(() => ({ onHide: M }), [M]);
    function ot() {
      return (
        ft ||
        (h
          ? (rt.current ||
              (rt.current = new bp({ handleContainerOverflow: !1 })),
            rt.current)
          : s1())
      );
    }
    const S = (J, ...it) => {
        J && (J.style.visibility = "visible"), Y?.(J, ...it);
      },
      U = (J, ...it) => {
        J && (J.style.visibility = ""), F?.(...it);
      },
      K = T.useCallback(
        (J) => q.jsx("div", { ...J, className: Nt(`${u}-backdrop`, I) }),
        [I, u]
      ),
      Q = (J) =>
        q.jsx("div", {
          ...J,
          ...nt,
          className: Nt(c, d ? `${u}-${d}` : u, `${u}-${s}`),
          "aria-labelledby": f,
          children: r,
        });
    return q.jsxs(q.Fragment, {
      children: [
        !Et && (d || vt) && Q({}),
        q.jsx(pp.Provider, {
          value: $,
          children: q.jsx(n1, {
            show: Et,
            ref: et,
            backdrop: y,
            container: w,
            keyboard: p,
            autoFocus: B,
            enforceFocus: X && !h,
            restoreFocus: H,
            restoreFocusOptions: k,
            onEscapeKeyDown: b,
            onShow: R,
            onHide: M,
            onEnter: S,
            onEntering: V,
            onEntered: W,
            onExit: G,
            onExiting: Z,
            onExited: U,
            manager: ot(),
            transition: d1,
            backdropTransition: v1,
            renderBackdrop: K,
            renderDialog: Q,
          }),
        }),
      ],
    });
  }
);
Sp.displayName = "Offcanvas";
const h1 = Object.assign(Sp, { Body: vp, Header: yp, Title: gp }),
  Ep = T.forwardRef(({ onHide: u, ...c }, r) => {
    const f = T.useContext(ml),
      s = Ou(() => {
        f == null || f.onToggle == null || f.onToggle(), u?.();
      });
    return q.jsx(h1, {
      ref: r,
      show: !!(f != null && f.expanded),
      ...c,
      renderStaticNode: !0,
      onHide: s,
    });
  });
Ep.displayName = "NavbarOffcanvas";
const Tp = T.forwardRef(
  ({ className: u, bsPrefix: c, as: r = "span", ...f }, s) => (
    (c = jt(c, "navbar-text")), q.jsx(r, { ref: s, className: Nt(u, c), ...f })
  )
);
Tp.displayName = "NavbarText";
const xp = T.forwardRef((u, c) => {
  const {
      bsPrefix: r,
      expand: f = !0,
      variant: s = "light",
      bg: d,
      fixed: m,
      sticky: y,
      className: p,
      as: h = "nav",
      expanded: b,
      onToggle: R,
      onSelect: C,
      collapseOnSelect: w = !1,
      ...B
    } = Kr(u, { expanded: "onToggle" }),
    X = jt(r, "navbar"),
    H = T.useCallback(
      (...G) => {
        C?.(...G), w && b && R?.(!1);
      },
      [C, w, b, R]
    );
  B.role === void 0 && h !== "nav" && (B.role = "navigation");
  let k = `${X}-expand`;
  typeof f == "string" && (k = `${k}-${f}`);
  const W = T.useMemo(
    () => ({ onToggle: () => R?.(!b), bsPrefix: X, expanded: !!b, expand: f }),
    [X, b, f, R]
  );
  return q.jsx(ml.Provider, {
    value: W,
    children: q.jsx(hl.Provider, {
      value: H,
      children: q.jsx(h, {
        ref: c,
        ...B,
        className: Nt(
          p,
          X,
          f && k,
          s && `${X}-${s}`,
          d && `bg-${d}`,
          y && `sticky-${y}`,
          m && `fixed-${m}`
        ),
      }),
    }),
  });
});
xp.displayName = "Navbar";
const Vi = Object.assign(xp, {
  Brand: np,
  Collapse: cp,
  Offcanvas: Ep,
  Text: Tp,
  Toggle: fp,
});
function p1(u, c, r) {
  const f = T.useRef(u !== void 0),
    [s, d] = T.useState(c),
    m = u !== void 0,
    y = f.current;
  return (
    (f.current = m),
    !m && y && s !== c && d(c),
    [
      m ? u : s,
      T.useCallback(
        (...p) => {
          const [h, ...b] = p;
          let R = r?.(h, ...b);
          return d(h), R;
        },
        [r]
      ),
    ]
  );
}
const nc = T.createContext(null);
var Rh = Object.prototype.hasOwnProperty;
function Dh(u, c, r) {
  for (r of u.keys()) if (mu(r, c)) return r;
}
function mu(u, c) {
  var r, f, s;
  if (u === c) return !0;
  if (u && c && (r = u.constructor) === c.constructor) {
    if (r === Date) return u.getTime() === c.getTime();
    if (r === RegExp) return u.toString() === c.toString();
    if (r === Array) {
      if ((f = u.length) === c.length) for (; f-- && mu(u[f], c[f]); );
      return f === -1;
    }
    if (r === Set) {
      if (u.size !== c.size) return !1;
      for (f of u)
        if (
          ((s = f),
          (s && typeof s == "object" && ((s = Dh(c, s)), !s)) || !c.has(s))
        )
          return !1;
      return !0;
    }
    if (r === Map) {
      if (u.size !== c.size) return !1;
      for (f of u)
        if (
          ((s = f[0]),
          (s && typeof s == "object" && ((s = Dh(c, s)), !s)) ||
            !mu(f[1], c.get(s)))
        )
          return !1;
      return !0;
    }
    if (r === ArrayBuffer) (u = new Uint8Array(u)), (c = new Uint8Array(c));
    else if (r === DataView) {
      if ((f = u.byteLength) === c.byteLength)
        for (; f-- && u.getInt8(f) === c.getInt8(f); );
      return f === -1;
    }
    if (ArrayBuffer.isView(u)) {
      if ((f = u.byteLength) === c.byteLength) for (; f-- && u[f] === c[f]; );
      return f === -1;
    }
    if (!r || typeof u == "object") {
      f = 0;
      for (r in u)
        if (
          (Rh.call(u, r) && ++f && !Rh.call(c, r)) ||
          !(r in c) ||
          !mu(u[r], c[r])
        )
          return !1;
      return Object.keys(c).length === f;
    }
  }
  return u !== u && c !== c;
}
function m1(u) {
  const c = Ih();
  return [
    u[0],
    T.useCallback(
      (r) => {
        if (c()) return u[1](r);
      },
      [c, u[1]]
    ),
  ];
}
var se = "top",
  ze = "bottom",
  _e = "right",
  de = "left",
  eo = "auto",
  Au = [se, ze, _e, de],
  ia = "start",
  Eu = "end",
  y1 = "clippingParents",
  Op = "viewport",
  vu = "popper",
  g1 = "reference",
  Mh = Au.reduce(function (u, c) {
    return u.concat([c + "-" + ia, c + "-" + Eu]);
  }, []),
  Ap = [].concat(Au, [eo]).reduce(function (u, c) {
    return u.concat([c, c + "-" + ia, c + "-" + Eu]);
  }, []),
  b1 = "beforeRead",
  S1 = "read",
  E1 = "afterRead",
  T1 = "beforeMain",
  x1 = "main",
  O1 = "afterMain",
  A1 = "beforeWrite",
  R1 = "write",
  D1 = "afterWrite",
  M1 = [b1, S1, E1, T1, x1, O1, A1, R1, D1];
function $e(u) {
  return u.split("-")[0];
}
function Ee(u) {
  if (u == null) return window;
  if (u.toString() !== "[object Window]") {
    var c = u.ownerDocument;
    return (c && c.defaultView) || window;
  }
  return u;
}
function pl(u) {
  var c = Ee(u).Element;
  return u instanceof c || u instanceof Element;
}
function Je(u) {
  var c = Ee(u).HTMLElement;
  return u instanceof c || u instanceof HTMLElement;
}
function no(u) {
  if (typeof ShadowRoot > "u") return !1;
  var c = Ee(u).ShadowRoot;
  return u instanceof c || u instanceof ShadowRoot;
}
var vl = Math.max,
  ki = Math.min,
  ca = Math.round;
function Xr() {
  var u = navigator.userAgentData;
  return u != null && u.brands && Array.isArray(u.brands)
    ? u.brands
        .map(function (c) {
          return c.brand + "/" + c.version;
        })
        .join(" ")
    : navigator.userAgent;
}
function Rp() {
  return !/^((?!chrome|android).)*safari/i.test(Xr());
}
function fa(u, c, r) {
  c === void 0 && (c = !1), r === void 0 && (r = !1);
  var f = u.getBoundingClientRect(),
    s = 1,
    d = 1;
  c &&
    Je(u) &&
    ((s = (u.offsetWidth > 0 && ca(f.width) / u.offsetWidth) || 1),
    (d = (u.offsetHeight > 0 && ca(f.height) / u.offsetHeight) || 1));
  var m = pl(u) ? Ee(u) : window,
    y = m.visualViewport,
    p = !Rp() && r,
    h = (f.left + (p && y ? y.offsetLeft : 0)) / s,
    b = (f.top + (p && y ? y.offsetTop : 0)) / d,
    R = f.width / s,
    C = f.height / d;
  return {
    width: R,
    height: C,
    top: b,
    right: h + R,
    bottom: b + C,
    left: h,
    x: h,
    y: b,
  };
}
function lo(u) {
  var c = fa(u),
    r = u.offsetWidth,
    f = u.offsetHeight;
  return (
    Math.abs(c.width - r) <= 1 && (r = c.width),
    Math.abs(c.height - f) <= 1 && (f = c.height),
    { x: u.offsetLeft, y: u.offsetTop, width: r, height: f }
  );
}
function Dp(u, c) {
  var r = c.getRootNode && c.getRootNode();
  if (u.contains(c)) return !0;
  if (r && no(r)) {
    var f = c;
    do {
      if (f && u.isSameNode(f)) return !0;
      f = f.parentNode || f.host;
    } while (f);
  }
  return !1;
}
function Vn(u) {
  return u ? (u.nodeName || "").toLowerCase() : null;
}
function mn(u) {
  return Ee(u).getComputedStyle(u);
}
function N1(u) {
  return ["table", "td", "th"].indexOf(Vn(u)) >= 0;
}
function Kn(u) {
  return ((pl(u) ? u.ownerDocument : u.document) || window.document)
    .documentElement;
}
function lc(u) {
  return Vn(u) === "html"
    ? u
    : u.assignedSlot || u.parentNode || (no(u) ? u.host : null) || Kn(u);
}
function Nh(u) {
  return !Je(u) || mn(u).position === "fixed" ? null : u.offsetParent;
}
function C1(u) {
  var c = /firefox/i.test(Xr()),
    r = /Trident/i.test(Xr());
  if (r && Je(u)) {
    var f = mn(u);
    if (f.position === "fixed") return null;
  }
  var s = lc(u);
  for (no(s) && (s = s.host); Je(s) && ["html", "body"].indexOf(Vn(s)) < 0; ) {
    var d = mn(s);
    if (
      d.transform !== "none" ||
      d.perspective !== "none" ||
      d.contain === "paint" ||
      ["transform", "perspective"].indexOf(d.willChange) !== -1 ||
      (c && d.willChange === "filter") ||
      (c && d.filter && d.filter !== "none")
    )
      return s;
    s = s.parentNode;
  }
  return null;
}
function Ru(u) {
  for (var c = Ee(u), r = Nh(u); r && N1(r) && mn(r).position === "static"; )
    r = Nh(r);
  return r &&
    (Vn(r) === "html" || (Vn(r) === "body" && mn(r).position === "static"))
    ? c
    : r || C1(u) || c;
}
function ao(u) {
  return ["top", "bottom"].indexOf(u) >= 0 ? "x" : "y";
}
function yu(u, c, r) {
  return vl(u, ki(c, r));
}
function z1(u, c, r) {
  var f = yu(u, c, r);
  return f > r ? r : f;
}
function Mp() {
  return { top: 0, right: 0, bottom: 0, left: 0 };
}
function Np(u) {
  return Object.assign({}, Mp(), u);
}
function Cp(u, c) {
  return c.reduce(function (r, f) {
    return (r[f] = u), r;
  }, {});
}
var _1 = function (c, r) {
  return (
    (c =
      typeof c == "function"
        ? c(Object.assign({}, r.rects, { placement: r.placement }))
        : c),
    Np(typeof c != "number" ? c : Cp(c, Au))
  );
};
function U1(u) {
  var c,
    r = u.state,
    f = u.name,
    s = u.options,
    d = r.elements.arrow,
    m = r.modifiersData.popperOffsets,
    y = $e(r.placement),
    p = ao(y),
    h = [de, _e].indexOf(y) >= 0,
    b = h ? "height" : "width";
  if (!(!d || !m)) {
    var R = _1(s.padding, r),
      C = lo(d),
      w = p === "y" ? se : de,
      B = p === "y" ? ze : _e,
      X =
        r.rects.reference[b] + r.rects.reference[p] - m[p] - r.rects.popper[b],
      H = m[p] - r.rects.reference[p],
      k = Ru(d),
      W = k ? (p === "y" ? k.clientHeight || 0 : k.clientWidth || 0) : 0,
      G = X / 2 - H / 2,
      Z = R[w],
      Y = W - C[b] - R[B],
      V = W / 2 - C[b] / 2 + G,
      F = yu(Z, V, Y),
      I = p;
    r.modifiersData[f] = ((c = {}), (c[I] = F), (c.centerOffset = F - V), c);
  }
}
function j1(u) {
  var c = u.state,
    r = u.options,
    f = r.element,
    s = f === void 0 ? "[data-popper-arrow]" : f;
  s != null &&
    ((typeof s == "string" && ((s = c.elements.popper.querySelector(s)), !s)) ||
      (Dp(c.elements.popper, s) && (c.elements.arrow = s)));
}
const w1 = {
  name: "arrow",
  enabled: !0,
  phase: "main",
  fn: U1,
  effect: j1,
  requires: ["popperOffsets"],
  requiresIfExists: ["preventOverflow"],
};
function ra(u) {
  return u.split("-")[1];
}
var H1 = { top: "auto", right: "auto", bottom: "auto", left: "auto" };
function B1(u, c) {
  var r = u.x,
    f = u.y,
    s = c.devicePixelRatio || 1;
  return { x: ca(r * s) / s || 0, y: ca(f * s) / s || 0 };
}
function Ch(u) {
  var c,
    r = u.popper,
    f = u.popperRect,
    s = u.placement,
    d = u.variation,
    m = u.offsets,
    y = u.position,
    p = u.gpuAcceleration,
    h = u.adaptive,
    b = u.roundOffsets,
    R = u.isFixed,
    C = m.x,
    w = C === void 0 ? 0 : C,
    B = m.y,
    X = B === void 0 ? 0 : B,
    H = typeof b == "function" ? b({ x: w, y: X }) : { x: w, y: X };
  (w = H.x), (X = H.y);
  var k = m.hasOwnProperty("x"),
    W = m.hasOwnProperty("y"),
    G = de,
    Z = se,
    Y = window;
  if (h) {
    var V = Ru(r),
      F = "clientHeight",
      I = "clientWidth";
    if (
      (V === Ee(r) &&
        ((V = Kn(r)),
        mn(V).position !== "static" &&
          y === "absolute" &&
          ((F = "scrollHeight"), (I = "scrollWidth"))),
      (V = V),
      s === se || ((s === de || s === _e) && d === Eu))
    ) {
      Z = ze;
      var ft =
        R && V === Y && Y.visualViewport ? Y.visualViewport.height : V[F];
      (X -= ft - f.height), (X *= p ? 1 : -1);
    }
    if (s === de || ((s === se || s === ze) && d === Eu)) {
      G = _e;
      var vt = R && V === Y && Y.visualViewport ? Y.visualViewport.width : V[I];
      (w -= vt - f.width), (w *= p ? 1 : -1);
    }
  }
  var nt = Object.assign({ position: y }, h && H1),
    et = b === !0 ? B1({ x: w, y: X }, Ee(r)) : { x: w, y: X };
  if (((w = et.x), (X = et.y), p)) {
    var rt;
    return Object.assign(
      {},
      nt,
      ((rt = {}),
      (rt[Z] = W ? "0" : ""),
      (rt[G] = k ? "0" : ""),
      (rt.transform =
        (Y.devicePixelRatio || 1) <= 1
          ? "translate(" + w + "px, " + X + "px)"
          : "translate3d(" + w + "px, " + X + "px, 0)"),
      rt)
    );
  }
  return Object.assign(
    {},
    nt,
    ((c = {}),
    (c[Z] = W ? X + "px" : ""),
    (c[G] = k ? w + "px" : ""),
    (c.transform = ""),
    c)
  );
}
function q1(u) {
  var c = u.state,
    r = u.options,
    f = r.gpuAcceleration,
    s = f === void 0 ? !0 : f,
    d = r.adaptive,
    m = d === void 0 ? !0 : d,
    y = r.roundOffsets,
    p = y === void 0 ? !0 : y,
    h = {
      placement: $e(c.placement),
      variation: ra(c.placement),
      popper: c.elements.popper,
      popperRect: c.rects.popper,
      gpuAcceleration: s,
      isFixed: c.options.strategy === "fixed",
    };
  c.modifiersData.popperOffsets != null &&
    (c.styles.popper = Object.assign(
      {},
      c.styles.popper,
      Ch(
        Object.assign({}, h, {
          offsets: c.modifiersData.popperOffsets,
          position: c.options.strategy,
          adaptive: m,
          roundOffsets: p,
        })
      )
    )),
    c.modifiersData.arrow != null &&
      (c.styles.arrow = Object.assign(
        {},
        c.styles.arrow,
        Ch(
          Object.assign({}, h, {
            offsets: c.modifiersData.arrow,
            position: "absolute",
            adaptive: !1,
            roundOffsets: p,
          })
        )
      )),
    (c.attributes.popper = Object.assign({}, c.attributes.popper, {
      "data-popper-placement": c.placement,
    }));
}
const Y1 = {
  name: "computeStyles",
  enabled: !0,
  phase: "beforeWrite",
  fn: q1,
  data: {},
};
var Ki = { passive: !0 };
function L1(u) {
  var c = u.state,
    r = u.instance,
    f = u.options,
    s = f.scroll,
    d = s === void 0 ? !0 : s,
    m = f.resize,
    y = m === void 0 ? !0 : m,
    p = Ee(c.elements.popper),
    h = [].concat(c.scrollParents.reference, c.scrollParents.popper);
  return (
    d &&
      h.forEach(function (b) {
        b.addEventListener("scroll", r.update, Ki);
      }),
    y && p.addEventListener("resize", r.update, Ki),
    function () {
      d &&
        h.forEach(function (b) {
          b.removeEventListener("scroll", r.update, Ki);
        }),
        y && p.removeEventListener("resize", r.update, Ki);
    }
  );
}
const G1 = {
  name: "eventListeners",
  enabled: !0,
  phase: "write",
  fn: function () {},
  effect: L1,
  data: {},
};
var X1 = { left: "right", right: "left", bottom: "top", top: "bottom" };
function $i(u) {
  return u.replace(/left|right|bottom|top/g, function (c) {
    return X1[c];
  });
}
var Q1 = { start: "end", end: "start" };
function zh(u) {
  return u.replace(/start|end/g, function (c) {
    return Q1[c];
  });
}
function uo(u) {
  var c = Ee(u),
    r = c.pageXOffset,
    f = c.pageYOffset;
  return { scrollLeft: r, scrollTop: f };
}
function io(u) {
  return fa(Kn(u)).left + uo(u).scrollLeft;
}
function Z1(u, c) {
  var r = Ee(u),
    f = Kn(u),
    s = r.visualViewport,
    d = f.clientWidth,
    m = f.clientHeight,
    y = 0,
    p = 0;
  if (s) {
    (d = s.width), (m = s.height);
    var h = Rp();
    (h || (!h && c === "fixed")) && ((y = s.offsetLeft), (p = s.offsetTop));
  }
  return { width: d, height: m, x: y + io(u), y: p };
}
function V1(u) {
  var c,
    r = Kn(u),
    f = uo(u),
    s = (c = u.ownerDocument) == null ? void 0 : c.body,
    d = vl(
      r.scrollWidth,
      r.clientWidth,
      s ? s.scrollWidth : 0,
      s ? s.clientWidth : 0
    ),
    m = vl(
      r.scrollHeight,
      r.clientHeight,
      s ? s.scrollHeight : 0,
      s ? s.clientHeight : 0
    ),
    y = -f.scrollLeft + io(u),
    p = -f.scrollTop;
  return (
    mn(s || r).direction === "rtl" &&
      (y += vl(r.clientWidth, s ? s.clientWidth : 0) - d),
    { width: d, height: m, x: y, y: p }
  );
}
function co(u) {
  var c = mn(u),
    r = c.overflow,
    f = c.overflowX,
    s = c.overflowY;
  return /auto|scroll|overlay|hidden/.test(r + s + f);
}
function zp(u) {
  return ["html", "body", "#document"].indexOf(Vn(u)) >= 0
    ? u.ownerDocument.body
    : Je(u) && co(u)
    ? u
    : zp(lc(u));
}
function gu(u, c) {
  var r;
  c === void 0 && (c = []);
  var f = zp(u),
    s = f === ((r = u.ownerDocument) == null ? void 0 : r.body),
    d = Ee(f),
    m = s ? [d].concat(d.visualViewport || [], co(f) ? f : []) : f,
    y = c.concat(m);
  return s ? y : y.concat(gu(lc(m)));
}
function Qr(u) {
  return Object.assign({}, u, {
    left: u.x,
    top: u.y,
    right: u.x + u.width,
    bottom: u.y + u.height,
  });
}
function K1(u, c) {
  var r = fa(u, !1, c === "fixed");
  return (
    (r.top = r.top + u.clientTop),
    (r.left = r.left + u.clientLeft),
    (r.bottom = r.top + u.clientHeight),
    (r.right = r.left + u.clientWidth),
    (r.width = u.clientWidth),
    (r.height = u.clientHeight),
    (r.x = r.left),
    (r.y = r.top),
    r
  );
}
function _h(u, c, r) {
  return c === Op ? Qr(Z1(u, r)) : pl(c) ? K1(c, r) : Qr(V1(Kn(u)));
}
function $1(u) {
  var c = gu(lc(u)),
    r = ["absolute", "fixed"].indexOf(mn(u).position) >= 0,
    f = r && Je(u) ? Ru(u) : u;
  return pl(f)
    ? c.filter(function (s) {
        return pl(s) && Dp(s, f) && Vn(s) !== "body";
      })
    : [];
}
function J1(u, c, r, f) {
  var s = c === "clippingParents" ? $1(u) : [].concat(c),
    d = [].concat(s, [r]),
    m = d[0],
    y = d.reduce(function (p, h) {
      var b = _h(u, h, f);
      return (
        (p.top = vl(b.top, p.top)),
        (p.right = ki(b.right, p.right)),
        (p.bottom = ki(b.bottom, p.bottom)),
        (p.left = vl(b.left, p.left)),
        p
      );
    }, _h(u, m, f));
  return (
    (y.width = y.right - y.left),
    (y.height = y.bottom - y.top),
    (y.x = y.left),
    (y.y = y.top),
    y
  );
}
function _p(u) {
  var c = u.reference,
    r = u.element,
    f = u.placement,
    s = f ? $e(f) : null,
    d = f ? ra(f) : null,
    m = c.x + c.width / 2 - r.width / 2,
    y = c.y + c.height / 2 - r.height / 2,
    p;
  switch (s) {
    case se:
      p = { x: m, y: c.y - r.height };
      break;
    case ze:
      p = { x: m, y: c.y + c.height };
      break;
    case _e:
      p = { x: c.x + c.width, y };
      break;
    case de:
      p = { x: c.x - r.width, y };
      break;
    default:
      p = { x: c.x, y: c.y };
  }
  var h = s ? ao(s) : null;
  if (h != null) {
    var b = h === "y" ? "height" : "width";
    switch (d) {
      case ia:
        p[h] = p[h] - (c[b] / 2 - r[b] / 2);
        break;
      case Eu:
        p[h] = p[h] + (c[b] / 2 - r[b] / 2);
        break;
    }
  }
  return p;
}
function Tu(u, c) {
  c === void 0 && (c = {});
  var r = c,
    f = r.placement,
    s = f === void 0 ? u.placement : f,
    d = r.strategy,
    m = d === void 0 ? u.strategy : d,
    y = r.boundary,
    p = y === void 0 ? y1 : y,
    h = r.rootBoundary,
    b = h === void 0 ? Op : h,
    R = r.elementContext,
    C = R === void 0 ? vu : R,
    w = r.altBoundary,
    B = w === void 0 ? !1 : w,
    X = r.padding,
    H = X === void 0 ? 0 : X,
    k = Np(typeof H != "number" ? H : Cp(H, Au)),
    W = C === vu ? g1 : vu,
    G = u.rects.popper,
    Z = u.elements[B ? W : C],
    Y = J1(pl(Z) ? Z : Z.contextElement || Kn(u.elements.popper), p, b, m),
    V = fa(u.elements.reference),
    F = _p({ reference: V, element: G, placement: s }),
    I = Qr(Object.assign({}, G, F)),
    ft = C === vu ? I : V,
    vt = {
      top: Y.top - ft.top + k.top,
      bottom: ft.bottom - Y.bottom + k.bottom,
      left: Y.left - ft.left + k.left,
      right: ft.right - Y.right + k.right,
    },
    nt = u.modifiersData.offset;
  if (C === vu && nt) {
    var et = nt[s];
    Object.keys(vt).forEach(function (rt) {
      var Et = [_e, ze].indexOf(rt) >= 0 ? 1 : -1,
        yt = [se, ze].indexOf(rt) >= 0 ? "y" : "x";
      vt[rt] += et[yt] * Et;
    });
  }
  return vt;
}
function k1(u, c) {
  c === void 0 && (c = {});
  var r = c,
    f = r.placement,
    s = r.boundary,
    d = r.rootBoundary,
    m = r.padding,
    y = r.flipVariations,
    p = r.allowedAutoPlacements,
    h = p === void 0 ? Ap : p,
    b = ra(f),
    R = b
      ? y
        ? Mh
        : Mh.filter(function (B) {
            return ra(B) === b;
          })
      : Au,
    C = R.filter(function (B) {
      return h.indexOf(B) >= 0;
    });
  C.length === 0 && (C = R);
  var w = C.reduce(function (B, X) {
    return (
      (B[X] = Tu(u, { placement: X, boundary: s, rootBoundary: d, padding: m })[
        $e(X)
      ]),
      B
    );
  }, {});
  return Object.keys(w).sort(function (B, X) {
    return w[B] - w[X];
  });
}
function W1(u) {
  if ($e(u) === eo) return [];
  var c = $i(u);
  return [zh(u), c, zh(c)];
}
function F1(u) {
  var c = u.state,
    r = u.options,
    f = u.name;
  if (!c.modifiersData[f]._skip) {
    for (
      var s = r.mainAxis,
        d = s === void 0 ? !0 : s,
        m = r.altAxis,
        y = m === void 0 ? !0 : m,
        p = r.fallbackPlacements,
        h = r.padding,
        b = r.boundary,
        R = r.rootBoundary,
        C = r.altBoundary,
        w = r.flipVariations,
        B = w === void 0 ? !0 : w,
        X = r.allowedAutoPlacements,
        H = c.options.placement,
        k = $e(H),
        W = k === H,
        G = p || (W || !B ? [$i(H)] : W1(H)),
        Z = [H].concat(G).reduce(function (J, it) {
          return J.concat(
            $e(it) === eo
              ? k1(c, {
                  placement: it,
                  boundary: b,
                  rootBoundary: R,
                  padding: h,
                  flipVariations: B,
                  allowedAutoPlacements: X,
                })
              : it
          );
        }, []),
        Y = c.rects.reference,
        V = c.rects.popper,
        F = new Map(),
        I = !0,
        ft = Z[0],
        vt = 0;
      vt < Z.length;
      vt++
    ) {
      var nt = Z[vt],
        et = $e(nt),
        rt = ra(nt) === ia,
        Et = [se, ze].indexOf(et) >= 0,
        yt = Et ? "width" : "height",
        M = Tu(c, {
          placement: nt,
          boundary: b,
          rootBoundary: R,
          altBoundary: C,
          padding: h,
        }),
        L = Et ? (rt ? _e : de) : rt ? ze : se;
      Y[yt] > V[yt] && (L = $i(L));
      var $ = $i(L),
        ot = [];
      if (
        (d && ot.push(M[et] <= 0),
        y && ot.push(M[L] <= 0, M[$] <= 0),
        ot.every(function (J) {
          return J;
        }))
      ) {
        (ft = nt), (I = !1);
        break;
      }
      F.set(nt, ot);
    }
    if (I)
      for (
        var S = B ? 3 : 1,
          U = function (it) {
            var lt = Z.find(function (Yt) {
              var gt = F.get(Yt);
              if (gt)
                return gt.slice(0, it).every(function (Pt) {
                  return Pt;
                });
            });
            if (lt) return (ft = lt), "break";
          },
          K = S;
        K > 0;
        K--
      ) {
        var Q = U(K);
        if (Q === "break") break;
      }
    c.placement !== ft &&
      ((c.modifiersData[f]._skip = !0), (c.placement = ft), (c.reset = !0));
  }
}
const P1 = {
  name: "flip",
  enabled: !0,
  phase: "main",
  fn: F1,
  requiresIfExists: ["offset"],
  data: { _skip: !1 },
};
function Uh(u, c, r) {
  return (
    r === void 0 && (r = { x: 0, y: 0 }),
    {
      top: u.top - c.height - r.y,
      right: u.right - c.width + r.x,
      bottom: u.bottom - c.height + r.y,
      left: u.left - c.width - r.x,
    }
  );
}
function jh(u) {
  return [se, _e, ze, de].some(function (c) {
    return u[c] >= 0;
  });
}
function I1(u) {
  var c = u.state,
    r = u.name,
    f = c.rects.reference,
    s = c.rects.popper,
    d = c.modifiersData.preventOverflow,
    m = Tu(c, { elementContext: "reference" }),
    y = Tu(c, { altBoundary: !0 }),
    p = Uh(m, f),
    h = Uh(y, s, d),
    b = jh(p),
    R = jh(h);
  (c.modifiersData[r] = {
    referenceClippingOffsets: p,
    popperEscapeOffsets: h,
    isReferenceHidden: b,
    hasPopperEscaped: R,
  }),
    (c.attributes.popper = Object.assign({}, c.attributes.popper, {
      "data-popper-reference-hidden": b,
      "data-popper-escaped": R,
    }));
}
const tb = {
  name: "hide",
  enabled: !0,
  phase: "main",
  requiresIfExists: ["preventOverflow"],
  fn: I1,
};
function eb(u, c, r) {
  var f = $e(u),
    s = [de, se].indexOf(f) >= 0 ? -1 : 1,
    d = typeof r == "function" ? r(Object.assign({}, c, { placement: u })) : r,
    m = d[0],
    y = d[1];
  return (
    (m = m || 0),
    (y = (y || 0) * s),
    [de, _e].indexOf(f) >= 0 ? { x: y, y: m } : { x: m, y }
  );
}
function nb(u) {
  var c = u.state,
    r = u.options,
    f = u.name,
    s = r.offset,
    d = s === void 0 ? [0, 0] : s,
    m = Ap.reduce(function (b, R) {
      return (b[R] = eb(R, c.rects, d)), b;
    }, {}),
    y = m[c.placement],
    p = y.x,
    h = y.y;
  c.modifiersData.popperOffsets != null &&
    ((c.modifiersData.popperOffsets.x += p),
    (c.modifiersData.popperOffsets.y += h)),
    (c.modifiersData[f] = m);
}
const lb = {
  name: "offset",
  enabled: !0,
  phase: "main",
  requires: ["popperOffsets"],
  fn: nb,
};
function ab(u) {
  var c = u.state,
    r = u.name;
  c.modifiersData[r] = _p({
    reference: c.rects.reference,
    element: c.rects.popper,
    placement: c.placement,
  });
}
const ub = {
  name: "popperOffsets",
  enabled: !0,
  phase: "read",
  fn: ab,
  data: {},
};
function ib(u) {
  return u === "x" ? "y" : "x";
}
function cb(u) {
  var c = u.state,
    r = u.options,
    f = u.name,
    s = r.mainAxis,
    d = s === void 0 ? !0 : s,
    m = r.altAxis,
    y = m === void 0 ? !1 : m,
    p = r.boundary,
    h = r.rootBoundary,
    b = r.altBoundary,
    R = r.padding,
    C = r.tether,
    w = C === void 0 ? !0 : C,
    B = r.tetherOffset,
    X = B === void 0 ? 0 : B,
    H = Tu(c, { boundary: p, rootBoundary: h, padding: R, altBoundary: b }),
    k = $e(c.placement),
    W = ra(c.placement),
    G = !W,
    Z = ao(k),
    Y = ib(Z),
    V = c.modifiersData.popperOffsets,
    F = c.rects.reference,
    I = c.rects.popper,
    ft =
      typeof X == "function"
        ? X(Object.assign({}, c.rects, { placement: c.placement }))
        : X,
    vt =
      typeof ft == "number"
        ? { mainAxis: ft, altAxis: ft }
        : Object.assign({ mainAxis: 0, altAxis: 0 }, ft),
    nt = c.modifiersData.offset ? c.modifiersData.offset[c.placement] : null,
    et = { x: 0, y: 0 };
  if (V) {
    if (d) {
      var rt,
        Et = Z === "y" ? se : de,
        yt = Z === "y" ? ze : _e,
        M = Z === "y" ? "height" : "width",
        L = V[Z],
        $ = L + H[Et],
        ot = L - H[yt],
        S = w ? -I[M] / 2 : 0,
        U = W === ia ? F[M] : I[M],
        K = W === ia ? -I[M] : -F[M],
        Q = c.elements.arrow,
        J = w && Q ? lo(Q) : { width: 0, height: 0 },
        it = c.modifiersData["arrow#persistent"]
          ? c.modifiersData["arrow#persistent"].padding
          : Mp(),
        lt = it[Et],
        Yt = it[yt],
        gt = yu(0, F[M], J[M]),
        Pt = G
          ? F[M] / 2 - S - gt - lt - vt.mainAxis
          : U - gt - lt - vt.mainAxis,
        ke = G
          ? -F[M] / 2 + S + gt + Yt + vt.mainAxis
          : K + gt + Yt + vt.mainAxis,
        qe = c.elements.arrow && Ru(c.elements.arrow),
        gn = qe ? (Z === "y" ? qe.clientTop || 0 : qe.clientLeft || 0) : 0,
        Ye = (rt = nt?.[Z]) != null ? rt : 0,
        Le = L + Pt - Ye - gn,
        zt = L + ke - Ye,
        $n = yu(w ? ki($, Le) : $, L, w ? vl(ot, zt) : ot);
      (V[Z] = $n), (et[Z] = $n - L);
    }
    if (y) {
      var Jt,
        ac = Z === "x" ? se : de,
        Mu = Z === "x" ? ze : _e,
        Ge = V[Y],
        We = Y === "y" ? "height" : "width",
        Nu = Ge + H[ac],
        da = Ge - H[Mu],
        va = [se, de].indexOf(k) !== -1,
        Cu = (Jt = nt?.[Y]) != null ? Jt : 0,
        bn = va ? Nu : Ge - F[We] - I[We] - Cu + vt.altAxis,
        It = va ? Ge + F[We] + I[We] - Cu - vt.altAxis : da,
        Ue = w && va ? z1(bn, Ge, It) : yu(w ? bn : Nu, Ge, w ? It : da);
      (V[Y] = Ue), (et[Y] = Ue - Ge);
    }
    c.modifiersData[f] = et;
  }
}
const fb = {
  name: "preventOverflow",
  enabled: !0,
  phase: "main",
  fn: cb,
  requiresIfExists: ["offset"],
};
function rb(u) {
  return { scrollLeft: u.scrollLeft, scrollTop: u.scrollTop };
}
function ob(u) {
  return u === Ee(u) || !Je(u) ? uo(u) : rb(u);
}
function sb(u) {
  var c = u.getBoundingClientRect(),
    r = ca(c.width) / u.offsetWidth || 1,
    f = ca(c.height) / u.offsetHeight || 1;
  return r !== 1 || f !== 1;
}
function db(u, c, r) {
  r === void 0 && (r = !1);
  var f = Je(c),
    s = Je(c) && sb(c),
    d = Kn(c),
    m = fa(u, s, r),
    y = { scrollLeft: 0, scrollTop: 0 },
    p = { x: 0, y: 0 };
  return (
    (f || (!f && !r)) &&
      ((Vn(c) !== "body" || co(d)) && (y = ob(c)),
      Je(c)
        ? ((p = fa(c, !0)), (p.x += c.clientLeft), (p.y += c.clientTop))
        : d && (p.x = io(d))),
    {
      x: m.left + y.scrollLeft - p.x,
      y: m.top + y.scrollTop - p.y,
      width: m.width,
      height: m.height,
    }
  );
}
function vb(u) {
  var c = new Map(),
    r = new Set(),
    f = [];
  u.forEach(function (d) {
    c.set(d.name, d);
  });
  function s(d) {
    r.add(d.name);
    var m = [].concat(d.requires || [], d.requiresIfExists || []);
    m.forEach(function (y) {
      if (!r.has(y)) {
        var p = c.get(y);
        p && s(p);
      }
    }),
      f.push(d);
  }
  return (
    u.forEach(function (d) {
      r.has(d.name) || s(d);
    }),
    f
  );
}
function hb(u) {
  var c = vb(u);
  return M1.reduce(function (r, f) {
    return r.concat(
      c.filter(function (s) {
        return s.phase === f;
      })
    );
  }, []);
}
function pb(u) {
  var c;
  return function () {
    return (
      c ||
        (c = new Promise(function (r) {
          Promise.resolve().then(function () {
            (c = void 0), r(u());
          });
        })),
      c
    );
  };
}
function mb(u) {
  var c = u.reduce(function (r, f) {
    var s = r[f.name];
    return (
      (r[f.name] = s
        ? Object.assign({}, s, f, {
            options: Object.assign({}, s.options, f.options),
            data: Object.assign({}, s.data, f.data),
          })
        : f),
      r
    );
  }, {});
  return Object.keys(c).map(function (r) {
    return c[r];
  });
}
var wh = { placement: "bottom", modifiers: [], strategy: "absolute" };
function Hh() {
  for (var u = arguments.length, c = new Array(u), r = 0; r < u; r++)
    c[r] = arguments[r];
  return !c.some(function (f) {
    return !(f && typeof f.getBoundingClientRect == "function");
  });
}
function yb(u) {
  u === void 0 && (u = {});
  var c = u,
    r = c.defaultModifiers,
    f = r === void 0 ? [] : r,
    s = c.defaultOptions,
    d = s === void 0 ? wh : s;
  return function (y, p, h) {
    h === void 0 && (h = d);
    var b = {
        placement: "bottom",
        orderedModifiers: [],
        options: Object.assign({}, wh, d),
        modifiersData: {},
        elements: { reference: y, popper: p },
        attributes: {},
        styles: {},
      },
      R = [],
      C = !1,
      w = {
        state: b,
        setOptions: function (k) {
          var W = typeof k == "function" ? k(b.options) : k;
          X(),
            (b.options = Object.assign({}, d, b.options, W)),
            (b.scrollParents = {
              reference: pl(y)
                ? gu(y)
                : y.contextElement
                ? gu(y.contextElement)
                : [],
              popper: gu(p),
            });
          var G = hb(mb([].concat(f, b.options.modifiers)));
          return (
            (b.orderedModifiers = G.filter(function (Z) {
              return Z.enabled;
            })),
            B(),
            w.update()
          );
        },
        forceUpdate: function () {
          if (!C) {
            var k = b.elements,
              W = k.reference,
              G = k.popper;
            if (Hh(W, G)) {
              (b.rects = {
                reference: db(W, Ru(G), b.options.strategy === "fixed"),
                popper: lo(G),
              }),
                (b.reset = !1),
                (b.placement = b.options.placement),
                b.orderedModifiers.forEach(function (vt) {
                  return (b.modifiersData[vt.name] = Object.assign(
                    {},
                    vt.data
                  ));
                });
              for (var Z = 0; Z < b.orderedModifiers.length; Z++) {
                if (b.reset === !0) {
                  (b.reset = !1), (Z = -1);
                  continue;
                }
                var Y = b.orderedModifiers[Z],
                  V = Y.fn,
                  F = Y.options,
                  I = F === void 0 ? {} : F,
                  ft = Y.name;
                typeof V == "function" &&
                  (b = V({ state: b, options: I, name: ft, instance: w }) || b);
              }
            }
          }
        },
        update: pb(function () {
          return new Promise(function (H) {
            w.forceUpdate(), H(b);
          });
        }),
        destroy: function () {
          X(), (C = !0);
        },
      };
    if (!Hh(y, p)) return w;
    w.setOptions(h).then(function (H) {
      !C && h.onFirstUpdate && h.onFirstUpdate(H);
    });
    function B() {
      b.orderedModifiers.forEach(function (H) {
        var k = H.name,
          W = H.options,
          G = W === void 0 ? {} : W,
          Z = H.effect;
        if (typeof Z == "function") {
          var Y = Z({ state: b, name: k, instance: w, options: G }),
            V = function () {};
          R.push(Y || V);
        }
      });
    }
    function X() {
      R.forEach(function (H) {
        return H();
      }),
        (R = []);
    }
    return w;
  };
}
const gb = yb({ defaultModifiers: [tb, ub, Y1, G1, lb, P1, fb, w1] }),
  bb = ["enabled", "placement", "strategy", "modifiers"];
function Sb(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
const Eb = {
    name: "applyStyles",
    enabled: !1,
    phase: "afterWrite",
    fn: () => {},
  },
  Tb = {
    name: "ariaDescribedBy",
    enabled: !0,
    phase: "afterWrite",
    effect:
      ({ state: u }) =>
      () => {
        const { reference: c, popper: r } = u.elements;
        if ("removeAttribute" in c) {
          const f = (c.getAttribute("aria-describedby") || "")
            .split(",")
            .filter((s) => s.trim() !== r.id);
          f.length
            ? c.setAttribute("aria-describedby", f.join(","))
            : c.removeAttribute("aria-describedby");
        }
      },
    fn: ({ state: u }) => {
      var c;
      const { popper: r, reference: f } = u.elements,
        s = (c = r.getAttribute("role")) == null ? void 0 : c.toLowerCase();
      if (r.id && s === "tooltip" && "setAttribute" in f) {
        const d = f.getAttribute("aria-describedby");
        if (d && d.split(",").indexOf(r.id) !== -1) return;
        f.setAttribute("aria-describedby", d ? `${d},${r.id}` : r.id);
      }
    },
  },
  xb = [];
function Ob(u, c, r = {}) {
  let {
      enabled: f = !0,
      placement: s = "bottom",
      strategy: d = "absolute",
      modifiers: m = xb,
    } = r,
    y = Sb(r, bb);
  const p = T.useRef(m),
    h = T.useRef(),
    b = T.useCallback(() => {
      var H;
      (H = h.current) == null || H.update();
    }, []),
    R = T.useCallback(() => {
      var H;
      (H = h.current) == null || H.forceUpdate();
    }, []),
    [C, w] = m1(
      T.useState({
        placement: s,
        update: b,
        forceUpdate: R,
        attributes: {},
        styles: { popper: {}, arrow: {} },
      })
    ),
    B = T.useMemo(
      () => ({
        name: "updateStateModifier",
        enabled: !0,
        phase: "write",
        requires: ["computeStyles"],
        fn: ({ state: H }) => {
          const k = {},
            W = {};
          Object.keys(H.elements).forEach((G) => {
            (k[G] = H.styles[G]), (W[G] = H.attributes[G]);
          }),
            w({
              state: H,
              styles: k,
              attributes: W,
              update: b,
              forceUpdate: R,
              placement: H.placement,
            });
        },
      }),
      [b, R, w]
    ),
    X = T.useMemo(() => (mu(p.current, m) || (p.current = m), p.current), [m]);
  return (
    T.useEffect(() => {
      !h.current ||
        !f ||
        h.current.setOptions({
          placement: s,
          strategy: d,
          modifiers: [...X, B, Eb],
        });
    }, [d, s, B, f, X]),
    T.useEffect(() => {
      if (!(!f || u == null || c == null))
        return (
          (h.current = gb(
            u,
            c,
            Object.assign({}, y, {
              placement: s,
              strategy: d,
              modifiers: [...X, Tb, B],
            })
          )),
          () => {
            h.current != null &&
              (h.current.destroy(),
              (h.current = void 0),
              w((H) =>
                Object.assign({}, H, { attributes: {}, styles: { popper: {} } })
              ));
          }
        );
    }, [f, u, c]),
    C
  );
}
var jr, Bh;
function Ab() {
  if (Bh) return jr;
  Bh = 1;
  var u = function () {};
  return (jr = u), jr;
}
var Rb = Ab();
const Db = xu(Rb),
  qh = () => {};
function Mb(u) {
  return u.button === 0;
}
function Nb(u) {
  return !!(u.metaKey || u.altKey || u.ctrlKey || u.shiftKey);
}
const wr = (u) => u && ("current" in u ? u.current : u),
  Yh = { click: "mousedown", mouseup: "mousedown", pointerup: "pointerdown" };
function Cb(u, c = qh, { disabled: r, clickTrigger: f = "click" } = {}) {
  const s = T.useRef(!1),
    d = T.useRef(!1),
    m = T.useCallback(
      (h) => {
        const b = wr(u);
        Db(
          !!b,
          "ClickOutside captured a close event but does not have a ref to compare it to. useClickOutside(), should be passed a ref that resolves to a DOM node"
        ),
          (s.current = !b || Nb(h) || !Mb(h) || !!Ji(b, h.target) || d.current),
          (d.current = !1);
      },
      [u]
    ),
    y = le((h) => {
      const b = wr(u);
      b && Ji(b, h.target) ? (d.current = !0) : (d.current = !1);
    }),
    p = le((h) => {
      s.current || c(h);
    });
  T.useEffect(() => {
    var h, b;
    if (r || u == null) return;
    const R = Pi(wr(u)),
      C = R.defaultView || window;
    let w =
        (h = C.event) != null ? h : (b = C.parent) == null ? void 0 : b.event,
      B = null;
    Yh[f] && (B = Zn(R, Yh[f], y, !0));
    const X = Zn(R, f, m, !0),
      H = Zn(R, f, (W) => {
        if (W === w) {
          w = void 0;
          return;
        }
        p(W);
      });
    let k = [];
    return (
      "ontouchstart" in R.documentElement &&
        (k = [].slice.call(R.body.children).map((W) => Zn(W, "mousemove", qh))),
      () => {
        B?.(), X(), H(), k.forEach((W) => W());
      }
    );
  }, [u, r, f, m, y, p]);
}
function zb(u) {
  const c = {};
  return Array.isArray(u)
    ? (u?.forEach((r) => {
        c[r.name] = r;
      }),
      c)
    : u || c;
}
function _b(u = {}) {
  return Array.isArray(u)
    ? u
    : Object.keys(u).map((c) => ((u[c].name = c), u[c]));
}
function Ub({
  enabled: u,
  enableEvents: c,
  placement: r,
  flip: f,
  offset: s,
  fixed: d,
  containerPadding: m,
  arrowElement: y,
  popperConfig: p = {},
}) {
  var h, b, R, C, w;
  const B = zb(p.modifiers);
  return Object.assign({}, p, {
    placement: r,
    enabled: u,
    strategy: d ? "fixed" : p.strategy,
    modifiers: _b(
      Object.assign({}, B, {
        eventListeners: {
          enabled: c,
          options: (h = B.eventListeners) == null ? void 0 : h.options,
        },
        preventOverflow: Object.assign({}, B.preventOverflow, {
          options: m
            ? Object.assign(
                { padding: m },
                (b = B.preventOverflow) == null ? void 0 : b.options
              )
            : (R = B.preventOverflow) == null
            ? void 0
            : R.options,
        }),
        offset: {
          options: Object.assign(
            { offset: s },
            (C = B.offset) == null ? void 0 : C.options
          ),
        },
        arrow: Object.assign({}, B.arrow, {
          enabled: !!y,
          options: Object.assign(
            {},
            (w = B.arrow) == null ? void 0 : w.options,
            { element: y }
          ),
        }),
        flip: Object.assign({ enabled: !!f }, B.flip),
      })
    ),
  });
}
const jb = ["children", "usePopper"];
function wb(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
const Hb = () => {};
function Up(u = {}) {
  const c = T.useContext(nc),
    [r, f] = eg(),
    s = T.useRef(!1),
    {
      flip: d,
      offset: m,
      rootCloseEvent: y,
      fixed: p = !1,
      placement: h,
      popperConfig: b = {},
      enableEventListeners: R = !0,
      usePopper: C = !!c,
    } = u,
    w = c?.show == null ? !!u.show : c.show;
  w && !s.current && (s.current = !0);
  const B = (V) => {
      c?.toggle(!1, V);
    },
    { placement: X, setMenu: H, menuElement: k, toggleElement: W } = c || {},
    G = Ob(
      W,
      k,
      Ub({
        placement: h || X || "bottom-start",
        enabled: C,
        enableEvents: R ?? w,
        offset: m,
        flip: d,
        fixed: p,
        arrowElement: r,
        popperConfig: b,
      })
    ),
    Z = Object.assign(
      { ref: H || Hb, "aria-labelledby": W?.id },
      G.attributes.popper,
      { style: G.styles.popper }
    ),
    Y = {
      show: w,
      placement: X,
      hasShown: s.current,
      toggle: c?.toggle,
      popper: C ? G : null,
      arrowProps: C
        ? Object.assign({ ref: f }, G.attributes.arrow, {
            style: G.styles.arrow,
          })
        : {},
    };
  return Cb(k, B, { clickTrigger: y, disabled: !w }), [Z, Y];
}
function jp(u) {
  let { children: c, usePopper: r = !0 } = u,
    f = wb(u, jb);
  const [s, d] = Up(Object.assign({}, f, { usePopper: r }));
  return q.jsx(q.Fragment, { children: c(s, d) });
}
jp.displayName = "DropdownMenu";
const wp = { prefix: String(Math.round(Math.random() * 1e10)), current: 0 },
  Hp = ae.createContext(wp),
  Bb = ae.createContext(!1);
let Hr = new WeakMap();
function qb(u = !1) {
  let c = T.useContext(Hp),
    r = T.useRef(null);
  if (r.current === null && !u) {
    var f, s;
    let d =
      (s = ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED) === null ||
      s === void 0 ||
      (f = s.ReactCurrentOwner) === null ||
      f === void 0
        ? void 0
        : f.current;
    if (d) {
      let m = Hr.get(d);
      m == null
        ? Hr.set(d, { id: c.current, state: d.memoizedState })
        : d.memoizedState !== m.state && ((c.current = m.id), Hr.delete(d));
    }
    r.current = ++c.current;
  }
  return r.current;
}
function Yb(u) {
  let c = T.useContext(Hp),
    r = qb(!!u),
    f = `react-aria${c.prefix}`;
  return u || `${f}-${r}`;
}
function Lb(u) {
  let c = ae.useId(),
    [r] = T.useState(Vb()),
    f = r ? "react-aria" : `react-aria${wp.prefix}`;
  return u || `${f}-${c}`;
}
const Gb = typeof ae.useId == "function" ? Lb : Yb;
function Xb() {
  return !1;
}
function Qb() {
  return !0;
}
function Zb(u) {
  return () => {};
}
function Vb() {
  return typeof ae.useSyncExternalStore == "function"
    ? ae.useSyncExternalStore(Zb, Xb, Qb)
    : T.useContext(Bb);
}
const Bp = (u) => {
    var c;
    return (
      ((c = u.getAttribute("role")) == null ? void 0 : c.toLowerCase()) ===
      "menu"
    );
  },
  Lh = () => {};
function qp() {
  const u = Gb(),
    {
      show: c = !1,
      toggle: r = Lh,
      setToggle: f,
      menuElement: s,
    } = T.useContext(nc) || {},
    d = T.useCallback(
      (y) => {
        r(!c, y);
      },
      [c, r]
    ),
    m = { id: u, ref: f || Lh, onClick: d, "aria-expanded": !!c };
  return s && Bp(s) && (m["aria-haspopup"] = !0), [m, { show: c, toggle: r }];
}
function Yp({ children: u }) {
  const [c, r] = qp();
  return q.jsx(q.Fragment, { children: u(c, r) });
}
Yp.displayName = "DropdownToggle";
const Kb = ["eventKey", "disabled", "onClick", "active", "as"];
function $b(u, c) {
  if (u == null) return {};
  var r = {};
  for (var f in u)
    if ({}.hasOwnProperty.call(u, f)) {
      if (c.indexOf(f) >= 0) continue;
      r[f] = u[f];
    }
  return r;
}
function Lp({ key: u, href: c, active: r, disabled: f, onClick: s }) {
  const d = T.useContext(hl),
    m = T.useContext(Fi),
    { activeKey: y } = m || {},
    p = bu(u, c),
    h = r == null && u != null ? bu(y) === p : r;
  return [
    {
      onClick: le((R) => {
        f || (s?.(R), d && !R.isPropagationStopped() && d(p, R));
      }),
      "aria-disabled": f || void 0,
      "aria-selected": h,
      [oa("dropdown-item")]: "",
    },
    { isActive: h },
  ];
}
const Gp = T.forwardRef((u, c) => {
  let { eventKey: r, disabled: f, onClick: s, active: d, as: m = Jr } = u,
    y = $b(u, Kb);
  const [p] = Lp({ key: r, href: y.href, disabled: f, onClick: s, active: d });
  return q.jsx(m, Object.assign({}, y, { ref: c }, p));
});
Gp.displayName = "DropdownItem";
function Gh() {
  const u = Kh(),
    c = T.useRef(null),
    r = T.useCallback(
      (f) => {
        (c.current = f), u();
      },
      [u]
    );
  return [c, r];
}
function Du({
  defaultShow: u,
  show: c,
  onSelect: r,
  onToggle: f,
  itemSelector: s = `* [${oa("dropdown-item")}]`,
  focusFirstItemOnShow: d,
  placement: m = "bottom-start",
  children: y,
}) {
  const p = ec(),
    [h, b] = p1(c, u, f),
    [R, C] = Gh(),
    w = R.current,
    [B, X] = Gh(),
    H = B.current,
    k = tp(h),
    W = T.useRef(null),
    G = T.useRef(!1),
    Z = T.useContext(hl),
    Y = T.useCallback(
      (nt, et, rt = et?.type) => {
        b(nt, { originalEvent: et, source: rt });
      },
      [b]
    ),
    V = le((nt, et) => {
      r?.(nt, et),
        Y(!1, et, "select"),
        et.isPropagationStopped() || Z?.(nt, et);
    }),
    F = T.useMemo(
      () => ({
        toggle: Y,
        placement: m,
        show: h,
        menuElement: w,
        toggleElement: H,
        setMenu: C,
        setToggle: X,
      }),
      [Y, m, h, w, H, C, X]
    );
  w && k && !h && (G.current = w.contains(w.ownerDocument.activeElement));
  const I = le(() => {
      H && H.focus && H.focus();
    }),
    ft = le(() => {
      const nt = W.current;
      let et = d;
      if (
        (et == null && (et = R.current && Bp(R.current) ? "keyboard" : !1),
        et === !1 || (et === "keyboard" && !/^key.+$/.test(nt)))
      )
        return;
      const rt = vn(R.current, s)[0];
      rt && rt.focus && rt.focus();
    });
  T.useEffect(() => {
    h ? ft() : G.current && ((G.current = !1), I());
  }, [h, G, I, ft]),
    T.useEffect(() => {
      W.current = null;
    });
  const vt = (nt, et) => {
    if (!R.current) return null;
    const rt = vn(R.current, s);
    let Et = rt.indexOf(nt) + et;
    return (Et = Math.max(0, Math.min(Et, rt.length))), rt[Et];
  };
  return (
    ng(
      T.useCallback(() => p.document, [p]),
      "keydown",
      (nt) => {
        var et, rt;
        const { key: Et } = nt,
          yt = nt.target,
          M = (et = R.current) == null ? void 0 : et.contains(yt),
          L = (rt = B.current) == null ? void 0 : rt.contains(yt);
        if (
          (/input|textarea/i.test(yt.tagName) &&
            (Et === " " ||
              (Et !== "Escape" && M) ||
              (Et === "Escape" && yt.type === "search"))) ||
          (!M && !L) ||
          (Et === "Tab" && (!R.current || !h))
        )
          return;
        W.current = nt.type;
        const ot = { originalEvent: nt, source: nt.type };
        switch (Et) {
          case "ArrowUp": {
            const S = vt(yt, -1);
            S && S.focus && S.focus(), nt.preventDefault();
            return;
          }
          case "ArrowDown":
            if ((nt.preventDefault(), !h)) b(!0, ot);
            else {
              const S = vt(yt, 1);
              S && S.focus && S.focus();
            }
            return;
          case "Tab":
            ap(
              yt.ownerDocument,
              "keyup",
              (S) => {
                var U;
                ((S.key === "Tab" && !S.target) ||
                  !((U = R.current) != null && U.contains(S.target))) &&
                  b(!1, ot);
              },
              { once: !0 }
            );
            break;
          case "Escape":
            Et === "Escape" && (nt.preventDefault(), nt.stopPropagation()),
              b(!1, ot);
            break;
        }
      }
    ),
    q.jsx(hl.Provider, {
      value: V,
      children: q.jsx(nc.Provider, { value: F, children: y }),
    })
  );
}
Du.displayName = "Dropdown";
Du.Menu = jp;
Du.Toggle = Yp;
Du.Item = Gp;
const fo = T.createContext({});
fo.displayName = "DropdownContext";
const Xp = T.forwardRef(
  (
    { className: u, bsPrefix: c, as: r = "hr", role: f = "separator", ...s },
    d
  ) => (
    (c = jt(c, "dropdown-divider")),
    q.jsx(r, { ref: d, className: Nt(u, c), role: f, ...s })
  )
);
Xp.displayName = "DropdownDivider";
const Qp = T.forwardRef(
  (
    { className: u, bsPrefix: c, as: r = "div", role: f = "heading", ...s },
    d
  ) => (
    (c = jt(c, "dropdown-header")),
    q.jsx(r, { ref: d, className: Nt(u, c), role: f, ...s })
  )
);
Qp.displayName = "DropdownHeader";
const Zp = T.forwardRef(
  (
    {
      bsPrefix: u,
      className: c,
      eventKey: r,
      disabled: f = !1,
      onClick: s,
      active: d,
      as: m = kr,
      ...y
    },
    p
  ) => {
    const h = jt(u, "dropdown-item"),
      [b, R] = Lp({ key: r, href: y.href, disabled: f, onClick: s, active: d });
    return q.jsx(m, {
      ...y,
      ...b,
      ref: p,
      className: Nt(c, h, R.isActive && "active", f && "disabled"),
    });
  }
);
Zp.displayName = "DropdownItem";
const Vp = T.forwardRef(
  ({ className: u, bsPrefix: c, as: r = "span", ...f }, s) => (
    (c = jt(c, "dropdown-item-text")),
    q.jsx(r, { ref: s, className: Nt(u, c), ...f })
  )
);
Vp.displayName = "DropdownItemText";
const ro = T.createContext(null);
ro.displayName = "InputGroupContext";
function Kp(u, c) {
  return u;
}
function $p(u, c, r) {
  const f = r ? "top-end" : "top-start",
    s = r ? "top-start" : "top-end",
    d = r ? "bottom-end" : "bottom-start",
    m = r ? "bottom-start" : "bottom-end",
    y = r ? "right-start" : "left-start",
    p = r ? "right-end" : "left-end",
    h = r ? "left-start" : "right-start",
    b = r ? "left-end" : "right-end";
  let R = u ? m : d;
  return (
    c === "up"
      ? (R = u ? s : f)
      : c === "end"
      ? (R = u ? b : h)
      : c === "start"
      ? (R = u ? p : y)
      : c === "down-centered"
      ? (R = "bottom")
      : c === "up-centered" && (R = "top"),
    R
  );
}
const Jp = T.forwardRef(
  (
    {
      bsPrefix: u,
      className: c,
      align: r,
      rootCloseEvent: f,
      flip: s = !0,
      show: d,
      renderOnMount: m,
      as: y = "div",
      popperConfig: p,
      variant: h,
      ...b
    },
    R
  ) => {
    let C = !1;
    const w = T.useContext(ml),
      B = jt(u, "dropdown-menu"),
      { align: X, drop: H, isRTL: k } = T.useContext(fo);
    r = r || X;
    const W = T.useContext(ro),
      G = [];
    if (r)
      if (typeof r == "object") {
        const nt = Object.keys(r);
        if (nt.length) {
          const et = nt[0],
            rt = r[et];
          (C = rt === "start"), G.push(`${B}-${et}-${rt}`);
        }
      } else r === "end" && (C = !0);
    const Z = $p(C, H, k),
      [Y, { hasShown: V, popper: F, show: I, toggle: ft }] = Up({
        flip: s,
        rootCloseEvent: f,
        show: d,
        usePopper: !w && G.length === 0,
        offset: [0, 2],
        popperConfig: p,
        placement: Z,
      });
    if (
      ((Y.ref = Pr(Kp(R), Y.ref)),
      rp(() => {
        I && F?.update();
      }, [I]),
      !V && !m && !W)
    )
      return null;
    typeof y != "string" &&
      ((Y.show = I), (Y.close = () => ft?.(!1)), (Y.align = r));
    let vt = b.style;
    return (
      F != null &&
        F.placement &&
        ((vt = { ...b.style, ...Y.style }), (b["x-placement"] = F.placement)),
      q.jsx(y, {
        ...b,
        ...Y,
        style: vt,
        ...((G.length || w) && { "data-bs-popper": "static" }),
        className: Nt(
          c,
          B,
          I && "show",
          C && `${B}-end`,
          h && `${B}-${h}`,
          ...G
        ),
      })
    );
  }
);
Jp.displayName = "DropdownMenu";
const kp = T.forwardRef(
  (
    {
      as: u,
      bsPrefix: c,
      variant: r = "primary",
      size: f,
      active: s = !1,
      disabled: d = !1,
      className: m,
      ...y
    },
    p
  ) => {
    const h = jt(c, "btn"),
      [b, { tagName: R }] = $r({ tagName: u, disabled: d, ...y }),
      C = R;
    return q.jsx(C, {
      ...b,
      ...y,
      ref: p,
      disabled: d,
      className: Nt(
        m,
        h,
        s && "active",
        r && `${h}-${r}`,
        f && `${h}-${f}`,
        y.href && d && "disabled"
      ),
    });
  }
);
kp.displayName = "Button";
const Wp = T.forwardRef(
  (
    { bsPrefix: u, split: c, className: r, childBsPrefix: f, as: s = kp, ...d },
    m
  ) => {
    const y = jt(u, "dropdown-toggle"),
      p = T.useContext(nc);
    f !== void 0 && (d.bsPrefix = f);
    const [h] = qp();
    return (
      (h.ref = Pr(h.ref, Kp(m))),
      q.jsx(s, {
        className: Nt(r, y, c && `${y}-split`, p?.show && "show"),
        ...h,
        ...d,
      })
    );
  }
);
Wp.displayName = "DropdownToggle";
const Fp = T.forwardRef((u, c) => {
  const {
      bsPrefix: r,
      drop: f = "down",
      show: s,
      className: d,
      align: m = "start",
      onSelect: y,
      onToggle: p,
      focusFirstItemOnShow: h,
      as: b = "div",
      navbar: R,
      autoClose: C = !0,
      ...w
    } = Kr(u, { show: "onToggle" }),
    B = T.useContext(ro),
    X = jt(r, "dropdown"),
    H = H0(),
    k = (F) =>
      C === !1
        ? F === "click"
        : C === "inside"
        ? F !== "rootClose"
        : C === "outside"
        ? F !== "select"
        : !0,
    W = Ou((F, I) => {
      var ft;
      (!((ft = I.originalEvent) == null || (ft = ft.target) == null) &&
        ft.classList.contains("dropdown-toggle") &&
        I.source === "mousedown") ||
        (I.originalEvent.currentTarget === document &&
          (I.source !== "keydown" || I.originalEvent.key === "Escape") &&
          (I.source = "rootClose"),
        k(I.source) && p?.(F, I));
    }),
    Z = $p(m === "end", f, H),
    Y = T.useMemo(() => ({ align: m, drop: f, isRTL: H }), [m, f, H]),
    V = {
      down: X,
      "down-centered": `${X}-center`,
      up: "dropup",
      "up-centered": "dropup-center dropup",
      end: "dropend",
      start: "dropstart",
    };
  return q.jsx(fo.Provider, {
    value: Y,
    children: q.jsx(Du, {
      placement: Z,
      show: s,
      onSelect: y,
      onToggle: W,
      focusFirstItemOnShow: h,
      itemSelector: `.${X}-item:not(.disabled):not(:disabled)`,
      children: B
        ? w.children
        : q.jsx(b, { ...w, ref: c, className: Nt(d, s && "show", V[f]) }),
    }),
  });
});
Fp.displayName = "Dropdown";
const dl = Object.assign(Fp, {
    Toggle: Wp,
    Menu: Jp,
    Item: Zp,
    ItemText: Vp,
    Divider: Xp,
    Header: Qp,
  }),
  Pp = T.forwardRef(
    (
      {
        id: u,
        title: c,
        children: r,
        bsPrefix: f,
        className: s,
        rootCloseEvent: d,
        menuRole: m,
        disabled: y,
        active: p,
        renderMenuOnMount: h,
        menuVariant: b,
        ...R
      },
      C
    ) => {
      const w = jt(void 0, "nav-item");
      return q.jsxs(dl, {
        ref: C,
        ...R,
        className: Nt(s, w),
        children: [
          q.jsx(dl.Toggle, {
            id: u,
            eventKey: null,
            active: p,
            disabled: y,
            childBsPrefix: f,
            as: Wr,
            children: c,
          }),
          q.jsx(dl.Menu, {
            role: m,
            renderOnMount: h,
            rootCloseEvent: d,
            variant: b,
            children: r,
          }),
        ],
      });
    }
  );
Pp.displayName = "NavDropdown";
const aa = Object.assign(Pp, {
  Item: dl.Item,
  ItemText: dl.ItemText,
  Divider: dl.Divider,
  Header: dl.Header,
});
console.log(hu);
const Jb = () =>
  q.jsx(Vi, {
    expand: "lg",
    className: ` ${hu.dmeo}`,
    children: q.jsxs(Zh, {
      children: [
        q.jsx(Vi.Brand, {
          href: "#home",
          className: hu.navbarbrand,
          children: "React-Bootstrap",
        }),
        q.jsx(Vi.Toggle, { "aria-controls": "basic-navbar-nav" }),
        q.jsx(Vi.Collapse, {
          id: "basic-navbar-nav",
          children: q.jsxs(Or, {
            className: `ms-auto ${hu.navlink}`,
            children: [
              q.jsx(Or.Link, {
                href: "#home",
                className: hu.navlink,
                children: "Home",
              }),
              q.jsx(Or.Link, { href: "#link", children: "Link" }),
              q.jsxs(aa, {
                title: "Dropdown",
                id: "basic-nav-dropdown",
                children: [
                  q.jsx(aa.Item, { href: "#action/3.1", children: "Action" }),
                  q.jsx(aa.Item, {
                    href: "#action/3.2",
                    children: "Another action",
                  }),
                  q.jsx(aa.Item, {
                    href: "#action/3.3",
                    children: "Something",
                  }),
                  q.jsx(aa.Divider, {}),
                  q.jsx(aa.Item, {
                    href: "#action/3.4",
                    children: "Separated link",
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    }),
  });
function kb() {
  return q.jsxs(q.Fragment, { children: [q.jsx(Jb, {}), q.jsx(D0, {})] });
}
x0.createRoot(document.getElementById("root")).render(
  q.jsx(T.StrictMode, { children: q.jsx(kb, {}) })
);

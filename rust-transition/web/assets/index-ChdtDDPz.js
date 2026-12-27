const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ui-CyUfM8WT.js","./ui-J-tJ2CZk.css"])))=>i.map(i=>d[i]);
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
function getDefaultExportFromCjs(x2) {
  return x2 && x2.__esModule && Object.prototype.hasOwnProperty.call(x2, "default") ? x2["default"] : x2;
}
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production_min = {};
var react = { exports: {} };
var react_production_min = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l$1 = Symbol.for("react.element"), n$1 = Symbol.for("react.portal"), p$2 = Symbol.for("react.fragment"), q$1 = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t = Symbol.for("react.provider"), u = Symbol.for("react.context"), v$1 = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z$1 = Symbol.iterator;
function A$1(a) {
  if (null === a || "object" !== typeof a) return null;
  a = z$1 && a[z$1] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var B$1 = { isMounted: function() {
  return false;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, C$1 = Object.assign, D$1 = {};
function E$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
E$1.prototype.isReactComponent = {};
E$1.prototype.setState = function(a, b) {
  if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, a, b, "setState");
};
E$1.prototype.forceUpdate = function(a) {
  this.updater.enqueueForceUpdate(this, a, "forceUpdate");
};
function F() {
}
F.prototype = E$1.prototype;
function G$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
var H$1 = G$1.prototype = new F();
H$1.constructor = G$1;
C$1(H$1, E$1.prototype);
H$1.isPureReactComponent = true;
var I$1 = Array.isArray, J = Object.prototype.hasOwnProperty, K$1 = { current: null }, L$1 = { key: true, ref: true, __self: true, __source: true };
function M$1(a, b, e) {
  var d, c = {}, k2 = null, h = null;
  if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L$1.hasOwnProperty(d) && (c[d] = b[d]);
  var g = arguments.length - 2;
  if (1 === g) c.children = e;
  else if (1 < g) {
    for (var f2 = Array(g), m2 = 0; m2 < g; m2++) f2[m2] = arguments[m2 + 2];
    c.children = f2;
  }
  if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
  return { $$typeof: l$1, type: a, key: k2, ref: h, props: c, _owner: K$1.current };
}
function N$1(a, b) {
  return { $$typeof: l$1, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
}
function O$1(a) {
  return "object" === typeof a && null !== a && a.$$typeof === l$1;
}
function escape$1(a) {
  var b = { "=": "=0", ":": "=2" };
  return "$" + a.replace(/[=:]/g, function(a2) {
    return b[a2];
  });
}
var P$1 = /\/+/g;
function Q$1(a, b) {
  return "object" === typeof a && null !== a && null != a.key ? escape$1("" + a.key) : b.toString(36);
}
function R$1(a, b, e, d, c) {
  var k2 = typeof a;
  if ("undefined" === k2 || "boolean" === k2) a = null;
  var h = false;
  if (null === a) h = true;
  else switch (k2) {
    case "string":
    case "number":
      h = true;
      break;
    case "object":
      switch (a.$$typeof) {
        case l$1:
        case n$1:
          h = true;
      }
  }
  if (h) return h = a, c = c(h), a = "" === d ? "." + Q$1(h, 0) : d, I$1(c) ? (e = "", null != a && (e = a.replace(P$1, "$&/") + "/"), R$1(c, b, e, "", function(a2) {
    return a2;
  })) : null != c && (O$1(c) && (c = N$1(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P$1, "$&/") + "/") + a)), b.push(c)), 1;
  h = 0;
  d = "" === d ? "." : d + ":";
  if (I$1(a)) for (var g = 0; g < a.length; g++) {
    k2 = a[g];
    var f2 = d + Q$1(k2, g);
    h += R$1(k2, b, e, f2, c);
  }
  else if (f2 = A$1(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f2 = d + Q$1(k2, g++), h += R$1(k2, b, e, f2, c);
  else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
  return h;
}
function S$1(a, b, e) {
  if (null == a) return a;
  var d = [], c = 0;
  R$1(a, d, "", "", function(a2) {
    return b.call(e, a2, c++);
  });
  return d;
}
function T$1(a) {
  if (-1 === a._status) {
    var b = a._result;
    b = b();
    b.then(function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
    }, function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
    });
    -1 === a._status && (a._status = 0, a._result = b);
  }
  if (1 === a._status) return a._result.default;
  throw a._result;
}
var U$1 = { current: null }, V$1 = { transition: null }, W$1 = { ReactCurrentDispatcher: U$1, ReactCurrentBatchConfig: V$1, ReactCurrentOwner: K$1 };
function X$1() {
  throw Error("act(...) is not supported in production builds of React.");
}
react_production_min.Children = { map: S$1, forEach: function(a, b, e) {
  S$1(a, function() {
    b.apply(this, arguments);
  }, e);
}, count: function(a) {
  var b = 0;
  S$1(a, function() {
    b++;
  });
  return b;
}, toArray: function(a) {
  return S$1(a, function(a2) {
    return a2;
  }) || [];
}, only: function(a) {
  if (!O$1(a)) throw Error("React.Children.only expected to receive a single React element child.");
  return a;
} };
react_production_min.Component = E$1;
react_production_min.Fragment = p$2;
react_production_min.Profiler = r;
react_production_min.PureComponent = G$1;
react_production_min.StrictMode = q$1;
react_production_min.Suspense = w;
react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W$1;
react_production_min.act = X$1;
react_production_min.cloneElement = function(a, b, e) {
  if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
  var d = C$1({}, a.props), c = a.key, k2 = a.ref, h = a._owner;
  if (null != b) {
    void 0 !== b.ref && (k2 = b.ref, h = K$1.current);
    void 0 !== b.key && (c = "" + b.key);
    if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
    for (f2 in b) J.call(b, f2) && !L$1.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
  }
  var f2 = arguments.length - 2;
  if (1 === f2) d.children = e;
  else if (1 < f2) {
    g = Array(f2);
    for (var m2 = 0; m2 < f2; m2++) g[m2] = arguments[m2 + 2];
    d.children = g;
  }
  return { $$typeof: l$1, type: a.type, key: c, ref: k2, props: d, _owner: h };
};
react_production_min.createContext = function(a) {
  a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
  a.Provider = { $$typeof: t, _context: a };
  return a.Consumer = a;
};
react_production_min.createElement = M$1;
react_production_min.createFactory = function(a) {
  var b = M$1.bind(null, a);
  b.type = a;
  return b;
};
react_production_min.createRef = function() {
  return { current: null };
};
react_production_min.forwardRef = function(a) {
  return { $$typeof: v$1, render: a };
};
react_production_min.isValidElement = O$1;
react_production_min.lazy = function(a) {
  return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T$1 };
};
react_production_min.memo = function(a, b) {
  return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
};
react_production_min.startTransition = function(a) {
  var b = V$1.transition;
  V$1.transition = {};
  try {
    a();
  } finally {
    V$1.transition = b;
  }
};
react_production_min.unstable_act = X$1;
react_production_min.useCallback = function(a, b) {
  return U$1.current.useCallback(a, b);
};
react_production_min.useContext = function(a) {
  return U$1.current.useContext(a);
};
react_production_min.useDebugValue = function() {
};
react_production_min.useDeferredValue = function(a) {
  return U$1.current.useDeferredValue(a);
};
react_production_min.useEffect = function(a, b) {
  return U$1.current.useEffect(a, b);
};
react_production_min.useId = function() {
  return U$1.current.useId();
};
react_production_min.useImperativeHandle = function(a, b, e) {
  return U$1.current.useImperativeHandle(a, b, e);
};
react_production_min.useInsertionEffect = function(a, b) {
  return U$1.current.useInsertionEffect(a, b);
};
react_production_min.useLayoutEffect = function(a, b) {
  return U$1.current.useLayoutEffect(a, b);
};
react_production_min.useMemo = function(a, b) {
  return U$1.current.useMemo(a, b);
};
react_production_min.useReducer = function(a, b, e) {
  return U$1.current.useReducer(a, b, e);
};
react_production_min.useRef = function(a) {
  return U$1.current.useRef(a);
};
react_production_min.useState = function(a) {
  return U$1.current.useState(a);
};
react_production_min.useSyncExternalStore = function(a, b, e) {
  return U$1.current.useSyncExternalStore(a, b, e);
};
react_production_min.useTransition = function() {
  return U$1.current.useTransition();
};
react_production_min.version = "18.3.1";
{
  react.exports = react_production_min;
}
var reactExports = react.exports;
const We$1 = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f = reactExports, k = Symbol.for("react.element"), l = Symbol.for("react.fragment"), m$1 = Object.prototype.hasOwnProperty, n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p$1 = { key: true, ref: true, __self: true, __source: true };
function q(c, a, g) {
  var b, d = {}, e = null, h = null;
  void 0 !== g && (e = "" + g);
  void 0 !== a.key && (e = "" + a.key);
  void 0 !== a.ref && (h = a.ref);
  for (b in a) m$1.call(a, b) && !p$1.hasOwnProperty(b) && (d[b] = a[b]);
  if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
  return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
}
reactJsxRuntime_production_min.Fragment = l;
reactJsxRuntime_production_min.jsx = q;
reactJsxRuntime_production_min.jsxs = q;
{
  jsxRuntime.exports = reactJsxRuntime_production_min;
}
var jsxRuntimeExports = jsxRuntime.exports;
var reactDom = { exports: {} };
var reactDom_production_min = {};
var scheduler = { exports: {} };
var scheduler_production_min = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(exports) {
  function f2(a, b) {
    var c = a.length;
    a.push(b);
    a: for (; 0 < c; ) {
      var d = c - 1 >>> 1, e = a[d];
      if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
      else break a;
    }
  }
  function h(a) {
    return 0 === a.length ? null : a[0];
  }
  function k2(a) {
    if (0 === a.length) return null;
    var b = a[0], c = a.pop();
    if (c !== b) {
      a[0] = c;
      a: for (var d = 0, e = a.length, w2 = e >>> 1; d < w2; ) {
        var m2 = 2 * (d + 1) - 1, C2 = a[m2], n2 = m2 + 1, x2 = a[n2];
        if (0 > g(C2, c)) n2 < e && 0 > g(x2, C2) ? (a[d] = x2, a[n2] = c, d = n2) : (a[d] = C2, a[m2] = c, d = m2);
        else if (n2 < e && 0 > g(x2, c)) a[d] = x2, a[n2] = c, d = n2;
        else break a;
      }
    }
    return b;
  }
  function g(a, b) {
    var c = a.sortIndex - b.sortIndex;
    return 0 !== c ? c : a.id - b.id;
  }
  if ("object" === typeof performance && "function" === typeof performance.now) {
    var l2 = performance;
    exports.unstable_now = function() {
      return l2.now();
    };
  } else {
    var p2 = Date, q2 = p2.now();
    exports.unstable_now = function() {
      return p2.now() - q2;
    };
  }
  var r2 = [], t2 = [], u2 = 1, v2 = null, y2 = 3, z2 = false, A2 = false, B2 = false, D2 = "function" === typeof setTimeout ? setTimeout : null, E2 = "function" === typeof clearTimeout ? clearTimeout : null, F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
  "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function G2(a) {
    for (var b = h(t2); null !== b; ) {
      if (null === b.callback) k2(t2);
      else if (b.startTime <= a) k2(t2), b.sortIndex = b.expirationTime, f2(r2, b);
      else break;
      b = h(t2);
    }
  }
  function H2(a) {
    B2 = false;
    G2(a);
    if (!A2) if (null !== h(r2)) A2 = true, I2(J2);
    else {
      var b = h(t2);
      null !== b && K2(H2, b.startTime - a);
    }
  }
  function J2(a, b) {
    A2 = false;
    B2 && (B2 = false, E2(L2), L2 = -1);
    z2 = true;
    var c = y2;
    try {
      G2(b);
      for (v2 = h(r2); null !== v2 && (!(v2.expirationTime > b) || a && !M2()); ) {
        var d = v2.callback;
        if ("function" === typeof d) {
          v2.callback = null;
          y2 = v2.priorityLevel;
          var e = d(v2.expirationTime <= b);
          b = exports.unstable_now();
          "function" === typeof e ? v2.callback = e : v2 === h(r2) && k2(r2);
          G2(b);
        } else k2(r2);
        v2 = h(r2);
      }
      if (null !== v2) var w2 = true;
      else {
        var m2 = h(t2);
        null !== m2 && K2(H2, m2.startTime - b);
        w2 = false;
      }
      return w2;
    } finally {
      v2 = null, y2 = c, z2 = false;
    }
  }
  var N2 = false, O2 = null, L2 = -1, P2 = 5, Q2 = -1;
  function M2() {
    return exports.unstable_now() - Q2 < P2 ? false : true;
  }
  function R2() {
    if (null !== O2) {
      var a = exports.unstable_now();
      Q2 = a;
      var b = true;
      try {
        b = O2(true, a);
      } finally {
        b ? S2() : (N2 = false, O2 = null);
      }
    } else N2 = false;
  }
  var S2;
  if ("function" === typeof F2) S2 = function() {
    F2(R2);
  };
  else if ("undefined" !== typeof MessageChannel) {
    var T2 = new MessageChannel(), U2 = T2.port2;
    T2.port1.onmessage = R2;
    S2 = function() {
      U2.postMessage(null);
    };
  } else S2 = function() {
    D2(R2, 0);
  };
  function I2(a) {
    O2 = a;
    N2 || (N2 = true, S2());
  }
  function K2(a, b) {
    L2 = D2(function() {
      a(exports.unstable_now());
    }, b);
  }
  exports.unstable_IdlePriority = 5;
  exports.unstable_ImmediatePriority = 1;
  exports.unstable_LowPriority = 4;
  exports.unstable_NormalPriority = 3;
  exports.unstable_Profiling = null;
  exports.unstable_UserBlockingPriority = 2;
  exports.unstable_cancelCallback = function(a) {
    a.callback = null;
  };
  exports.unstable_continueExecution = function() {
    A2 || z2 || (A2 = true, I2(J2));
  };
  exports.unstable_forceFrameRate = function(a) {
    0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
  };
  exports.unstable_getCurrentPriorityLevel = function() {
    return y2;
  };
  exports.unstable_getFirstCallbackNode = function() {
    return h(r2);
  };
  exports.unstable_next = function(a) {
    switch (y2) {
      case 1:
      case 2:
      case 3:
        var b = 3;
        break;
      default:
        b = y2;
    }
    var c = y2;
    y2 = b;
    try {
      return a();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_pauseExecution = function() {
  };
  exports.unstable_requestPaint = function() {
  };
  exports.unstable_runWithPriority = function(a, b) {
    switch (a) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        a = 3;
    }
    var c = y2;
    y2 = a;
    try {
      return b();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_scheduleCallback = function(a, b, c) {
    var d = exports.unstable_now();
    "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
    switch (a) {
      case 1:
        var e = -1;
        break;
      case 2:
        e = 250;
        break;
      case 5:
        e = 1073741823;
        break;
      case 4:
        e = 1e4;
        break;
      default:
        e = 5e3;
    }
    e = c + e;
    a = { id: u2++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
    c > d ? (a.sortIndex = c, f2(t2, a), null === h(r2) && a === h(t2) && (B2 ? (E2(L2), L2 = -1) : B2 = true, K2(H2, c - d))) : (a.sortIndex = e, f2(r2, a), A2 || z2 || (A2 = true, I2(J2)));
    return a;
  };
  exports.unstable_shouldYield = M2;
  exports.unstable_wrapCallback = function(a) {
    var b = y2;
    return function() {
      var c = y2;
      y2 = b;
      try {
        return a.apply(this, arguments);
      } finally {
        y2 = c;
      }
    };
  };
})(scheduler_production_min);
{
  scheduler.exports = scheduler_production_min;
}
var schedulerExports = scheduler.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aa = reactExports, ca = schedulerExports;
function p(a) {
  for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
  return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var da = /* @__PURE__ */ new Set(), ea = {};
function fa(a, b) {
  ha(a, b);
  ha(a + "Capture", b);
}
function ha(a, b) {
  ea[a] = b;
  for (a = 0; a < b.length; a++) da.add(b[a]);
}
var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), ja$1 = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
function oa(a) {
  if (ja$1.call(ma, a)) return true;
  if (ja$1.call(la, a)) return false;
  if (ka.test(a)) return ma[a] = true;
  la[a] = true;
  return false;
}
function pa(a, b, c, d) {
  if (null !== c && 0 === c.type) return false;
  switch (typeof b) {
    case "function":
    case "symbol":
      return true;
    case "boolean":
      if (d) return false;
      if (null !== c) return !c.acceptsBooleans;
      a = a.toLowerCase().slice(0, 5);
      return "data-" !== a && "aria-" !== a;
    default:
      return false;
  }
}
function qa(a, b, c, d) {
  if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
  if (d) return false;
  if (null !== c) switch (c.type) {
    case 3:
      return !b;
    case 4:
      return false === b;
    case 5:
      return isNaN(b);
    case 6:
      return isNaN(b) || 1 > b;
  }
  return false;
}
function v(a, b, c, d, e, f2, g) {
  this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
  this.attributeName = d;
  this.attributeNamespace = e;
  this.mustUseProperty = c;
  this.propertyName = a;
  this.type = b;
  this.sanitizeURL = f2;
  this.removeEmptyString = g;
}
var z = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
  z[a] = new v(a, 0, false, a, null, false, false);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
  var b = a[0];
  z[b] = new v(b, 1, false, a[1], null, false, false);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
  z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
  z[a] = new v(a, 2, false, a, null, false, false);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
  z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
});
["checked", "multiple", "muted", "selected"].forEach(function(a) {
  z[a] = new v(a, 3, true, a, null, false, false);
});
["capture", "download"].forEach(function(a) {
  z[a] = new v(a, 4, false, a, null, false, false);
});
["cols", "rows", "size", "span"].forEach(function(a) {
  z[a] = new v(a, 6, false, a, null, false, false);
});
["rowSpan", "start"].forEach(function(a) {
  z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
});
var ra = /[\-:]([a-z])/g;
function sa(a) {
  return a[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
  var b = a.replace(
    ra,
    sa
  );
  z[b] = new v(b, 1, false, a, null, false, false);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
});
["tabIndex", "crossOrigin"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
});
z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
["src", "href", "action", "formAction"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
});
function ta(a, b, c, d) {
  var e = z.hasOwnProperty(b) ? z[b] : null;
  if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
}
var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = Symbol.for("react.element"), wa = Symbol.for("react.portal"), ya = Symbol.for("react.fragment"), za = Symbol.for("react.strict_mode"), Aa = Symbol.for("react.profiler"), Ba = Symbol.for("react.provider"), Ca = Symbol.for("react.context"), Da = Symbol.for("react.forward_ref"), Ea = Symbol.for("react.suspense"), Fa = Symbol.for("react.suspense_list"), Ga = Symbol.for("react.memo"), Ha = Symbol.for("react.lazy");
var Ia = Symbol.for("react.offscreen");
var Ja = Symbol.iterator;
function Ka(a) {
  if (null === a || "object" !== typeof a) return null;
  a = Ja && a[Ja] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var A = Object.assign, La;
function Ma(a) {
  if (void 0 === La) try {
    throw Error();
  } catch (c) {
    var b = c.stack.trim().match(/\n( *(at )?)/);
    La = b && b[1] || "";
  }
  return "\n" + La + a;
}
var Na = false;
function Oa(a, b) {
  if (!a || Na) return "";
  Na = true;
  var c = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (b) if (b = function() {
      throw Error();
    }, Object.defineProperty(b.prototype, "props", { set: function() {
      throw Error();
    } }), "object" === typeof Reflect && Reflect.construct) {
      try {
        Reflect.construct(b, []);
      } catch (l2) {
        var d = l2;
      }
      Reflect.construct(a, [], b);
    } else {
      try {
        b.call();
      } catch (l2) {
        d = l2;
      }
      a.call(b.prototype);
    }
    else {
      try {
        throw Error();
      } catch (l2) {
        d = l2;
      }
      a();
    }
  } catch (l2) {
    if (l2 && d && "string" === typeof l2.stack) {
      for (var e = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e.length - 1, h = f2.length - 1; 1 <= g && 0 <= h && e[g] !== f2[h]; ) h--;
      for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f2[h]) {
        if (1 !== g || 1 !== h) {
          do
            if (g--, h--, 0 > h || e[g] !== f2[h]) {
              var k2 = "\n" + e[g].replace(" at new ", " at ");
              a.displayName && k2.includes("<anonymous>") && (k2 = k2.replace("<anonymous>", a.displayName));
              return k2;
            }
          while (1 <= g && 0 <= h);
        }
        break;
      }
    }
  } finally {
    Na = false, Error.prepareStackTrace = c;
  }
  return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
}
function Pa(a) {
  switch (a.tag) {
    case 5:
      return Ma(a.type);
    case 16:
      return Ma("Lazy");
    case 13:
      return Ma("Suspense");
    case 19:
      return Ma("SuspenseList");
    case 0:
    case 2:
    case 15:
      return a = Oa(a.type, false), a;
    case 11:
      return a = Oa(a.type.render, false), a;
    case 1:
      return a = Oa(a.type, true), a;
    default:
      return "";
  }
}
function Qa(a) {
  if (null == a) return null;
  if ("function" === typeof a) return a.displayName || a.name || null;
  if ("string" === typeof a) return a;
  switch (a) {
    case ya:
      return "Fragment";
    case wa:
      return "Portal";
    case Aa:
      return "Profiler";
    case za:
      return "StrictMode";
    case Ea:
      return "Suspense";
    case Fa:
      return "SuspenseList";
  }
  if ("object" === typeof a) switch (a.$$typeof) {
    case Ca:
      return (a.displayName || "Context") + ".Consumer";
    case Ba:
      return (a._context.displayName || "Context") + ".Provider";
    case Da:
      var b = a.render;
      a = a.displayName;
      a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
      return a;
    case Ga:
      return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
    case Ha:
      b = a._payload;
      a = a._init;
      try {
        return Qa(a(b));
      } catch (c) {
      }
  }
  return null;
}
function Ra(a) {
  var b = a.type;
  switch (a.tag) {
    case 24:
      return "Cache";
    case 9:
      return (b.displayName || "Context") + ".Consumer";
    case 10:
      return (b._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return b;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Qa(b);
    case 8:
      return b === za ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if ("function" === typeof b) return b.displayName || b.name || null;
      if ("string" === typeof b) return b;
  }
  return null;
}
function Sa(a) {
  switch (typeof a) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return a;
    case "object":
      return a;
    default:
      return "";
  }
}
function Ta(a) {
  var b = a.type;
  return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
}
function Ua(a) {
  var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
  if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
    var e = c.get, f2 = c.set;
    Object.defineProperty(a, b, { configurable: true, get: function() {
      return e.call(this);
    }, set: function(a2) {
      d = "" + a2;
      f2.call(this, a2);
    } });
    Object.defineProperty(a, b, { enumerable: c.enumerable });
    return { getValue: function() {
      return d;
    }, setValue: function(a2) {
      d = "" + a2;
    }, stopTracking: function() {
      a._valueTracker = null;
      delete a[b];
    } };
  }
}
function Va(a) {
  a._valueTracker || (a._valueTracker = Ua(a));
}
function Wa(a) {
  if (!a) return false;
  var b = a._valueTracker;
  if (!b) return true;
  var c = b.getValue();
  var d = "";
  a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
  a = d;
  return a !== c ? (b.setValue(a), true) : false;
}
function Xa(a) {
  a = a || ("undefined" !== typeof document ? document : void 0);
  if ("undefined" === typeof a) return null;
  try {
    return a.activeElement || a.body;
  } catch (b) {
    return a.body;
  }
}
function Ya(a, b) {
  var c = b.checked;
  return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
}
function Za(a, b) {
  var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
  c = Sa(null != b.value ? b.value : c);
  a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
}
function ab(a, b) {
  b = b.checked;
  null != b && ta(a, "checked", b, false);
}
function bb(a, b) {
  ab(a, b);
  var c = Sa(b.value), d = b.type;
  if (null != c) if ("number" === d) {
    if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
  } else a.value !== "" + c && (a.value = "" + c);
  else if ("submit" === d || "reset" === d) {
    a.removeAttribute("value");
    return;
  }
  b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
  null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
}
function db(a, b, c) {
  if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
    var d = b.type;
    if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
    b = "" + a._wrapperState.initialValue;
    c || b === a.value || (a.value = b);
    a.defaultValue = b;
  }
  c = a.name;
  "" !== c && (a.name = "");
  a.defaultChecked = !!a._wrapperState.initialChecked;
  "" !== c && (a.name = c);
}
function cb(a, b, c) {
  if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
}
var eb = Array.isArray;
function fb(a, b, c, d) {
  a = a.options;
  if (b) {
    b = {};
    for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
    for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
  } else {
    c = "" + Sa(c);
    b = null;
    for (e = 0; e < a.length; e++) {
      if (a[e].value === c) {
        a[e].selected = true;
        d && (a[e].defaultSelected = true);
        return;
      }
      null !== b || a[e].disabled || (b = a[e]);
    }
    null !== b && (b.selected = true);
  }
}
function gb(a, b) {
  if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
  return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
}
function hb(a, b) {
  var c = b.value;
  if (null == c) {
    c = b.children;
    b = b.defaultValue;
    if (null != c) {
      if (null != b) throw Error(p(92));
      if (eb(c)) {
        if (1 < c.length) throw Error(p(93));
        c = c[0];
      }
      b = c;
    }
    null == b && (b = "");
    c = b;
  }
  a._wrapperState = { initialValue: Sa(c) };
}
function ib(a, b) {
  var c = Sa(b.value), d = Sa(b.defaultValue);
  null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
  null != d && (a.defaultValue = "" + d);
}
function jb(a) {
  var b = a.textContent;
  b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
}
function kb(a) {
  switch (a) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lb(a, b) {
  return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
}
var mb, nb = function(a) {
  return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
    MSApp.execUnsafeLocalFunction(function() {
      return a(b, c, d, e);
    });
  } : a;
}(function(a, b) {
  if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
  else {
    mb = mb || document.createElement("div");
    mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
    for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
    for (; b.firstChild; ) a.appendChild(b.firstChild);
  }
});
function ob(a, b) {
  if (b) {
    var c = a.firstChild;
    if (c && c === a.lastChild && 3 === c.nodeType) {
      c.nodeValue = b;
      return;
    }
  }
  a.textContent = b;
}
var pb = {
  animationIterationCount: true,
  aspectRatio: true,
  borderImageOutset: true,
  borderImageSlice: true,
  borderImageWidth: true,
  boxFlex: true,
  boxFlexGroup: true,
  boxOrdinalGroup: true,
  columnCount: true,
  columns: true,
  flex: true,
  flexGrow: true,
  flexPositive: true,
  flexShrink: true,
  flexNegative: true,
  flexOrder: true,
  gridArea: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowSpan: true,
  gridRowStart: true,
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnSpan: true,
  gridColumnStart: true,
  fontWeight: true,
  lineClamp: true,
  lineHeight: true,
  opacity: true,
  order: true,
  orphans: true,
  tabSize: true,
  widows: true,
  zIndex: true,
  zoom: true,
  fillOpacity: true,
  floodOpacity: true,
  stopOpacity: true,
  strokeDasharray: true,
  strokeDashoffset: true,
  strokeMiterlimit: true,
  strokeOpacity: true,
  strokeWidth: true
}, qb = ["Webkit", "ms", "Moz", "O"];
Object.keys(pb).forEach(function(a) {
  qb.forEach(function(b) {
    b = b + a.charAt(0).toUpperCase() + a.substring(1);
    pb[b] = pb[a];
  });
});
function rb(a, b, c) {
  return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
}
function sb(a, b) {
  a = a.style;
  for (var c in b) if (b.hasOwnProperty(c)) {
    var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
    "float" === c && (c = "cssFloat");
    d ? a.setProperty(c, e) : a[c] = e;
  }
}
var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
function ub(a, b) {
  if (b) {
    if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
    if (null != b.dangerouslySetInnerHTML) {
      if (null != b.children) throw Error(p(60));
      if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
    }
    if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
  }
}
function vb(a, b) {
  if (-1 === a.indexOf("-")) return "string" === typeof b.is;
  switch (a) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return false;
    default:
      return true;
  }
}
var wb = null;
function xb(a) {
  a = a.target || a.srcElement || window;
  a.correspondingUseElement && (a = a.correspondingUseElement);
  return 3 === a.nodeType ? a.parentNode : a;
}
var yb = null, zb = null, Ab = null;
function Bb(a) {
  if (a = Cb(a)) {
    if ("function" !== typeof yb) throw Error(p(280));
    var b = a.stateNode;
    b && (b = Db(b), yb(a.stateNode, a.type, b));
  }
}
function Eb(a) {
  zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
}
function Fb() {
  if (zb) {
    var a = zb, b = Ab;
    Ab = zb = null;
    Bb(a);
    if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
  }
}
function Gb(a, b) {
  return a(b);
}
function Hb() {
}
var Ib = false;
function Jb(a, b, c) {
  if (Ib) return a(b, c);
  Ib = true;
  try {
    return Gb(a, b, c);
  } finally {
    if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
  }
}
function Kb(a, b) {
  var c = a.stateNode;
  if (null === c) return null;
  var d = Db(c);
  if (null === d) return null;
  c = d[b];
  a: switch (b) {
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
      (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
      a = !d;
      break a;
    default:
      a = false;
  }
  if (a) return null;
  if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
  return c;
}
var Lb = false;
if (ia) try {
  var Mb = {};
  Object.defineProperty(Mb, "passive", { get: function() {
    Lb = true;
  } });
  window.addEventListener("test", Mb, Mb);
  window.removeEventListener("test", Mb, Mb);
} catch (a) {
  Lb = false;
}
function Nb(a, b, c, d, e, f2, g, h, k2) {
  var l2 = Array.prototype.slice.call(arguments, 3);
  try {
    b.apply(c, l2);
  } catch (m2) {
    this.onError(m2);
  }
}
var Ob = false, Pb = null, Qb = false, Rb = null, Sb = { onError: function(a) {
  Ob = true;
  Pb = a;
} };
function Tb(a, b, c, d, e, f2, g, h, k2) {
  Ob = false;
  Pb = null;
  Nb.apply(Sb, arguments);
}
function Ub(a, b, c, d, e, f2, g, h, k2) {
  Tb.apply(this, arguments);
  if (Ob) {
    if (Ob) {
      var l2 = Pb;
      Ob = false;
      Pb = null;
    } else throw Error(p(198));
    Qb || (Qb = true, Rb = l2);
  }
}
function Vb(a) {
  var b = a, c = a;
  if (a.alternate) for (; b.return; ) b = b.return;
  else {
    a = b;
    do
      b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
    while (a);
  }
  return 3 === b.tag ? c : null;
}
function Wb(a) {
  if (13 === a.tag) {
    var b = a.memoizedState;
    null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
    if (null !== b) return b.dehydrated;
  }
  return null;
}
function Xb(a) {
  if (Vb(a) !== a) throw Error(p(188));
}
function Yb(a) {
  var b = a.alternate;
  if (!b) {
    b = Vb(a);
    if (null === b) throw Error(p(188));
    return b !== a ? null : a;
  }
  for (var c = a, d = b; ; ) {
    var e = c.return;
    if (null === e) break;
    var f2 = e.alternate;
    if (null === f2) {
      d = e.return;
      if (null !== d) {
        c = d;
        continue;
      }
      break;
    }
    if (e.child === f2.child) {
      for (f2 = e.child; f2; ) {
        if (f2 === c) return Xb(e), a;
        if (f2 === d) return Xb(e), b;
        f2 = f2.sibling;
      }
      throw Error(p(188));
    }
    if (c.return !== d.return) c = e, d = f2;
    else {
      for (var g = false, h = e.child; h; ) {
        if (h === c) {
          g = true;
          c = e;
          d = f2;
          break;
        }
        if (h === d) {
          g = true;
          d = e;
          c = f2;
          break;
        }
        h = h.sibling;
      }
      if (!g) {
        for (h = f2.child; h; ) {
          if (h === c) {
            g = true;
            c = f2;
            d = e;
            break;
          }
          if (h === d) {
            g = true;
            d = f2;
            c = e;
            break;
          }
          h = h.sibling;
        }
        if (!g) throw Error(p(189));
      }
    }
    if (c.alternate !== d) throw Error(p(190));
  }
  if (3 !== c.tag) throw Error(p(188));
  return c.stateNode.current === c ? a : b;
}
function Zb(a) {
  a = Yb(a);
  return null !== a ? $b(a) : null;
}
function $b(a) {
  if (5 === a.tag || 6 === a.tag) return a;
  for (a = a.child; null !== a; ) {
    var b = $b(a);
    if (null !== b) return b;
    a = a.sibling;
  }
  return null;
}
var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
function mc(a) {
  if (lc && "function" === typeof lc.onCommitFiberRoot) try {
    lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
  } catch (b) {
  }
}
var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
function nc(a) {
  a >>>= 0;
  return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
}
var rc = 64, sc = 4194304;
function tc(a) {
  switch (a & -a) {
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
      return a & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return a & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return a;
  }
}
function uc(a, b) {
  var c = a.pendingLanes;
  if (0 === c) return 0;
  var d = 0, e = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
  if (0 !== g) {
    var h = g & ~e;
    0 !== h ? d = tc(h) : (f2 &= g, 0 !== f2 && (d = tc(f2)));
  } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f2 && (d = tc(f2));
  if (0 === d) return 0;
  if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f2 = b & -b, e >= f2 || 16 === e && 0 !== (f2 & 4194240))) return b;
  0 !== (d & 4) && (d |= c & 16);
  b = a.entangledLanes;
  if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
  return d;
}
function vc(a, b) {
  switch (a) {
    case 1:
    case 2:
    case 4:
      return b + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
      return b + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function wc(a, b) {
  for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
    var g = 31 - oc(f2), h = 1 << g, k2 = e[g];
    if (-1 === k2) {
      if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
    } else k2 <= b && (a.expiredLanes |= h);
    f2 &= ~h;
  }
}
function xc(a) {
  a = a.pendingLanes & -1073741825;
  return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
}
function yc() {
  var a = rc;
  rc <<= 1;
  0 === (rc & 4194240) && (rc = 64);
  return a;
}
function zc(a) {
  for (var b = [], c = 0; 31 > c; c++) b.push(a);
  return b;
}
function Ac(a, b, c) {
  a.pendingLanes |= b;
  536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
  a = a.eventTimes;
  b = 31 - oc(b);
  a[b] = c;
}
function Bc(a, b) {
  var c = a.pendingLanes & ~b;
  a.pendingLanes = b;
  a.suspendedLanes = 0;
  a.pingedLanes = 0;
  a.expiredLanes &= b;
  a.mutableReadLanes &= b;
  a.entangledLanes &= b;
  b = a.entanglements;
  var d = a.eventTimes;
  for (a = a.expirationTimes; 0 < c; ) {
    var e = 31 - oc(c), f2 = 1 << e;
    b[e] = 0;
    d[e] = -1;
    a[e] = -1;
    c &= ~f2;
  }
}
function Cc(a, b) {
  var c = a.entangledLanes |= b;
  for (a = a.entanglements; c; ) {
    var d = 31 - oc(c), e = 1 << d;
    e & b | a[d] & b && (a[d] |= b);
    c &= ~e;
  }
}
var C = 0;
function Dc(a) {
  a &= -a;
  return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
}
var Ec, Fc, Gc, Hc, Ic, Jc = false, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a, b) {
  switch (a) {
    case "focusin":
    case "focusout":
      Lc = null;
      break;
    case "dragenter":
    case "dragleave":
      Mc = null;
      break;
    case "mouseover":
    case "mouseout":
      Nc = null;
      break;
    case "pointerover":
    case "pointerout":
      Oc.delete(b.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Pc.delete(b.pointerId);
  }
}
function Tc(a, b, c, d, e, f2) {
  if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
  a.eventSystemFlags |= d;
  b = a.targetContainers;
  null !== e && -1 === b.indexOf(e) && b.push(e);
  return a;
}
function Uc(a, b, c, d, e) {
  switch (b) {
    case "focusin":
      return Lc = Tc(Lc, a, b, c, d, e), true;
    case "dragenter":
      return Mc = Tc(Mc, a, b, c, d, e), true;
    case "mouseover":
      return Nc = Tc(Nc, a, b, c, d, e), true;
    case "pointerover":
      var f2 = e.pointerId;
      Oc.set(f2, Tc(Oc.get(f2) || null, a, b, c, d, e));
      return true;
    case "gotpointercapture":
      return f2 = e.pointerId, Pc.set(f2, Tc(Pc.get(f2) || null, a, b, c, d, e)), true;
  }
  return false;
}
function Vc(a) {
  var b = Wc(a.target);
  if (null !== b) {
    var c = Vb(b);
    if (null !== c) {
      if (b = c.tag, 13 === b) {
        if (b = Wb(c), null !== b) {
          a.blockedOn = b;
          Ic(a.priority, function() {
            Gc(c);
          });
          return;
        }
      } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
        a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
        return;
      }
    }
  }
  a.blockedOn = null;
}
function Xc(a) {
  if (null !== a.blockedOn) return false;
  for (var b = a.targetContainers; 0 < b.length; ) {
    var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
    if (null === c) {
      c = a.nativeEvent;
      var d = new c.constructor(c.type, c);
      wb = d;
      c.target.dispatchEvent(d);
      wb = null;
    } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
    b.shift();
  }
  return true;
}
function Zc(a, b, c) {
  Xc(a) && c.delete(b);
}
function $c() {
  Jc = false;
  null !== Lc && Xc(Lc) && (Lc = null);
  null !== Mc && Xc(Mc) && (Mc = null);
  null !== Nc && Xc(Nc) && (Nc = null);
  Oc.forEach(Zc);
  Pc.forEach(Zc);
}
function ad(a, b) {
  a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
}
function bd(a) {
  function b(b2) {
    return ad(b2, a);
  }
  if (0 < Kc.length) {
    ad(Kc[0], a);
    for (var c = 1; c < Kc.length; c++) {
      var d = Kc[c];
      d.blockedOn === a && (d.blockedOn = null);
    }
  }
  null !== Lc && ad(Lc, a);
  null !== Mc && ad(Mc, a);
  null !== Nc && ad(Nc, a);
  Oc.forEach(b);
  Pc.forEach(b);
  for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
  for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
}
var cd = ua.ReactCurrentBatchConfig, dd = true;
function ed(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 1, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function gd(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 4, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function fd(a, b, c, d) {
  if (dd) {
    var e = Yc(a, b, c, d);
    if (null === e) hd(a, b, d, id, c), Sc(a, d);
    else if (Uc(e, a, b, c, d)) d.stopPropagation();
    else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
      for (; null !== e; ) {
        var f2 = Cb(e);
        null !== f2 && Ec(f2);
        f2 = Yc(a, b, c, d);
        null === f2 && hd(a, b, d, id, c);
        if (f2 === e) break;
        e = f2;
      }
      null !== e && d.stopPropagation();
    } else hd(a, b, d, null, c);
  }
}
var id = null;
function Yc(a, b, c, d) {
  id = null;
  a = xb(d);
  a = Wc(a);
  if (null !== a) if (b = Vb(a), null === b) a = null;
  else if (c = b.tag, 13 === c) {
    a = Wb(b);
    if (null !== a) return a;
    a = null;
  } else if (3 === c) {
    if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
    a = null;
  } else b !== a && (a = null);
  id = a;
  return null;
}
function jd(a) {
  switch (a) {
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
      return 1;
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
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (ec()) {
        case fc:
          return 1;
        case gc:
          return 4;
        case hc:
        case ic:
          return 16;
        case jc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var kd = null, ld = null, md = null;
function nd() {
  if (md) return md;
  var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f2 = e.length;
  for (a = 0; a < c && b[a] === e[a]; a++) ;
  var g = c - a;
  for (d = 1; d <= g && b[c - d] === e[f2 - d]; d++) ;
  return md = e.slice(a, 1 < d ? 1 - d : void 0);
}
function od(a) {
  var b = a.keyCode;
  "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
  10 === a && (a = 13);
  return 32 <= a || 13 === a ? a : 0;
}
function pd() {
  return true;
}
function qd() {
  return false;
}
function rd(a) {
  function b(b2, d, e, f2, g) {
    this._reactName = b2;
    this._targetInst = e;
    this.type = d;
    this.nativeEvent = f2;
    this.target = g;
    this.currentTarget = null;
    for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
    this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd : qd;
    this.isPropagationStopped = qd;
    return this;
  }
  A(b.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var a2 = this.nativeEvent;
    a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
  }, stopPropagation: function() {
    var a2 = this.nativeEvent;
    a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
  }, persist: function() {
  }, isPersistent: pd });
  return b;
}
var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
  return a.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
  return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
}, movementX: function(a) {
  if ("movementX" in a) return a.movementX;
  a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
  return wd;
}, movementY: function(a) {
  return "movementY" in a ? a.movementY : xd;
} }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(a) {
  return "clipboardData" in a ? a.clipboardData : window.clipboardData;
} }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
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
  MozPrintableKey: "Unidentified"
}, Nd = {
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
  224: "Meta"
}, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Pd(a) {
  var b = this.nativeEvent;
  return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
}
function zd() {
  return Pd;
}
var Qd = A({}, ud, { key: function(a) {
  if (a.key) {
    var b = Md[a.key] || a.key;
    if ("Unidentified" !== b) return b;
  }
  return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
  return "keypress" === a.type ? od(a) : 0;
}, keyCode: function(a) {
  return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
}, which: function(a) {
  return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
} }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
  deltaX: function(a) {
    return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
  },
  deltaY: function(a) {
    return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
ia && "documentMode" in document && (be = document.documentMode);
var ce = ia && "TextEvent" in window && !be, de$1 = ia && (!ae || be && 8 < be && 11 >= be), ee = String.fromCharCode(32), fe = false;
function ge(a, b) {
  switch (a) {
    case "keyup":
      return -1 !== $d.indexOf(b.keyCode);
    case "keydown":
      return 229 !== b.keyCode;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function he(a) {
  a = a.detail;
  return "object" === typeof a && "data" in a ? a.data : null;
}
var ie = false;
function je(a, b) {
  switch (a) {
    case "compositionend":
      return he(b);
    case "keypress":
      if (32 !== b.which) return null;
      fe = true;
      return ee;
    case "textInput":
      return a = b.data, a === ee && fe ? null : a;
    default:
      return null;
  }
}
function ke(a, b) {
  if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
  switch (a) {
    case "paste":
      return null;
    case "keypress":
      if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
        if (b.char && 1 < b.char.length) return b.char;
        if (b.which) return String.fromCharCode(b.which);
      }
      return null;
    case "compositionend":
      return de$1 && "ko" !== b.locale ? null : b.data;
    default:
      return null;
  }
}
var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
function me(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
}
function ne(a, b, c, d) {
  Eb(d);
  b = oe(b, "onChange");
  0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
}
var pe = null, qe = null;
function re(a) {
  se(a, 0);
}
function te(a) {
  var b = ue(a);
  if (Wa(b)) return a;
}
function ve(a, b) {
  if ("change" === a) return b;
}
var we = false;
if (ia) {
  var xe;
  if (ia) {
    var ye = "oninput" in document;
    if (!ye) {
      var ze = document.createElement("div");
      ze.setAttribute("oninput", "return;");
      ye = "function" === typeof ze.oninput;
    }
    xe = ye;
  } else xe = false;
  we = xe && (!document.documentMode || 9 < document.documentMode);
}
function Ae() {
  pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
}
function Be(a) {
  if ("value" === a.propertyName && te(qe)) {
    var b = [];
    ne(b, qe, a, xb(a));
    Jb(re, b);
  }
}
function Ce(a, b, c) {
  "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
}
function De(a) {
  if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
}
function Ee(a, b) {
  if ("click" === a) return te(b);
}
function Fe(a, b) {
  if ("input" === a || "change" === a) return te(b);
}
function Ge(a, b) {
  return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
}
var He = "function" === typeof Object.is ? Object.is : Ge;
function Ie(a, b) {
  if (He(a, b)) return true;
  if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
  var c = Object.keys(a), d = Object.keys(b);
  if (c.length !== d.length) return false;
  for (d = 0; d < c.length; d++) {
    var e = c[d];
    if (!ja$1.call(b, e) || !He(a[e], b[e])) return false;
  }
  return true;
}
function Je(a) {
  for (; a && a.firstChild; ) a = a.firstChild;
  return a;
}
function Ke(a, b) {
  var c = Je(a);
  a = 0;
  for (var d; c; ) {
    if (3 === c.nodeType) {
      d = a + c.textContent.length;
      if (a <= b && d >= b) return { node: c, offset: b - a };
      a = d;
    }
    a: {
      for (; c; ) {
        if (c.nextSibling) {
          c = c.nextSibling;
          break a;
        }
        c = c.parentNode;
      }
      c = void 0;
    }
    c = Je(c);
  }
}
function Le(a, b) {
  return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
}
function Me() {
  for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
    try {
      var c = "string" === typeof b.contentWindow.location.href;
    } catch (d) {
      c = false;
    }
    if (c) a = b.contentWindow;
    else break;
    b = Xa(a.document);
  }
  return b;
}
function Ne(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
}
function Oe(a) {
  var b = Me(), c = a.focusedElem, d = a.selectionRange;
  if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
    if (null !== d && Ne(c)) {
      if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
      else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
        a = a.getSelection();
        var e = c.textContent.length, f2 = Math.min(d.start, e);
        d = void 0 === d.end ? f2 : Math.min(d.end, e);
        !a.extend && f2 > d && (e = d, d = f2, f2 = e);
        e = Ke(c, f2);
        var g = Ke(
          c,
          d
        );
        e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
      }
    }
    b = [];
    for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
    "function" === typeof c.focus && c.focus();
    for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
  }
}
var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = false;
function Ue(a, b, c) {
  var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
  Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
}
function Ve(a, b) {
  var c = {};
  c[a.toLowerCase()] = b.toLowerCase();
  c["Webkit" + a] = "webkit" + b;
  c["Moz" + a] = "moz" + b;
  return c;
}
var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
function Ze(a) {
  if (Xe[a]) return Xe[a];
  if (!We[a]) return a;
  var b = We[a], c;
  for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
  return a;
}
var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a, b) {
  df.set(a, b);
  fa(b, [a]);
}
for (var gf = 0; gf < ef.length; gf++) {
  var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
  ff(jf, "on" + kf);
}
ff($e, "onAnimationEnd");
ff(af, "onAnimationIteration");
ff(bf, "onAnimationStart");
ff("dblclick", "onDoubleClick");
ff("focusin", "onFocus");
ff("focusout", "onBlur");
ff(cf, "onTransitionEnd");
ha("onMouseEnter", ["mouseout", "mouseover"]);
ha("onMouseLeave", ["mouseout", "mouseover"]);
ha("onPointerEnter", ["pointerout", "pointerover"]);
ha("onPointerLeave", ["pointerout", "pointerover"]);
fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a, b, c) {
  var d = a.type || "unknown-event";
  a.currentTarget = c;
  Ub(d, b, void 0, a);
  a.currentTarget = null;
}
function se(a, b) {
  b = 0 !== (b & 4);
  for (var c = 0; c < a.length; c++) {
    var d = a[c], e = d.event;
    d = d.listeners;
    a: {
      var f2 = void 0;
      if (b) for (var g = d.length - 1; 0 <= g; g--) {
        var h = d[g], k2 = h.instance, l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
      else for (g = 0; g < d.length; g++) {
        h = d[g];
        k2 = h.instance;
        l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
    }
  }
  if (Qb) throw a = Rb, Qb = false, Rb = null, a;
}
function D(a, b) {
  var c = b[of];
  void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
  var d = a + "__bubble";
  c.has(d) || (pf(b, a, 2, false), c.add(d));
}
function qf(a, b, c) {
  var d = 0;
  b && (d |= 4);
  pf(c, a, d, b);
}
var rf = "_reactListening" + Math.random().toString(36).slice(2);
function sf(a) {
  if (!a[rf]) {
    a[rf] = true;
    da.forEach(function(b2) {
      "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
    });
    var b = 9 === a.nodeType ? a : a.ownerDocument;
    null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
  }
}
function pf(a, b, c, d) {
  switch (jd(b)) {
    case 1:
      var e = ed;
      break;
    case 4:
      e = gd;
      break;
    default:
      e = fd;
  }
  c = e.bind(null, b, c, a);
  e = void 0;
  !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
  d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
}
function hd(a, b, c, d, e) {
  var f2 = d;
  if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
    if (null === d) return;
    var g = d.tag;
    if (3 === g || 4 === g) {
      var h = d.stateNode.containerInfo;
      if (h === e || 8 === h.nodeType && h.parentNode === e) break;
      if (4 === g) for (g = d.return; null !== g; ) {
        var k2 = g.tag;
        if (3 === k2 || 4 === k2) {
          if (k2 = g.stateNode.containerInfo, k2 === e || 8 === k2.nodeType && k2.parentNode === e) return;
        }
        g = g.return;
      }
      for (; null !== h; ) {
        g = Wc(h);
        if (null === g) return;
        k2 = g.tag;
        if (5 === k2 || 6 === k2) {
          d = f2 = g;
          continue a;
        }
        h = h.parentNode;
      }
    }
    d = d.return;
  }
  Jb(function() {
    var d2 = f2, e2 = xb(c), g2 = [];
    a: {
      var h2 = df.get(a);
      if (void 0 !== h2) {
        var k3 = td, n2 = a;
        switch (a) {
          case "keypress":
            if (0 === od(c)) break a;
          case "keydown":
          case "keyup":
            k3 = Rd;
            break;
          case "focusin":
            n2 = "focus";
            k3 = Fd;
            break;
          case "focusout":
            n2 = "blur";
            k3 = Fd;
            break;
          case "beforeblur":
          case "afterblur":
            k3 = Fd;
            break;
          case "click":
            if (2 === c.button) break a;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            k3 = Bd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            k3 = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            k3 = Vd;
            break;
          case $e:
          case af:
          case bf:
            k3 = Hd;
            break;
          case cf:
            k3 = Xd;
            break;
          case "scroll":
            k3 = vd;
            break;
          case "wheel":
            k3 = Zd;
            break;
          case "copy":
          case "cut":
          case "paste":
            k3 = Jd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            k3 = Td;
        }
        var t2 = 0 !== (b & 4), J2 = !t2 && "scroll" === a, x2 = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
        t2 = [];
        for (var w2 = d2, u2; null !== w2; ) {
          u2 = w2;
          var F2 = u2.stateNode;
          5 === u2.tag && null !== F2 && (u2 = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t2.push(tf(w2, F2, u2))));
          if (J2) break;
          w2 = w2.return;
        }
        0 < t2.length && (h2 = new k3(h2, n2, null, c, e2), g2.push({ event: h2, listeners: t2 }));
      }
    }
    if (0 === (b & 7)) {
      a: {
        h2 = "mouseover" === a || "pointerover" === a;
        k3 = "mouseout" === a || "pointerout" === a;
        if (h2 && c !== wb && (n2 = c.relatedTarget || c.fromElement) && (Wc(n2) || n2[uf])) break a;
        if (k3 || h2) {
          h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
          if (k3) {
            if (n2 = c.relatedTarget || c.toElement, k3 = d2, n2 = n2 ? Wc(n2) : null, null !== n2 && (J2 = Vb(n2), n2 !== J2 || 5 !== n2.tag && 6 !== n2.tag)) n2 = null;
          } else k3 = null, n2 = d2;
          if (k3 !== n2) {
            t2 = Bd;
            F2 = "onMouseLeave";
            x2 = "onMouseEnter";
            w2 = "mouse";
            if ("pointerout" === a || "pointerover" === a) t2 = Td, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
            J2 = null == k3 ? h2 : ue(k3);
            u2 = null == n2 ? h2 : ue(n2);
            h2 = new t2(F2, w2 + "leave", k3, c, e2);
            h2.target = J2;
            h2.relatedTarget = u2;
            F2 = null;
            Wc(e2) === d2 && (t2 = new t2(x2, w2 + "enter", n2, c, e2), t2.target = u2, t2.relatedTarget = J2, F2 = t2);
            J2 = F2;
            if (k3 && n2) b: {
              t2 = k3;
              x2 = n2;
              w2 = 0;
              for (u2 = t2; u2; u2 = vf(u2)) w2++;
              u2 = 0;
              for (F2 = x2; F2; F2 = vf(F2)) u2++;
              for (; 0 < w2 - u2; ) t2 = vf(t2), w2--;
              for (; 0 < u2 - w2; ) x2 = vf(x2), u2--;
              for (; w2--; ) {
                if (t2 === x2 || null !== x2 && t2 === x2.alternate) break b;
                t2 = vf(t2);
                x2 = vf(x2);
              }
              t2 = null;
            }
            else t2 = null;
            null !== k3 && wf(g2, h2, k3, t2, false);
            null !== n2 && null !== J2 && wf(g2, J2, n2, t2, true);
          }
        }
      }
      a: {
        h2 = d2 ? ue(d2) : window;
        k3 = h2.nodeName && h2.nodeName.toLowerCase();
        if ("select" === k3 || "input" === k3 && "file" === h2.type) var na = ve;
        else if (me(h2)) if (we) na = Fe;
        else {
          na = De;
          var xa = Ce;
        }
        else (k3 = h2.nodeName) && "input" === k3.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
        if (na && (na = na(a, d2))) {
          ne(g2, na, c, e2);
          break a;
        }
        xa && xa(a, h2, d2);
        "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
      }
      xa = d2 ? ue(d2) : window;
      switch (a) {
        case "focusin":
          if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
          break;
        case "focusout":
          Se = Re = Qe = null;
          break;
        case "mousedown":
          Te = true;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Te = false;
          Ue(g2, c, e2);
          break;
        case "selectionchange":
          if (Pe) break;
        case "keydown":
        case "keyup":
          Ue(g2, c, e2);
      }
      var $a;
      if (ae) b: {
        switch (a) {
          case "compositionstart":
            var ba = "onCompositionStart";
            break b;
          case "compositionend":
            ba = "onCompositionEnd";
            break b;
          case "compositionupdate":
            ba = "onCompositionUpdate";
            break b;
        }
        ba = void 0;
      }
      else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
      ba && (de$1 && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
      if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
    }
    se(g2, b);
  });
}
function tf(a, b, c) {
  return { instance: a, listener: b, currentTarget: c };
}
function oe(a, b) {
  for (var c = b + "Capture", d = []; null !== a; ) {
    var e = a, f2 = e.stateNode;
    5 === e.tag && null !== f2 && (e = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e)));
    a = a.return;
  }
  return d;
}
function vf(a) {
  if (null === a) return null;
  do
    a = a.return;
  while (a && 5 !== a.tag);
  return a ? a : null;
}
function wf(a, b, c, d, e) {
  for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
    var h = c, k2 = h.alternate, l2 = h.stateNode;
    if (null !== k2 && k2 === d) break;
    5 === h.tag && null !== l2 && (h = l2, e ? (k2 = Kb(c, f2), null != k2 && g.unshift(tf(c, k2, h))) : e || (k2 = Kb(c, f2), null != k2 && g.push(tf(c, k2, h))));
    c = c.return;
  }
  0 !== g.length && a.push({ event: b, listeners: g });
}
var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
function zf(a) {
  return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
}
function Af(a, b, c) {
  b = zf(b);
  if (zf(a) !== b && c) throw Error(p(425));
}
function Bf() {
}
var Cf = null, Df = null;
function Ef(a, b) {
  return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
}
var Ff = "function" === typeof setTimeout ? setTimeout : void 0, Gf = "function" === typeof clearTimeout ? clearTimeout : void 0, Hf = "function" === typeof Promise ? Promise : void 0, Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
  return Hf.resolve(null).then(a).catch(If);
} : Ff;
function If(a) {
  setTimeout(function() {
    throw a;
  });
}
function Kf(a, b) {
  var c = b, d = 0;
  do {
    var e = c.nextSibling;
    a.removeChild(c);
    if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
      if (0 === d) {
        a.removeChild(e);
        bd(b);
        return;
      }
      d--;
    } else "$" !== c && "$?" !== c && "$!" !== c || d++;
    c = e;
  } while (c);
  bd(b);
}
function Lf(a) {
  for (; null != a; a = a.nextSibling) {
    var b = a.nodeType;
    if (1 === b || 3 === b) break;
    if (8 === b) {
      b = a.data;
      if ("$" === b || "$!" === b || "$?" === b) break;
      if ("/$" === b) return null;
    }
  }
  return a;
}
function Mf(a) {
  a = a.previousSibling;
  for (var b = 0; a; ) {
    if (8 === a.nodeType) {
      var c = a.data;
      if ("$" === c || "$!" === c || "$?" === c) {
        if (0 === b) return a;
        b--;
      } else "/$" === c && b++;
    }
    a = a.previousSibling;
  }
  return null;
}
var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
function Wc(a) {
  var b = a[Of];
  if (b) return b;
  for (var c = a.parentNode; c; ) {
    if (b = c[uf] || c[Of]) {
      c = b.alternate;
      if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
        if (c = a[Of]) return c;
        a = Mf(a);
      }
      return b;
    }
    a = c;
    c = a.parentNode;
  }
  return null;
}
function Cb(a) {
  a = a[Of] || a[uf];
  return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
}
function ue(a) {
  if (5 === a.tag || 6 === a.tag) return a.stateNode;
  throw Error(p(33));
}
function Db(a) {
  return a[Pf] || null;
}
var Sf = [], Tf = -1;
function Uf(a) {
  return { current: a };
}
function E(a) {
  0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
}
function G(a, b) {
  Tf++;
  Sf[Tf] = a.current;
  a.current = b;
}
var Vf = {}, H = Uf(Vf), Wf = Uf(false), Xf = Vf;
function Yf(a, b) {
  var c = a.type.contextTypes;
  if (!c) return Vf;
  var d = a.stateNode;
  if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
  var e = {}, f2;
  for (f2 in c) e[f2] = b[f2];
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
  return e;
}
function Zf(a) {
  a = a.childContextTypes;
  return null !== a && void 0 !== a;
}
function $f() {
  E(Wf);
  E(H);
}
function ag(a, b, c) {
  if (H.current !== Vf) throw Error(p(168));
  G(H, b);
  G(Wf, c);
}
function bg(a, b, c) {
  var d = a.stateNode;
  b = b.childContextTypes;
  if ("function" !== typeof d.getChildContext) return c;
  d = d.getChildContext();
  for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
  return A({}, c, d);
}
function cg(a) {
  a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
  Xf = H.current;
  G(H, a);
  G(Wf, Wf.current);
  return true;
}
function dg(a, b, c) {
  var d = a.stateNode;
  if (!d) throw Error(p(169));
  c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
  G(Wf, c);
}
var eg = null, fg = false, gg = false;
function hg(a) {
  null === eg ? eg = [a] : eg.push(a);
}
function ig(a) {
  fg = true;
  hg(a);
}
function jg() {
  if (!gg && null !== eg) {
    gg = true;
    var a = 0, b = C;
    try {
      var c = eg;
      for (C = 1; a < c.length; a++) {
        var d = c[a];
        do
          d = d(true);
        while (null !== d);
      }
      eg = null;
      fg = false;
    } catch (e) {
      throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
    } finally {
      C = b, gg = false;
    }
  }
  return null;
}
var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
function tg(a, b) {
  kg[lg++] = ng;
  kg[lg++] = mg;
  mg = a;
  ng = b;
}
function ug(a, b, c) {
  og[pg++] = rg;
  og[pg++] = sg;
  og[pg++] = qg;
  qg = a;
  var d = rg;
  a = sg;
  var e = 32 - oc(d) - 1;
  d &= ~(1 << e);
  c += 1;
  var f2 = 32 - oc(b) + e;
  if (30 < f2) {
    var g = e - e % 5;
    f2 = (d & (1 << g) - 1).toString(32);
    d >>= g;
    e -= g;
    rg = 1 << 32 - oc(b) + e | c << e | d;
    sg = f2 + a;
  } else rg = 1 << f2 | c << e | d, sg = a;
}
function vg(a) {
  null !== a.return && (tg(a, 1), ug(a, 1, 0));
}
function wg(a) {
  for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
  for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
}
var xg = null, yg = null, I = false, zg = null;
function Ag(a, b) {
  var c = Bg(5, null, null, 0);
  c.elementType = "DELETED";
  c.stateNode = b;
  c.return = a;
  b = a.deletions;
  null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
}
function Cg(a, b) {
  switch (a.tag) {
    case 5:
      var c = a.type;
      b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
      return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
    case 6:
      return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
    case 13:
      return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
    default:
      return false;
  }
}
function Dg(a) {
  return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
}
function Eg(a) {
  if (I) {
    var b = yg;
    if (b) {
      var c = b;
      if (!Cg(a, b)) {
        if (Dg(a)) throw Error(p(418));
        b = Lf(c.nextSibling);
        var d = xg;
        b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
      }
    } else {
      if (Dg(a)) throw Error(p(418));
      a.flags = a.flags & -4097 | 2;
      I = false;
      xg = a;
    }
  }
}
function Fg(a) {
  for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
  xg = a;
}
function Gg(a) {
  if (a !== xg) return false;
  if (!I) return Fg(a), I = true, false;
  var b;
  (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
  if (b && (b = yg)) {
    if (Dg(a)) throw Hg(), Error(p(418));
    for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
  }
  Fg(a);
  if (13 === a.tag) {
    a = a.memoizedState;
    a = null !== a ? a.dehydrated : null;
    if (!a) throw Error(p(317));
    a: {
      a = a.nextSibling;
      for (b = 0; a; ) {
        if (8 === a.nodeType) {
          var c = a.data;
          if ("/$" === c) {
            if (0 === b) {
              yg = Lf(a.nextSibling);
              break a;
            }
            b--;
          } else "$" !== c && "$!" !== c && "$?" !== c || b++;
        }
        a = a.nextSibling;
      }
      yg = null;
    }
  } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
  return true;
}
function Hg() {
  for (var a = yg; a; ) a = Lf(a.nextSibling);
}
function Ig() {
  yg = xg = null;
  I = false;
}
function Jg(a) {
  null === zg ? zg = [a] : zg.push(a);
}
var Kg = ua.ReactCurrentBatchConfig;
function Lg(a, b, c) {
  a = c.ref;
  if (null !== a && "function" !== typeof a && "object" !== typeof a) {
    if (c._owner) {
      c = c._owner;
      if (c) {
        if (1 !== c.tag) throw Error(p(309));
        var d = c.stateNode;
      }
      if (!d) throw Error(p(147, a));
      var e = d, f2 = "" + a;
      if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
      b = function(a2) {
        var b2 = e.refs;
        null === a2 ? delete b2[f2] : b2[f2] = a2;
      };
      b._stringRef = f2;
      return b;
    }
    if ("string" !== typeof a) throw Error(p(284));
    if (!c._owner) throw Error(p(290, a));
  }
  return a;
}
function Mg(a, b) {
  a = Object.prototype.toString.call(b);
  throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
}
function Ng(a) {
  var b = a._init;
  return b(a._payload);
}
function Og(a) {
  function b(b2, c2) {
    if (a) {
      var d2 = b2.deletions;
      null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
    }
  }
  function c(c2, d2) {
    if (!a) return null;
    for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
    return null;
  }
  function d(a2, b2) {
    for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
    return a2;
  }
  function e(a2, b2) {
    a2 = Pg(a2, b2);
    a2.index = 0;
    a2.sibling = null;
    return a2;
  }
  function f2(b2, c2, d2) {
    b2.index = d2;
    if (!a) return b2.flags |= 1048576, c2;
    d2 = b2.alternate;
    if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
    b2.flags |= 2;
    return c2;
  }
  function g(b2) {
    a && null === b2.alternate && (b2.flags |= 2);
    return b2;
  }
  function h(a2, b2, c2, d2) {
    if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function k2(a2, b2, c2, d2) {
    var f3 = c2.type;
    if (f3 === ya) return m2(a2, b2, c2.props.children, d2, c2.key);
    if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha && Ng(f3) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
    d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
    d2.ref = Lg(a2, b2, c2);
    d2.return = a2;
    return d2;
  }
  function l2(a2, b2, c2, d2) {
    if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2.children || []);
    b2.return = a2;
    return b2;
  }
  function m2(a2, b2, c2, d2, f3) {
    if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function q2(a2, b2, c2) {
    if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
    if ("object" === typeof b2 && null !== b2) {
      switch (b2.$$typeof) {
        case va:
          return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
        case wa:
          return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
        case Ha:
          var d2 = b2._init;
          return q2(a2, d2(b2._payload), c2);
      }
      if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
      Mg(a2, b2);
    }
    return null;
  }
  function r2(a2, b2, c2, d2) {
    var e2 = null !== b2 ? b2.key : null;
    if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
    if ("object" === typeof c2 && null !== c2) {
      switch (c2.$$typeof) {
        case va:
          return c2.key === e2 ? k2(a2, b2, c2, d2) : null;
        case wa:
          return c2.key === e2 ? l2(a2, b2, c2, d2) : null;
        case Ha:
          return e2 = c2._init, r2(
            a2,
            b2,
            e2(c2._payload),
            d2
          );
      }
      if (eb(c2) || Ka(c2)) return null !== e2 ? null : m2(a2, b2, c2, d2, null);
      Mg(a2, c2);
    }
    return null;
  }
  function y2(a2, b2, c2, d2, e2) {
    if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
    if ("object" === typeof d2 && null !== d2) {
      switch (d2.$$typeof) {
        case va:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k2(b2, a2, d2, e2);
        case wa:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e2);
        case Ha:
          var f3 = d2._init;
          return y2(a2, b2, c2, f3(d2._payload), e2);
      }
      if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m2(b2, a2, d2, e2, null);
      Mg(b2, d2);
    }
    return null;
  }
  function n2(e2, g2, h2, k3) {
    for (var l3 = null, m3 = null, u2 = g2, w2 = g2 = 0, x2 = null; null !== u2 && w2 < h2.length; w2++) {
      u2.index > w2 ? (x2 = u2, u2 = null) : x2 = u2.sibling;
      var n3 = r2(e2, u2, h2[w2], k3);
      if (null === n3) {
        null === u2 && (u2 = x2);
        break;
      }
      a && u2 && null === n3.alternate && b(e2, u2);
      g2 = f2(n3, g2, w2);
      null === m3 ? l3 = n3 : m3.sibling = n3;
      m3 = n3;
      u2 = x2;
    }
    if (w2 === h2.length) return c(e2, u2), I && tg(e2, w2), l3;
    if (null === u2) {
      for (; w2 < h2.length; w2++) u2 = q2(e2, h2[w2], k3), null !== u2 && (g2 = f2(u2, g2, w2), null === m3 ? l3 = u2 : m3.sibling = u2, m3 = u2);
      I && tg(e2, w2);
      return l3;
    }
    for (u2 = d(e2, u2); w2 < h2.length; w2++) x2 = y2(u2, e2, w2, h2[w2], k3), null !== x2 && (a && null !== x2.alternate && u2.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m3 ? l3 = x2 : m3.sibling = x2, m3 = x2);
    a && u2.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function t2(e2, g2, h2, k3) {
    var l3 = Ka(h2);
    if ("function" !== typeof l3) throw Error(p(150));
    h2 = l3.call(h2);
    if (null == h2) throw Error(p(151));
    for (var u2 = l3 = null, m3 = g2, w2 = g2 = 0, x2 = null, n3 = h2.next(); null !== m3 && !n3.done; w2++, n3 = h2.next()) {
      m3.index > w2 ? (x2 = m3, m3 = null) : x2 = m3.sibling;
      var t3 = r2(e2, m3, n3.value, k3);
      if (null === t3) {
        null === m3 && (m3 = x2);
        break;
      }
      a && m3 && null === t3.alternate && b(e2, m3);
      g2 = f2(t3, g2, w2);
      null === u2 ? l3 = t3 : u2.sibling = t3;
      u2 = t3;
      m3 = x2;
    }
    if (n3.done) return c(
      e2,
      m3
    ), I && tg(e2, w2), l3;
    if (null === m3) {
      for (; !n3.done; w2++, n3 = h2.next()) n3 = q2(e2, n3.value, k3), null !== n3 && (g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
      I && tg(e2, w2);
      return l3;
    }
    for (m3 = d(e2, m3); !n3.done; w2++, n3 = h2.next()) n3 = y2(m3, e2, w2, n3.value, k3), null !== n3 && (a && null !== n3.alternate && m3.delete(null === n3.key ? w2 : n3.key), g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
    a && m3.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function J2(a2, d2, f3, h2) {
    "object" === typeof f3 && null !== f3 && f3.type === ya && null === f3.key && (f3 = f3.props.children);
    if ("object" === typeof f3 && null !== f3) {
      switch (f3.$$typeof) {
        case va:
          a: {
            for (var k3 = f3.key, l3 = d2; null !== l3; ) {
              if (l3.key === k3) {
                k3 = f3.type;
                if (k3 === ya) {
                  if (7 === l3.tag) {
                    c(a2, l3.sibling);
                    d2 = e(l3, f3.props.children);
                    d2.return = a2;
                    a2 = d2;
                    break a;
                  }
                } else if (l3.elementType === k3 || "object" === typeof k3 && null !== k3 && k3.$$typeof === Ha && Ng(k3) === l3.type) {
                  c(a2, l3.sibling);
                  d2 = e(l3, f3.props);
                  d2.ref = Lg(a2, l3, f3);
                  d2.return = a2;
                  a2 = d2;
                  break a;
                }
                c(a2, l3);
                break;
              } else b(a2, l3);
              l3 = l3.sibling;
            }
            f3.type === ya ? (d2 = Tg(f3.props.children, a2.mode, h2, f3.key), d2.return = a2, a2 = d2) : (h2 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f3), h2.return = a2, a2 = h2);
          }
          return g(a2);
        case wa:
          a: {
            for (l3 = f3.key; null !== d2; ) {
              if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                c(a2, d2.sibling);
                d2 = e(d2, f3.children || []);
                d2.return = a2;
                a2 = d2;
                break a;
              } else {
                c(a2, d2);
                break;
              }
              else b(a2, d2);
              d2 = d2.sibling;
            }
            d2 = Sg(f3, a2.mode, h2);
            d2.return = a2;
            a2 = d2;
          }
          return g(a2);
        case Ha:
          return l3 = f3._init, J2(a2, d2, l3(f3._payload), h2);
      }
      if (eb(f3)) return n2(a2, d2, f3, h2);
      if (Ka(f3)) return t2(a2, d2, f3, h2);
      Mg(a2, f3);
    }
    return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
  }
  return J2;
}
var Ug = Og(true), Vg = Og(false), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
function $g() {
  Zg = Yg = Xg = null;
}
function ah(a) {
  var b = Wg.current;
  E(Wg);
  a._currentValue = b;
}
function bh(a, b, c) {
  for (; null !== a; ) {
    var d = a.alternate;
    (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
    if (a === c) break;
    a = a.return;
  }
}
function ch(a, b) {
  Xg = a;
  Zg = Yg = null;
  a = a.dependencies;
  null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
}
function eh(a) {
  var b = a._currentValue;
  if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
    if (null === Xg) throw Error(p(308));
    Yg = a;
    Xg.dependencies = { lanes: 0, firstContext: a };
  } else Yg = Yg.next = a;
  return b;
}
var fh = null;
function gh(a) {
  null === fh ? fh = [a] : fh.push(a);
}
function hh(a, b, c, d) {
  var e = b.interleaved;
  null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
  b.interleaved = c;
  return ih(a, d);
}
function ih(a, b) {
  a.lanes |= b;
  var c = a.alternate;
  null !== c && (c.lanes |= b);
  c = a;
  for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
  return 3 === c.tag ? c.stateNode : null;
}
var jh = false;
function kh(a) {
  a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function lh(a, b) {
  a = a.updateQueue;
  b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
}
function mh(a, b) {
  return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
}
function nh(a, b, c) {
  var d = a.updateQueue;
  if (null === d) return null;
  d = d.shared;
  if (0 !== (K & 2)) {
    var e = d.pending;
    null === e ? b.next = b : (b.next = e.next, e.next = b);
    d.pending = b;
    return ih(a, c);
  }
  e = d.interleaved;
  null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
  d.interleaved = b;
  return ih(a, c);
}
function oh(a, b, c) {
  b = b.updateQueue;
  if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
function ph(a, b) {
  var c = a.updateQueue, d = a.alternate;
  if (null !== d && (d = d.updateQueue, c === d)) {
    var e = null, f2 = null;
    c = c.firstBaseUpdate;
    if (null !== c) {
      do {
        var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
        null === f2 ? e = f2 = g : f2 = f2.next = g;
        c = c.next;
      } while (null !== c);
      null === f2 ? e = f2 = b : f2 = f2.next = b;
    } else e = f2 = b;
    c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
    a.updateQueue = c;
    return;
  }
  a = c.lastBaseUpdate;
  null === a ? c.firstBaseUpdate = b : a.next = b;
  c.lastBaseUpdate = b;
}
function qh(a, b, c, d) {
  var e = a.updateQueue;
  jh = false;
  var f2 = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
  if (null !== h) {
    e.shared.pending = null;
    var k2 = h, l2 = k2.next;
    k2.next = null;
    null === g ? f2 = l2 : g.next = l2;
    g = k2;
    var m2 = a.alternate;
    null !== m2 && (m2 = m2.updateQueue, h = m2.lastBaseUpdate, h !== g && (null === h ? m2.firstBaseUpdate = l2 : h.next = l2, m2.lastBaseUpdate = k2));
  }
  if (null !== f2) {
    var q2 = e.baseState;
    g = 0;
    m2 = l2 = k2 = null;
    h = f2;
    do {
      var r2 = h.lane, y2 = h.eventTime;
      if ((d & r2) === r2) {
        null !== m2 && (m2 = m2.next = {
          eventTime: y2,
          lane: 0,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null
        });
        a: {
          var n2 = a, t2 = h;
          r2 = b;
          y2 = c;
          switch (t2.tag) {
            case 1:
              n2 = t2.payload;
              if ("function" === typeof n2) {
                q2 = n2.call(y2, q2, r2);
                break a;
              }
              q2 = n2;
              break a;
            case 3:
              n2.flags = n2.flags & -65537 | 128;
            case 0:
              n2 = t2.payload;
              r2 = "function" === typeof n2 ? n2.call(y2, q2, r2) : n2;
              if (null === r2 || void 0 === r2) break a;
              q2 = A({}, q2, r2);
              break a;
            case 2:
              jh = true;
          }
        }
        null !== h.callback && 0 !== h.lane && (a.flags |= 64, r2 = e.effects, null === r2 ? e.effects = [h] : r2.push(h));
      } else y2 = { eventTime: y2, lane: r2, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m2 ? (l2 = m2 = y2, k2 = q2) : m2 = m2.next = y2, g |= r2;
      h = h.next;
      if (null === h) if (h = e.shared.pending, null === h) break;
      else r2 = h, h = r2.next, r2.next = null, e.lastBaseUpdate = r2, e.shared.pending = null;
    } while (1);
    null === m2 && (k2 = q2);
    e.baseState = k2;
    e.firstBaseUpdate = l2;
    e.lastBaseUpdate = m2;
    b = e.shared.interleaved;
    if (null !== b) {
      e = b;
      do
        g |= e.lane, e = e.next;
      while (e !== b);
    } else null === f2 && (e.shared.lanes = 0);
    rh |= g;
    a.lanes = g;
    a.memoizedState = q2;
  }
}
function sh(a, b, c) {
  a = b.effects;
  b.effects = null;
  if (null !== a) for (b = 0; b < a.length; b++) {
    var d = a[b], e = d.callback;
    if (null !== e) {
      d.callback = null;
      d = c;
      if ("function" !== typeof e) throw Error(p(191, e));
      e.call(d);
    }
  }
}
var th = {}, uh = Uf(th), vh = Uf(th), wh = Uf(th);
function xh(a) {
  if (a === th) throw Error(p(174));
  return a;
}
function yh(a, b) {
  G(wh, b);
  G(vh, a);
  G(uh, th);
  a = b.nodeType;
  switch (a) {
    case 9:
    case 11:
      b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
      break;
    default:
      a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
  }
  E(uh);
  G(uh, b);
}
function zh() {
  E(uh);
  E(vh);
  E(wh);
}
function Ah(a) {
  xh(wh.current);
  var b = xh(uh.current);
  var c = lb(b, a.type);
  b !== c && (G(vh, a), G(uh, c));
}
function Bh(a) {
  vh.current === a && (E(uh), E(vh));
}
var L = Uf(0);
function Ch(a) {
  for (var b = a; null !== b; ) {
    if (13 === b.tag) {
      var c = b.memoizedState;
      if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
    } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
      if (0 !== (b.flags & 128)) return b;
    } else if (null !== b.child) {
      b.child.return = b;
      b = b.child;
      continue;
    }
    if (b === a) break;
    for (; null === b.sibling; ) {
      if (null === b.return || b.return === a) return null;
      b = b.return;
    }
    b.sibling.return = b.return;
    b = b.sibling;
  }
  return null;
}
var Dh = [];
function Eh() {
  for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
  Dh.length = 0;
}
var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = false, Jh = false, Kh = 0, Lh = 0;
function P() {
  throw Error(p(321));
}
function Mh(a, b) {
  if (null === b) return false;
  for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
  return true;
}
function Nh(a, b, c, d, e, f2) {
  Hh = f2;
  M = b;
  b.memoizedState = null;
  b.updateQueue = null;
  b.lanes = 0;
  Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
  a = c(d, e);
  if (Jh) {
    f2 = 0;
    do {
      Jh = false;
      Kh = 0;
      if (25 <= f2) throw Error(p(301));
      f2 += 1;
      O = N = null;
      b.updateQueue = null;
      Fh.current = Qh;
      a = c(d, e);
    } while (Jh);
  }
  Fh.current = Rh;
  b = null !== N && null !== N.next;
  Hh = 0;
  O = N = M = null;
  Ih = false;
  if (b) throw Error(p(300));
  return a;
}
function Sh() {
  var a = 0 !== Kh;
  Kh = 0;
  return a;
}
function Th() {
  var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  null === O ? M.memoizedState = O = a : O = O.next = a;
  return O;
}
function Uh() {
  if (null === N) {
    var a = M.alternate;
    a = null !== a ? a.memoizedState : null;
  } else a = N.next;
  var b = null === O ? M.memoizedState : O.next;
  if (null !== b) O = b, N = a;
  else {
    if (null === a) throw Error(p(310));
    N = a;
    a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
    null === O ? M.memoizedState = O = a : O = O.next = a;
  }
  return O;
}
function Vh(a, b) {
  return "function" === typeof b ? b(a) : b;
}
function Wh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = N, e = d.baseQueue, f2 = c.pending;
  if (null !== f2) {
    if (null !== e) {
      var g = e.next;
      e.next = f2.next;
      f2.next = g;
    }
    d.baseQueue = e = f2;
    c.pending = null;
  }
  if (null !== e) {
    f2 = e.next;
    d = d.baseState;
    var h = g = null, k2 = null, l2 = f2;
    do {
      var m2 = l2.lane;
      if ((Hh & m2) === m2) null !== k2 && (k2 = k2.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
      else {
        var q2 = {
          lane: m2,
          action: l2.action,
          hasEagerState: l2.hasEagerState,
          eagerState: l2.eagerState,
          next: null
        };
        null === k2 ? (h = k2 = q2, g = d) : k2 = k2.next = q2;
        M.lanes |= m2;
        rh |= m2;
      }
      l2 = l2.next;
    } while (null !== l2 && l2 !== f2);
    null === k2 ? g = d : k2.next = h;
    He(d, b.memoizedState) || (dh = true);
    b.memoizedState = d;
    b.baseState = g;
    b.baseQueue = k2;
    c.lastRenderedState = d;
  }
  a = c.interleaved;
  if (null !== a) {
    e = a;
    do
      f2 = e.lane, M.lanes |= f2, rh |= f2, e = e.next;
    while (e !== a);
  } else null === e && (c.lanes = 0);
  return [b.memoizedState, c.dispatch];
}
function Xh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = c.dispatch, e = c.pending, f2 = b.memoizedState;
  if (null !== e) {
    c.pending = null;
    var g = e = e.next;
    do
      f2 = a(f2, g.action), g = g.next;
    while (g !== e);
    He(f2, b.memoizedState) || (dh = true);
    b.memoizedState = f2;
    null === b.baseQueue && (b.baseState = f2);
    c.lastRenderedState = f2;
  }
  return [f2, d];
}
function Yh() {
}
function Zh(a, b) {
  var c = M, d = Uh(), e = b(), f2 = !He(d.memoizedState, e);
  f2 && (d.memoizedState = e, dh = true);
  d = d.queue;
  $h(ai.bind(null, c, d, a), [a]);
  if (d.getSnapshot !== b || f2 || null !== O && O.memoizedState.tag & 1) {
    c.flags |= 2048;
    bi(9, ci.bind(null, c, d, e, b), void 0, null);
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(c, b, e);
  }
  return e;
}
function di(a, b, c) {
  a.flags |= 16384;
  a = { getSnapshot: b, value: c };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
}
function ci(a, b, c, d) {
  b.value = c;
  b.getSnapshot = d;
  ei(b) && fi(a);
}
function ai(a, b, c) {
  return c(function() {
    ei(b) && fi(a);
  });
}
function ei(a) {
  var b = a.getSnapshot;
  a = a.value;
  try {
    var c = b();
    return !He(a, c);
  } catch (d) {
    return true;
  }
}
function fi(a) {
  var b = ih(a, 1);
  null !== b && gi(b, a, 1, -1);
}
function hi(a) {
  var b = Th();
  "function" === typeof a && (a = a());
  b.memoizedState = b.baseState = a;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
  b.queue = a;
  a = a.dispatch = ii.bind(null, M, a);
  return [b.memoizedState, a];
}
function bi(a, b, c, d) {
  a = { tag: a, create: b, destroy: c, deps: d, next: null };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
  return a;
}
function ji() {
  return Uh().memoizedState;
}
function ki(a, b, c, d) {
  var e = Th();
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
}
function li(a, b, c, d) {
  var e = Uh();
  d = void 0 === d ? null : d;
  var f2 = void 0;
  if (null !== N) {
    var g = N.memoizedState;
    f2 = g.destroy;
    if (null !== d && Mh(d, g.deps)) {
      e.memoizedState = bi(b, c, f2, d);
      return;
    }
  }
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, f2, d);
}
function mi(a, b) {
  return ki(8390656, 8, a, b);
}
function $h(a, b) {
  return li(2048, 8, a, b);
}
function ni(a, b) {
  return li(4, 2, a, b);
}
function oi(a, b) {
  return li(4, 4, a, b);
}
function pi(a, b) {
  if ("function" === typeof b) return a = a(), b(a), function() {
    b(null);
  };
  if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
    b.current = null;
  };
}
function qi(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return li(4, 4, pi.bind(null, b, a), c);
}
function ri() {
}
function si(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  c.memoizedState = [a, b];
  return a;
}
function ti(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  a = a();
  c.memoizedState = [a, b];
  return a;
}
function ui(a, b, c) {
  if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
  He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
  return b;
}
function vi(a, b) {
  var c = C;
  C = 0 !== c && 4 > c ? c : 4;
  a(true);
  var d = Gh.transition;
  Gh.transition = {};
  try {
    a(false), b();
  } finally {
    C = c, Gh.transition = d;
  }
}
function wi() {
  return Uh().memoizedState;
}
function xi(a, b, c) {
  var d = yi(a);
  c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, c);
  else if (c = hh(a, b, c, d), null !== c) {
    var e = R();
    gi(c, a, d, e);
    Bi(c, b, d);
  }
}
function ii(a, b, c) {
  var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, e);
  else {
    var f2 = a.alternate;
    if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
      var g = b.lastRenderedState, h = f2(g, c);
      e.hasEagerState = true;
      e.eagerState = h;
      if (He(h, g)) {
        var k2 = b.interleaved;
        null === k2 ? (e.next = e, gh(b)) : (e.next = k2.next, k2.next = e);
        b.interleaved = e;
        return;
      }
    } catch (l2) {
    } finally {
    }
    c = hh(a, b, e, d);
    null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
  }
}
function zi(a) {
  var b = a.alternate;
  return a === M || null !== b && b === M;
}
function Ai(a, b) {
  Jh = Ih = true;
  var c = a.pending;
  null === c ? b.next = b : (b.next = c.next, c.next = b);
  a.pending = b;
}
function Bi(a, b, c) {
  if (0 !== (c & 4194240)) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false }, Oh = { readContext: eh, useCallback: function(a, b) {
  Th().memoizedState = [a, void 0 === b ? null : b];
  return a;
}, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return ki(
    4194308,
    4,
    pi.bind(null, b, a),
    c
  );
}, useLayoutEffect: function(a, b) {
  return ki(4194308, 4, a, b);
}, useInsertionEffect: function(a, b) {
  return ki(4, 2, a, b);
}, useMemo: function(a, b) {
  var c = Th();
  b = void 0 === b ? null : b;
  a = a();
  c.memoizedState = [a, b];
  return a;
}, useReducer: function(a, b, c) {
  var d = Th();
  b = void 0 !== c ? c(b) : b;
  d.memoizedState = d.baseState = b;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
  d.queue = a;
  a = a.dispatch = xi.bind(null, M, a);
  return [d.memoizedState, a];
}, useRef: function(a) {
  var b = Th();
  a = { current: a };
  return b.memoizedState = a;
}, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
  return Th().memoizedState = a;
}, useTransition: function() {
  var a = hi(false), b = a[0];
  a = vi.bind(null, a[1]);
  Th().memoizedState = a;
  return [b, a];
}, useMutableSource: function() {
}, useSyncExternalStore: function(a, b, c) {
  var d = M, e = Th();
  if (I) {
    if (void 0 === c) throw Error(p(407));
    c = c();
  } else {
    c = b();
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(d, b, c);
  }
  e.memoizedState = c;
  var f2 = { value: c, getSnapshot: b };
  e.queue = f2;
  mi(ai.bind(
    null,
    d,
    f2,
    a
  ), [a]);
  d.flags |= 2048;
  bi(9, ci.bind(null, d, f2, c, b), void 0, null);
  return c;
}, useId: function() {
  var a = Th(), b = Q.identifierPrefix;
  if (I) {
    var c = sg;
    var d = rg;
    c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
    b = ":" + b + "R" + c;
    c = Kh++;
    0 < c && (b += "H" + c.toString(32));
    b += ":";
  } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
  return a.memoizedState = b;
}, unstable_isNewReconciler: false }, Ph = {
  readContext: eh,
  useCallback: si,
  useContext: eh,
  useEffect: $h,
  useImperativeHandle: qi,
  useInsertionEffect: ni,
  useLayoutEffect: oi,
  useMemo: ti,
  useReducer: Wh,
  useRef: ji,
  useState: function() {
    return Wh(Vh);
  },
  useDebugValue: ri,
  useDeferredValue: function(a) {
    var b = Uh();
    return ui(b, N.memoizedState, a);
  },
  useTransition: function() {
    var a = Wh(Vh)[0], b = Uh().memoizedState;
    return [a, b];
  },
  useMutableSource: Yh,
  useSyncExternalStore: Zh,
  useId: wi,
  unstable_isNewReconciler: false
}, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
  return Xh(Vh);
}, useDebugValue: ri, useDeferredValue: function(a) {
  var b = Uh();
  return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
}, useTransition: function() {
  var a = Xh(Vh)[0], b = Uh().memoizedState;
  return [a, b];
}, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
function Ci(a, b) {
  if (a && a.defaultProps) {
    b = A({}, b);
    a = a.defaultProps;
    for (var c in a) void 0 === b[c] && (b[c] = a[c]);
    return b;
  }
  return b;
}
function Di(a, b, c, d) {
  b = a.memoizedState;
  c = c(d, b);
  c = null === c || void 0 === c ? b : A({}, b, c);
  a.memoizedState = c;
  0 === a.lanes && (a.updateQueue.baseState = c);
}
var Ei = { isMounted: function(a) {
  return (a = a._reactInternals) ? Vb(a) === a : false;
}, enqueueSetState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueReplaceState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.tag = 1;
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueForceUpdate: function(a, b) {
  a = a._reactInternals;
  var c = R(), d = yi(a), e = mh(c, d);
  e.tag = 2;
  void 0 !== b && null !== b && (e.callback = b);
  b = nh(a, e, d);
  null !== b && (gi(b, a, d, c), oh(b, a, d));
} };
function Fi(a, b, c, d, e, f2, g) {
  a = a.stateNode;
  return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f2) : true;
}
function Gi(a, b, c) {
  var d = false, e = Vf;
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
  b = new b(c, f2);
  a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
  b.updater = Ei;
  a.stateNode = b;
  b._reactInternals = a;
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f2);
  return b;
}
function Hi(a, b, c, d) {
  a = b.state;
  "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
  "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
  b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
}
function Ii(a, b, c, d) {
  var e = a.stateNode;
  e.props = c;
  e.state = a.memoizedState;
  e.refs = {};
  kh(a);
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? e.context = eh(f2) : (f2 = Zf(b) ? Xf : H.current, e.context = Yf(a, f2));
  e.state = a.memoizedState;
  f2 = b.getDerivedStateFromProps;
  "function" === typeof f2 && (Di(a, b, f2, c), e.state = a.memoizedState);
  "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
  "function" === typeof e.componentDidMount && (a.flags |= 4194308);
}
function Ji(a, b) {
  try {
    var c = "", d = b;
    do
      c += Pa(d), d = d.return;
    while (d);
    var e = c;
  } catch (f2) {
    e = "\nError generating stack: " + f2.message + "\n" + f2.stack;
  }
  return { value: a, source: b, stack: e, digest: null };
}
function Ki(a, b, c) {
  return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
}
function Li(a, b) {
  try {
    console.error(b.value);
  } catch (c) {
    setTimeout(function() {
      throw c;
    });
  }
}
var Mi = "function" === typeof WeakMap ? WeakMap : Map;
function Ni(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  c.payload = { element: null };
  var d = b.value;
  c.callback = function() {
    Oi || (Oi = true, Pi = d);
    Li(a, b);
  };
  return c;
}
function Qi(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  var d = a.type.getDerivedStateFromError;
  if ("function" === typeof d) {
    var e = b.value;
    c.payload = function() {
      return d(e);
    };
    c.callback = function() {
      Li(a, b);
    };
  }
  var f2 = a.stateNode;
  null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
    Li(a, b);
    "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
    var c2 = b.stack;
    this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
  });
  return c;
}
function Si(a, b, c) {
  var d = a.pingCache;
  if (null === d) {
    d = a.pingCache = new Mi();
    var e = /* @__PURE__ */ new Set();
    d.set(b, e);
  } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
  e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
}
function Ui(a) {
  do {
    var b;
    if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
    if (b) return a;
    a = a.return;
  } while (null !== a);
  return null;
}
function Vi(a, b, c, d, e) {
  if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
  a.flags |= 65536;
  a.lanes = e;
  return a;
}
var Wi = ua.ReactCurrentOwner, dh = false;
function Xi(a, b, c, d) {
  b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
}
function Yi(a, b, c, d, e) {
  c = c.render;
  var f2 = b.ref;
  ch(b, e);
  d = Nh(a, b, c, d, f2, e);
  c = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && c && vg(b);
  b.flags |= 1;
  Xi(a, b, d, e);
  return b.child;
}
function $i(a, b, c, d, e) {
  if (null === a) {
    var f2 = c.type;
    if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e);
    a = Rg(c.type, null, d, b, b.mode, e);
    a.ref = b.ref;
    a.return = b;
    return b.child = a;
  }
  f2 = a.child;
  if (0 === (a.lanes & e)) {
    var g = f2.memoizedProps;
    c = c.compare;
    c = null !== c ? c : Ie;
    if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
  }
  b.flags |= 1;
  a = Pg(f2, d);
  a.ref = b.ref;
  a.return = b;
  return b.child = a;
}
function bj(a, b, c, d, e) {
  if (null !== a) {
    var f2 = a.memoizedProps;
    if (Ie(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
    else return b.lanes = a.lanes, Zi(a, b, e);
  }
  return cj(a, b, c, d, e);
}
function dj(a, b, c) {
  var d = b.pendingProps, e = d.children, f2 = null !== a ? a.memoizedState : null;
  if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
  else {
    if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
    b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
    d = null !== f2 ? f2.baseLanes : c;
    G(ej, fj);
    fj |= d;
  }
  else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
  Xi(a, b, e, c);
  return b.child;
}
function gj(a, b) {
  var c = b.ref;
  if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
}
function cj(a, b, c, d, e) {
  var f2 = Zf(c) ? Xf : H.current;
  f2 = Yf(b, f2);
  ch(b, e);
  c = Nh(a, b, c, d, f2, e);
  d = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && d && vg(b);
  b.flags |= 1;
  Xi(a, b, c, e);
  return b.child;
}
function hj(a, b, c, d, e) {
  if (Zf(c)) {
    var f2 = true;
    cg(b);
  } else f2 = false;
  ch(b, e);
  if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
  else if (null === a) {
    var g = b.stateNode, h = b.memoizedProps;
    g.props = h;
    var k2 = g.context, l2 = c.contextType;
    "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H.current, l2 = Yf(b, l2));
    var m2 = c.getDerivedStateFromProps, q2 = "function" === typeof m2 || "function" === typeof g.getSnapshotBeforeUpdate;
    q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k2 !== l2) && Hi(b, g, d, l2);
    jh = false;
    var r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    k2 = b.memoizedState;
    h !== d || r2 !== k2 || Wf.current || jh ? ("function" === typeof m2 && (Di(b, c, m2, d), k2 = b.memoizedState), (h = jh || Fi(b, c, h, d, r2, k2, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k2), g.props = d, g.state = k2, g.context = l2, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
  } else {
    g = b.stateNode;
    lh(a, b);
    h = b.memoizedProps;
    l2 = b.type === b.elementType ? h : Ci(b.type, h);
    g.props = l2;
    q2 = b.pendingProps;
    r2 = g.context;
    k2 = c.contextType;
    "object" === typeof k2 && null !== k2 ? k2 = eh(k2) : (k2 = Zf(c) ? Xf : H.current, k2 = Yf(b, k2));
    var y2 = c.getDerivedStateFromProps;
    (m2 = "function" === typeof y2 || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q2 || r2 !== k2) && Hi(b, g, d, k2);
    jh = false;
    r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    var n2 = b.memoizedState;
    h !== q2 || r2 !== n2 || Wf.current || jh ? ("function" === typeof y2 && (Di(b, c, y2, d), n2 = b.memoizedState), (l2 = jh || Fi(b, c, l2, d, r2, n2, k2) || false) ? (m2 || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n2, k2), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n2, k2)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n2), g.props = d, g.state = n2, g.context = k2, d = l2) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), d = false);
  }
  return jj(a, b, c, d, f2, e);
}
function jj(a, b, c, d, e, f2) {
  gj(a, b);
  var g = 0 !== (b.flags & 128);
  if (!d && !g) return e && dg(b, c, false), Zi(a, b, f2);
  d = b.stateNode;
  Wi.current = b;
  var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
  b.flags |= 1;
  null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h, f2)) : Xi(a, b, h, f2);
  b.memoizedState = d.state;
  e && dg(b, c, true);
  return b.child;
}
function kj(a) {
  var b = a.stateNode;
  b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
  yh(a, b.containerInfo);
}
function lj(a, b, c, d, e) {
  Ig();
  Jg(e);
  b.flags |= 256;
  Xi(a, b, c, d);
  return b.child;
}
var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
function nj(a) {
  return { baseLanes: a, cachePool: null, transitions: null };
}
function oj(a, b, c) {
  var d = b.pendingProps, e = L.current, f2 = false, g = 0 !== (b.flags & 128), h;
  (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
  if (h) f2 = true, b.flags &= -129;
  else if (null === a || null !== a.memoizedState) e |= 1;
  G(L, e & 1);
  if (null === a) {
    Eg(b);
    a = b.memoizedState;
    if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
    g = d.children;
    a = d.fallback;
    return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
  }
  e = a.memoizedState;
  if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
  if (f2) {
    f2 = d.fallback;
    g = b.mode;
    e = a.child;
    h = e.sibling;
    var k2 = { mode: "hidden", children: d.children };
    0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k2, b.deletions = null) : (d = Pg(e, k2), d.subtreeFlags = e.subtreeFlags & 14680064);
    null !== h ? f2 = Pg(h, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
    f2.return = b;
    d.return = b;
    d.sibling = f2;
    b.child = d;
    d = f2;
    f2 = b.child;
    g = a.child.memoizedState;
    g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
    f2.memoizedState = g;
    f2.childLanes = a.childLanes & ~c;
    b.memoizedState = mj;
    return d;
  }
  f2 = a.child;
  a = f2.sibling;
  d = Pg(f2, { mode: "visible", children: d.children });
  0 === (b.mode & 1) && (d.lanes = c);
  d.return = b;
  d.sibling = null;
  null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
  b.child = d;
  b.memoizedState = null;
  return d;
}
function qj(a, b) {
  b = pj({ mode: "visible", children: b }, a.mode, 0, null);
  b.return = a;
  return a.child = b;
}
function sj(a, b, c, d) {
  null !== d && Jg(d);
  Ug(b, a.child, null, c);
  a = qj(b, b.pendingProps.children);
  a.flags |= 2;
  b.memoizedState = null;
  return a;
}
function rj(a, b, c, d, e, f2, g) {
  if (c) {
    if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
    if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
    f2 = d.fallback;
    e = b.mode;
    d = pj({ mode: "visible", children: d.children }, e, 0, null);
    f2 = Tg(f2, e, g, null);
    f2.flags |= 2;
    d.return = b;
    f2.return = b;
    d.sibling = f2;
    b.child = d;
    0 !== (b.mode & 1) && Ug(b, a.child, null, g);
    b.child.memoizedState = nj(g);
    b.memoizedState = mj;
    return f2;
  }
  if (0 === (b.mode & 1)) return sj(a, b, g, null);
  if ("$!" === e.data) {
    d = e.nextSibling && e.nextSibling.dataset;
    if (d) var h = d.dgst;
    d = h;
    f2 = Error(p(419));
    d = Ki(f2, d, void 0);
    return sj(a, b, g, d);
  }
  h = 0 !== (g & a.childLanes);
  if (dh || h) {
    d = Q;
    if (null !== d) {
      switch (g & -g) {
        case 4:
          e = 2;
          break;
        case 16:
          e = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          e = 32;
          break;
        case 536870912:
          e = 268435456;
          break;
        default:
          e = 0;
      }
      e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
      0 !== e && e !== f2.retryLane && (f2.retryLane = e, ih(a, e), gi(d, a, e, -1));
    }
    tj();
    d = Ki(Error(p(421)));
    return sj(a, b, g, d);
  }
  if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
  a = f2.treeContext;
  yg = Lf(e.nextSibling);
  xg = b;
  I = true;
  zg = null;
  null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
  b = qj(b, d.children);
  b.flags |= 4096;
  return b;
}
function vj(a, b, c) {
  a.lanes |= b;
  var d = a.alternate;
  null !== d && (d.lanes |= b);
  bh(a.return, b, c);
}
function wj(a, b, c, d, e) {
  var f2 = a.memoizedState;
  null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e);
}
function xj(a, b, c) {
  var d = b.pendingProps, e = d.revealOrder, f2 = d.tail;
  Xi(a, b, d.children, c);
  d = L.current;
  if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
  else {
    if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
      if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
      else if (19 === a.tag) vj(a, c, b);
      else if (null !== a.child) {
        a.child.return = a;
        a = a.child;
        continue;
      }
      if (a === b) break a;
      for (; null === a.sibling; ) {
        if (null === a.return || a.return === b) break a;
        a = a.return;
      }
      a.sibling.return = a.return;
      a = a.sibling;
    }
    d &= 1;
  }
  G(L, d);
  if (0 === (b.mode & 1)) b.memoizedState = null;
  else switch (e) {
    case "forwards":
      c = b.child;
      for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
      c = e;
      null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
      wj(b, false, e, c, f2);
      break;
    case "backwards":
      c = null;
      e = b.child;
      for (b.child = null; null !== e; ) {
        a = e.alternate;
        if (null !== a && null === Ch(a)) {
          b.child = e;
          break;
        }
        a = e.sibling;
        e.sibling = c;
        c = e;
        e = a;
      }
      wj(b, true, c, null, f2);
      break;
    case "together":
      wj(b, false, null, null, void 0);
      break;
    default:
      b.memoizedState = null;
  }
  return b.child;
}
function ij(a, b) {
  0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
}
function Zi(a, b, c) {
  null !== a && (b.dependencies = a.dependencies);
  rh |= b.lanes;
  if (0 === (c & b.childLanes)) return null;
  if (null !== a && b.child !== a.child) throw Error(p(153));
  if (null !== b.child) {
    a = b.child;
    c = Pg(a, a.pendingProps);
    b.child = c;
    for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
    c.sibling = null;
  }
  return b.child;
}
function yj(a, b, c) {
  switch (b.tag) {
    case 3:
      kj(b);
      Ig();
      break;
    case 5:
      Ah(b);
      break;
    case 1:
      Zf(b.type) && cg(b);
      break;
    case 4:
      yh(b, b.stateNode.containerInfo);
      break;
    case 10:
      var d = b.type._context, e = b.memoizedProps.value;
      G(Wg, d._currentValue);
      d._currentValue = e;
      break;
    case 13:
      d = b.memoizedState;
      if (null !== d) {
        if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
        if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
        G(L, L.current & 1);
        a = Zi(a, b, c);
        return null !== a ? a.sibling : null;
      }
      G(L, L.current & 1);
      break;
    case 19:
      d = 0 !== (c & b.childLanes);
      if (0 !== (a.flags & 128)) {
        if (d) return xj(a, b, c);
        b.flags |= 128;
      }
      e = b.memoizedState;
      null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
      G(L, L.current);
      if (d) break;
      else return null;
    case 22:
    case 23:
      return b.lanes = 0, dj(a, b, c);
  }
  return Zi(a, b, c);
}
var zj, Aj, Bj, Cj;
zj = function(a, b) {
  for (var c = b.child; null !== c; ) {
    if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
    else if (4 !== c.tag && null !== c.child) {
      c.child.return = c;
      c = c.child;
      continue;
    }
    if (c === b) break;
    for (; null === c.sibling; ) {
      if (null === c.return || c.return === b) return;
      c = c.return;
    }
    c.sibling.return = c.return;
    c = c.sibling;
  }
};
Aj = function() {
};
Bj = function(a, b, c, d) {
  var e = a.memoizedProps;
  if (e !== d) {
    a = b.stateNode;
    xh(uh.current);
    var f2 = null;
    switch (c) {
      case "input":
        e = Ya(a, e);
        d = Ya(a, d);
        f2 = [];
        break;
      case "select":
        e = A({}, e, { value: void 0 });
        d = A({}, d, { value: void 0 });
        f2 = [];
        break;
      case "textarea":
        e = gb(a, e);
        d = gb(a, d);
        f2 = [];
        break;
      default:
        "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
    }
    ub(c, d);
    var g;
    c = null;
    for (l2 in e) if (!d.hasOwnProperty(l2) && e.hasOwnProperty(l2) && null != e[l2]) if ("style" === l2) {
      var h = e[l2];
      for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
    } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
    for (l2 in d) {
      var k2 = d[l2];
      h = null != e ? e[l2] : void 0;
      if (d.hasOwnProperty(l2) && k2 !== h && (null != k2 || null != h)) if ("style" === l2) if (h) {
        for (g in h) !h.hasOwnProperty(g) || k2 && k2.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
        for (g in k2) k2.hasOwnProperty(g) && h[g] !== k2[g] && (c || (c = {}), c[g] = k2[g]);
      } else c || (f2 || (f2 = []), f2.push(
        l2,
        c
      )), c = k2;
      else "dangerouslySetInnerHTML" === l2 ? (k2 = k2 ? k2.__html : void 0, h = h ? h.__html : void 0, null != k2 && h !== k2 && (f2 = f2 || []).push(l2, k2)) : "children" === l2 ? "string" !== typeof k2 && "number" !== typeof k2 || (f2 = f2 || []).push(l2, "" + k2) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea.hasOwnProperty(l2) ? (null != k2 && "onScroll" === l2 && D("scroll", a), f2 || h === k2 || (f2 = [])) : (f2 = f2 || []).push(l2, k2));
    }
    c && (f2 = f2 || []).push("style", c);
    var l2 = f2;
    if (b.updateQueue = l2) b.flags |= 4;
  }
};
Cj = function(a, b, c, d) {
  c !== d && (b.flags |= 4);
};
function Dj(a, b) {
  if (!I) switch (a.tailMode) {
    case "hidden":
      b = a.tail;
      for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
      null === c ? a.tail = null : c.sibling = null;
      break;
    case "collapsed":
      c = a.tail;
      for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
      null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
  }
}
function S(a) {
  var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
  if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
  else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
  a.subtreeFlags |= d;
  a.childLanes = c;
  return b;
}
function Ej(a, b, c) {
  var d = b.pendingProps;
  wg(b);
  switch (b.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return S(b), null;
    case 1:
      return Zf(b.type) && $f(), S(b), null;
    case 3:
      d = b.stateNode;
      zh();
      E(Wf);
      E(H);
      Eh();
      d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
      if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
      Aj(a, b);
      S(b);
      return null;
    case 5:
      Bh(b);
      var e = xh(wh.current);
      c = b.type;
      if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      else {
        if (!d) {
          if (null === b.stateNode) throw Error(p(166));
          S(b);
          return null;
        }
        a = xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.type;
          var f2 = b.memoizedProps;
          d[Of] = b;
          d[Pf] = f2;
          a = 0 !== (b.mode & 1);
          switch (c) {
            case "dialog":
              D("cancel", d);
              D("close", d);
              break;
            case "iframe":
            case "object":
            case "embed":
              D("load", d);
              break;
            case "video":
            case "audio":
              for (e = 0; e < lf.length; e++) D(lf[e], d);
              break;
            case "source":
              D("error", d);
              break;
            case "img":
            case "image":
            case "link":
              D(
                "error",
                d
              );
              D("load", d);
              break;
            case "details":
              D("toggle", d);
              break;
            case "input":
              Za(d, f2);
              D("invalid", d);
              break;
            case "select":
              d._wrapperState = { wasMultiple: !!f2.multiple };
              D("invalid", d);
              break;
            case "textarea":
              hb(d, f2), D("invalid", d);
          }
          ub(c, f2);
          e = null;
          for (var g in f2) if (f2.hasOwnProperty(g)) {
            var h = f2[g];
            "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f2.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f2.suppressHydrationWarning && Af(
              d.textContent,
              h,
              a
            ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
          }
          switch (c) {
            case "input":
              Va(d);
              db(d, f2, true);
              break;
            case "textarea":
              Va(d);
              jb(d);
              break;
            case "select":
            case "option":
              break;
            default:
              "function" === typeof f2.onClick && (d.onclick = Bf);
          }
          d = e;
          b.updateQueue = d;
          null !== d && (b.flags |= 4);
        } else {
          g = 9 === e.nodeType ? e : e.ownerDocument;
          "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
          "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
          a[Of] = b;
          a[Pf] = d;
          zj(a, b, false, false);
          b.stateNode = a;
          a: {
            g = vb(c, d);
            switch (c) {
              case "dialog":
                D("cancel", a);
                D("close", a);
                e = d;
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", a);
                e = d;
                break;
              case "video":
              case "audio":
                for (e = 0; e < lf.length; e++) D(lf[e], a);
                e = d;
                break;
              case "source":
                D("error", a);
                e = d;
                break;
              case "img":
              case "image":
              case "link":
                D(
                  "error",
                  a
                );
                D("load", a);
                e = d;
                break;
              case "details":
                D("toggle", a);
                e = d;
                break;
              case "input":
                Za(a, d);
                e = Ya(a, d);
                D("invalid", a);
                break;
              case "option":
                e = d;
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!d.multiple };
                e = A({}, d, { value: void 0 });
                D("invalid", a);
                break;
              case "textarea":
                hb(a, d);
                e = gb(a, d);
                D("invalid", a);
                break;
              default:
                e = d;
            }
            ub(c, e);
            h = e;
            for (f2 in h) if (h.hasOwnProperty(f2)) {
              var k2 = h[f2];
              "style" === f2 ? sb(a, k2) : "dangerouslySetInnerHTML" === f2 ? (k2 = k2 ? k2.__html : void 0, null != k2 && nb(a, k2)) : "children" === f2 ? "string" === typeof k2 ? ("textarea" !== c || "" !== k2) && ob(a, k2) : "number" === typeof k2 && ob(a, "" + k2) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea.hasOwnProperty(f2) ? null != k2 && "onScroll" === f2 && D("scroll", a) : null != k2 && ta(a, f2, k2, g));
            }
            switch (c) {
              case "input":
                Va(a);
                db(a, d, false);
                break;
              case "textarea":
                Va(a);
                jb(a);
                break;
              case "option":
                null != d.value && a.setAttribute("value", "" + Sa(d.value));
                break;
              case "select":
                a.multiple = !!d.multiple;
                f2 = d.value;
                null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                  a,
                  !!d.multiple,
                  d.defaultValue,
                  true
                );
                break;
              default:
                "function" === typeof e.onClick && (a.onclick = Bf);
            }
            switch (c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                d = !!d.autoFocus;
                break a;
              case "img":
                d = true;
                break a;
              default:
                d = false;
            }
          }
          d && (b.flags |= 4);
        }
        null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      }
      S(b);
      return null;
    case 6:
      if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
      else {
        if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
        c = xh(wh.current);
        xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.memoizedProps;
          d[Of] = b;
          if (f2 = d.nodeValue !== c) {
            if (a = xg, null !== a) switch (a.tag) {
              case 3:
                Af(d.nodeValue, c, 0 !== (a.mode & 1));
                break;
              case 5:
                true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
            }
          }
          f2 && (b.flags |= 4);
        } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
      }
      S(b);
      return null;
    case 13:
      E(L);
      d = b.memoizedState;
      if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
        if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
        else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
          if (null === a) {
            if (!f2) throw Error(p(318));
            f2 = b.memoizedState;
            f2 = null !== f2 ? f2.dehydrated : null;
            if (!f2) throw Error(p(317));
            f2[Of] = b;
          } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
          S(b);
          f2 = false;
        } else null !== zg && (Fj(zg), zg = null), f2 = true;
        if (!f2) return b.flags & 65536 ? b : null;
      }
      if (0 !== (b.flags & 128)) return b.lanes = c, b;
      d = null !== d;
      d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
      null !== b.updateQueue && (b.flags |= 4);
      S(b);
      return null;
    case 4:
      return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
    case 10:
      return ah(b.type._context), S(b), null;
    case 17:
      return Zf(b.type) && $f(), S(b), null;
    case 19:
      E(L);
      f2 = b.memoizedState;
      if (null === f2) return S(b), null;
      d = 0 !== (b.flags & 128);
      g = f2.rendering;
      if (null === g) if (d) Dj(f2, false);
      else {
        if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
          g = Ch(a);
          if (null !== g) {
            b.flags |= 128;
            Dj(f2, false);
            d = g.updateQueue;
            null !== d && (b.updateQueue = d, b.flags |= 4);
            b.subtreeFlags = 0;
            d = c;
            for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
            G(L, L.current & 1 | 2);
            return b.child;
          }
          a = a.sibling;
        }
        null !== f2.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
      }
      else {
        if (!d) if (a = Ch(g), null !== a) {
          if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I) return S(b), null;
        } else 2 * B() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
        f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
      }
      if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
      S(b);
      return null;
    case 22:
    case 23:
      return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(p(156, b.tag));
}
function Ij(a, b) {
  wg(b);
  switch (b.tag) {
    case 1:
      return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 3:
      return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
    case 5:
      return Bh(b), null;
    case 13:
      E(L);
      a = b.memoizedState;
      if (null !== a && null !== a.dehydrated) {
        if (null === b.alternate) throw Error(p(340));
        Ig();
      }
      a = b.flags;
      return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 19:
      return E(L), null;
    case 4:
      return zh(), null;
    case 10:
      return ah(b.type._context), null;
    case 22:
    case 23:
      return Hj(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Jj = false, U = false, Kj = "function" === typeof WeakSet ? WeakSet : Set, V = null;
function Lj(a, b) {
  var c = a.ref;
  if (null !== c) if ("function" === typeof c) try {
    c(null);
  } catch (d) {
    W(a, b, d);
  }
  else c.current = null;
}
function Mj(a, b, c) {
  try {
    c();
  } catch (d) {
    W(a, b, d);
  }
}
var Nj = false;
function Oj(a, b) {
  Cf = dd;
  a = Me();
  if (Ne(a)) {
    if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
    else a: {
      c = (c = a.ownerDocument) && c.defaultView || window;
      var d = c.getSelection && c.getSelection();
      if (d && 0 !== d.rangeCount) {
        c = d.anchorNode;
        var e = d.anchorOffset, f2 = d.focusNode;
        d = d.focusOffset;
        try {
          c.nodeType, f2.nodeType;
        } catch (F2) {
          c = null;
          break a;
        }
        var g = 0, h = -1, k2 = -1, l2 = 0, m2 = 0, q2 = a, r2 = null;
        b: for (; ; ) {
          for (var y2; ; ) {
            q2 !== c || 0 !== e && 3 !== q2.nodeType || (h = g + e);
            q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k2 = g + d);
            3 === q2.nodeType && (g += q2.nodeValue.length);
            if (null === (y2 = q2.firstChild)) break;
            r2 = q2;
            q2 = y2;
          }
          for (; ; ) {
            if (q2 === a) break b;
            r2 === c && ++l2 === e && (h = g);
            r2 === f2 && ++m2 === d && (k2 = g);
            if (null !== (y2 = q2.nextSibling)) break;
            q2 = r2;
            r2 = q2.parentNode;
          }
          q2 = y2;
        }
        c = -1 === h || -1 === k2 ? null : { start: h, end: k2 };
      } else c = null;
    }
    c = c || { start: 0, end: 0 };
  } else c = null;
  Df = { focusedElem: a, selectionRange: c };
  dd = false;
  for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
  else for (; null !== V; ) {
    b = V;
    try {
      var n2 = b.alternate;
      if (0 !== (b.flags & 1024)) switch (b.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (null !== n2) {
            var t2 = n2.memoizedProps, J2 = n2.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J2);
            x2.__reactInternalSnapshotBeforeUpdate = w2;
          }
          break;
        case 3:
          var u2 = b.stateNode.containerInfo;
          1 === u2.nodeType ? u2.textContent = "" : 9 === u2.nodeType && u2.documentElement && u2.removeChild(u2.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(p(163));
      }
    } catch (F2) {
      W(b, b.return, F2);
    }
    a = b.sibling;
    if (null !== a) {
      a.return = b.return;
      V = a;
      break;
    }
    V = b.return;
  }
  n2 = Nj;
  Nj = false;
  return n2;
}
function Pj(a, b, c) {
  var d = b.updateQueue;
  d = null !== d ? d.lastEffect : null;
  if (null !== d) {
    var e = d = d.next;
    do {
      if ((e.tag & a) === a) {
        var f2 = e.destroy;
        e.destroy = void 0;
        void 0 !== f2 && Mj(b, c, f2);
      }
      e = e.next;
    } while (e !== d);
  }
}
function Qj(a, b) {
  b = b.updateQueue;
  b = null !== b ? b.lastEffect : null;
  if (null !== b) {
    var c = b = b.next;
    do {
      if ((c.tag & a) === a) {
        var d = c.create;
        c.destroy = d();
      }
      c = c.next;
    } while (c !== b);
  }
}
function Rj(a) {
  var b = a.ref;
  if (null !== b) {
    var c = a.stateNode;
    switch (a.tag) {
      case 5:
        a = c;
        break;
      default:
        a = c;
    }
    "function" === typeof b ? b(a) : b.current = a;
  }
}
function Sj(a) {
  var b = a.alternate;
  null !== b && (a.alternate = null, Sj(b));
  a.child = null;
  a.deletions = null;
  a.sibling = null;
  5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
  a.stateNode = null;
  a.return = null;
  a.dependencies = null;
  a.memoizedProps = null;
  a.memoizedState = null;
  a.pendingProps = null;
  a.stateNode = null;
  a.updateQueue = null;
}
function Tj(a) {
  return 5 === a.tag || 3 === a.tag || 4 === a.tag;
}
function Uj(a) {
  a: for (; ; ) {
    for (; null === a.sibling; ) {
      if (null === a.return || Tj(a.return)) return null;
      a = a.return;
    }
    a.sibling.return = a.return;
    for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
      if (a.flags & 2) continue a;
      if (null === a.child || 4 === a.tag) continue a;
      else a.child.return = a, a = a.child;
    }
    if (!(a.flags & 2)) return a.stateNode;
  }
}
function Vj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
  else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
}
function Wj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
  else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
}
var X = null, Xj = false;
function Yj(a, b, c) {
  for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
}
function Zj(a, b, c) {
  if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
    lc.onCommitFiberUnmount(kc, c);
  } catch (h) {
  }
  switch (c.tag) {
    case 5:
      U || Lj(c, b);
    case 6:
      var d = X, e = Xj;
      X = null;
      Yj(a, b, c);
      X = d;
      Xj = e;
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
      break;
    case 18:
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
      break;
    case 4:
      d = X;
      e = Xj;
      X = c.stateNode.containerInfo;
      Xj = true;
      Yj(a, b, c);
      X = d;
      Xj = e;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
        e = d = d.next;
        do {
          var f2 = e, g = f2.destroy;
          f2 = f2.tag;
          void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
          e = e.next;
        } while (e !== d);
      }
      Yj(a, b, c);
      break;
    case 1:
      if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
        d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
      } catch (h) {
        W(c, b, h);
      }
      Yj(a, b, c);
      break;
    case 21:
      Yj(a, b, c);
      break;
    case 22:
      c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
      break;
    default:
      Yj(a, b, c);
  }
}
function ak(a) {
  var b = a.updateQueue;
  if (null !== b) {
    a.updateQueue = null;
    var c = a.stateNode;
    null === c && (c = a.stateNode = new Kj());
    b.forEach(function(b2) {
      var d = bk.bind(null, a, b2);
      c.has(b2) || (c.add(b2), b2.then(d, d));
    });
  }
}
function ck(a, b) {
  var c = b.deletions;
  if (null !== c) for (var d = 0; d < c.length; d++) {
    var e = c[d];
    try {
      var f2 = a, g = b, h = g;
      a: for (; null !== h; ) {
        switch (h.tag) {
          case 5:
            X = h.stateNode;
            Xj = false;
            break a;
          case 3:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
          case 4:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
        }
        h = h.return;
      }
      if (null === X) throw Error(p(160));
      Zj(f2, g, e);
      X = null;
      Xj = false;
      var k2 = e.alternate;
      null !== k2 && (k2.return = null);
      e.return = null;
    } catch (l2) {
      W(e, b, l2);
    }
  }
  if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
}
function dk(a, b) {
  var c = a.alternate, d = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      ck(b, a);
      ek(a);
      if (d & 4) {
        try {
          Pj(3, a, a.return), Qj(3, a);
        } catch (t2) {
          W(a, a.return, t2);
        }
        try {
          Pj(5, a, a.return);
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 1:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      break;
    case 5:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      if (a.flags & 32) {
        var e = a.stateNode;
        try {
          ob(e, "");
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      if (d & 4 && (e = a.stateNode, null != e)) {
        var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h = a.type, k2 = a.updateQueue;
        a.updateQueue = null;
        if (null !== k2) try {
          "input" === h && "radio" === f2.type && null != f2.name && ab(e, f2);
          vb(h, g);
          var l2 = vb(h, f2);
          for (g = 0; g < k2.length; g += 2) {
            var m2 = k2[g], q2 = k2[g + 1];
            "style" === m2 ? sb(e, q2) : "dangerouslySetInnerHTML" === m2 ? nb(e, q2) : "children" === m2 ? ob(e, q2) : ta(e, m2, q2, l2);
          }
          switch (h) {
            case "input":
              bb(e, f2);
              break;
            case "textarea":
              ib(e, f2);
              break;
            case "select":
              var r2 = e._wrapperState.wasMultiple;
              e._wrapperState.wasMultiple = !!f2.multiple;
              var y2 = f2.value;
              null != y2 ? fb(e, !!f2.multiple, y2, false) : r2 !== !!f2.multiple && (null != f2.defaultValue ? fb(
                e,
                !!f2.multiple,
                f2.defaultValue,
                true
              ) : fb(e, !!f2.multiple, f2.multiple ? [] : "", false));
          }
          e[Pf] = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 6:
      ck(b, a);
      ek(a);
      if (d & 4) {
        if (null === a.stateNode) throw Error(p(162));
        e = a.stateNode;
        f2 = a.memoizedProps;
        try {
          e.nodeValue = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 3:
      ck(b, a);
      ek(a);
      if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
        bd(b.containerInfo);
      } catch (t2) {
        W(a, a.return, t2);
      }
      break;
    case 4:
      ck(b, a);
      ek(a);
      break;
    case 13:
      ck(b, a);
      ek(a);
      e = a.child;
      e.flags & 8192 && (f2 = null !== e.memoizedState, e.stateNode.isHidden = f2, !f2 || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
      d & 4 && ak(a);
      break;
    case 22:
      m2 = null !== c && null !== c.memoizedState;
      a.mode & 1 ? (U = (l2 = U) || m2, ck(b, a), U = l2) : ck(b, a);
      ek(a);
      if (d & 8192) {
        l2 = null !== a.memoizedState;
        if ((a.stateNode.isHidden = l2) && !m2 && 0 !== (a.mode & 1)) for (V = a, m2 = a.child; null !== m2; ) {
          for (q2 = V = m2; null !== V; ) {
            r2 = V;
            y2 = r2.child;
            switch (r2.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Pj(4, r2, r2.return);
                break;
              case 1:
                Lj(r2, r2.return);
                var n2 = r2.stateNode;
                if ("function" === typeof n2.componentWillUnmount) {
                  d = r2;
                  c = r2.return;
                  try {
                    b = d, n2.props = b.memoizedProps, n2.state = b.memoizedState, n2.componentWillUnmount();
                  } catch (t2) {
                    W(d, c, t2);
                  }
                }
                break;
              case 5:
                Lj(r2, r2.return);
                break;
              case 22:
                if (null !== r2.memoizedState) {
                  gk(q2);
                  continue;
                }
            }
            null !== y2 ? (y2.return = r2, V = y2) : gk(q2);
          }
          m2 = m2.sibling;
        }
        a: for (m2 = null, q2 = a; ; ) {
          if (5 === q2.tag) {
            if (null === m2) {
              m2 = q2;
              try {
                e = q2.stateNode, l2 ? (f2 = e.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h = q2.stateNode, k2 = q2.memoizedProps.style, g = void 0 !== k2 && null !== k2 && k2.hasOwnProperty("display") ? k2.display : null, h.style.display = rb("display", g));
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
          } else if (6 === q2.tag) {
            if (null === m2) try {
              q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
            } catch (t2) {
              W(a, a.return, t2);
            }
          } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
            q2.child.return = q2;
            q2 = q2.child;
            continue;
          }
          if (q2 === a) break a;
          for (; null === q2.sibling; ) {
            if (null === q2.return || q2.return === a) break a;
            m2 === q2 && (m2 = null);
            q2 = q2.return;
          }
          m2 === q2 && (m2 = null);
          q2.sibling.return = q2.return;
          q2 = q2.sibling;
        }
      }
      break;
    case 19:
      ck(b, a);
      ek(a);
      d & 4 && ak(a);
      break;
    case 21:
      break;
    default:
      ck(
        b,
        a
      ), ek(a);
  }
}
function ek(a) {
  var b = a.flags;
  if (b & 2) {
    try {
      a: {
        for (var c = a.return; null !== c; ) {
          if (Tj(c)) {
            var d = c;
            break a;
          }
          c = c.return;
        }
        throw Error(p(160));
      }
      switch (d.tag) {
        case 5:
          var e = d.stateNode;
          d.flags & 32 && (ob(e, ""), d.flags &= -33);
          var f2 = Uj(a);
          Wj(a, f2, e);
          break;
        case 3:
        case 4:
          var g = d.stateNode.containerInfo, h = Uj(a);
          Vj(a, h, g);
          break;
        default:
          throw Error(p(161));
      }
    } catch (k2) {
      W(a, a.return, k2);
    }
    a.flags &= -3;
  }
  b & 4096 && (a.flags &= -4097);
}
function hk(a, b, c) {
  V = a;
  ik(a);
}
function ik(a, b, c) {
  for (var d = 0 !== (a.mode & 1); null !== V; ) {
    var e = V, f2 = e.child;
    if (22 === e.tag && d) {
      var g = null !== e.memoizedState || Jj;
      if (!g) {
        var h = e.alternate, k2 = null !== h && null !== h.memoizedState || U;
        h = Jj;
        var l2 = U;
        Jj = g;
        if ((U = k2) && !l2) for (V = e; null !== V; ) g = V, k2 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k2 ? (k2.return = g, V = k2) : jk(e);
        for (; null !== f2; ) V = f2, ik(f2), f2 = f2.sibling;
        V = e;
        Jj = h;
        U = l2;
      }
      kk(a);
    } else 0 !== (e.subtreeFlags & 8772) && null !== f2 ? (f2.return = e, V = f2) : kk(a);
  }
}
function kk(a) {
  for (; null !== V; ) {
    var b = V;
    if (0 !== (b.flags & 8772)) {
      var c = b.alternate;
      try {
        if (0 !== (b.flags & 8772)) switch (b.tag) {
          case 0:
          case 11:
          case 15:
            U || Qj(5, b);
            break;
          case 1:
            var d = b.stateNode;
            if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
            else {
              var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
              d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
            }
            var f2 = b.updateQueue;
            null !== f2 && sh(b, f2, d);
            break;
          case 3:
            var g = b.updateQueue;
            if (null !== g) {
              c = null;
              if (null !== b.child) switch (b.child.tag) {
                case 5:
                  c = b.child.stateNode;
                  break;
                case 1:
                  c = b.child.stateNode;
              }
              sh(b, g, c);
            }
            break;
          case 5:
            var h = b.stateNode;
            if (null === c && b.flags & 4) {
              c = h;
              var k2 = b.memoizedProps;
              switch (b.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  k2.autoFocus && c.focus();
                  break;
                case "img":
                  k2.src && (c.src = k2.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (null === b.memoizedState) {
              var l2 = b.alternate;
              if (null !== l2) {
                var m2 = l2.memoizedState;
                if (null !== m2) {
                  var q2 = m2.dehydrated;
                  null !== q2 && bd(q2);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(p(163));
        }
        U || b.flags & 512 && Rj(b);
      } catch (r2) {
        W(b, b.return, r2);
      }
    }
    if (b === a) {
      V = null;
      break;
    }
    c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function gk(a) {
  for (; null !== V; ) {
    var b = V;
    if (b === a) {
      V = null;
      break;
    }
    var c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function jk(a) {
  for (; null !== V; ) {
    var b = V;
    try {
      switch (b.tag) {
        case 0:
        case 11:
        case 15:
          var c = b.return;
          try {
            Qj(4, b);
          } catch (k2) {
            W(b, c, k2);
          }
          break;
        case 1:
          var d = b.stateNode;
          if ("function" === typeof d.componentDidMount) {
            var e = b.return;
            try {
              d.componentDidMount();
            } catch (k2) {
              W(b, e, k2);
            }
          }
          var f2 = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, f2, k2);
          }
          break;
        case 5:
          var g = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, g, k2);
          }
      }
    } catch (k2) {
      W(b, b.return, k2);
    }
    if (b === a) {
      V = null;
      break;
    }
    var h = b.sibling;
    if (null !== h) {
      h.return = b.return;
      V = h;
      break;
    }
    V = b.return;
  }
}
var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = Infinity, uk = null, Oi = false, Pi = null, Ri = null, vk = false, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
function R() {
  return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
}
function yi(a) {
  if (0 === (a.mode & 1)) return 1;
  if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
  if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
  a = C;
  if (0 !== a) return a;
  a = window.event;
  a = void 0 === a ? 16 : jd(a.type);
  return a;
}
function gi(a, b, c, d) {
  if (50 < yk) throw yk = 0, zk = null, Error(p(185));
  Ac(a, c, d);
  if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
}
function Dk(a, b) {
  var c = a.callbackNode;
  wc(a, b);
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
  else if (b = d & -d, a.callbackPriority !== b) {
    null != c && bc(c);
    if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
      0 === (K & 6) && jg();
    }), c = null;
    else {
      switch (Dc(d)) {
        case 1:
          c = fc;
          break;
        case 4:
          c = gc;
          break;
        case 16:
          c = hc;
          break;
        case 536870912:
          c = jc;
          break;
        default:
          c = hc;
      }
      c = Fk(c, Gk.bind(null, a));
    }
    a.callbackPriority = b;
    a.callbackNode = c;
  }
}
function Gk(a, b) {
  Ak = -1;
  Bk = 0;
  if (0 !== (K & 6)) throw Error(p(327));
  var c = a.callbackNode;
  if (Hk() && a.callbackNode !== c) return null;
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) return null;
  if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
  else {
    b = d;
    var e = K;
    K |= 2;
    var f2 = Jk();
    if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
    do
      try {
        Lk();
        break;
      } catch (h) {
        Mk(a, h);
      }
    while (1);
    $g();
    mk.current = f2;
    K = e;
    null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
  }
  if (0 !== b) {
    2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
    if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
    if (6 === b) Ck(a, d);
    else {
      e = a.current.alternate;
      if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f2 = xc(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
      a.finishedWork = e;
      a.finishedLanes = d;
      switch (b) {
        case 0:
        case 1:
          throw Error(p(345));
        case 2:
          Pk(a, tk, uk);
          break;
        case 3:
          Ck(a, d);
          if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
            if (0 !== uc(a, 0)) break;
            e = a.suspendedLanes;
            if ((e & d) !== d) {
              R();
              a.pingedLanes |= a.suspendedLanes & e;
              break;
            }
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 4:
          Ck(a, d);
          if ((d & 4194240) === d) break;
          b = a.eventTimes;
          for (e = -1; 0 < d; ) {
            var g = 31 - oc(d);
            f2 = 1 << g;
            g = b[g];
            g > e && (e = g);
            d &= ~f2;
          }
          d = e;
          d = B() - d;
          d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
          if (10 < d) {
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 5:
          Pk(a, tk, uk);
          break;
        default:
          throw Error(p(329));
      }
    }
  }
  Dk(a, B());
  return a.callbackNode === c ? Gk.bind(null, a) : null;
}
function Nk(a, b) {
  var c = sk;
  a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
  a = Ik(a, b);
  2 !== a && (b = tk, tk = c, null !== b && Fj(b));
  return a;
}
function Fj(a) {
  null === tk ? tk = a : tk.push.apply(tk, a);
}
function Ok(a) {
  for (var b = a; ; ) {
    if (b.flags & 16384) {
      var c = b.updateQueue;
      if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
        var e = c[d], f2 = e.getSnapshot;
        e = e.value;
        try {
          if (!He(f2(), e)) return false;
        } catch (g) {
          return false;
        }
      }
    }
    c = b.child;
    if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
    else {
      if (b === a) break;
      for (; null === b.sibling; ) {
        if (null === b.return || b.return === a) return true;
        b = b.return;
      }
      b.sibling.return = b.return;
      b = b.sibling;
    }
  }
  return true;
}
function Ck(a, b) {
  b &= ~rk;
  b &= ~qk;
  a.suspendedLanes |= b;
  a.pingedLanes &= ~b;
  for (a = a.expirationTimes; 0 < b; ) {
    var c = 31 - oc(b), d = 1 << c;
    a[c] = -1;
    b &= ~d;
  }
}
function Ek(a) {
  if (0 !== (K & 6)) throw Error(p(327));
  Hk();
  var b = uc(a, 0);
  if (0 === (b & 1)) return Dk(a, B()), null;
  var c = Ik(a, b);
  if (0 !== a.tag && 2 === c) {
    var d = xc(a);
    0 !== d && (b = d, c = Nk(a, d));
  }
  if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
  if (6 === c) throw Error(p(345));
  a.finishedWork = a.current.alternate;
  a.finishedLanes = b;
  Pk(a, tk, uk);
  Dk(a, B());
  return null;
}
function Qk(a, b) {
  var c = K;
  K |= 1;
  try {
    return a(b);
  } finally {
    K = c, 0 === K && (Gj = B() + 500, fg && jg());
  }
}
function Rk(a) {
  null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
  var b = K;
  K |= 1;
  var c = ok.transition, d = C;
  try {
    if (ok.transition = null, C = 1, a) return a();
  } finally {
    C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
  }
}
function Hj() {
  fj = ej.current;
  E(ej);
}
function Kk(a, b) {
  a.finishedWork = null;
  a.finishedLanes = 0;
  var c = a.timeoutHandle;
  -1 !== c && (a.timeoutHandle = -1, Gf(c));
  if (null !== Y) for (c = Y.return; null !== c; ) {
    var d = c;
    wg(d);
    switch (d.tag) {
      case 1:
        d = d.type.childContextTypes;
        null !== d && void 0 !== d && $f();
        break;
      case 3:
        zh();
        E(Wf);
        E(H);
        Eh();
        break;
      case 5:
        Bh(d);
        break;
      case 4:
        zh();
        break;
      case 13:
        E(L);
        break;
      case 19:
        E(L);
        break;
      case 10:
        ah(d.type._context);
        break;
      case 22:
      case 23:
        Hj();
    }
    c = c.return;
  }
  Q = a;
  Y = a = Pg(a.current, null);
  Z = fj = b;
  T = 0;
  pk = null;
  rk = qk = rh = 0;
  tk = sk = null;
  if (null !== fh) {
    for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
      c.interleaved = null;
      var e = d.next, f2 = c.pending;
      if (null !== f2) {
        var g = f2.next;
        f2.next = e;
        d.next = g;
      }
      c.pending = d;
    }
    fh = null;
  }
  return a;
}
function Mk(a, b) {
  do {
    var c = Y;
    try {
      $g();
      Fh.current = Rh;
      if (Ih) {
        for (var d = M.memoizedState; null !== d; ) {
          var e = d.queue;
          null !== e && (e.pending = null);
          d = d.next;
        }
        Ih = false;
      }
      Hh = 0;
      O = N = M = null;
      Jh = false;
      Kh = 0;
      nk.current = null;
      if (null === c || null === c.return) {
        T = 1;
        pk = b;
        Y = null;
        break;
      }
      a: {
        var f2 = a, g = c.return, h = c, k2 = b;
        b = Z;
        h.flags |= 32768;
        if (null !== k2 && "object" === typeof k2 && "function" === typeof k2.then) {
          var l2 = k2, m2 = h, q2 = m2.tag;
          if (0 === (m2.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
            var r2 = m2.alternate;
            r2 ? (m2.updateQueue = r2.updateQueue, m2.memoizedState = r2.memoizedState, m2.lanes = r2.lanes) : (m2.updateQueue = null, m2.memoizedState = null);
          }
          var y2 = Ui(g);
          if (null !== y2) {
            y2.flags &= -257;
            Vi(y2, g, h, f2, b);
            y2.mode & 1 && Si(f2, l2, b);
            b = y2;
            k2 = l2;
            var n2 = b.updateQueue;
            if (null === n2) {
              var t2 = /* @__PURE__ */ new Set();
              t2.add(k2);
              b.updateQueue = t2;
            } else n2.add(k2);
            break a;
          } else {
            if (0 === (b & 1)) {
              Si(f2, l2, b);
              tj();
              break a;
            }
            k2 = Error(p(426));
          }
        } else if (I && h.mode & 1) {
          var J2 = Ui(g);
          if (null !== J2) {
            0 === (J2.flags & 65536) && (J2.flags |= 256);
            Vi(J2, g, h, f2, b);
            Jg(Ji(k2, h));
            break a;
          }
        }
        f2 = k2 = Ji(k2, h);
        4 !== T && (T = 2);
        null === sk ? sk = [f2] : sk.push(f2);
        f2 = g;
        do {
          switch (f2.tag) {
            case 3:
              f2.flags |= 65536;
              b &= -b;
              f2.lanes |= b;
              var x2 = Ni(f2, k2, b);
              ph(f2, x2);
              break a;
            case 1:
              h = k2;
              var w2 = f2.type, u2 = f2.stateNode;
              if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u2 && "function" === typeof u2.componentDidCatch && (null === Ri || !Ri.has(u2)))) {
                f2.flags |= 65536;
                b &= -b;
                f2.lanes |= b;
                var F2 = Qi(f2, h, b);
                ph(f2, F2);
                break a;
              }
          }
          f2 = f2.return;
        } while (null !== f2);
      }
      Sk(c);
    } catch (na) {
      b = na;
      Y === c && null !== c && (Y = c = c.return);
      continue;
    }
    break;
  } while (1);
}
function Jk() {
  var a = mk.current;
  mk.current = Rh;
  return null === a ? Rh : a;
}
function tj() {
  if (0 === T || 3 === T || 2 === T) T = 4;
  null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
}
function Ik(a, b) {
  var c = K;
  K |= 2;
  var d = Jk();
  if (Q !== a || Z !== b) uk = null, Kk(a, b);
  do
    try {
      Tk();
      break;
    } catch (e) {
      Mk(a, e);
    }
  while (1);
  $g();
  K = c;
  mk.current = d;
  if (null !== Y) throw Error(p(261));
  Q = null;
  Z = 0;
  return T;
}
function Tk() {
  for (; null !== Y; ) Uk(Y);
}
function Lk() {
  for (; null !== Y && !cc(); ) Uk(Y);
}
function Uk(a) {
  var b = Vk(a.alternate, a, fj);
  a.memoizedProps = a.pendingProps;
  null === b ? Sk(a) : Y = b;
  nk.current = null;
}
function Sk(a) {
  var b = a;
  do {
    var c = b.alternate;
    a = b.return;
    if (0 === (b.flags & 32768)) {
      if (c = Ej(c, b, fj), null !== c) {
        Y = c;
        return;
      }
    } else {
      c = Ij(c, b);
      if (null !== c) {
        c.flags &= 32767;
        Y = c;
        return;
      }
      if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
      else {
        T = 6;
        Y = null;
        return;
      }
    }
    b = b.sibling;
    if (null !== b) {
      Y = b;
      return;
    }
    Y = b = a;
  } while (null !== b);
  0 === T && (T = 5);
}
function Pk(a, b, c) {
  var d = C, e = ok.transition;
  try {
    ok.transition = null, C = 1, Wk(a, b, c, d);
  } finally {
    ok.transition = e, C = d;
  }
  return null;
}
function Wk(a, b, c, d) {
  do
    Hk();
  while (null !== wk);
  if (0 !== (K & 6)) throw Error(p(327));
  c = a.finishedWork;
  var e = a.finishedLanes;
  if (null === c) return null;
  a.finishedWork = null;
  a.finishedLanes = 0;
  if (c === a.current) throw Error(p(177));
  a.callbackNode = null;
  a.callbackPriority = 0;
  var f2 = c.lanes | c.childLanes;
  Bc(a, f2);
  a === Q && (Y = Q = null, Z = 0);
  0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
    Hk();
    return null;
  }));
  f2 = 0 !== (c.flags & 15990);
  if (0 !== (c.subtreeFlags & 15990) || f2) {
    f2 = ok.transition;
    ok.transition = null;
    var g = C;
    C = 1;
    var h = K;
    K |= 4;
    nk.current = null;
    Oj(a, c);
    dk(c, a);
    Oe(Df);
    dd = !!Cf;
    Df = Cf = null;
    a.current = c;
    hk(c);
    dc();
    K = h;
    C = g;
    ok.transition = f2;
  } else a.current = c;
  vk && (vk = false, wk = a, xk = e);
  f2 = a.pendingLanes;
  0 === f2 && (Ri = null);
  mc(c.stateNode);
  Dk(a, B());
  if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
  if (Oi) throw Oi = false, a = Pi, Pi = null, a;
  0 !== (xk & 1) && 0 !== a.tag && Hk();
  f2 = a.pendingLanes;
  0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
  jg();
  return null;
}
function Hk() {
  if (null !== wk) {
    var a = Dc(xk), b = ok.transition, c = C;
    try {
      ok.transition = null;
      C = 16 > a ? 16 : a;
      if (null === wk) var d = false;
      else {
        a = wk;
        wk = null;
        xk = 0;
        if (0 !== (K & 6)) throw Error(p(331));
        var e = K;
        K |= 4;
        for (V = a.current; null !== V; ) {
          var f2 = V, g = f2.child;
          if (0 !== (V.flags & 16)) {
            var h = f2.deletions;
            if (null !== h) {
              for (var k2 = 0; k2 < h.length; k2++) {
                var l2 = h[k2];
                for (V = l2; null !== V; ) {
                  var m2 = V;
                  switch (m2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(8, m2, f2);
                  }
                  var q2 = m2.child;
                  if (null !== q2) q2.return = m2, V = q2;
                  else for (; null !== V; ) {
                    m2 = V;
                    var r2 = m2.sibling, y2 = m2.return;
                    Sj(m2);
                    if (m2 === l2) {
                      V = null;
                      break;
                    }
                    if (null !== r2) {
                      r2.return = y2;
                      V = r2;
                      break;
                    }
                    V = y2;
                  }
                }
              }
              var n2 = f2.alternate;
              if (null !== n2) {
                var t2 = n2.child;
                if (null !== t2) {
                  n2.child = null;
                  do {
                    var J2 = t2.sibling;
                    t2.sibling = null;
                    t2 = J2;
                  } while (null !== t2);
                }
              }
              V = f2;
            }
          }
          if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V = g;
          else b: for (; null !== V; ) {
            f2 = V;
            if (0 !== (f2.flags & 2048)) switch (f2.tag) {
              case 0:
              case 11:
              case 15:
                Pj(9, f2, f2.return);
            }
            var x2 = f2.sibling;
            if (null !== x2) {
              x2.return = f2.return;
              V = x2;
              break b;
            }
            V = f2.return;
          }
        }
        var w2 = a.current;
        for (V = w2; null !== V; ) {
          g = V;
          var u2 = g.child;
          if (0 !== (g.subtreeFlags & 2064) && null !== u2) u2.return = g, V = u2;
          else b: for (g = w2; null !== V; ) {
            h = V;
            if (0 !== (h.flags & 2048)) try {
              switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Qj(9, h);
              }
            } catch (na) {
              W(h, h.return, na);
            }
            if (h === g) {
              V = null;
              break b;
            }
            var F2 = h.sibling;
            if (null !== F2) {
              F2.return = h.return;
              V = F2;
              break b;
            }
            V = h.return;
          }
        }
        K = e;
        jg();
        if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
          lc.onPostCommitFiberRoot(kc, a);
        } catch (na) {
        }
        d = true;
      }
      return d;
    } finally {
      C = c, ok.transition = b;
    }
  }
  return false;
}
function Xk(a, b, c) {
  b = Ji(c, b);
  b = Ni(a, b, 1);
  a = nh(a, b, 1);
  b = R();
  null !== a && (Ac(a, 1, b), Dk(a, b));
}
function W(a, b, c) {
  if (3 === a.tag) Xk(a, a, c);
  else for (; null !== b; ) {
    if (3 === b.tag) {
      Xk(b, a, c);
      break;
    } else if (1 === b.tag) {
      var d = b.stateNode;
      if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
        a = Ji(c, a);
        a = Qi(b, a, 1);
        b = nh(b, a, 1);
        a = R();
        null !== b && (Ac(b, 1, a), Dk(b, a));
        break;
      }
    }
    b = b.return;
  }
}
function Ti(a, b, c) {
  var d = a.pingCache;
  null !== d && d.delete(b);
  b = R();
  a.pingedLanes |= a.suspendedLanes & c;
  Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
  Dk(a, b);
}
function Yk(a, b) {
  0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
  var c = R();
  a = ih(a, b);
  null !== a && (Ac(a, b, c), Dk(a, c));
}
function uj(a) {
  var b = a.memoizedState, c = 0;
  null !== b && (c = b.retryLane);
  Yk(a, c);
}
function bk(a, b) {
  var c = 0;
  switch (a.tag) {
    case 13:
      var d = a.stateNode;
      var e = a.memoizedState;
      null !== e && (c = e.retryLane);
      break;
    case 19:
      d = a.stateNode;
      break;
    default:
      throw Error(p(314));
  }
  null !== d && d.delete(b);
  Yk(a, c);
}
var Vk;
Vk = function(a, b, c) {
  if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
  else {
    if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
    dh = 0 !== (a.flags & 131072) ? true : false;
  }
  else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
  b.lanes = 0;
  switch (b.tag) {
    case 2:
      var d = b.type;
      ij(a, b);
      a = b.pendingProps;
      var e = Yf(b, H.current);
      ch(b, c);
      e = Nh(null, b, d, a, e, c);
      var f2 = Sh();
      b.flags |= 1;
      "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I && f2 && vg(b), Xi(null, b, e, c), b = b.child);
      return b;
    case 16:
      d = b.elementType;
      a: {
        ij(a, b);
        a = b.pendingProps;
        e = d._init;
        d = e(d._payload);
        b.type = d;
        e = b.tag = Zk(d);
        a = Ci(d, a);
        switch (e) {
          case 0:
            b = cj(null, b, d, a, c);
            break a;
          case 1:
            b = hj(null, b, d, a, c);
            break a;
          case 11:
            b = Yi(null, b, d, a, c);
            break a;
          case 14:
            b = $i(null, b, d, Ci(d.type, a), c);
            break a;
        }
        throw Error(p(
          306,
          d,
          ""
        ));
      }
      return b;
    case 0:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
    case 1:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
    case 3:
      a: {
        kj(b);
        if (null === a) throw Error(p(387));
        d = b.pendingProps;
        f2 = b.memoizedState;
        e = f2.element;
        lh(a, b);
        qh(b, d, null, c);
        var g = b.memoizedState;
        d = g.element;
        if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
          e = Ji(Error(p(423)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else if (d !== e) {
          e = Ji(Error(p(424)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
        else {
          Ig();
          if (d === e) {
            b = Zi(a, b, c);
            break a;
          }
          Xi(a, b, d, c);
        }
        b = b.child;
      }
      return b;
    case 5:
      return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
    case 6:
      return null === a && Eg(b), null;
    case 13:
      return oj(a, b, c);
    case 4:
      return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
    case 11:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
    case 7:
      return Xi(a, b, b.pendingProps, c), b.child;
    case 8:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 12:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 10:
      a: {
        d = b.type._context;
        e = b.pendingProps;
        f2 = b.memoizedProps;
        g = e.value;
        G(Wg, d._currentValue);
        d._currentValue = g;
        if (null !== f2) if (He(f2.value, g)) {
          if (f2.children === e.children && !Wf.current) {
            b = Zi(a, b, c);
            break a;
          }
        } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
          var h = f2.dependencies;
          if (null !== h) {
            g = f2.child;
            for (var k2 = h.firstContext; null !== k2; ) {
              if (k2.context === d) {
                if (1 === f2.tag) {
                  k2 = mh(-1, c & -c);
                  k2.tag = 2;
                  var l2 = f2.updateQueue;
                  if (null !== l2) {
                    l2 = l2.shared;
                    var m2 = l2.pending;
                    null === m2 ? k2.next = k2 : (k2.next = m2.next, m2.next = k2);
                    l2.pending = k2;
                  }
                }
                f2.lanes |= c;
                k2 = f2.alternate;
                null !== k2 && (k2.lanes |= c);
                bh(
                  f2.return,
                  c,
                  b
                );
                h.lanes |= c;
                break;
              }
              k2 = k2.next;
            }
          } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
          else if (18 === f2.tag) {
            g = f2.return;
            if (null === g) throw Error(p(341));
            g.lanes |= c;
            h = g.alternate;
            null !== h && (h.lanes |= c);
            bh(g, c, b);
            g = f2.sibling;
          } else g = f2.child;
          if (null !== g) g.return = f2;
          else for (g = f2; null !== g; ) {
            if (g === b) {
              g = null;
              break;
            }
            f2 = g.sibling;
            if (null !== f2) {
              f2.return = g.return;
              g = f2;
              break;
            }
            g = g.return;
          }
          f2 = g;
        }
        Xi(a, b, e.children, c);
        b = b.child;
      }
      return b;
    case 9:
      return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
    case 14:
      return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
    case 15:
      return bj(a, b, b.type, b.pendingProps, c);
    case 17:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
    case 19:
      return xj(a, b, c);
    case 22:
      return dj(a, b, c);
  }
  throw Error(p(156, b.tag));
};
function Fk(a, b) {
  return ac(a, b);
}
function $k(a, b, c, d) {
  this.tag = a;
  this.key = c;
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
  this.index = 0;
  this.ref = null;
  this.pendingProps = b;
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
  this.mode = d;
  this.subtreeFlags = this.flags = 0;
  this.deletions = null;
  this.childLanes = this.lanes = 0;
  this.alternate = null;
}
function Bg(a, b, c, d) {
  return new $k(a, b, c, d);
}
function aj(a) {
  a = a.prototype;
  return !(!a || !a.isReactComponent);
}
function Zk(a) {
  if ("function" === typeof a) return aj(a) ? 1 : 0;
  if (void 0 !== a && null !== a) {
    a = a.$$typeof;
    if (a === Da) return 11;
    if (a === Ga) return 14;
  }
  return 2;
}
function Pg(a, b) {
  var c = a.alternate;
  null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
  c.flags = a.flags & 14680064;
  c.childLanes = a.childLanes;
  c.lanes = a.lanes;
  c.child = a.child;
  c.memoizedProps = a.memoizedProps;
  c.memoizedState = a.memoizedState;
  c.updateQueue = a.updateQueue;
  b = a.dependencies;
  c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
  c.sibling = a.sibling;
  c.index = a.index;
  c.ref = a.ref;
  return c;
}
function Rg(a, b, c, d, e, f2) {
  var g = 2;
  d = a;
  if ("function" === typeof a) aj(a) && (g = 1);
  else if ("string" === typeof a) g = 5;
  else a: switch (a) {
    case ya:
      return Tg(c.children, e, f2, b);
    case za:
      g = 8;
      e |= 8;
      break;
    case Aa:
      return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f2, a;
    case Ea:
      return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f2, a;
    case Fa:
      return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f2, a;
    case Ia:
      return pj(c, e, f2, b);
    default:
      if ("object" === typeof a && null !== a) switch (a.$$typeof) {
        case Ba:
          g = 10;
          break a;
        case Ca:
          g = 9;
          break a;
        case Da:
          g = 11;
          break a;
        case Ga:
          g = 14;
          break a;
        case Ha:
          g = 16;
          d = null;
          break a;
      }
      throw Error(p(130, null == a ? a : typeof a, ""));
  }
  b = Bg(g, c, b, e);
  b.elementType = a;
  b.type = d;
  b.lanes = f2;
  return b;
}
function Tg(a, b, c, d) {
  a = Bg(7, a, d, b);
  a.lanes = c;
  return a;
}
function pj(a, b, c, d) {
  a = Bg(22, a, d, b);
  a.elementType = Ia;
  a.lanes = c;
  a.stateNode = { isHidden: false };
  return a;
}
function Qg(a, b, c) {
  a = Bg(6, a, null, b);
  a.lanes = c;
  return a;
}
function Sg(a, b, c) {
  b = Bg(4, null !== a.children ? a.children : [], a.key, b);
  b.lanes = c;
  b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
  return b;
}
function al(a, b, c, d, e) {
  this.tag = b;
  this.containerInfo = a;
  this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
  this.timeoutHandle = -1;
  this.callbackNode = this.pendingContext = this.context = null;
  this.callbackPriority = 0;
  this.eventTimes = zc(0);
  this.expirationTimes = zc(-1);
  this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
  this.entanglements = zc(0);
  this.identifierPrefix = d;
  this.onRecoverableError = e;
  this.mutableSourceEagerHydrationData = null;
}
function bl(a, b, c, d, e, f2, g, h, k2) {
  a = new al(a, b, c, h, k2);
  1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
  f2 = Bg(3, null, null, b);
  a.current = f2;
  f2.stateNode = a;
  f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
  kh(f2);
  return a;
}
function cl(a, b, c) {
  var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
  return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
}
function dl(a) {
  if (!a) return Vf;
  a = a._reactInternals;
  a: {
    if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
    var b = a;
    do {
      switch (b.tag) {
        case 3:
          b = b.stateNode.context;
          break a;
        case 1:
          if (Zf(b.type)) {
            b = b.stateNode.__reactInternalMemoizedMergedChildContext;
            break a;
          }
      }
      b = b.return;
    } while (null !== b);
    throw Error(p(171));
  }
  if (1 === a.tag) {
    var c = a.type;
    if (Zf(c)) return bg(a, c, b);
  }
  return b;
}
function el(a, b, c, d, e, f2, g, h, k2) {
  a = bl(c, d, true, a, e, f2, g, h, k2);
  a.context = dl(null);
  c = a.current;
  d = R();
  e = yi(c);
  f2 = mh(d, e);
  f2.callback = void 0 !== b && null !== b ? b : null;
  nh(c, f2, e);
  a.current.lanes = e;
  Ac(a, e, d);
  Dk(a, d);
  return a;
}
function fl(a, b, c, d) {
  var e = b.current, f2 = R(), g = yi(e);
  c = dl(c);
  null === b.context ? b.context = c : b.pendingContext = c;
  b = mh(f2, g);
  b.payload = { element: a };
  d = void 0 === d ? null : d;
  null !== d && (b.callback = d);
  a = nh(e, b, g);
  null !== a && (gi(a, e, g, f2), oh(a, e, g));
  return g;
}
function gl(a) {
  a = a.current;
  if (!a.child) return null;
  switch (a.child.tag) {
    case 5:
      return a.child.stateNode;
    default:
      return a.child.stateNode;
  }
}
function hl(a, b) {
  a = a.memoizedState;
  if (null !== a && null !== a.dehydrated) {
    var c = a.retryLane;
    a.retryLane = 0 !== c && c < b ? c : b;
  }
}
function il(a, b) {
  hl(a, b);
  (a = a.alternate) && hl(a, b);
}
function jl() {
  return null;
}
var kl = "function" === typeof reportError ? reportError : function(a) {
  console.error(a);
};
function ll(a) {
  this._internalRoot = a;
}
ml.prototype.render = ll.prototype.render = function(a) {
  var b = this._internalRoot;
  if (null === b) throw Error(p(409));
  fl(a, b, null, null);
};
ml.prototype.unmount = ll.prototype.unmount = function() {
  var a = this._internalRoot;
  if (null !== a) {
    this._internalRoot = null;
    var b = a.containerInfo;
    Rk(function() {
      fl(null, a, null, null);
    });
    b[uf] = null;
  }
};
function ml(a) {
  this._internalRoot = a;
}
ml.prototype.unstable_scheduleHydration = function(a) {
  if (a) {
    var b = Hc();
    a = { blockedOn: null, target: a, priority: b };
    for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
    Qc.splice(c, 0, a);
    0 === c && Vc(a);
  }
};
function nl(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
}
function ol(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
}
function pl() {
}
function ql(a, b, c, d, e) {
  if (e) {
    if ("function" === typeof d) {
      var f2 = d;
      d = function() {
        var a2 = gl(g);
        f2.call(a2);
      };
    }
    var g = el(b, d, a, 0, null, false, false, "", pl);
    a._reactRootContainer = g;
    a[uf] = g.current;
    sf(8 === a.nodeType ? a.parentNode : a);
    Rk();
    return g;
  }
  for (; e = a.lastChild; ) a.removeChild(e);
  if ("function" === typeof d) {
    var h = d;
    d = function() {
      var a2 = gl(k2);
      h.call(a2);
    };
  }
  var k2 = bl(a, 0, false, null, null, false, false, "", pl);
  a._reactRootContainer = k2;
  a[uf] = k2.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  Rk(function() {
    fl(b, k2, c, d);
  });
  return k2;
}
function rl(a, b, c, d, e) {
  var f2 = c._reactRootContainer;
  if (f2) {
    var g = f2;
    if ("function" === typeof e) {
      var h = e;
      e = function() {
        var a2 = gl(g);
        h.call(a2);
      };
    }
    fl(b, g, a, e);
  } else g = ql(c, b, a, e, d);
  return gl(g);
}
Ec = function(a) {
  switch (a.tag) {
    case 3:
      var b = a.stateNode;
      if (b.current.memoizedState.isDehydrated) {
        var c = tc(b.pendingLanes);
        0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
      }
      break;
    case 13:
      Rk(function() {
        var b2 = ih(a, 1);
        if (null !== b2) {
          var c2 = R();
          gi(b2, a, 1, c2);
        }
      }), il(a, 1);
  }
};
Fc = function(a) {
  if (13 === a.tag) {
    var b = ih(a, 134217728);
    if (null !== b) {
      var c = R();
      gi(b, a, 134217728, c);
    }
    il(a, 134217728);
  }
};
Gc = function(a) {
  if (13 === a.tag) {
    var b = yi(a), c = ih(a, b);
    if (null !== c) {
      var d = R();
      gi(c, a, b, d);
    }
    il(a, b);
  }
};
Hc = function() {
  return C;
};
Ic = function(a, b) {
  var c = C;
  try {
    return C = a, b();
  } finally {
    C = c;
  }
};
yb = function(a, b, c) {
  switch (b) {
    case "input":
      bb(a, c);
      b = c.name;
      if ("radio" === c.type && null != b) {
        for (c = a; c.parentNode; ) c = c.parentNode;
        c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
        for (b = 0; b < c.length; b++) {
          var d = c[b];
          if (d !== a && d.form === a.form) {
            var e = Db(d);
            if (!e) throw Error(p(90));
            Wa(d);
            bb(d, e);
          }
        }
      }
      break;
    case "textarea":
      ib(a, c);
      break;
    case "select":
      b = c.value, null != b && fb(a, !!c.multiple, b, false);
  }
};
Gb = Qk;
Hb = Rk;
var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] }, tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
  a = Zb(a);
  return null === a ? null : a.stateNode;
}, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
  var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!vl.isDisabled && vl.supportsFiber) try {
    kc = vl.inject(ul), lc = vl;
  } catch (a) {
  }
}
reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
reactDom_production_min.createPortal = function(a, b) {
  var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
  if (!nl(b)) throw Error(p(200));
  return cl(a, b, null, c);
};
reactDom_production_min.createRoot = function(a, b) {
  if (!nl(a)) throw Error(p(299));
  var c = false, d = "", e = kl;
  null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
  b = bl(a, 1, false, null, null, c, false, d, e);
  a[uf] = b.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  return new ll(b);
};
reactDom_production_min.findDOMNode = function(a) {
  if (null == a) return null;
  if (1 === a.nodeType) return a;
  var b = a._reactInternals;
  if (void 0 === b) {
    if ("function" === typeof a.render) throw Error(p(188));
    a = Object.keys(a).join(",");
    throw Error(p(268, a));
  }
  a = Zb(b);
  a = null === a ? null : a.stateNode;
  return a;
};
reactDom_production_min.flushSync = function(a) {
  return Rk(a);
};
reactDom_production_min.hydrate = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, true, c);
};
reactDom_production_min.hydrateRoot = function(a, b, c) {
  if (!nl(a)) throw Error(p(405));
  var d = null != c && c.hydratedSources || null, e = false, f2 = "", g = kl;
  null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
  b = el(b, null, a, 1, null != c ? c : null, e, false, f2, g);
  a[uf] = b.current;
  sf(a);
  if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
    c,
    e
  );
  return new ml(b);
};
reactDom_production_min.render = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, false, c);
};
reactDom_production_min.unmountComponentAtNode = function(a) {
  if (!ol(a)) throw Error(p(40));
  return a._reactRootContainer ? (Rk(function() {
    rl(null, null, a, false, function() {
      a._reactRootContainer = null;
      a[uf] = null;
    });
  }), true) : false;
};
reactDom_production_min.unstable_batchedUpdates = Qk;
reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
  if (!ol(c)) throw Error(p(200));
  if (null == a || void 0 === a._reactInternals) throw Error(p(38));
  return rl(a, b, c, false, d);
};
reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
function checkDCE() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
    return;
  }
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    console.error(err);
  }
}
{
  checkDCE();
  reactDom.exports = reactDom_production_min;
}
var reactDomExports = reactDom.exports;
var createRoot;
var m = reactDomExports;
{
  createRoot = m.createRoot;
  m.hydrateRoot;
}
const scriptRel = function detectScriptRel() {
  const relList = typeof document !== "undefined" && document.createElement("link").relList;
  return relList && relList.supports && relList.supports("modulepreload") ? "modulepreload" : "preload";
}();
const assetsURL = function(dep, importerUrl) {
  return new URL(dep, importerUrl).href;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    const links = document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
    promise = Promise.allSettled(
      deps.map((dep) => {
        dep = assetsURL(dep, importerUrl);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        const isBaseRelative = !!importerUrl;
        if (isBaseRelative) {
          for (let i = links.length - 1; i >= 0; i--) {
            const link2 = links[i];
            if (link2.href === dep && (!isCss || link2.rel === "stylesheet")) {
              return;
            }
          }
        } else if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e = new Event("vite:preloadError", {
      cancelable: true
    });
    e.payload = err;
    window.dispatchEvent(e);
    if (!e.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
const isString$1 = (obj) => typeof obj === "string";
const defer = () => {
  let res;
  let rej;
  const promise = new Promise((resolve, reject) => {
    res = resolve;
    rej = reject;
  });
  promise.resolve = res;
  promise.reject = rej;
  return promise;
};
const makeString = (object) => {
  if (object == null) return "";
  return String(object);
};
const copy = (a, s, t2) => {
  a.forEach((m2) => {
    if (s[m2]) t2[m2] = s[m2];
  });
};
const lastOfPathSeparatorRegExp = /###/g;
const cleanKey = (key) => key && key.includes("###") ? key.replace(lastOfPathSeparatorRegExp, ".") : key;
const canNotTraverseDeeper = (object) => !object || isString$1(object);
const getLastOfPath = (object, path, Empty) => {
  const stack = !isString$1(path) ? path : path.split(".");
  let stackIndex = 0;
  while (stackIndex < stack.length - 1) {
    if (canNotTraverseDeeper(object)) return {};
    const key = cleanKey(stack[stackIndex]);
    if (!object[key] && Empty) object[key] = new Empty();
    if (Object.prototype.hasOwnProperty.call(object, key)) {
      object = object[key];
    } else {
      object = {};
    }
    ++stackIndex;
  }
  if (canNotTraverseDeeper(object)) return {};
  return {
    obj: object,
    k: cleanKey(stack[stackIndex])
  };
};
const setPath = (object, path, newValue) => {
  const {
    obj,
    k: k2
  } = getLastOfPath(object, path, Object);
  if (obj !== void 0 || path.length === 1) {
    obj[k2] = newValue;
    return;
  }
  let e = path[path.length - 1];
  let p2 = path.slice(0, path.length - 1);
  let last = getLastOfPath(object, p2, Object);
  while (last.obj === void 0 && p2.length) {
    e = `${p2[p2.length - 1]}.${e}`;
    p2 = p2.slice(0, p2.length - 1);
    last = getLastOfPath(object, p2, Object);
    if (last?.obj && typeof last.obj[`${last.k}.${e}`] !== "undefined") {
      last.obj = void 0;
    }
  }
  last.obj[`${last.k}.${e}`] = newValue;
};
const pushPath = (object, path, newValue, concat) => {
  const {
    obj,
    k: k2
  } = getLastOfPath(object, path, Object);
  obj[k2] = obj[k2] || [];
  obj[k2].push(newValue);
};
const getPath = (object, path) => {
  const {
    obj,
    k: k2
  } = getLastOfPath(object, path);
  if (!obj) return void 0;
  if (!Object.prototype.hasOwnProperty.call(obj, k2)) return void 0;
  return obj[k2];
};
const getPathWithDefaults = (data, defaultData, key) => {
  const value = getPath(data, key);
  if (value !== void 0) {
    return value;
  }
  return getPath(defaultData, key);
};
const deepExtend = (target, source, overwrite) => {
  for (const prop in source) {
    if (prop !== "__proto__" && prop !== "constructor") {
      if (Object.prototype.hasOwnProperty.call(target, prop)) {
        if (isString$1(target[prop]) || target[prop] instanceof String || isString$1(source[prop]) || source[prop] instanceof String) {
          if (overwrite) target[prop] = source[prop];
        } else {
          deepExtend(target[prop], source[prop], overwrite);
        }
      } else {
        target[prop] = source[prop];
      }
    }
  }
  return target;
};
const regexEscape = (str) => str.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
const _entityMap = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#x2F;"
};
const escape = (data) => {
  if (isString$1(data)) {
    return data.replace(/[&<>"'\/]/g, (s) => _entityMap[s]);
  }
  return data;
};
class RegExpCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.regExpMap = /* @__PURE__ */ new Map();
    this.regExpQueue = [];
  }
  getRegExp(pattern) {
    const regExpFromCache = this.regExpMap.get(pattern);
    if (regExpFromCache !== void 0) {
      return regExpFromCache;
    }
    const regExpNew = new RegExp(pattern);
    if (this.regExpQueue.length === this.capacity) {
      this.regExpMap.delete(this.regExpQueue.shift());
    }
    this.regExpMap.set(pattern, regExpNew);
    this.regExpQueue.push(pattern);
    return regExpNew;
  }
}
const chars = [" ", ",", "?", "!", ";"];
const looksLikeObjectPathRegExpCache = new RegExpCache(20);
const looksLikeObjectPath = (key, nsSeparator, keySeparator) => {
  nsSeparator = nsSeparator || "";
  keySeparator = keySeparator || "";
  const possibleChars = chars.filter((c) => !nsSeparator.includes(c) && !keySeparator.includes(c));
  if (possibleChars.length === 0) return true;
  const r2 = looksLikeObjectPathRegExpCache.getRegExp(`(${possibleChars.map((c) => c === "?" ? "\\?" : c).join("|")})`);
  let matched = !r2.test(key);
  if (!matched) {
    const ki2 = key.indexOf(keySeparator);
    if (ki2 > 0 && !r2.test(key.substring(0, ki2))) {
      matched = true;
    }
  }
  return matched;
};
const deepFind = (obj, path, keySeparator = ".") => {
  if (!obj) return void 0;
  if (obj[path]) {
    if (!Object.prototype.hasOwnProperty.call(obj, path)) return void 0;
    return obj[path];
  }
  const tokens = path.split(keySeparator);
  let current = obj;
  for (let i = 0; i < tokens.length; ) {
    if (!current || typeof current !== "object") {
      return void 0;
    }
    let next;
    let nextPath = "";
    for (let j = i; j < tokens.length; ++j) {
      if (j !== i) {
        nextPath += keySeparator;
      }
      nextPath += tokens[j];
      next = current[nextPath];
      if (next !== void 0) {
        if (["string", "number", "boolean"].includes(typeof next) && j < tokens.length - 1) {
          continue;
        }
        i += j - i + 1;
        break;
      }
    }
    current = next;
  }
  return current;
};
const getCleanedCode = (code) => code?.replace(/_/g, "-");
const consoleLogger = {
  type: "logger",
  log(args) {
    this.output("log", args);
  },
  warn(args) {
    this.output("warn", args);
  },
  error(args) {
    this.output("error", args);
  },
  output(type, args) {
    console?.[type]?.apply?.(console, args);
  }
};
class Logger {
  constructor(concreteLogger, options = {}) {
    this.init(concreteLogger, options);
  }
  init(concreteLogger, options = {}) {
    this.prefix = options.prefix || "i18next:";
    this.logger = concreteLogger || consoleLogger;
    this.options = options;
    this.debug = options.debug;
  }
  log(...args) {
    return this.forward(args, "log", "", true);
  }
  warn(...args) {
    return this.forward(args, "warn", "", true);
  }
  error(...args) {
    return this.forward(args, "error", "");
  }
  deprecate(...args) {
    return this.forward(args, "warn", "WARNING DEPRECATED: ", true);
  }
  forward(args, lvl, prefix, debugOnly) {
    if (debugOnly && !this.debug) return null;
    args = args.map((a) => isString$1(a) ? a.replace(/[\r\n\x00-\x1F\x7F]/g, " ") : a);
    if (isString$1(args[0])) args[0] = `${prefix}${this.prefix} ${args[0]}`;
    return this.logger[lvl](args);
  }
  create(moduleName) {
    return new Logger(this.logger, {
      ...{
        prefix: `${this.prefix}:${moduleName}:`
      },
      ...this.options
    });
  }
  clone(options) {
    options = options || this.options;
    options.prefix = options.prefix || this.prefix;
    return new Logger(this.logger, options);
  }
}
var baseLogger = new Logger();
class EventEmitter {
  constructor() {
    this.observers = {};
  }
  on(events, listener) {
    events.split(" ").forEach((event) => {
      if (!this.observers[event]) this.observers[event] = /* @__PURE__ */ new Map();
      const numListeners = this.observers[event].get(listener) || 0;
      this.observers[event].set(listener, numListeners + 1);
    });
    return this;
  }
  off(event, listener) {
    if (!this.observers[event]) return;
    if (!listener) {
      delete this.observers[event];
      return;
    }
    this.observers[event].delete(listener);
  }
  once(event, listener) {
    const wrapper = (...args) => {
      listener(...args);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
    return this;
  }
  emit(event, ...args) {
    if (this.observers[event]) {
      const cloned = Array.from(this.observers[event].entries());
      cloned.forEach(([observer, numTimesAdded]) => {
        for (let i = 0; i < numTimesAdded; i++) {
          observer(...args);
        }
      });
    }
    if (this.observers["*"]) {
      const cloned = Array.from(this.observers["*"].entries());
      cloned.forEach(([observer, numTimesAdded]) => {
        for (let i = 0; i < numTimesAdded; i++) {
          observer(event, ...args);
        }
      });
    }
  }
}
class ResourceStore extends EventEmitter {
  constructor(data, options = {
    ns: ["translation"],
    defaultNS: "translation"
  }) {
    super();
    this.data = data || {};
    this.options = options;
    if (this.options.keySeparator === void 0) {
      this.options.keySeparator = ".";
    }
    if (this.options.ignoreJSONStructure === void 0) {
      this.options.ignoreJSONStructure = true;
    }
  }
  addNamespaces(ns) {
    if (!this.options.ns.includes(ns)) {
      this.options.ns.push(ns);
    }
  }
  removeNamespaces(ns) {
    const index2 = this.options.ns.indexOf(ns);
    if (index2 > -1) {
      this.options.ns.splice(index2, 1);
    }
  }
  getResource(lng, ns, key, options = {}) {
    const keySeparator = options.keySeparator !== void 0 ? options.keySeparator : this.options.keySeparator;
    const ignoreJSONStructure = options.ignoreJSONStructure !== void 0 ? options.ignoreJSONStructure : this.options.ignoreJSONStructure;
    let path;
    if (lng.includes(".")) {
      path = lng.split(".");
    } else {
      path = [lng, ns];
      if (key) {
        if (Array.isArray(key)) {
          path.push(...key);
        } else if (isString$1(key) && keySeparator) {
          path.push(...key.split(keySeparator));
        } else {
          path.push(key);
        }
      }
    }
    const result = getPath(this.data, path);
    if (!result && !ns && !key && lng.includes(".")) {
      lng = path[0];
      ns = path[1];
      key = path.slice(2).join(".");
    }
    if (result || !ignoreJSONStructure || !isString$1(key)) return result;
    return deepFind(this.data?.[lng]?.[ns], key, keySeparator);
  }
  addResource(lng, ns, key, value, options = {
    silent: false
  }) {
    const keySeparator = options.keySeparator !== void 0 ? options.keySeparator : this.options.keySeparator;
    let path = [lng, ns];
    if (key) path = path.concat(keySeparator ? key.split(keySeparator) : key);
    if (lng.includes(".")) {
      path = lng.split(".");
      value = ns;
      ns = path[1];
    }
    this.addNamespaces(ns);
    setPath(this.data, path, value);
    if (!options.silent) this.emit("added", lng, ns, key, value);
  }
  addResources(lng, ns, resources, options = {
    silent: false
  }) {
    for (const m2 in resources) {
      if (isString$1(resources[m2]) || Array.isArray(resources[m2])) this.addResource(lng, ns, m2, resources[m2], {
        silent: true
      });
    }
    if (!options.silent) this.emit("added", lng, ns, resources);
  }
  addResourceBundle(lng, ns, resources, deep, overwrite, options = {
    silent: false,
    skipCopy: false
  }) {
    let path = [lng, ns];
    if (lng.includes(".")) {
      path = lng.split(".");
      deep = resources;
      resources = ns;
      ns = path[1];
    }
    this.addNamespaces(ns);
    let pack = getPath(this.data, path) || {};
    if (!options.skipCopy) resources = JSON.parse(JSON.stringify(resources));
    if (deep) {
      deepExtend(pack, resources, overwrite);
    } else {
      pack = {
        ...pack,
        ...resources
      };
    }
    setPath(this.data, path, pack);
    if (!options.silent) this.emit("added", lng, ns, resources);
  }
  removeResourceBundle(lng, ns) {
    if (this.hasResourceBundle(lng, ns)) {
      delete this.data[lng][ns];
    }
    this.removeNamespaces(ns);
    this.emit("removed", lng, ns);
  }
  hasResourceBundle(lng, ns) {
    return this.getResource(lng, ns) !== void 0;
  }
  getResourceBundle(lng, ns) {
    if (!ns) ns = this.options.defaultNS;
    return this.getResource(lng, ns);
  }
  getDataByLanguage(lng) {
    return this.data[lng];
  }
  hasLanguageSomeTranslations(lng) {
    const data = this.getDataByLanguage(lng);
    const n2 = data && Object.keys(data) || [];
    return !!n2.find((v2) => data[v2] && Object.keys(data[v2]).length > 0);
  }
  toJSON() {
    return this.data;
  }
}
var postProcessor = {
  processors: {},
  addPostProcessor(module) {
    this.processors[module.name] = module;
  },
  handle(processors, value, key, options, translator) {
    processors.forEach((processor) => {
      value = this.processors[processor]?.process(value, key, options, translator) ?? value;
    });
    return value;
  }
};
const PATH_KEY = Symbol("i18next/PATH_KEY");
function createProxy() {
  const state = [];
  const handler = /* @__PURE__ */ Object.create(null);
  let proxy;
  handler.get = (target, key) => {
    proxy?.revoke?.();
    if (key === PATH_KEY) return state;
    state.push(key);
    proxy = Proxy.revocable(target, handler);
    return proxy.proxy;
  };
  return Proxy.revocable(/* @__PURE__ */ Object.create(null), handler).proxy;
}
function keysFromSelector(selector, opts) {
  const {
    [PATH_KEY]: path
  } = selector(createProxy());
  const keySeparator = opts?.keySeparator ?? ".";
  const nsSeparator = opts?.nsSeparator ?? ":";
  const strict = opts?.enableSelector === "strict";
  if (path.length > 1 && nsSeparator) {
    const ns = opts?.ns;
    const nsList = strict ? Array.isArray(ns) ? ns : ns ? [ns] : null : Array.isArray(ns) ? ns : null;
    if (nsList) {
      const candidates = strict ? nsList : nsList.length > 1 ? nsList.slice(1) : [];
      if (candidates.includes(path[0])) {
        return `${path[0]}${nsSeparator}${path.slice(1).join(keySeparator)}`;
      }
    }
  }
  return path.join(keySeparator);
}
const shouldHandleAsObject = (res) => !isString$1(res) && typeof res !== "boolean" && typeof res !== "number";
class Translator extends EventEmitter {
  constructor(services, options = {}) {
    super();
    copy(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], services, this);
    this.options = options;
    if (this.options.keySeparator === void 0) {
      this.options.keySeparator = ".";
    }
    this.logger = baseLogger.create("translator");
    this.checkedLoadedFor = {};
  }
  changeLanguage(lng) {
    if (lng) this.language = lng;
  }
  exists(key, o = {
    interpolation: {}
  }) {
    const opt = {
      ...o
    };
    if (key == null) return false;
    const resolved = this.resolve(key, opt);
    if (resolved?.res === void 0) return false;
    const isObject2 = shouldHandleAsObject(resolved.res);
    if (opt.returnObjects === false && isObject2) {
      return false;
    }
    return true;
  }
  extractFromKey(key, opt) {
    let nsSeparator = opt.nsSeparator !== void 0 ? opt.nsSeparator : this.options.nsSeparator;
    if (nsSeparator === void 0) nsSeparator = ":";
    const keySeparator = opt.keySeparator !== void 0 ? opt.keySeparator : this.options.keySeparator;
    let namespaces = opt.ns || this.options.defaultNS || [];
    const wouldCheckForNsInKey = nsSeparator && key.includes(nsSeparator);
    const seemsNaturalLanguage = !this.options.userDefinedKeySeparator && !opt.keySeparator && !this.options.userDefinedNsSeparator && !opt.nsSeparator && !looksLikeObjectPath(key, nsSeparator, keySeparator);
    if (wouldCheckForNsInKey && !seemsNaturalLanguage) {
      const m2 = key.match(this.interpolator.nestingRegexp);
      if (m2 && m2.length > 0) {
        return {
          key,
          namespaces: isString$1(namespaces) ? [namespaces] : namespaces
        };
      }
      const parts = key.split(nsSeparator);
      if (nsSeparator !== keySeparator || nsSeparator === keySeparator && this.options.ns.includes(parts[0])) namespaces = parts.shift();
      key = parts.join(keySeparator);
    }
    return {
      key,
      namespaces: isString$1(namespaces) ? [namespaces] : namespaces
    };
  }
  translate(keys2, o, lastKey) {
    let opt = typeof o === "object" ? {
      ...o
    } : o;
    if (typeof opt !== "object" && this.options.overloadTranslationOptionHandler) {
      opt = this.options.overloadTranslationOptionHandler(arguments);
    }
    if (typeof opt === "object") opt = {
      ...opt
    };
    if (!opt) opt = {};
    if (keys2 == null) return "";
    if (typeof keys2 === "function") keys2 = keysFromSelector(keys2, {
      ...this.options,
      ...opt
    });
    if (!Array.isArray(keys2)) keys2 = [String(keys2)];
    keys2 = keys2.map((k2) => typeof k2 === "function" ? keysFromSelector(k2, {
      ...this.options,
      ...opt
    }) : String(k2));
    const returnDetails = opt.returnDetails !== void 0 ? opt.returnDetails : this.options.returnDetails;
    const keySeparator = opt.keySeparator !== void 0 ? opt.keySeparator : this.options.keySeparator;
    const {
      key,
      namespaces
    } = this.extractFromKey(keys2[keys2.length - 1], opt);
    const namespace = namespaces[namespaces.length - 1];
    let nsSeparator = opt.nsSeparator !== void 0 ? opt.nsSeparator : this.options.nsSeparator;
    if (nsSeparator === void 0) nsSeparator = ":";
    const lng = opt.lng || this.language;
    const appendNamespaceToCIMode = opt.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
    if (lng?.toLowerCase() === "cimode") {
      if (appendNamespaceToCIMode) {
        if (returnDetails) {
          return {
            res: `${namespace}${nsSeparator}${key}`,
            usedKey: key,
            exactUsedKey: key,
            usedLng: lng,
            usedNS: namespace,
            usedParams: this.getUsedParamsDetails(opt)
          };
        }
        return `${namespace}${nsSeparator}${key}`;
      }
      if (returnDetails) {
        return {
          res: key,
          usedKey: key,
          exactUsedKey: key,
          usedLng: lng,
          usedNS: namespace,
          usedParams: this.getUsedParamsDetails(opt)
        };
      }
      return key;
    }
    const resolved = this.resolve(keys2, opt);
    let res = resolved?.res;
    const resUsedKey = resolved?.usedKey || key;
    const resExactUsedKey = resolved?.exactUsedKey || key;
    const noObject = ["[object Number]", "[object Function]", "[object RegExp]"];
    const joinArrays = opt.joinArrays !== void 0 ? opt.joinArrays : this.options.joinArrays;
    const handleAsObjectInI18nFormat = !this.i18nFormat || this.i18nFormat.handleAsObject;
    const needsPluralHandling = opt.count !== void 0 && !isString$1(opt.count);
    const hasDefaultValue = Translator.hasDefaultValue(opt);
    const defaultValueSuffix = needsPluralHandling ? this.pluralResolver.getSuffix(lng, opt.count, opt) : "";
    const defaultValueSuffixOrdinalFallback = opt.ordinal && needsPluralHandling ? this.pluralResolver.getSuffix(lng, opt.count, {
      ordinal: false
    }) : "";
    const needsZeroSuffixLookup = needsPluralHandling && !opt.ordinal && opt.count === 0;
    const defaultValue = needsZeroSuffixLookup && opt[`defaultValue${this.options.pluralSeparator}zero`] || opt[`defaultValue${defaultValueSuffix}`] || opt[`defaultValue${defaultValueSuffixOrdinalFallback}`] || opt.defaultValue;
    let resForObjHndl = res;
    if (handleAsObjectInI18nFormat && !res && hasDefaultValue) {
      resForObjHndl = defaultValue;
    }
    const handleAsObject = shouldHandleAsObject(resForObjHndl);
    const resType = Object.prototype.toString.apply(resForObjHndl);
    if (handleAsObjectInI18nFormat && resForObjHndl && handleAsObject && !noObject.includes(resType) && !(isString$1(joinArrays) && Array.isArray(resForObjHndl))) {
      if (!opt.returnObjects && !this.options.returnObjects) {
        if (!this.options.returnedObjectHandler) {
          this.logger.warn("accessing an object - but returnObjects options is not enabled!");
        }
        const r2 = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(resUsedKey, resForObjHndl, {
          ...opt,
          ns: namespaces
        }) : `key '${key} (${this.language})' returned an object instead of string.`;
        if (returnDetails) {
          resolved.res = r2;
          resolved.usedParams = this.getUsedParamsDetails(opt);
          return resolved;
        }
        return r2;
      }
      if (keySeparator) {
        const resTypeIsArray = Array.isArray(resForObjHndl);
        const copy2 = resTypeIsArray ? [] : {};
        const newKeyToUse = resTypeIsArray ? resExactUsedKey : resUsedKey;
        for (const m2 in resForObjHndl) {
          if (Object.prototype.hasOwnProperty.call(resForObjHndl, m2)) {
            const deepKey = `${newKeyToUse}${keySeparator}${m2}`;
            if (hasDefaultValue && !res) {
              copy2[m2] = this.translate(deepKey, {
                ...opt,
                defaultValue: shouldHandleAsObject(defaultValue) ? defaultValue[m2] : void 0,
                ...{
                  joinArrays: false,
                  ns: namespaces
                }
              });
            } else {
              copy2[m2] = this.translate(deepKey, {
                ...opt,
                ...{
                  joinArrays: false,
                  ns: namespaces
                }
              });
            }
            if (copy2[m2] === deepKey) copy2[m2] = resForObjHndl[m2];
          }
        }
        res = copy2;
      }
    } else if (handleAsObjectInI18nFormat && isString$1(joinArrays) && Array.isArray(res)) {
      res = res.join(joinArrays);
      if (res) res = this.extendTranslation(res, keys2, opt, lastKey);
    } else {
      let usedDefault = false;
      let usedKey = false;
      if (!this.isValidLookup(res) && hasDefaultValue) {
        usedDefault = true;
        res = defaultValue;
      }
      if (!this.isValidLookup(res)) {
        usedKey = true;
        res = key;
      }
      const missingKeyNoValueFallbackToKey = opt.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey;
      const resForMissing = missingKeyNoValueFallbackToKey && usedKey ? void 0 : res;
      const updateMissing = hasDefaultValue && defaultValue !== res && this.options.updateMissing;
      if (usedKey || usedDefault || updateMissing) {
        this.logger.log(updateMissing ? "updateKey" : "missingKey", lng, namespace, needsPluralHandling && !updateMissing ? `${key}${this.pluralResolver.getSuffix(lng, opt.count, opt)}` : key, updateMissing ? defaultValue : res);
        if (keySeparator) {
          const fk2 = this.resolve(key, {
            ...opt,
            keySeparator: false
          });
          if (fk2 && fk2.res) this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.");
        }
        let lngs = [];
        const fallbackLngs = this.languageUtils.getFallbackCodes(this.options.fallbackLng, opt.lng || this.language);
        if (this.options.saveMissingTo === "fallback" && fallbackLngs && fallbackLngs[0]) {
          for (let i = 0; i < fallbackLngs.length; i++) {
            lngs.push(fallbackLngs[i]);
          }
        } else if (this.options.saveMissingTo === "all") {
          lngs = this.languageUtils.toResolveHierarchy(opt.lng || this.language);
        } else {
          lngs.push(opt.lng || this.language);
        }
        const send = (l2, k2, specificDefaultValue) => {
          const defaultForMissing = hasDefaultValue && specificDefaultValue !== res ? specificDefaultValue : resForMissing;
          if (this.options.missingKeyHandler) {
            this.options.missingKeyHandler(l2, namespace, k2, defaultForMissing, updateMissing, opt);
          } else if (this.backendConnector?.saveMissing) {
            this.backendConnector.saveMissing(l2, namespace, k2, defaultForMissing, updateMissing, opt);
          }
          this.emit("missingKey", l2, namespace, k2, res);
        };
        if (this.options.saveMissing) {
          if (this.options.saveMissingPlurals && needsPluralHandling) {
            lngs.forEach((language) => {
              const suffixes = this.pluralResolver.getSuffixes(language, opt);
              if (needsZeroSuffixLookup && opt[`defaultValue${this.options.pluralSeparator}zero`] && !suffixes.includes(`${this.options.pluralSeparator}zero`)) {
                suffixes.push(`${this.options.pluralSeparator}zero`);
              }
              suffixes.forEach((suffix) => {
                send([language], key + suffix, opt[`defaultValue${suffix}`] || defaultValue);
              });
            });
          } else {
            send(lngs, key, defaultValue);
          }
        }
      }
      res = this.extendTranslation(res, keys2, opt, resolved, lastKey);
      if (usedKey && res === key && this.options.appendNamespaceToMissingKey) {
        res = `${namespace}${nsSeparator}${key}`;
      }
      if ((usedKey || usedDefault) && this.options.parseMissingKeyHandler) {
        res = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${namespace}${nsSeparator}${key}` : key, usedDefault ? res : void 0, opt);
      }
    }
    if (returnDetails) {
      resolved.res = res;
      resolved.usedParams = this.getUsedParamsDetails(opt);
      return resolved;
    }
    return res;
  }
  extendTranslation(res, key, opt, resolved, lastKey) {
    if (this.i18nFormat?.parse) {
      res = this.i18nFormat.parse(res, {
        ...this.options.interpolation.defaultVariables,
        ...opt
      }, opt.lng || this.language || resolved.usedLng, resolved.usedNS, resolved.usedKey, {
        resolved
      });
    } else if (!opt.skipInterpolation) {
      if (opt.interpolation) this.interpolator.init({
        ...opt,
        ...{
          interpolation: {
            ...this.options.interpolation,
            ...opt.interpolation
          }
        }
      });
      const skipOnVariables = isString$1(res) && (opt?.interpolation?.skipOnVariables !== void 0 ? opt.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
      let nestBef;
      if (skipOnVariables) {
        const nb2 = res.match(this.interpolator.nestingRegexp);
        nestBef = nb2 && nb2.length;
      }
      let data = opt.replace && !isString$1(opt.replace) ? opt.replace : opt;
      if (this.options.interpolation.defaultVariables) data = {
        ...this.options.interpolation.defaultVariables,
        ...data
      };
      res = this.interpolator.interpolate(res, data, opt.lng || this.language || resolved.usedLng, opt);
      if (skipOnVariables) {
        const na = res.match(this.interpolator.nestingRegexp);
        const nestAft = na && na.length;
        if (nestBef < nestAft) opt.nest = false;
      }
      if (!opt.lng && resolved && resolved.res) opt.lng = this.language || resolved.usedLng;
      if (opt.nest !== false) res = this.interpolator.nest(res, (...args) => {
        if (lastKey?.[0] === args[0] && !opt.context) {
          this.logger.warn(`It seems you are nesting recursively key: ${args[0]} in key: ${key[0]}`);
          return null;
        }
        return this.translate(...args, key);
      }, opt);
      if (opt.interpolation) this.interpolator.reset();
    }
    const postProcess = opt.postProcess || this.options.postProcess;
    const postProcessorNames = isString$1(postProcess) ? [postProcess] : postProcess;
    if (res != null && postProcessorNames?.length && opt.applyPostProcessor !== false) {
      res = postProcessor.handle(postProcessorNames, res, key, this.options && this.options.postProcessPassResolved ? {
        i18nResolved: {
          ...resolved,
          usedParams: this.getUsedParamsDetails(opt)
        },
        ...opt
      } : opt, this);
    }
    return res;
  }
  resolve(keys2, opt = {}) {
    let found;
    let usedKey;
    let exactUsedKey;
    let usedLng;
    let usedNS;
    if (isString$1(keys2)) keys2 = [keys2];
    if (Array.isArray(keys2)) keys2 = keys2.map((k2) => typeof k2 === "function" ? keysFromSelector(k2, {
      ...this.options,
      ...opt
    }) : k2);
    keys2.forEach((k2) => {
      if (this.isValidLookup(found)) return;
      const extracted = this.extractFromKey(k2, opt);
      const key = extracted.key;
      usedKey = key;
      let namespaces = extracted.namespaces;
      if (this.options.fallbackNS) namespaces = namespaces.concat(this.options.fallbackNS);
      const needsPluralHandling = opt.count !== void 0 && !isString$1(opt.count);
      const needsZeroSuffixLookup = needsPluralHandling && !opt.ordinal && opt.count === 0;
      const needsContextHandling = opt.context !== void 0 && (isString$1(opt.context) || typeof opt.context === "number") && opt.context !== "";
      const codes = opt.lngs ? opt.lngs : this.languageUtils.toResolveHierarchy(opt.lng || this.language, opt.fallbackLng);
      namespaces.forEach((ns) => {
        if (this.isValidLookup(found)) return;
        usedNS = ns;
        if (!this.checkedLoadedFor[`${codes[0]}-${ns}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(usedNS)) {
          this.checkedLoadedFor[`${codes[0]}-${ns}`] = true;
          this.logger.warn(`key "${usedKey}" for languages "${codes.join(", ")}" won't get resolved as namespace "${usedNS}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
        }
        codes.forEach((code) => {
          if (this.isValidLookup(found)) return;
          usedLng = code;
          const finalKeys = [key];
          if (this.i18nFormat?.addLookupKeys) {
            this.i18nFormat.addLookupKeys(finalKeys, key, code, ns, opt);
          } else {
            let pluralSuffix;
            if (needsPluralHandling) pluralSuffix = this.pluralResolver.getSuffix(code, opt.count, opt);
            const zeroSuffix = `${this.options.pluralSeparator}zero`;
            const ordinalPrefix = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
            if (needsPluralHandling) {
              if (opt.ordinal && pluralSuffix.startsWith(ordinalPrefix)) {
                finalKeys.push(key + pluralSuffix.replace(ordinalPrefix, this.options.pluralSeparator));
              }
              finalKeys.push(key + pluralSuffix);
              if (needsZeroSuffixLookup) {
                finalKeys.push(key + zeroSuffix);
              }
            }
            if (needsContextHandling) {
              const contextKey = `${key}${this.options.contextSeparator || "_"}${opt.context}`;
              finalKeys.push(contextKey);
              if (needsPluralHandling) {
                if (opt.ordinal && pluralSuffix.startsWith(ordinalPrefix)) {
                  finalKeys.push(contextKey + pluralSuffix.replace(ordinalPrefix, this.options.pluralSeparator));
                }
                finalKeys.push(contextKey + pluralSuffix);
                if (needsZeroSuffixLookup) {
                  finalKeys.push(contextKey + zeroSuffix);
                }
              }
            }
          }
          let possibleKey;
          while (possibleKey = finalKeys.pop()) {
            if (!this.isValidLookup(found)) {
              exactUsedKey = possibleKey;
              found = this.getResource(code, ns, possibleKey, opt);
            }
          }
        });
      });
    });
    return {
      res: found,
      usedKey,
      exactUsedKey,
      usedLng,
      usedNS
    };
  }
  isValidLookup(res) {
    return res !== void 0 && !(!this.options.returnNull && res === null) && !(!this.options.returnEmptyString && res === "");
  }
  getResource(code, ns, key, options = {}) {
    if (this.i18nFormat?.getResource) return this.i18nFormat.getResource(code, ns, key, options);
    return this.resourceStore.getResource(code, ns, key, options);
  }
  getUsedParamsDetails(options = {}) {
    const optionsKeys = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"];
    const useOptionsReplaceForData = options.replace && !isString$1(options.replace);
    let data = useOptionsReplaceForData ? options.replace : options;
    if (useOptionsReplaceForData && typeof options.count !== "undefined") {
      data = {
        ...data,
        count: options.count
      };
    }
    if (this.options.interpolation.defaultVariables) {
      data = {
        ...this.options.interpolation.defaultVariables,
        ...data
      };
    }
    if (!useOptionsReplaceForData) {
      data = {
        ...data
      };
      for (const key of optionsKeys) {
        delete data[key];
      }
    }
    return data;
  }
  static hasDefaultValue(options) {
    const prefix = "defaultValue";
    for (const option in options) {
      if (Object.prototype.hasOwnProperty.call(options, option) && option.startsWith(prefix) && void 0 !== options[option]) {
        return true;
      }
    }
    return false;
  }
}
class LanguageUtil {
  constructor(options) {
    this.options = options;
    this.supportedLngs = this.options.supportedLngs || false;
    this.logger = baseLogger.create("languageUtils");
  }
  getScriptPartFromCode(code) {
    code = getCleanedCode(code);
    if (!code || !code.includes("-")) return null;
    const p2 = code.split("-");
    if (p2.length === 2) return null;
    p2.pop();
    if (p2[p2.length - 1].toLowerCase() === "x") return null;
    return this.formatLanguageCode(p2.join("-"));
  }
  getLanguagePartFromCode(code) {
    code = getCleanedCode(code);
    if (!code || !code.includes("-")) return code;
    const p2 = code.split("-");
    return this.formatLanguageCode(p2[0]);
  }
  formatLanguageCode(code) {
    if (isString$1(code) && code.includes("-")) {
      let formattedCode;
      try {
        formattedCode = Intl.getCanonicalLocales(code)[0];
      } catch (e) {
      }
      if (formattedCode && this.options.lowerCaseLng) {
        formattedCode = formattedCode.toLowerCase();
      }
      if (formattedCode) return formattedCode;
      if (this.options.lowerCaseLng) {
        return code.toLowerCase();
      }
      return code;
    }
    return this.options.cleanCode || this.options.lowerCaseLng ? code.toLowerCase() : code;
  }
  isSupportedCode(code) {
    if (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) {
      code = this.getLanguagePartFromCode(code);
    }
    return !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.includes(code);
  }
  getBestMatchFromCodes(codes) {
    if (!codes) return null;
    let found;
    codes.forEach((code) => {
      if (found) return;
      const cleanedLng = this.formatLanguageCode(code);
      if (!this.options.supportedLngs || this.isSupportedCode(cleanedLng)) found = cleanedLng;
    });
    if (!found && this.options.supportedLngs) {
      codes.forEach((code) => {
        if (found) return;
        const lngScOnly = this.getScriptPartFromCode(code);
        if (this.isSupportedCode(lngScOnly)) return found = lngScOnly;
        const lngOnly = this.getLanguagePartFromCode(code);
        if (this.isSupportedCode(lngOnly)) return found = lngOnly;
        found = this.options.supportedLngs.find((supportedLng) => {
          if (supportedLng === lngOnly) return true;
          if (!supportedLng.includes("-") && !lngOnly.includes("-")) return false;
          if (supportedLng.includes("-") && !lngOnly.includes("-") && supportedLng.slice(0, supportedLng.indexOf("-")) === lngOnly) return true;
          if (supportedLng.startsWith(lngOnly) && lngOnly.length > 1) return true;
          return false;
        });
      });
    }
    if (!found) found = this.getFallbackCodes(this.options.fallbackLng)[0];
    return found;
  }
  getFallbackCodes(fallbacks, code) {
    if (!fallbacks) return [];
    if (typeof fallbacks === "function") fallbacks = fallbacks(code);
    if (isString$1(fallbacks)) fallbacks = [fallbacks];
    if (Array.isArray(fallbacks)) return fallbacks;
    if (!code) return fallbacks.default || [];
    let found = fallbacks[code];
    if (!found) found = fallbacks[this.getScriptPartFromCode(code)];
    if (!found) found = fallbacks[this.formatLanguageCode(code)];
    if (!found) found = fallbacks[this.getLanguagePartFromCode(code)];
    if (!found) found = fallbacks.default;
    return found || [];
  }
  toResolveHierarchy(code, fallbackCode) {
    const fallbackCodes = this.getFallbackCodes((fallbackCode === false ? [] : fallbackCode) || this.options.fallbackLng || [], code);
    const codes = [];
    const addCode = (c) => {
      if (!c) return;
      if (this.isSupportedCode(c)) {
        codes.push(c);
      } else {
        this.logger.warn(`rejecting language code not found in supportedLngs: ${c}`);
      }
    };
    if (isString$1(code) && (code.includes("-") || code.includes("_"))) {
      if (this.options.load !== "languageOnly") addCode(this.formatLanguageCode(code));
      if (this.options.load !== "languageOnly" && this.options.load !== "currentOnly") addCode(this.getScriptPartFromCode(code));
      if (this.options.load !== "currentOnly") addCode(this.getLanguagePartFromCode(code));
    } else if (isString$1(code)) {
      addCode(this.formatLanguageCode(code));
    }
    fallbackCodes.forEach((fc2) => {
      if (!codes.includes(fc2)) addCode(this.formatLanguageCode(fc2));
    });
    return codes;
  }
}
const suffixesOrder = {
  zero: 0,
  one: 1,
  two: 2,
  few: 3,
  many: 4,
  other: 5
};
const dummyRule = {
  select: (count) => count === 1 ? "one" : "other",
  resolvedOptions: () => ({
    pluralCategories: ["one", "other"]
  })
};
class PluralResolver {
  constructor(languageUtils, options = {}) {
    this.languageUtils = languageUtils;
    this.options = options;
    this.logger = baseLogger.create("pluralResolver");
    this.pluralRulesCache = {};
  }
  clearCache() {
    this.pluralRulesCache = {};
  }
  getRule(code, options = {}) {
    const cleanedCode = getCleanedCode(code === "dev" ? "en" : code);
    const type = options.ordinal ? "ordinal" : "cardinal";
    const cacheKey = JSON.stringify({
      cleanedCode,
      type
    });
    if (cacheKey in this.pluralRulesCache) {
      return this.pluralRulesCache[cacheKey];
    }
    let rule;
    try {
      rule = new Intl.PluralRules(cleanedCode, {
        type
      });
    } catch (err) {
      if (typeof Intl === "undefined") {
        this.logger.error("No Intl support, please use an Intl polyfill!");
        return dummyRule;
      }
      if (!code.match(/-|_/)) return dummyRule;
      const lngPart = this.languageUtils.getLanguagePartFromCode(code);
      rule = this.getRule(lngPart, options);
    }
    this.pluralRulesCache[cacheKey] = rule;
    return rule;
  }
  needsPlural(code, options = {}) {
    let rule = this.getRule(code, options);
    if (!rule) rule = this.getRule("dev", options);
    return rule?.resolvedOptions().pluralCategories.length > 1;
  }
  getPluralFormsOfKey(code, key, options = {}) {
    return this.getSuffixes(code, options).map((suffix) => `${key}${suffix}`);
  }
  getSuffixes(code, options = {}) {
    let rule = this.getRule(code, options);
    if (!rule) rule = this.getRule("dev", options);
    if (!rule) return [];
    return rule.resolvedOptions().pluralCategories.sort((pluralCategory1, pluralCategory2) => suffixesOrder[pluralCategory1] - suffixesOrder[pluralCategory2]).map((pluralCategory) => `${this.options.prepend}${options.ordinal ? `ordinal${this.options.prepend}` : ""}${pluralCategory}`);
  }
  getSuffix(code, count, options = {}) {
    const rule = this.getRule(code, options);
    if (rule) {
      return `${this.options.prepend}${options.ordinal ? `ordinal${this.options.prepend}` : ""}${rule.select(count)}`;
    }
    this.logger.warn(`no plural rule found for: ${code}`);
    return this.getSuffix("dev", count, options);
  }
}
const deepFindWithDefaults = (data, defaultData, key, keySeparator = ".", ignoreJSONStructure = true) => {
  let path = getPathWithDefaults(data, defaultData, key);
  if (!path && ignoreJSONStructure && isString$1(key)) {
    path = deepFind(data, key, keySeparator);
    if (path === void 0) path = deepFind(defaultData, key, keySeparator);
  }
  return path;
};
const regexSafe = (val) => val.replace(/\$/g, "$$$$");
class Interpolator {
  constructor(options = {}) {
    this.logger = baseLogger.create("interpolator");
    this.options = options;
    this.format = options?.interpolation?.format || ((value) => value);
    this.init(options);
  }
  init(options = {}) {
    if (!options.interpolation) options.interpolation = {
      escapeValue: true
    };
    const {
      escape: escape$12,
      escapeValue,
      useRawValueToEscape,
      prefix,
      prefixEscaped,
      suffix,
      suffixEscaped,
      formatSeparator,
      unescapeSuffix,
      unescapePrefix,
      nestingPrefix,
      nestingPrefixEscaped,
      nestingSuffix,
      nestingSuffixEscaped,
      nestingOptionsSeparator,
      maxReplaces,
      alwaysFormat
    } = options.interpolation;
    this.escape = escape$12 !== void 0 ? escape$12 : escape;
    this.escapeValue = escapeValue !== void 0 ? escapeValue : true;
    this.useRawValueToEscape = useRawValueToEscape !== void 0 ? useRawValueToEscape : false;
    this.prefix = prefix ? regexEscape(prefix) : prefixEscaped || "{{";
    this.suffix = suffix ? regexEscape(suffix) : suffixEscaped || "}}";
    this.formatSeparator = formatSeparator || ",";
    this.unescapePrefix = unescapeSuffix ? "" : unescapePrefix ? regexEscape(unescapePrefix) : "-";
    this.unescapeSuffix = this.unescapePrefix ? "" : unescapeSuffix ? regexEscape(unescapeSuffix) : "";
    this.nestingPrefix = nestingPrefix ? regexEscape(nestingPrefix) : nestingPrefixEscaped || regexEscape("$t(");
    this.nestingSuffix = nestingSuffix ? regexEscape(nestingSuffix) : nestingSuffixEscaped || regexEscape(")");
    this.nestingOptionsSeparator = nestingOptionsSeparator || ",";
    this.maxReplaces = maxReplaces || 1e3;
    this.alwaysFormat = alwaysFormat !== void 0 ? alwaysFormat : false;
    this.resetRegExp();
  }
  reset() {
    if (this.options) this.init(this.options);
  }
  resetRegExp() {
    const getOrResetRegExp = (existingRegExp, pattern) => {
      if (existingRegExp?.source === pattern) {
        existingRegExp.lastIndex = 0;
        return existingRegExp;
      }
      return new RegExp(pattern, "g");
    };
    this.regexp = getOrResetRegExp(this.regexp, `${this.prefix}(.+?)${this.suffix}`);
    this.regexpUnescape = getOrResetRegExp(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`);
    this.nestingRegexp = getOrResetRegExp(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`);
  }
  interpolate(str, data, lng, options) {
    let match;
    let value;
    let replaces;
    const defaultData = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {};
    const handleFormat = (key) => {
      if (!key.includes(this.formatSeparator)) {
        const path = deepFindWithDefaults(data, defaultData, key, this.options.keySeparator, this.options.ignoreJSONStructure);
        return this.alwaysFormat ? this.format(path, void 0, lng, {
          ...options,
          ...data,
          interpolationkey: key
        }) : path;
      }
      const p2 = key.split(this.formatSeparator);
      const k2 = p2.shift().trim();
      const f2 = p2.join(this.formatSeparator).trim();
      return this.format(deepFindWithDefaults(data, defaultData, k2, this.options.keySeparator, this.options.ignoreJSONStructure), f2, lng, {
        ...options,
        ...data,
        interpolationkey: k2
      });
    };
    this.resetRegExp();
    if (!this.escapeValue && typeof str === "string" && /\$t\([^)]*\{[^}]*\{\{/.test(str)) {
      this.logger.warn("nesting options string contains interpolated variables with escapeValue: false — if any of those values are attacker-controlled they can inject additional nesting options (e.g. redirect lng/ns). Sanitise untrusted input before passing it to t(), or keep escapeValue: true.");
    }
    const missingInterpolationHandler = options?.missingInterpolationHandler || this.options.missingInterpolationHandler;
    const skipOnVariables = options?.interpolation?.skipOnVariables !== void 0 ? options.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
    const todos = [{
      regex: this.regexpUnescape,
      safeValue: (val) => val
    }, {
      regex: this.regexp,
      safeValue: (val) => this.escapeValue ? this.escape(val) : val
    }];
    todos.forEach((todo) => {
      replaces = 0;
      while (match = todo.regex.exec(str)) {
        const matchedVar = match[1].trim();
        value = handleFormat(matchedVar);
        if (value === void 0) {
          if (typeof missingInterpolationHandler === "function") {
            const temp = missingInterpolationHandler(str, match, options);
            value = isString$1(temp) ? temp : "";
          } else if (options && Object.prototype.hasOwnProperty.call(options, matchedVar)) {
            value = "";
          } else if (skipOnVariables) {
            value = match[0];
            continue;
          } else {
            this.logger.warn(`missed to pass in variable ${matchedVar} for interpolating ${str}`);
            value = "";
          }
        } else if (!isString$1(value) && !this.useRawValueToEscape) {
          value = makeString(value);
        }
        const safeValue = todo.safeValue(value);
        str = str.replace(match[0], regexSafe(safeValue));
        if (skipOnVariables) {
          todo.regex.lastIndex += safeValue.length;
          todo.regex.lastIndex -= match[0].length;
        } else {
          todo.regex.lastIndex = 0;
        }
        replaces++;
        if (replaces >= this.maxReplaces) {
          break;
        }
      }
    });
    return str;
  }
  nest(str, fc2, options = {}) {
    let match;
    let value;
    let clonedOptions;
    const handleHasOptions = (key, inheritedOptions) => {
      const sep = this.nestingOptionsSeparator;
      if (!key.includes(sep)) return key;
      const c = key.split(new RegExp(`${regexEscape(sep)}[ ]*{`));
      let optionsString = `{${c[1]}`;
      key = c[0];
      optionsString = this.interpolate(optionsString, clonedOptions);
      const matchedSingleQuotes = optionsString.match(/'/g);
      const matchedDoubleQuotes = optionsString.match(/"/g);
      if ((matchedSingleQuotes?.length ?? 0) % 2 === 0 && !matchedDoubleQuotes || (matchedDoubleQuotes?.length ?? 0) % 2 !== 0) {
        optionsString = optionsString.replace(/'/g, '"');
      }
      try {
        clonedOptions = JSON.parse(optionsString);
        if (inheritedOptions) clonedOptions = {
          ...inheritedOptions,
          ...clonedOptions
        };
      } catch (e) {
        this.logger.warn(`failed parsing options string in nesting for key ${key}`, e);
        return `${key}${sep}${optionsString}`;
      }
      if (clonedOptions.defaultValue && clonedOptions.defaultValue.includes(this.prefix)) delete clonedOptions.defaultValue;
      return key;
    };
    while (match = this.nestingRegexp.exec(str)) {
      let formatters = [];
      clonedOptions = {
        ...options
      };
      clonedOptions = clonedOptions.replace && !isString$1(clonedOptions.replace) ? clonedOptions.replace : clonedOptions;
      clonedOptions.applyPostProcessor = false;
      delete clonedOptions.defaultValue;
      const keyEndIndex = /{.*}/s.test(match[1]) ? match[1].lastIndexOf("}") + 1 : match[1].indexOf(this.formatSeparator);
      if (keyEndIndex !== -1) {
        formatters = match[1].slice(keyEndIndex).split(this.formatSeparator).map((elem) => elem.trim()).filter(Boolean);
        match[1] = match[1].slice(0, keyEndIndex);
      }
      value = fc2(handleHasOptions.call(this, match[1].trim(), clonedOptions), clonedOptions);
      if (value && match[0] === str && !isString$1(value)) return value;
      if (!isString$1(value)) value = makeString(value);
      if (!value) {
        this.logger.warn(`missed to resolve ${match[1]} for nesting ${str}`);
        value = "";
      }
      if (formatters.length) {
        value = formatters.reduce((v2, f2) => this.format(v2, f2, options.lng, {
          ...options,
          interpolationkey: match[1].trim()
        }), value.trim());
      }
      str = str.replace(match[0], value);
      this.regexp.lastIndex = 0;
    }
    return str;
  }
}
const parseFormatStr = (formatStr) => {
  let formatName = formatStr.toLowerCase().trim();
  const formatOptions = {};
  if (formatStr.includes("(")) {
    const p2 = formatStr.split("(");
    formatName = p2[0].toLowerCase().trim();
    const optStr = p2[1].slice(0, -1);
    if (formatName === "currency" && !optStr.includes(":")) {
      if (!formatOptions.currency) formatOptions.currency = optStr.trim();
    } else if (formatName === "relativetime" && !optStr.includes(":")) {
      if (!formatOptions.range) formatOptions.range = optStr.trim();
    } else {
      const opts = optStr.split(";");
      opts.forEach((opt) => {
        if (opt) {
          const [key, ...rest] = opt.split(":");
          const val = rest.join(":").trim().replace(/^'+|'+$/g, "");
          const trimmedKey = key.trim();
          if (!formatOptions[trimmedKey]) formatOptions[trimmedKey] = val;
          if (val === "false") formatOptions[trimmedKey] = false;
          if (val === "true") formatOptions[trimmedKey] = true;
          if (!isNaN(val)) formatOptions[trimmedKey] = parseInt(val, 10);
        }
      });
    }
  }
  return {
    formatName,
    formatOptions
  };
};
const createCachedFormatter = (fn) => {
  const cache = {};
  return (v2, l2, o) => {
    let optForCache = o;
    if (o && o.interpolationkey && o.formatParams && o.formatParams[o.interpolationkey] && o[o.interpolationkey]) {
      optForCache = {
        ...optForCache,
        [o.interpolationkey]: void 0
      };
    }
    const key = l2 + JSON.stringify(optForCache);
    let frm = cache[key];
    if (!frm) {
      frm = fn(getCleanedCode(l2), o);
      cache[key] = frm;
    }
    return frm(v2);
  };
};
const createNonCachedFormatter = (fn) => (v2, l2, o) => fn(getCleanedCode(l2), o)(v2);
class Formatter {
  constructor(options = {}) {
    this.logger = baseLogger.create("formatter");
    this.options = options;
    this.init(options);
  }
  init(services, options = {
    interpolation: {}
  }) {
    this.formatSeparator = options.interpolation.formatSeparator || ",";
    const cf2 = options.cacheInBuiltFormats ? createCachedFormatter : createNonCachedFormatter;
    this.formats = {
      number: cf2((lng, opt) => {
        const formatter = new Intl.NumberFormat(lng, {
          ...opt
        });
        return (val) => formatter.format(val);
      }),
      currency: cf2((lng, opt) => {
        const formatter = new Intl.NumberFormat(lng, {
          ...opt,
          style: "currency"
        });
        return (val) => formatter.format(val);
      }),
      datetime: cf2((lng, opt) => {
        const formatter = new Intl.DateTimeFormat(lng, {
          ...opt
        });
        return (val) => formatter.format(val);
      }),
      relativetime: cf2((lng, opt) => {
        const formatter = new Intl.RelativeTimeFormat(lng, {
          ...opt
        });
        return (val) => formatter.format(val, opt.range || "day");
      }),
      list: cf2((lng, opt) => {
        const formatter = new Intl.ListFormat(lng, {
          ...opt
        });
        return (val) => formatter.format(val);
      })
    };
  }
  add(name, fc2) {
    this.formats[name.toLowerCase().trim()] = fc2;
  }
  addCached(name, fc2) {
    this.formats[name.toLowerCase().trim()] = createCachedFormatter(fc2);
  }
  format(value, format, lng, options = {}) {
    if (!format) return value;
    if (value == null) return value;
    const rawFormats = format.split(this.formatSeparator);
    const formats = [];
    for (let i = 0; i < rawFormats.length; i++) {
      let f2 = rawFormats[i];
      while (f2.indexOf("(") > -1 && !f2.includes(")") && i + 1 < rawFormats.length) {
        f2 = `${f2}${this.formatSeparator}${rawFormats[++i]}`;
      }
      formats.push(f2);
    }
    const result = formats.reduce((mem, f2) => {
      const {
        formatName,
        formatOptions
      } = parseFormatStr(f2);
      if (this.formats[formatName]) {
        let formatted = mem;
        try {
          const valOptions = options?.formatParams?.[options.interpolationkey] || {};
          const l2 = valOptions.locale || valOptions.lng || options.locale || options.lng || lng;
          formatted = this.formats[formatName](mem, l2, {
            ...formatOptions,
            ...options,
            ...valOptions
          });
        } catch (error2) {
          this.logger.warn(error2);
        }
        return formatted;
      } else {
        this.logger.warn(`there was no format function for ${formatName}`);
      }
      return mem;
    }, value);
    return result;
  }
}
const removePending = (q2, name) => {
  if (q2.pending[name] !== void 0) {
    delete q2.pending[name];
    q2.pendingCount--;
  }
};
class Connector extends EventEmitter {
  constructor(backend, store, services, options = {}) {
    super();
    this.backend = backend;
    this.store = store;
    this.services = services;
    this.languageUtils = services.languageUtils;
    this.options = options;
    this.logger = baseLogger.create("backendConnector");
    this.waitingReads = [];
    this.maxParallelReads = options.maxParallelReads || 10;
    this.readingCalls = 0;
    this.maxRetries = options.maxRetries >= 0 ? options.maxRetries : 5;
    this.retryTimeout = options.retryTimeout >= 1 ? options.retryTimeout : 350;
    this.state = {};
    this.queue = [];
    this.backend?.init?.(services, options.backend, options);
  }
  queueLoad(languages, namespaces, options, callback) {
    const toLoad = {};
    const pending = {};
    const toLoadLanguages = {};
    const toLoadNamespaces = {};
    languages.forEach((lng) => {
      let hasAllNamespaces = true;
      namespaces.forEach((ns) => {
        const name = `${lng}|${ns}`;
        if (!options.reload && this.store.hasResourceBundle(lng, ns)) {
          this.state[name] = 2;
        } else if (this.state[name] < 0) ;
        else if (this.state[name] === 1) {
          if (pending[name] === void 0) pending[name] = true;
        } else {
          this.state[name] = 1;
          hasAllNamespaces = false;
          if (pending[name] === void 0) pending[name] = true;
          if (toLoad[name] === void 0) toLoad[name] = true;
          if (toLoadNamespaces[ns] === void 0) toLoadNamespaces[ns] = true;
        }
      });
      if (!hasAllNamespaces) toLoadLanguages[lng] = true;
    });
    if (Object.keys(toLoad).length || Object.keys(pending).length) {
      this.queue.push({
        pending,
        pendingCount: Object.keys(pending).length,
        loaded: {},
        errors: [],
        callback
      });
    }
    return {
      toLoad: Object.keys(toLoad),
      pending: Object.keys(pending),
      toLoadLanguages: Object.keys(toLoadLanguages),
      toLoadNamespaces: Object.keys(toLoadNamespaces)
    };
  }
  loaded(name, err, data) {
    const s = name.split("|");
    const lng = s[0];
    const ns = s[1];
    if (err) this.emit("failedLoading", lng, ns, err);
    if (!err && data) {
      this.store.addResourceBundle(lng, ns, data, void 0, void 0, {
        skipCopy: true
      });
    }
    this.state[name] = err ? -1 : 2;
    if (err && data) this.state[name] = 0;
    const loaded = {};
    this.queue.forEach((q2) => {
      pushPath(q2.loaded, [lng], ns);
      removePending(q2, name);
      if (err) q2.errors.push(err);
      if (q2.pendingCount === 0 && !q2.done) {
        Object.keys(q2.loaded).forEach((l2) => {
          if (!loaded[l2]) loaded[l2] = {};
          const loadedKeys = q2.loaded[l2];
          if (loadedKeys.length) {
            loadedKeys.forEach((n2) => {
              if (loaded[l2][n2] === void 0) loaded[l2][n2] = true;
            });
          }
        });
        q2.done = true;
        if (q2.errors.length) {
          q2.callback(q2.errors);
        } else {
          q2.callback();
        }
      }
    });
    this.emit("loaded", loaded);
    this.queue = this.queue.filter((q2) => !q2.done);
  }
  read(lng, ns, fcName, tried = 0, wait = this.retryTimeout, callback) {
    if (!lng.length) return callback(null, {});
    if (this.readingCalls >= this.maxParallelReads) {
      this.waitingReads.push({
        lng,
        ns,
        fcName,
        tried,
        wait,
        callback
      });
      return;
    }
    this.readingCalls++;
    const resolver = (err, data) => {
      this.readingCalls--;
      if (this.waitingReads.length > 0) {
        const next = this.waitingReads.shift();
        this.read(next.lng, next.ns, next.fcName, next.tried, next.wait, next.callback);
      }
      if (err && data && tried < this.maxRetries) {
        setTimeout(() => {
          this.read(lng, ns, fcName, tried + 1, wait * 2, callback);
        }, wait);
        return;
      }
      callback(err, data);
    };
    const fc2 = this.backend[fcName].bind(this.backend);
    if (fc2.length === 2) {
      try {
        const r2 = fc2(lng, ns);
        if (r2 && typeof r2.then === "function") {
          r2.then((data) => resolver(null, data)).catch(resolver);
        } else {
          resolver(null, r2);
        }
      } catch (err) {
        resolver(err);
      }
      return;
    }
    return fc2(lng, ns, resolver);
  }
  prepareLoading(languages, namespaces, options = {}, callback) {
    if (!this.backend) {
      this.logger.warn("No backend was added via i18next.use. Will not load resources.");
      return callback && callback();
    }
    if (isString$1(languages)) languages = this.languageUtils.toResolveHierarchy(languages);
    if (isString$1(namespaces)) namespaces = [namespaces];
    const toLoad = this.queueLoad(languages, namespaces, options, callback);
    if (!toLoad.toLoad.length) {
      if (!toLoad.pending.length) callback();
      return null;
    }
    toLoad.toLoad.forEach((name) => {
      this.loadOne(name);
    });
  }
  load(languages, namespaces, callback) {
    this.prepareLoading(languages, namespaces, {}, callback);
  }
  reload(languages, namespaces, callback) {
    this.prepareLoading(languages, namespaces, {
      reload: true
    }, callback);
  }
  loadOne(name, prefix = "") {
    const s = name.split("|");
    const lng = s[0];
    const ns = s[1];
    this.read(lng, ns, "read", void 0, void 0, (err, data) => {
      if (err) this.logger.warn(`${prefix}loading namespace ${ns} for language ${lng} failed`, err);
      if (!err && data) this.logger.log(`${prefix}loaded namespace ${ns} for language ${lng}`, data);
      this.loaded(name, err, data);
    });
  }
  saveMissing(languages, namespace, key, fallbackValue, isUpdate, options = {}, clb = () => {
  }) {
    if (this.services?.utils?.hasLoadedNamespace && !this.services?.utils?.hasLoadedNamespace(namespace)) {
      this.logger.warn(`did not save key "${key}" as the namespace "${namespace}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
      return;
    }
    if (key === void 0 || key === null || key === "") return;
    if (this.backend?.create) {
      const opts = {
        ...options,
        isUpdate
      };
      const fc2 = this.backend.create.bind(this.backend);
      if (fc2.length < 6) {
        try {
          let r2;
          if (fc2.length === 5) {
            r2 = fc2(languages, namespace, key, fallbackValue, opts);
          } else {
            r2 = fc2(languages, namespace, key, fallbackValue);
          }
          if (r2 && typeof r2.then === "function") {
            r2.then((data) => clb(null, data)).catch(clb);
          } else {
            clb(null, r2);
          }
        } catch (err) {
          clb(err);
        }
      } else {
        fc2(languages, namespace, key, fallbackValue, clb, opts);
      }
    }
    if (!languages || !languages[0]) return;
    this.store.addResource(languages[0], namespace, key, fallbackValue);
  }
}
const get = () => ({
  debug: false,
  initAsync: true,
  ns: ["translation"],
  defaultNS: ["translation"],
  fallbackLng: ["dev"],
  fallbackNS: false,
  supportedLngs: false,
  nonExplicitSupportedLngs: false,
  load: "all",
  preload: false,
  keySeparator: ".",
  nsSeparator: ":",
  pluralSeparator: "_",
  contextSeparator: "_",
  enableSelector: false,
  partialBundledLanguages: false,
  saveMissing: false,
  updateMissing: false,
  saveMissingTo: "fallback",
  saveMissingPlurals: true,
  missingKeyHandler: false,
  missingInterpolationHandler: false,
  postProcess: false,
  postProcessPassResolved: false,
  returnNull: false,
  returnEmptyString: true,
  returnObjects: false,
  joinArrays: false,
  returnedObjectHandler: false,
  parseMissingKeyHandler: false,
  appendNamespaceToMissingKey: false,
  appendNamespaceToCIMode: false,
  overloadTranslationOptionHandler: (args) => {
    let ret = {};
    if (typeof args[1] === "object") ret = args[1];
    if (isString$1(args[1])) ret.defaultValue = args[1];
    if (isString$1(args[2])) ret.tDescription = args[2];
    if (typeof args[2] === "object" || typeof args[3] === "object") {
      const options = args[3] || args[2];
      Object.keys(options).forEach((key) => {
        ret[key] = options[key];
      });
    }
    return ret;
  },
  interpolation: {
    escapeValue: true,
    prefix: "{{",
    suffix: "}}",
    formatSeparator: ",",
    unescapePrefix: "-",
    nestingPrefix: "$t(",
    nestingSuffix: ")",
    nestingOptionsSeparator: ",",
    maxReplaces: 1e3,
    skipOnVariables: true
  },
  cacheInBuiltFormats: true
});
const transformOptions = (options) => {
  if (isString$1(options.ns)) options.ns = [options.ns];
  if (isString$1(options.fallbackLng)) options.fallbackLng = [options.fallbackLng];
  if (isString$1(options.fallbackNS)) options.fallbackNS = [options.fallbackNS];
  if (options.supportedLngs && !options.supportedLngs.includes("cimode")) {
    options.supportedLngs = options.supportedLngs.concat(["cimode"]);
  }
  return options;
};
const noop = () => {
};
const bindMemberFunctions = (inst) => {
  const mems = Object.getOwnPropertyNames(Object.getPrototypeOf(inst));
  mems.forEach((mem) => {
    if (typeof inst[mem] === "function") {
      inst[mem] = inst[mem].bind(inst);
    }
  });
};
class I18n extends EventEmitter {
  constructor(options = {}, callback) {
    super();
    this.options = transformOptions(options);
    this.services = {};
    this.logger = baseLogger;
    this.modules = {
      external: []
    };
    bindMemberFunctions(this);
    if (callback && !this.isInitialized && !options.isClone) {
      if (!this.options.initAsync) {
        this.init(options, callback);
        return this;
      }
      setTimeout(() => {
        this.init(options, callback);
      }, 0);
    }
  }
  init(options = {}, callback) {
    this.isInitializing = true;
    if (typeof options === "function") {
      callback = options;
      options = {};
    }
    if (options.defaultNS == null && options.ns) {
      if (isString$1(options.ns)) {
        options.defaultNS = options.ns;
      } else if (!options.ns.includes("translation")) {
        options.defaultNS = options.ns[0];
      }
    }
    const defOpts = get();
    this.options = {
      ...defOpts,
      ...this.options,
      ...transformOptions(options)
    };
    this.options.interpolation = {
      ...defOpts.interpolation,
      ...this.options.interpolation
    };
    if (options.keySeparator !== void 0) {
      this.options.userDefinedKeySeparator = options.keySeparator;
    }
    if (options.nsSeparator !== void 0) {
      this.options.userDefinedNsSeparator = options.nsSeparator;
    }
    if (typeof this.options.overloadTranslationOptionHandler !== "function") {
      this.options.overloadTranslationOptionHandler = defOpts.overloadTranslationOptionHandler;
    }
    const createClassOnDemand = (ClassOrObject) => {
      if (!ClassOrObject) return null;
      if (typeof ClassOrObject === "function") return new ClassOrObject();
      return ClassOrObject;
    };
    if (!this.options.isClone) {
      if (this.modules.logger) {
        baseLogger.init(createClassOnDemand(this.modules.logger), this.options);
      } else {
        baseLogger.init(null, this.options);
      }
      let formatter;
      if (this.modules.formatter) {
        formatter = this.modules.formatter;
      } else {
        formatter = Formatter;
      }
      const lu = new LanguageUtil(this.options);
      this.store = new ResourceStore(this.options.resources, this.options);
      const s = this.services;
      s.logger = baseLogger;
      s.resourceStore = this.store;
      s.languageUtils = lu;
      s.pluralResolver = new PluralResolver(lu, {
        prepend: this.options.pluralSeparator
      });
      if (formatter) {
        s.formatter = createClassOnDemand(formatter);
        if (s.formatter.init) s.formatter.init(s, this.options);
        this.options.interpolation.format = s.formatter.format.bind(s.formatter);
      }
      s.interpolator = new Interpolator(this.options);
      s.utils = {
        hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
      };
      s.backendConnector = new Connector(createClassOnDemand(this.modules.backend), s.resourceStore, s, this.options);
      s.backendConnector.on("*", (event, ...args) => {
        this.emit(event, ...args);
      });
      if (this.modules.languageDetector) {
        s.languageDetector = createClassOnDemand(this.modules.languageDetector);
        if (s.languageDetector.init) s.languageDetector.init(s, this.options.detection, this.options);
      }
      if (this.modules.i18nFormat) {
        s.i18nFormat = createClassOnDemand(this.modules.i18nFormat);
        if (s.i18nFormat.init) s.i18nFormat.init(this);
      }
      this.translator = new Translator(this.services, this.options);
      this.translator.on("*", (event, ...args) => {
        this.emit(event, ...args);
      });
      this.modules.external.forEach((m2) => {
        if (m2.init) m2.init(this);
      });
    }
    this.format = this.options.interpolation.format;
    if (!callback) callback = noop;
    if (this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
      const codes = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
      if (codes.length > 0 && codes[0] !== "dev") this.options.lng = codes[0];
    }
    if (!this.services.languageDetector && !this.options.lng) {
      this.logger.warn("init: no languageDetector is used and no lng is defined");
    }
    const storeApi = ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"];
    storeApi.forEach((fcName) => {
      this[fcName] = (...args) => this.store[fcName](...args);
    });
    const storeApiChained = ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"];
    storeApiChained.forEach((fcName) => {
      this[fcName] = (...args) => {
        this.store[fcName](...args);
        return this;
      };
    });
    const deferred = defer();
    const load = () => {
      const finish = (err, t2) => {
        this.isInitializing = false;
        if (this.isInitialized && !this.initializedStoreOnce) this.logger.warn("init: i18next is already initialized. You should call init just once!");
        this.isInitialized = true;
        if (!this.options.isClone) this.logger.log("initialized", this.options);
        this.emit("initialized", this.options);
        deferred.resolve(t2);
        callback(err, t2);
      };
      if ((this.languages || this.isLanguageChangingTo) && !this.isInitialized) return finish(null, this.t.bind(this));
      this.changeLanguage(this.options.lng, finish);
    };
    if (this.options.resources || !this.options.initAsync) {
      load();
    } else {
      setTimeout(load, 0);
    }
    return deferred;
  }
  loadResources(language, callback = noop) {
    let usedCallback = callback;
    const usedLng = isString$1(language) ? language : this.language;
    if (typeof language === "function") usedCallback = language;
    if (!this.options.resources || this.options.partialBundledLanguages) {
      if (usedLng?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0)) return usedCallback();
      const toLoad = [];
      const append = (lng) => {
        if (!lng) return;
        if (lng === "cimode") return;
        const lngs = this.services.languageUtils.toResolveHierarchy(lng);
        lngs.forEach((l2) => {
          if (l2 === "cimode") return;
          if (!toLoad.includes(l2)) toLoad.push(l2);
        });
      };
      if (!usedLng) {
        const fallbacks = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
        fallbacks.forEach((l2) => append(l2));
      } else {
        append(usedLng);
      }
      this.options.preload?.forEach?.((l2) => append(l2));
      this.services.backendConnector.load(toLoad, this.options.ns, (e) => {
        if (!e && !this.resolvedLanguage && this.language) this.setResolvedLanguage(this.language);
        usedCallback(e);
      });
    } else {
      usedCallback(null);
    }
  }
  reloadResources(lngs, ns, callback) {
    const deferred = defer();
    if (typeof lngs === "function") {
      callback = lngs;
      lngs = void 0;
    }
    if (typeof ns === "function") {
      callback = ns;
      ns = void 0;
    }
    if (!lngs) lngs = this.languages;
    if (!ns) ns = this.options.ns;
    if (!callback) callback = noop;
    this.services.backendConnector.reload(lngs, ns, (err) => {
      deferred.resolve();
      callback(err);
    });
    return deferred;
  }
  use(module) {
    if (!module) throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
    if (!module.type) throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
    if (module.type === "backend") {
      this.modules.backend = module;
    }
    if (module.type === "logger" || module.log && module.warn && module.error) {
      this.modules.logger = module;
    }
    if (module.type === "languageDetector") {
      this.modules.languageDetector = module;
    }
    if (module.type === "i18nFormat") {
      this.modules.i18nFormat = module;
    }
    if (module.type === "postProcessor") {
      postProcessor.addPostProcessor(module);
    }
    if (module.type === "formatter") {
      this.modules.formatter = module;
    }
    if (module.type === "3rdParty") {
      this.modules.external.push(module);
    }
    return this;
  }
  setResolvedLanguage(l2) {
    if (!l2 || !this.languages) return;
    if (["cimode", "dev"].includes(l2)) return;
    for (let li2 = 0; li2 < this.languages.length; li2++) {
      const lngInLngs = this.languages[li2];
      if (["cimode", "dev"].includes(lngInLngs)) continue;
      if (this.store.hasLanguageSomeTranslations(lngInLngs)) {
        this.resolvedLanguage = lngInLngs;
        break;
      }
    }
    if (!this.resolvedLanguage && !this.languages.includes(l2) && this.store.hasLanguageSomeTranslations(l2)) {
      this.resolvedLanguage = l2;
      this.languages.unshift(l2);
    }
  }
  changeLanguage(lng, callback) {
    this.isLanguageChangingTo = lng;
    const deferred = defer();
    this.emit("languageChanging", lng);
    const setLngProps = (l2) => {
      this.language = l2;
      this.languages = this.services.languageUtils.toResolveHierarchy(l2);
      this.resolvedLanguage = void 0;
      this.setResolvedLanguage(l2);
    };
    const done = (err, l2) => {
      if (l2) {
        if (this.isLanguageChangingTo === lng) {
          setLngProps(l2);
          this.translator.changeLanguage(l2);
          this.isLanguageChangingTo = void 0;
          this.emit("languageChanged", l2);
          this.logger.log("languageChanged", l2);
        }
      } else {
        this.isLanguageChangingTo = void 0;
      }
      deferred.resolve((...args) => this.t(...args));
      if (callback) callback(err, (...args) => this.t(...args));
    };
    const setLng = (lngs) => {
      if (!lng && !lngs && this.services.languageDetector) lngs = [];
      const fl2 = isString$1(lngs) ? lngs : lngs && lngs[0];
      const l2 = this.store.hasLanguageSomeTranslations(fl2) ? fl2 : this.services.languageUtils.getBestMatchFromCodes(isString$1(lngs) ? [lngs] : lngs);
      if (l2) {
        if (!this.language) {
          setLngProps(l2);
        }
        if (!this.translator.language) this.translator.changeLanguage(l2);
        this.services.languageDetector?.cacheUserLanguage?.(l2);
      }
      this.loadResources(l2, (err) => {
        done(err, l2);
      });
    };
    if (!lng && this.services.languageDetector && !this.services.languageDetector.async) {
      setLng(this.services.languageDetector.detect());
    } else if (!lng && this.services.languageDetector && this.services.languageDetector.async) {
      if (this.services.languageDetector.detect.length === 0) {
        this.services.languageDetector.detect().then(setLng);
      } else {
        this.services.languageDetector.detect(setLng);
      }
    } else {
      setLng(lng);
    }
    return deferred;
  }
  getFixedT(lng, ns, keyPrefix, fixedOpts) {
    const scopeNs = fixedOpts?.scopeNs;
    const fixedT = (key, opts, ...rest) => {
      let o;
      if (typeof opts !== "object") {
        o = this.options.overloadTranslationOptionHandler([key, opts].concat(rest));
      } else {
        o = {
          ...opts
        };
      }
      o.lng = o.lng || fixedT.lng;
      o.lngs = o.lngs || fixedT.lngs;
      const explicitCallNs = o.ns !== void 0 && o.ns !== null;
      o.ns = o.ns || fixedT.ns;
      if (o.keyPrefix !== "") o.keyPrefix = o.keyPrefix || keyPrefix || fixedT.keyPrefix;
      const selectorOpts = {
        ...this.options,
        ...o
      };
      if (Array.isArray(scopeNs) && !explicitCallNs) selectorOpts.ns = scopeNs;
      if (typeof o.keyPrefix === "function") o.keyPrefix = keysFromSelector(o.keyPrefix, selectorOpts);
      const keySeparator = this.options.keySeparator || ".";
      let resultKey;
      if (o.keyPrefix && Array.isArray(key)) {
        resultKey = key.map((k2) => {
          if (typeof k2 === "function") k2 = keysFromSelector(k2, selectorOpts);
          return `${o.keyPrefix}${keySeparator}${k2}`;
        });
      } else {
        if (typeof key === "function") key = keysFromSelector(key, selectorOpts);
        resultKey = o.keyPrefix ? `${o.keyPrefix}${keySeparator}${key}` : key;
      }
      return this.t(resultKey, o);
    };
    if (isString$1(lng)) {
      fixedT.lng = lng;
    } else {
      fixedT.lngs = lng;
    }
    fixedT.ns = ns;
    fixedT.keyPrefix = keyPrefix;
    return fixedT;
  }
  t(...args) {
    return this.translator?.translate(...args);
  }
  exists(...args) {
    return this.translator?.exists(...args);
  }
  setDefaultNamespace(ns) {
    this.options.defaultNS = ns;
  }
  hasLoadedNamespace(ns, options = {}) {
    if (!this.isInitialized) {
      this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages);
      return false;
    }
    if (!this.languages || !this.languages.length) {
      this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages);
      return false;
    }
    const lng = options.lng || this.resolvedLanguage || this.languages[0];
    const fallbackLng = this.options ? this.options.fallbackLng : false;
    const lastLng = this.languages[this.languages.length - 1];
    if (lng.toLowerCase() === "cimode") return true;
    const loadNotPending = (l2, n2) => {
      const loadState = this.services.backendConnector.state[`${l2}|${n2}`];
      return loadState === -1 || loadState === 0 || loadState === 2;
    };
    if (options.precheck) {
      const preResult = options.precheck(this, loadNotPending);
      if (preResult !== void 0) return preResult;
    }
    if (this.hasResourceBundle(lng, ns)) return true;
    if (!this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages) return true;
    if (loadNotPending(lng, ns) && (!fallbackLng || loadNotPending(lastLng, ns))) return true;
    return false;
  }
  loadNamespaces(ns, callback) {
    const deferred = defer();
    if (!this.options.ns) {
      if (callback) callback();
      return Promise.resolve();
    }
    if (isString$1(ns)) ns = [ns];
    ns.forEach((n2) => {
      if (!this.options.ns.includes(n2)) this.options.ns.push(n2);
    });
    this.loadResources((err) => {
      deferred.resolve();
      if (callback) callback(err);
    });
    return deferred;
  }
  loadLanguages(lngs, callback) {
    const deferred = defer();
    if (isString$1(lngs)) lngs = [lngs];
    const preloaded = this.options.preload || [];
    const newLngs = lngs.filter((lng) => !preloaded.includes(lng) && this.services.languageUtils.isSupportedCode(lng));
    if (!newLngs.length) {
      if (callback) callback();
      return Promise.resolve();
    }
    this.options.preload = preloaded.concat(newLngs);
    this.loadResources((err) => {
      deferred.resolve();
      if (callback) callback(err);
    });
    return deferred;
  }
  dir(lng) {
    if (!lng) lng = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language);
    if (!lng) return "rtl";
    try {
      const l2 = new Intl.Locale(lng);
      if (l2 && l2.getTextInfo) {
        const ti2 = l2.getTextInfo();
        if (ti2 && ti2.direction) return ti2.direction;
      }
    } catch (e) {
    }
    const rtlLngs = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"];
    const languageUtils = this.services?.languageUtils || new LanguageUtil(get());
    if (lng.toLowerCase().indexOf("-latn") > 1) return "ltr";
    return rtlLngs.includes(languageUtils.getLanguagePartFromCode(lng)) || lng.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr";
  }
  static createInstance(options = {}, callback) {
    const instance2 = new I18n(options, callback);
    instance2.createInstance = I18n.createInstance;
    return instance2;
  }
  cloneInstance(options = {}, callback = noop) {
    const forkResourceStore = options.forkResourceStore;
    if (forkResourceStore) delete options.forkResourceStore;
    const mergedOptions = {
      ...this.options,
      ...options,
      ...{
        isClone: true
      }
    };
    const clone = new I18n(mergedOptions);
    if (options.debug !== void 0 || options.prefix !== void 0) {
      clone.logger = clone.logger.clone(options);
    }
    const membersToCopy = ["store", "services", "language"];
    membersToCopy.forEach((m2) => {
      clone[m2] = this[m2];
    });
    clone.services = {
      ...this.services
    };
    clone.services.utils = {
      hasLoadedNamespace: clone.hasLoadedNamespace.bind(clone)
    };
    if (forkResourceStore) {
      const clonedData = Object.keys(this.store.data).reduce((prev, l2) => {
        prev[l2] = {
          ...this.store.data[l2]
        };
        prev[l2] = Object.keys(prev[l2]).reduce((acc, n2) => {
          acc[n2] = {
            ...prev[l2][n2]
          };
          return acc;
        }, prev[l2]);
        return prev;
      }, {});
      clone.store = new ResourceStore(clonedData, mergedOptions);
      clone.services.resourceStore = clone.store;
    }
    if (options.interpolation) {
      const defOpts = get();
      const mergedInterpolation = {
        ...defOpts.interpolation,
        ...this.options.interpolation,
        ...options.interpolation
      };
      const mergedForInterpolator = {
        ...mergedOptions,
        interpolation: mergedInterpolation
      };
      clone.services.interpolator = new Interpolator(mergedForInterpolator);
    }
    clone.translator = new Translator(clone.services, mergedOptions);
    clone.translator.on("*", (event, ...args) => {
      clone.emit(event, ...args);
    });
    clone.init(mergedOptions, callback);
    clone.translator.options = mergedOptions;
    clone.translator.backendConnector.services.utils = {
      hasLoadedNamespace: clone.hasLoadedNamespace.bind(clone)
    };
    return clone;
  }
  toJSON() {
    return {
      options: this.options,
      store: this.store,
      language: this.language,
      languages: this.languages,
      resolvedLanguage: this.resolvedLanguage
    };
  }
}
const instance = I18n.createInstance();
instance.createInstance;
instance.dir;
instance.init;
instance.loadResources;
instance.reloadResources;
instance.use;
instance.changeLanguage;
instance.getFixedT;
instance.t;
instance.exists;
instance.setDefaultNamespace;
instance.hasLoadedNamespace;
instance.loadNamespaces;
instance.loadLanguages;
const warn = (i18n, code, msg, rest) => {
  const args = [msg, {
    code,
    ...rest || {}
  }];
  if (i18n?.services?.logger?.forward) {
    return i18n.services.logger.forward(args, "warn", "react-i18next::", true);
  }
  if (isString(args[0])) args[0] = `react-i18next:: ${args[0]}`;
  if (i18n?.services?.logger?.warn) {
    i18n.services.logger.warn(...args);
  } else if (console?.warn) {
    console.warn(...args);
  }
};
const alreadyWarned = {};
const warnOnce = (i18n, code, msg, rest) => {
  if (isString(msg) && alreadyWarned[msg]) return;
  if (isString(msg)) alreadyWarned[msg] = /* @__PURE__ */ new Date();
  warn(i18n, code, msg, rest);
};
const loadedClb = (i18n, cb2) => () => {
  if (i18n.isInitialized) {
    cb2();
  } else {
    const initialized = () => {
      setTimeout(() => {
        i18n.off("initialized", initialized);
      }, 0);
      cb2();
    };
    i18n.on("initialized", initialized);
  }
};
const loadNamespaces = (i18n, ns, cb2) => {
  i18n.loadNamespaces(ns, loadedClb(i18n, cb2));
};
const loadLanguages = (i18n, lng, ns, cb2) => {
  if (isString(ns)) ns = [ns];
  if (i18n.options.preload && i18n.options.preload.indexOf(lng) > -1) return loadNamespaces(i18n, ns, cb2);
  ns.forEach((n2) => {
    if (i18n.options.ns.indexOf(n2) < 0) i18n.options.ns.push(n2);
  });
  i18n.loadLanguages(lng, loadedClb(i18n, cb2));
};
const hasLoadedNamespace = (ns, i18n, options = {}) => {
  if (!i18n.languages || !i18n.languages.length) {
    warnOnce(i18n, "NO_LANGUAGES", "i18n.languages were undefined or empty", {
      languages: i18n.languages
    });
    return true;
  }
  return i18n.hasLoadedNamespace(ns, {
    lng: options.lng,
    precheck: (i18nInstance2, loadNotPending) => {
      if (options.bindI18n && options.bindI18n.indexOf("languageChanging") > -1 && i18nInstance2.services.backendConnector.backend && i18nInstance2.isLanguageChangingTo && !loadNotPending(i18nInstance2.isLanguageChangingTo, ns)) return false;
    }
  });
};
const isString = (obj) => typeof obj === "string";
const isObject = (obj) => typeof obj === "object" && obj !== null;
const matchHtmlEntity = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g;
const htmlEntities = {
  "&amp;": "&",
  "&#38;": "&",
  "&lt;": "<",
  "&#60;": "<",
  "&gt;": ">",
  "&#62;": ">",
  "&apos;": "'",
  "&#39;": "'",
  "&quot;": '"',
  "&#34;": '"',
  "&nbsp;": " ",
  "&#160;": " ",
  "&copy;": "©",
  "&#169;": "©",
  "&reg;": "®",
  "&#174;": "®",
  "&hellip;": "…",
  "&#8230;": "…",
  "&#x2F;": "/",
  "&#47;": "/"
};
const unescapeHtmlEntity = (m2) => htmlEntities[m2];
const unescape = (text) => text.replace(matchHtmlEntity, unescapeHtmlEntity);
let defaultOptions = {
  bindI18n: "languageChanged",
  bindI18nStore: "",
  transEmptyNodeValue: "",
  transSupportBasicHtmlNodes: true,
  transWrapTextNodes: "",
  transKeepBasicHtmlNodesFor: ["br", "strong", "i", "p"],
  useSuspense: true,
  unescape,
  transDefaultProps: void 0
};
const setDefaults = (options = {}) => {
  defaultOptions = {
    ...defaultOptions,
    ...options
  };
};
const getDefaults = () => defaultOptions;
let i18nInstance;
const setI18n = (instance2) => {
  i18nInstance = instance2;
};
const getI18n = () => i18nInstance;
const initReactI18next = {
  type: "3rdParty",
  init(instance2) {
    setDefaults(instance2.options.react);
    setI18n(instance2);
  }
};
const I18nContext = reactExports.createContext();
class ReportNamespaces {
  constructor() {
    this.usedNamespaces = {};
  }
  addUsedNamespaces(namespaces) {
    namespaces.forEach((ns) => {
      if (!this.usedNamespaces[ns]) this.usedNamespaces[ns] = true;
    });
  }
  getUsedNamespaces() {
    return Object.keys(this.usedNamespaces);
  }
}
var shim$1 = { exports: {} };
var useSyncExternalStoreShim_production = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var React = reactExports;
function is(x2, y2) {
  return x2 === y2 && (0 !== x2 || 1 / x2 === 1 / y2) || x2 !== x2 && y2 !== y2;
}
var objectIs = "function" === typeof Object.is ? Object.is : is, useState = React.useState, useEffect = React.useEffect, useLayoutEffect = React.useLayoutEffect, useDebugValue = React.useDebugValue;
function useSyncExternalStore$2(subscribe, getSnapshot) {
  var value = getSnapshot(), _useState = useState({ inst: { value, getSnapshot } }), inst = _useState[0].inst, forceUpdate = _useState[1];
  useLayoutEffect(
    function() {
      inst.value = value;
      inst.getSnapshot = getSnapshot;
      checkIfSnapshotChanged(inst) && forceUpdate({ inst });
    },
    [subscribe, value, getSnapshot]
  );
  useEffect(
    function() {
      checkIfSnapshotChanged(inst) && forceUpdate({ inst });
      return subscribe(function() {
        checkIfSnapshotChanged(inst) && forceUpdate({ inst });
      });
    },
    [subscribe]
  );
  useDebugValue(value);
  return value;
}
function checkIfSnapshotChanged(inst) {
  var latestGetSnapshot = inst.getSnapshot;
  inst = inst.value;
  try {
    var nextValue = latestGetSnapshot();
    return !objectIs(inst, nextValue);
  } catch (error2) {
    return true;
  }
}
function useSyncExternalStore$1(subscribe, getSnapshot) {
  return getSnapshot();
}
var shim = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
useSyncExternalStoreShim_production.useSyncExternalStore = void 0 !== React.useSyncExternalStore ? React.useSyncExternalStore : shim;
{
  shim$1.exports = useSyncExternalStoreShim_production;
}
var shimExports = shim$1.exports;
const notReadyT = (k2, optsOrDefaultValue) => {
  if (isString(optsOrDefaultValue)) return optsOrDefaultValue;
  if (isObject(optsOrDefaultValue) && isString(optsOrDefaultValue.defaultValue)) return optsOrDefaultValue.defaultValue;
  if (typeof k2 === "function") return "";
  if (Array.isArray(k2)) {
    const last = k2[k2.length - 1];
    return typeof last === "function" ? "" : last;
  }
  return k2;
};
const notReadySnapshot = {
  t: notReadyT,
  ready: false
};
const dummySubscribe = () => () => {
};
const useTranslation = (ns, props = {}) => {
  const {
    i18n: i18nFromProps
  } = props;
  const {
    i18n: i18nFromContext,
    defaultNS: defaultNSFromContext
  } = reactExports.useContext(I18nContext) || {};
  const i18n = i18nFromProps || i18nFromContext || getI18n();
  if (i18n && !i18n.reportNamespaces) i18n.reportNamespaces = new ReportNamespaces();
  if (!i18n) {
    warnOnce(i18n, "NO_I18NEXT_INSTANCE", "useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.");
  }
  const i18nOptions = reactExports.useMemo(() => ({
    ...getDefaults(),
    ...i18n?.options?.react,
    ...props
  }), [i18n, props]);
  const {
    useSuspense,
    keyPrefix
  } = i18nOptions;
  const nsOrContext = defaultNSFromContext || i18n?.options?.defaultNS;
  const unstableNamespaces = isString(nsOrContext) ? [nsOrContext] : nsOrContext || ["translation"];
  const namespaces = reactExports.useMemo(() => unstableNamespaces, unstableNamespaces);
  i18n?.reportNamespaces?.addUsedNamespaces?.(namespaces);
  const revisionRef = reactExports.useRef(0);
  const subscribe = reactExports.useCallback((callback) => {
    if (!i18n) return dummySubscribe;
    const {
      bindI18n,
      bindI18nStore
    } = i18nOptions;
    const wrappedCallback = () => {
      revisionRef.current += 1;
      callback();
    };
    if (bindI18n) i18n.on(bindI18n, wrappedCallback);
    if (bindI18nStore) i18n.store.on(bindI18nStore, wrappedCallback);
    return () => {
      if (bindI18n) bindI18n.split(" ").forEach((e) => i18n.off(e, wrappedCallback));
      if (bindI18nStore) bindI18nStore.split(" ").forEach((e) => i18n.store.off(e, wrappedCallback));
    };
  }, [i18n, i18nOptions]);
  const snapshotRef = reactExports.useRef();
  const getSnapshot = reactExports.useCallback(() => {
    if (!i18n) {
      return notReadySnapshot;
    }
    const calculatedReady = !!(i18n.isInitialized || i18n.initializedStoreOnce) && namespaces.every((n2) => hasLoadedNamespace(n2, i18n, i18nOptions));
    const currentLng = props.lng || i18n.language;
    const currentRevision = revisionRef.current;
    const lastSnapshot = snapshotRef.current;
    if (lastSnapshot && lastSnapshot.ready === calculatedReady && lastSnapshot.lng === currentLng && lastSnapshot.keyPrefix === keyPrefix && lastSnapshot.revision === currentRevision) {
      return lastSnapshot;
    }
    const calculatedT = i18n.getFixedT(currentLng, i18nOptions.nsMode === "fallback" ? namespaces : namespaces[0], keyPrefix, {
      scopeNs: namespaces
    });
    const newSnapshot = {
      t: calculatedT,
      ready: calculatedReady,
      lng: currentLng,
      keyPrefix,
      revision: currentRevision
    };
    snapshotRef.current = newSnapshot;
    return newSnapshot;
  }, [i18n, namespaces, keyPrefix, i18nOptions, props.lng]);
  const [loadCount, setLoadCount] = reactExports.useState(0);
  const {
    t: t2,
    ready
  } = shimExports.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  reactExports.useEffect(() => {
    if (i18n && !ready && !useSuspense) {
      const onLoaded = () => setLoadCount((c) => c + 1);
      if (props.lng) {
        loadLanguages(i18n, props.lng, namespaces, onLoaded);
      } else {
        loadNamespaces(i18n, namespaces, onLoaded);
      }
    }
  }, [i18n, props.lng, namespaces, ready, useSuspense, loadCount]);
  const finalI18n = i18n || {};
  const wrapperRef = reactExports.useRef(null);
  const wrapperLangRef = reactExports.useRef();
  const createI18nWrapper = (original) => {
    const descriptors = Object.getOwnPropertyDescriptors(original);
    if (descriptors.__original) delete descriptors.__original;
    const wrapper = Object.create(Object.getPrototypeOf(original), descriptors);
    if (!Object.prototype.hasOwnProperty.call(wrapper, "__original")) {
      try {
        Object.defineProperty(wrapper, "__original", {
          value: original,
          writable: false,
          enumerable: false,
          configurable: false
        });
      } catch (_) {
      }
    }
    return wrapper;
  };
  const ret = reactExports.useMemo(() => {
    const original = finalI18n;
    const lang = original?.language;
    let i18nWrapper = original;
    if (original) {
      if (wrapperRef.current && wrapperRef.current.__original === original) {
        if (wrapperLangRef.current !== lang) {
          i18nWrapper = createI18nWrapper(original);
          wrapperRef.current = i18nWrapper;
          wrapperLangRef.current = lang;
        } else {
          i18nWrapper = wrapperRef.current;
        }
      } else {
        i18nWrapper = createI18nWrapper(original);
        wrapperRef.current = i18nWrapper;
        wrapperLangRef.current = lang;
      }
    }
    const effectiveT = !ready && !useSuspense ? (...args) => {
      warnOnce(i18n, "USE_T_BEFORE_READY", "useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t.");
      return t2(...args);
    } : t2;
    const arr = [effectiveT, i18nWrapper, ready];
    arr.t = effectiveT;
    arr.i18n = i18nWrapper;
    arr.ready = ready;
    return arr;
  }, [t2, finalI18n, ready, finalI18n.resolvedLanguage, finalI18n.language, finalI18n.languages]);
  if (i18n && useSuspense && !ready) {
    let inDevelopment = false;
    try {
      inDevelopment = false;
    } catch (e) {
    }
    if (inDevelopment) {
      warnOnce(i18n, "SUSPENDED_WHILE_LOADING", "useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook");
    }
    throw new Promise((resolve) => {
      const onLoaded = () => resolve();
      if (props.lng) {
        loadLanguages(i18n, props.lng, namespaces, onLoaded);
      } else {
        loadNamespaces(i18n, namespaces, onLoaded);
      }
    });
  }
  return ret;
};
const DEFAULT_GOD_NAME = "Michael";
function resolveGodName(persistedName) {
  const trimmed = persistedName?.trim();
  return trimmed ? trimmed : DEFAULT_GOD_NAME;
}
const SUPPORT_EMAIL = "support@harnessmd.com";
const address = SUPPORT_EMAIL.trim();
const writeToUs = !address ? void 0 : () => {
  void window.cth.copyToClipboard(address).catch(() => ({ ok: false })).then(async ({ ok: ok2 }) => {
    const [{ default: i18n }, { proToast }] = await Promise.all([__vitePreload(() => Promise.resolve().then(() => index), true ? void 0 : void 0, import.meta.url), __vitePreload(() => import("./ui-CyUfM8WT.js").then((n2) => n2.dX), true ? __vite__mapDeps([0,1]) : void 0, import.meta.url)]);
    proToast(i18n.t(ok2 ? "pro.support.copied" : "pro.support.notCopied", { address }), { tone: ok2 ? "ok" : "bad" });
  });
};
const SUPPORT_ENDINGS = {
  "pro.autos.notSavedWhy.fault": "pro.support.emailUs",
  "pro.office.action.refused.body": "pro.support.ifSame",
  "pro.cloud.line.off": "pro.support.turnBackOn",
  "pro.cloud.line.stopped": "pro.support.turnBackOn",
  "pro.sandbox.setup.imageRefused.setup.twoImages": "pro.support.emailUs",
  "pro.sandbox.setup.imageRefused.setup.officeNewer": "pro.support.ifNotHave",
  "pro.sandbox.setup.imageRefused.start.twoImages": "pro.support.emailUs",
  "pro.sandbox.setup.imageRefused.start.officeNewer": "pro.support.ifNotHave",
  "pro.sandbox.setup.imageRefused.join.officeNewer": "pro.support.ifNotHave",
  "pro.runIn.check.office-refused.line": "pro.support.ifSame",
  "pro.runIn.check.removing.line": "pro.support.ifSame",
  "pro.runIn.skills.noneTaken": "pro.support.ifSame",
  "pro.runIn.remove.busy": "pro.support.ifSame",
  "pro.runIn.remove.projectLeft": "pro.support.toDelete",
  "pro.cloud.size.refused.fly": "pro.support.ifSame",
  "pro.cloud.size.refused.failed": "pro.support.ifSame"
};
const common$a = {
  on: "on",
  off: "off",
  cancel: "cancel",
  save: "save",
  close: "close",
  back: "back",
  next: "next",
  finish: "finish",
  saving: "saving...",
  copy: "copy",
  "delete": "delete",
  hide: "hide",
  show: "show",
  search: "search",
  tokens: "tokens",
  restarting: "restarting…",
  add: "add",
  errorDetail: "Detail: {{detail}}",
  "continue": "continue"
};
const commandBar$a = {
  free: "free",
  skill: "/skill",
  quick: "quick",
  placeholder: "Type a command",
  placeholderBusy: "Ada is working...",
  placeholderBlocked: "Ada needs you...",
  send: "send",
  busyNote: "Ada is mid-tool. Queue or hit pause.",
  blockedNote: "Approval needed."
};
const blockedBanner$a = {
  needsYou: "needs you"
};
const costHud$a = {
  spendCap: "Spend cap",
  none: "none",
  usd: "USD",
  off: "(off)",
  thisSession: "{{usd}} this session",
  thisSessionWithCap: "{{usd}} this session / {{cap}}",
  audioTokens: "{{input}} in · {{output}} out audio tokens",
  overCap: "Over the spend cap — time to wrap up.",
  nearCap: "Approaching the spend cap.",
  lastSession: "Last session: {{usd}}",
  noSession: "No active voice session.",
  compactTitle: "{{count}} voice audio tokens this session",
  tok: "tok"
};
const badge$a = {
  idle: "idle",
  thinking: "working",
  working: "working",
  waiting: "waiting",
  blocked: "needs you",
  success: "done",
  ghost: "gone",
  compacting: "compacting",
  looping: "looping",
  typing: "your draft"
};
const agentControl$a = {
  deliveryPaused: "queued messages held (whole floor)",
  halting: "stopping after this step…",
  steersQueued: "{{count}} notes waiting",
  steerPlaceholder: "send this agent a note… (arrives as context on its next turn, nothing is typed into its terminal)",
  steer: "steer",
  flashResumed: "tools allowed again",
  flashPaused: "tools blocked from the next call on",
  flashHalt: "will stop after the current step",
  flashSteer: "note queued, arrives on its next turn",
  allowTools: "allow tools",
  allowToolsTip: "Give its tools back. The agent keeps its session and picks up where it stopped.",
  allowToolsAria: "Allow tools again",
  blockTools: "block tools",
  blockToolsTip: "The agent keeps thinking and talking to you, but cannot read, write or run anything until you allow it again. Immediate, and reversible.",
  blockToolsAria: "Block this agent from using tools",
  stopAfterStep: "stop after this step",
  stopAfterStepTip: "Let it finish the step it is on, then stop. The process and its session survive, so Restart and Continue can pick it back up. To end the process outright, use the X.",
  stopAfterStepAria: "Stop this agent after the current step",
  steerTip: "Hands the agent a note at its next turn boundary. It does not interrupt what it is doing now, and nothing is typed into its terminal.",
  steerAria: "Send this agent a note"
};
const agentCard$a = {
  boss: "BOSS",
  contextTitle: "Context: {{used}} / {{limit}} tokens ({{pct}}%)",
  contextGaugeTitle: "Context gauge — fills once the agent reports activity",
  doingTasks: "actively working {{count}} task — click to open",
  doingTasksPlural: "actively working {{count}} tasks — click to open",
  editNote: "Edit private note",
  addNote: "Add private note",
  editNoteAria: "Edit note for {{name}}",
  noteAria: "Note for {{name}}"
};
const askMe$a = {
  emptyTitle: "Nothing needs you right now. 🌿",
  emptySub: "When the team blocks a task on your input — a question to answer or a to-do only you can perform — it shows up here (and on the ASK ME board on the floor).",
  openDetail: "open the full task detail",
  dismissTitle: "dismiss — clear this off the ASK ME board without answering (history kept)",
  dismissAria: "dismiss this ask",
  answerPlaceholder: "Your answer — or 'done', with the result… (Ctrl+Enter to send)",
  sending: "sending…",
  respond: "respond & unblock",
  viewAnswers: "VIEW {{count}} EARLIER ANSWER",
  viewAnswersPlural: "VIEW {{count}} EARLIER ANSWERS",
  viewAnswersHistory: "open the task detail with the full Q&A history",
  blockingDownstream: "BLOCKING {{count}} DOWNSTREAM TASK",
  blockingDownstreamPlural: "BLOCKING {{count}} DOWNSTREAM TASKS",
  more: "… +{{count}} more",
  kind: {
    choose: "CHOOSE",
    question: "QUESTION"
  },
  pickAny: "PICK ANY",
  asked: "asked {{when}}",
  recommended: "RECOMMENDED",
  notePlaceholder: "Something else, or a note (optional)… (Ctrl+Enter to send)",
  answerWith: "answer: {{choice}}",
  pickFirst: "pick an option or write a note",
  answered: "ANSWERED",
  answeredAt: "answered {{when}}",
  notSent: "not sent",
  gone: "The question changed or was closed while you were writing.",
  goneKept: "What you wrote, to copy if you still need it:",
  failed: "Your answer is still in the box. Try again."
};
const agentMenu$a = {
  open: "Open",
  message: "Message",
  pauseTools: "Pause tools",
  resumeTools: "Resume tools",
  hold: "Hold 1:1",
  release: "Release 1:1",
  rename: "Rename",
  addNote: "Add note",
  editNote: "Edit note",
  archive: "Archive"
};
const agentRow$a = {
  crashed: "CRASHED",
  stopped: "STOPPED",
  finished: "FINISHED",
  noProject: "NO PROJECT",
  contextTitle: "Context {{pct}}% of the window",
  noSession: "no session",
  oneOnOne: "Yours 1:1, the orchestrator leaves it alone"
};
const agentStrip$a = {
  privateNote: "PRIVATE NOTE · {{name}}",
  done: "Done",
  closeNoteEditor: "Close note editor",
  notePlaceholder: "one line per bullet…",
  oneLineOneBullet: "one line = one bullet · esc to close",
  addAgent: "add agent",
  restoringTitle: "Your previous session's agents are being respawned with their original ids, so memory and inboxes reattach.",
  restoreTitle: "Previous session: {{names}}",
  restoringTeam: "restoring your team…",
  restoreTeam: "restore team ({{count}}) ▴",
  previousSession: "previous session",
  restorable: "{{name}} — restorable from last session",
  dismiss: "Dismiss {{name}} — remove permanently from the restore list",
  dismissAria: "Dismiss {{name}}",
  restoreAll: "restore all ({{count}})"
};
const sidebar$a = {
  terminal: "terminal",
  history: "history",
  git: "git",
  messages: "messages",
  traces: "traces"
};
const toolWaterfall$a = {
  fresh: "fresh {{tokens}}t",
  cache: "cache {{tokens}}t ({{pct}}%)",
  total: "{{tokens}}t total",
  noTelemetry: "no live telemetry yet — spawn / respawn this agent to instrument it",
  empty: "No tool calls captured yet. Each tool the agent runs appears here with its real duration.",
  barOk: "{{tool}} · {{ms}}ms · ok",
  barFailed: "{{tool}} · {{ms}}ms · failed"
};
const agentDetail$a = {
  open: "open",
  opening: "...",
  ok: "ok",
  err: "err",
  inFullscreen: "In focus mode",
  fullscreenDesc: "This terminal is open in focus mode. Press Esc or exit focus mode to bring it back here.",
  noPty: "No PTY",
  noPtyDesc: 'This agent has no live terminal. Spawn an agent through "add agent" to use the terminal tab.',
  killConfirm: "Close {{name}}? The PTY process will terminate and the agent is archived (kept in history, off the floor). A work folder with uncommitted changes is kept.",
  ideTip: "Open the IDE: browse and edit files in {{project}}, and see uncommitted changes as a diff.",
  terminalTip: "Open your system terminal app in {{cwd}} — a normal shell in this agent's folder, separate from the agent's own terminal.",
  openIde: "Open the IDE",
  ide: "IDE",
  openTerminalAria: "Open a system terminal in this agent's folder"
};
const settingsHero$a = {
  sponsoredBy: "Sponsored by",
  visit: "visit",
  whatsNew: "what's new",
  whatsNewTitle: "Show the release notes for the update you were last told about",
  starOnGitHub: "star on GitHub",
  reportProblem: "report a problem",
  fullChangelog: "full changelog →",
  announcement: "Announcement",
  proLaunch: "v0.5.0 launches with Munder Difflin Pro.",
  proCommunityFree: "Community stays free, stays open, and keeps getting updates.",
  proParagraph: "Pro ships with new features and integrations, with more posted throughout the year, and it stays ahead of Community, for power users who want the full potential of coding agents and agent harnesses. The Pro roadmap also includes a mobile app.",
  foundersWallTitle: "On the Founders' Wall?",
  foundersWallBody: "A month of Munder Difflin Pro free, then 50% off the annual plan. For the first 100 people on the wall.",
  seeTheWall: "see the wall",
  joinDiscord: "join Discord",
  account: {
    signedInAs: "Signed in as {{email}}",
    allowance: "Free Pro this month: {{used}} of {{tokens}} tokens used. It resets on {{date}}.",
    allowanceSpent: "Free Pro is used up for this month. It comes back on {{date}}.",
    signedIn: "Signed in on this machine"
  },
  plans: {
    title: "What the paid plans add",
    pro: "PRO unlocks the professional workspace for one person: the full desktop suite and every solo feature, on one licence key.",
    teams: "TEAMS puts the whole team's clones on one floor: encrypted messaging between machines, seats by invite, and one console to run it all.",
    cta: "See plans on the website"
  }
};
const rail$a = {
  addAgent: "Add an agent",
  agents: "Agents",
  collapse: "Collapse the rail",
  company: "Company",
  dashboard: "Dashboard",
  expand: "Expand the rail",
  inbox: "Inbox",
  memory: "Memory",
  newTask: "New task",
  org: "Org",
  projects: "Projects",
  requests: "Requests",
  tasks: "Tasks",
  team: "Team",
  title: "Navigation",
  unassigned: "Unassigned",
  work: "Work"
};
const org$a = {
  active: "Active",
  chart: "Chart",
  list: "List",
  colAgent: "Agent",
  colRole: "Role",
  colModel: "Model",
  colStatus: "Status"
};
const officeTheme$a = {
  builtIn: {
    "wizard-school": {
      name: "Hurry Porter",
      description: "A magical faculty at work"
    },
    "open-seas": {
      name: "One Fragment",
      description: "A crew on a timber ship"
    },
    playroom: {
      name: "Toy Tale",
      description: "A team of toys at work"
    },
    "neon-district": {
      name: "Cyber Dunk",
      description: "A crew under neon lights"
    },
    "executive-wing": {
      name: "Off-white House",
      description: "A team in the executive office"
    },
    "hacker-house": {
      name: "South of Market",
      description: "A startup in a shared house"
    }
  },
  title: "Office Theme",
  notRead: "Could not read this office's theme. Open Settings again to try again.",
  forProject: "The floor for {{project}}. Each project keeps its own.",
  current: "current",
  onSave: "switches on Save",
  on: "On",
  off: "Off",
  keepsAgents: "On Save, every agent moves to {{label}}. Names, memory and work stay; only the look changes."
};
const settings$a = {
  billing: {
    title: "Plans",
    period: "Billing period",
    monthly: "Monthly",
    perMonth: "a month",
    perYear: "a year",
    perSeatMonth: "a seat a month",
    perSeatYear: "a seat a year",
    current: "Your plan",
    priceLater: "Price on our website",
    comingSoon: "Coming soon",
    plan: {
      free: {
        name: "Free",
        blurb: "Pro features up to the free monthly allowance of tokens."
      },
      pro: {
        name: "Pro",
        blurb: "Every Pro feature, with no token cap."
      },
      cloud: {
        name: "Max",
        blurb: "Pro included, and your office on its own machine that never sleeps."
      },
      teams: {
        name: "Teams",
        blurb: "Pro for every seat, one admin, and team sandboxes of any size."
      }
    },
    alwaysOn: "An agent that is always on",
    mobile: "Mobile app",
    size: {
      words: "{{cpus}} CPU, {{memory}} memory, {{disk}} GB disk"
    },
    opened: "Opened in your browser. When you come back, your plan here updates.",
    dashboard: "Open billing dashboard",
    manageOpened: "Billing is open in your browser. Change your card, switch between monthly and yearly, or cancel there.",
    plusTax: "Prices are plus tax where it applies.",
    notOpened: "Your browser could not be opened.",
    endsAt: "Paid until {{date}}.",
    cancelAtEnd: "Your Cloud Office stops on {{date}}. Pro keeps running until then.",
    grandfathered: "You renew at the price you first paid.",
    teams: {
      setUp: "Set up a team"
    }
  },
  codexFolders: {
    title: "Codex folders you allowed",
    desc: "A Codex agent in one of these folders runs the folder's own hooks, MCP servers and rules. Withdraw to stop that from its next start.",
    withdraw: "withdraw",
    empty: "None. A Codex agent whose folder has its own Codex settings waits for your OK before it starts.",
    waitingTitle: "Waiting for your OK",
    waitingDesc: "A temp, or an agent hired by voice, tried to start in these folders. It has no screen to ask you on, so it did not start. Allow a folder only if you trust its repository.",
    allow: "allow"
  },
  title: "SETTINGS",
  changeHomeTitle: "CHANGE HOME FOLDER",
  resetTitle: "RESET EVERYTHING?",
  close: "Close",
  save: "Save",
  change: "change...",
  apply: "applying...",
  moveAndRestart: "move & restart",
  switchAndRestart: "switch & restart",
  resetting: "resetting...",
  eraseEverything: "erase everything & restart",
  nav: {
    general: "General",
    theme: "Theme",
    prerequisites: "Prerequisites",
    antigravity: "Antigravity",
    agentsModels: "Agents & Models",
    cloudOffice: "Cloud Office",
    billing: "Billing",
    autonomyBudgets: "Autonomy & Budgets",
    connections: "Connections",
    voice: "Orchestrator's voice",
    dictation: "Dictation & Meetings",
    memoryKnowledge: "Memory & Knowledge",
    keysSecrets: "Keys & Secrets",
    developer: "Developer"
  },
  developer: {
    cloud: {
      title: "Cloud Office (development)",
      connect: "Connect to a local daemon",
      connectDesc: "Shows the Cloud Office section against a daemon on this computer. For builds from source only.",
      address: "Address",
      key: "Key",
      connected: "Connected to the local daemon, {{n}} agents",
      nothing: "Nothing is listening on that address."
    }
  },
  changeHome: {
    newHome: "New home folder",
    moveTitle: "Move existing data (recommended)",
    moveDesc: "Copy this harness's hive (every agent, memory, task) and the semantic-memory palace into the new folder. The old folder is left untouched as a backup you can delete later.",
    freshTitle: "Start fresh",
    freshDesc: "Point the harness at the new (empty) folder. Your existing data stays in the old folder, simply unused."
  },
  resetConfirm: {
    body: "This permanently erases all of {{godName}}'s memories and the entire hive, and cannot be undone. Any running sessions will be terminated and the app will relaunch into onboarding. Are you sure?"
  },
  general: {
    homeFolder: "Home folder",
    openLastHive: "Skip the config picker on launch",
    openLastHiveDesc: "Reopen this folder straight away instead of asking which config to open. Turn on for a machine nobody sits at, where the picker would hold the floor until someone clicks.",
    environment: "Environment",
    keepAwake: "Keep Mac awake while agents run",
    keepAwakeDesc: "Blocks display sleep so schedules and terminals keep firing on time. Costs battery — best on AC.",
    keepAgentOrder: "Keep my agent order",
    keepAgentOrderInfo: "Off: the sidebar puts the agents you used most recently on top. On: the order stays as you set it. Drag the handle under an agent's picture to move it within its project, or drag a project's name to move the whole project. Move up and Move down in the row menu work too. Takes effect when you press Save.",
    remainingQuota: "Remaining quota",
    quotaDesktop: "Show on desktop",
    quotaMobile: "Show on mobile",
    resetQuota: "Reset widget position",
    moveQuota: "Drag or use the arrow keys to move",
    hideQuota: "Hide quota widget until re-enabled in General",
    sidebarGroupByProject: "Group agents by project",
    sidebarGroupByProjectInfo: "Turn off to show one list. The orchestrator stays first. Assignments stay the same.",
    sidebarAgentsNotesOnly: "Sidebar shows only agents and notes",
    sidebarAgentsNotesOnlyInfo: "On: each agent in the sidebar shows its name, status and note, with no Ask me line and no tasks. Questions still wait under the bell at the top right.",
    simpleMode: "Explain things simply",
    simpleModeDesc: "Agents brief you in plain language instead of engineering shorthand.",
    graphics: "Graphics",
    graphicsDesc: "How the app draws terminals and the floor. Auto uses the graphics card (GPU) when it works and the processor (CPU) when it does not. Pick CPU only if the floor or terminals stay blank or flicker. Applies from the next start.",
    notifications: "Notifications",
    desktopNotifications: "Desktop notifications",
    desktopNotificationsDesc: "Native toasts when an agent finishes or needs your input.",
    maintenance: "Maintenance",
    autoCompact: "Scheduled auto-compact",
    autoCompactDesc: "Compacts an agent when its context passes the bar, as its turn ends. An engine that reports no token count is compacted on a timer instead. On by default. Set the bar and the timer in Automations (Triggers in Classic).",
    autoUpdate: "Auto-update",
    autoUpdateDesc: "Check GitHub releases and download updates in the background; you choose when to restart. Never restarts on its own.",
    telemetry: "Usage data",
    telemetryRequired: "Required",
    language: "Language",
    languageDesc: "Choose the language for the app interface. English is the default.",
    dangerZone: "DANGER ZONE",
    dangerDesc: "Reset wipes {{godName}}'s memories, the entire hive (every agent, message, task, and the board), the semantic-memory palace, and all settings - then takes you back to onboarding.",
    resetStartOver: "reset & start over",
    arabicTerminal: "Arabic / RTL text in terminals",
    arabicTerminalDesc: "Renders terminals with the browser's text engine so Arabic joins and reads right-to-left (xterm has no bidi of its own). Off is the GPU renderer: faster, but RTL-blind. Applies to open terminals and new ones alike.",
    arabicTerminalFollowsLanguage: "Following your app language. Switch it here to override that either way — the choice sticks even if you change language again.",
    seasonTheme: "Halloween decorations",
    seasonThemeDesc: "Pumpkins, bats and costumes. Only with the Munder Difflin theme."
  },
  agentsModels: {
    defaultModel: "Default agent model",
    defaultModelDesc: 'Every newly spawned agent ({{godName}} included) starts on this model unless picked per-agent. Marked "· default" in the model pickers.',
    savedNote: "saved — applies to newly spawned agents",
    saveFailed: "save failed",
    advanced: "Advanced",
    maxTurns: "Max turns per run",
    unlimited: "unlimited",
    blankUnlimited: "blank = unlimited"
  },
  autonomy: {
    autonomy: "Autonomy",
    autoOn: "Autonomous — agents act without asking",
    autoOff: "Ask-first — agents pause for tool approval",
    autoDesc: "Applies to newly spawned agents (each agent's command can still override).",
    lasting: "{{god}} may add lasting agents",
    lastingOn: "{{god}} can add an agent that stays on the roster without asking you. Each one spends tokens you did not approve, and each is listed in your Inbox.",
    lastingOff: "Only you. A request from {{god}} waits, and runs if you turn this on.",
    lastingYes: "me and {{god}}",
    lastingNo: "only me",
    autonomous: "autonomous",
    askFirst: "ask-first",
    breaker: "Circuit breaker",
    breakerDesc: "Guard against runaway agents and spend. The breaker steers, then constrains, then stops an agent that crosses these.",
    velocity: "token velocity (tok/min)",
    velocityPlaceholder: "e.g. 200000",
    repeatedLimit: "repeated-tool limit",
    errorStormLimit: "error-storm limit",
    defaultPlaceholder: "default",
    hardStop: "Hard stop",
    hardStopDesc: "When tripped, KILL the agent instead of just constraining it. Off = steer-first (recommended).",
    killOnTrip: "kill on trip",
    steerFirst: "steer first",
    saved: "saved",
    hygiene: "Archiving",
    hygieneDesc: "Old cards move to an archive beside the ledger and stay searchable under Archived on the Tasks screen. A question that has waited too long is flagged, never archived. Past the token cap {{godName}} is asked once to condense the board; its full text is kept in board-archive.md first.",
    ticketPrefix: "Ticket key prefix",
    ticketPrefixHint: "Three capital letters or digits, a letter first. New cards get keys like {{example}}.",
    hygieneField: {
      doneArchiveDays: "archive done tasks after (days)",
      staleFlagDays: "flag untouched tasks after (days)",
      staleArchiveDays: "archive untouched tasks after (days)",
      askNagDays: "remind about an open question after (days)",
      boardTokenCap: "condense the board past (tokens)"
    }
  },
  memory: {
    semanticMemory: "Search across memory",
    crossSession: "Cross-session recall",
    crossSessionDesc: "Agents' notes are indexed so the team can search them by meaning, not only by the exact words.",
    kg: "Knowledge Graph",
    kgTitle: "Enterprise knowledge base",
    kgDesc: "Add your docs, images & PDFs; agents query them on demand via the kg tool.",
    adding: "adding…",
    addFiles: "add files…",
    docCount: "{{count}} document indexed",
    docCountPlural: "{{count}} documents indexed",
    modelDesc: "Fast covers English. Multilingual covers every language and downloads a larger model.",
    folder: "Memory folder",
    noFolder: "Created the first time an agent writes a note.",
    reveal: "Show in folder",
    codex: {
      title: "Codex memories in search",
      desc: "Copies what a Codex agent remembers by itself into search, so other agents can find it. Only the memories, never its sessions or logs. Off until you turn it on: a Codex memory can hold a person's or a customer's details.",
      on: "Copied into search",
      off: "Not copied"
    }
  },
  connections: {
    responder: {
      heading: "Who answers inbound messages",
      hint: "A Slack request or a teammate's message lands with this agent. If it is not running, {{godName}} takes it.",
      orchestrator: "{{godName}} (recommended)",
      temp: "A temp",
      tempClone: "A temp, clone of {{name}}"
    },
    slack: "Slack",
    slackIntegration: "Slack integration",
    showSlackHelp: "Show Slack connect steps",
    slackDesc: "Your team sends work from a Slack thread and reads the answer in the same thread. {{godName}} answers, unless you chose another agent at the top of this tab.",
    connected: "● Connected",
    notConnected: "○ Not connected",
    signingSecret: "Signing secret",
    signingSecretPlaceholder: "Slack app -> Basic Information -> Signing Secret",
    botToken: "Bot token",
    channelId: "Channel id (optional)",
    channelPlaceholder: "C0123... or blank for any",
    port: "Port",
    proactivePosting: "Proactive posting (app-initiated) — off by default",
    start: "start",
    connectedBtn: "connected",
    stop: "stop",
    listening: "listening",
    stopped: "stopped",
    requestUrl: "Request URL - paste into Slack Event Subscriptions",
    lastRequestUrl: "last Request URL - Slack reuses it until you Stop",
    slackHint: "In your Slack app: enable Event Subscriptions, add the message.channels / message.groups bot event, set the Request URL above, and reinstall to your workspace. The tunnel URL changes on every restart, so re-paste it after pressing Start again.",
    webhooks: "Webhook triggers",
    showWebhookHelp: "Show webhook API format",
    webhooksDesc: "One endpoint per caller, each with its own secret and mode. They all share one server, so another webhook costs nothing.",
    listeningOn: "● Listening",
    notListening: "○ Not listening",
    addWebhook: "add webhook",
    webhookWarning: "Every webhook you switch on is a PUBLIC endpoint anyone holding its secret can post to. New ones arrive off.",
    noWebhooks: "No webhooks yet. Add one to give a tool a URL it can hand work to.",
    namePlaceholder: "what calls this?",
    sure: "sure?",
    url: "URL",
    endpointPlaceholder: "starts once the webhook server is listening",
    secret: "Secret",
    rotate: "rotate",
    mode: "Mode",
    webhooksHint: "Callers POST to a webhook's URL with its secret in the x-md-webhook-secret header. Each one checks bodies against its own JSON schema — edit that in the Triggers tab of {{godName}}'s Command Center, where the history of everything that arrived lives too.",
    slackWay: {
      heading: "How Slack reaches the office",
      laptop: "One at a time. Every way needs the office open and the laptop awake.",
      polling: {
        label: "Check for messages",
        hint: "Recommended. One token, no public URL. Catches up after downtime.",
        foot: "The office asks Slack for new messages on a timer. A message that arrives while the laptop is asleep is picked up on the next check."
      },
      help: {
        polling: "Connect Slack, checking for messages\n\n1. api.slack.com/apps › Create New App › From scratch. Name it Munder Difflin and pick your workspace.\n2. OAuth & Permissions › Bot Token Scopes: add channels:history, groups:history, chat:write and files:read. Install to workspace.\n3. Copy the Bot User OAuth Token (xoxb) into the Bot token field here, and the channel id into Channel.\n4. Invite the bot to that channel: /invite @MunderDifflin\n5. Press Test connection, then Turn on. No Event Subscriptions, no Request URL.",
        socket: "Connect Slack, staying connected\n\n1. api.slack.com/apps › Create New App › From scratch. Name it Munder Difflin and pick your workspace.\n2. OAuth & Permissions › Bot Token Scopes: add channels:history, groups:history, chat:write and files:read. Install to workspace and copy the Bot User OAuth Token (xoxb) into Bot token here.\n3. Socket Mode › Enable Socket Mode. Basic Information › App Level Tokens › Generate, scope connections:write. Copy the token (xapp) into App token here.\n4. Event Subscriptions › Enable Events › Subscribe to bot events: add message.channels and message.groups. No Request URL is needed. Save, reinstall if Slack asks.\n5. Invite the bot to the channel: /invite @MunderDifflin, put the channel id in Channel, press Test connection, then Turn on.",
        webhook: "Connect Slack, letting Slack call the office\n\n1. api.slack.com/apps › Create New App › From scratch. Name it Munder Difflin and pick your workspace.\n2. Basic Information › Signing Secret: copy it into the Signing secret field here.\n3. OAuth & Permissions › Bot Token Scopes: add chat:write, channels:history and groups:history. Install to workspace, then copy the Bot User OAuth Token (xoxb) into the Bot token field here.\n4. Press start below to launch the webhook and get your Request URL.\n5. Event Subscriptions › Enable Events › Request URL: paste the Request URL from here and wait for Slack's green check.\n6. Event Subscriptions › Subscribe to bot events: add message.channels and message.groups.\n7. Event Subscriptions › Subscribe to events on behalf of users (add the matching user token scopes channels:history and groups:history first if Slack asks): add message.channels and message.groups.\n8. Save Changes, reinstall if Slack prompts, then invite the bot to your channel: /invite @MunderDifflin\n\nThe Request URL changes on every start, so paste it again after a restart."
      },
      socket: {
        label: "Stay connected",
        hint: "Instant. Two tokens, no public URL. A catch up check covers downtime.",
        foot: "The office holds a connection to Slack open and hears every message at once. While the laptop sleeps nothing arrives; the catch up check picks that up afterwards."
      },
      webhook: {
        label: "Let Slack call the office",
        hint: "Advanced. Needs a signing secret, a port and a tunnel. Downtime is lost."
      },
      botTokenHint: "Slack app › OAuth & Permissions › Bot User OAuth Token",
      appToken: "App token",
      appTokenHint: "Slack app › Basic Information › App Level Tokens, scope connections:write",
      checkEvery: "Check every",
      checkEveryHint: "How often the office asks Slack for new messages",
      catchupEvery: "Catch up every",
      catchupEveryHint: "Picks up what arrived while the connection was down",
      tempCwd: "Temps work in",
      tempCwdPlaceholder: "the newest agent's folder",
      tempCwdHint: "The folder a temp opens for each Slack request.",
      choose: "Choose",
      turnOn: "Turn on",
      turnOff: "Turn off",
      onBtn: "On",
      saved: "saved",
      on: "on",
      startFailed: "failed to start",
      tunnelMissing: "started, but the tunnel is unavailable",
      stoppedForSwitch: "stopped; press Turn on for the new way",
      notYet: "not yet",
      secondsAgo: "{{n}} s ago",
      minutesAgo: "{{n}} min ago",
      inSeconds: "in {{n}} s",
      inMinutes: "in {{n}} min",
      off: "Off",
      everySeconds: "{{n}} seconds",
      everyMinute: "1 minute",
      everyMinutes: "{{n}} minutes",
      everyHour: "1 hour",
      status: {
        polling: "Checking {{team}} as @{{bot}}, last check {{ago}}, next {{next}}",
        socket: "Connected to {{team}} as @{{bot}}, socket refreshed {{ago}}",
        catchup: "last catch up {{ago}}",
        reconnecting: "Reconnecting to Slack"
      }
    },
    proactive: {
      label: "Post in Slack on its own",
      offHint: "Off. The office only answers inside a thread someone already started.",
      onHint: 'On. The office may also post first, and it sends a short "got it" the moment a request arrives.',
      what: "This does not affect replies to work sent from Slack. Those always go back to their own thread."
    },
    diag: {
      test: "Test connection",
      testing: "Testing…",
      noToken: "Paste the bot token above, then press Test connection. It checks the token and finds your channels; it saves nothing.",
      missing: "Still needed: {{fields}}.",
      authFail: "Slack refused the token: {{error}}",
      ok: "Connected to {{team}} as @{{bot}}.",
      socketOk: "The socket opens.",
      socketFail: "The socket did not open: {{error}}"
    },
    channelPick: {
      label: "Channel",
      one: "Using #{{name}}. It is the only channel the bot is in.",
      choose: "The bot is in {{n}} channels. Pick the one it should watch:",
      none: "The bot is not in any channel yet. In Slack, run /invite @{{bot}} in the channel you want it to watch, then press Test connection again.",
      needScope: "This app cannot list channels, so the id has to be typed. Add the channels:read and groups:read scopes in your Slack app and reinstall, and this fills itself in.",
      error: "Could not list the channels: {{error}}. Type the id instead.",
      anyChannel: "Every channel the bot is in. Staying connected hears each channel as it happens, so it needs no id.",
      catchupNeedsChannel: "Pick a channel if you want the catch up check as well. Without one, messages that arrive while the laptop is asleep are not picked up afterwards.",
      manual: "Channel id",
      manualHint: "Overrides the pick above. Blank means use the pick.",
      privateTag: "private"
    },
    advanced: {
      show: "Advanced",
      hide: "Advanced",
      hint: "The way in, who handles a request, timings, and posting."
    },
    saveBtn: "Save",
    scopes: {
      needs: "Needs these scopes",
      where: "Slack app › OAuth & Permissions › Bot Token Scopes. Add them, reinstall to your workspace, then paste the token.",
      appNeeds: "The app token needs {{scope}}, from Basic Information › App Level Tokens.",
      allGranted: "This token has every scope it needs.",
      missing: "This token is missing {{scopes}}. Add them in your Slack app, reinstall, and paste the token again.",
      unknown: "Slack did not say which scopes this token has, so check the list above by hand."
    },
    boundPort: "Listening on port {{port}}.",
    boundPortMoved: "Port {{from}} was in use, so this session listens on {{port}}. A local caller must use {{port}}. The saved port is unchanged."
  },
  voice: {
    groqKey: "Groq API key",
    groqPlaceholder: "gsk_... (get a free key at console.groq.com)",
    model: "Model",
    fast: "whisper-large-v3-turbo (fast)",
    accurate: "whisper-large-v3 (accurate)",
    freeFlowHint: "Two ways to dictate: click the mic button above Send in the queue composer (click to record, click again to transcribe), or — while viewing any agent's terminal — hold Option (⌥) to talk and release to transcribe. Either way the text lands in the composer draft for you to review before sending. macOS will ask for microphone permission the first time you record.",
    realtime: "Realtime {{godName}}",
    voiceChat: "Voice chat with {{godName}}",
    voiceChatDesc: "Talk to the orchestrator in real time. Toggle it on from {{godName}}'s tab; choose which microphone and speaker the voice loop uses here.",
    openaiKey: "OpenAI API key · voice",
    openaiKeyDesc1: "Talking to {{godName}} runs on OpenAI's Realtime API — speech in, speech out, over a live connection to {{model}}. That is a different service from the Claude subscription your agents run on, so it needs its own OpenAI API key.",
    openaiKeyDesc2: "Paste it once below. It is encrypted on this machine and never shown again — each voice session mints its own short-lived token from it, and the key itself never leaves your computer. It is the same OpenAI key listed under Agents & Models; setting it in either place is enough.",
    keyPlaceholderSaved: "key saved — paste a new one to replace it",
    save: "Save",
    keySaved: "Key saved — Talk is ready. Start it from {{godName}}'s card.",
    noKey: "No key yet — Talk stays disabled until one is saved.",
    keySavedNote: "Key saved — Talk is ready.",
    couldNotSave: "Could not save the key.",
    idleDisconnect: "Idle auto-disconnect",
    "30s": "30 seconds",
    "1m": "1 minute",
    "2m": "2 minutes",
    "3m": "3 minutes",
    "5m": "5 minutes",
    "10m": "10 minutes",
    never: "Off (never)",
    idleDisconnectDesc: "How long the voice session stays open with no talking before it auto-closes. The spend cap still stops a runaway session even when this is off.",
    title: "Orchestrator's voice"
  },
  saved: "Saved",
  saving: "Saving…",
  unsavedChanges: "unsaved changes",
  unsavedWarning: "You have unsaved settings. Close anyway and lose them?",
  worktrees: {
    title: "Worktrees",
    refresh: "Refresh",
    desc: "Every isolated agent and every temp works in its own copy of the project. The app removes a copy once its work has landed, and keeps one a crashed agent left unsaved work in. The rest stay here and use disk until you delete them.",
    loading: "Looking on disk",
    empty: "No worktrees on disk.",
    totalOne: "1 folder",
    totalMany: "{{count}} folders",
    totalSize: "{{size}} in all",
    totalSoFar: "{{size}} so far, {{done}} of {{count}} measured",
    measuring: "measuring",
    checking: "Checking what it holds",
    detached: "no branch",
    ageToday: "made today",
    ageOne: "1 day old",
    ageMany: "{{count}} days old",
    live: "An agent is running here",
    liveHint: "An agent is running in this folder. Stop the agent first.",
    notWorktree: "Not a worktree of any project. Remove it by hand if you do not need it.",
    notWorktreeHint: "The app only deletes worktrees it can hand back to git.",
    clean: "Nothing unsaved",
    unknown: "Could not read what it holds",
    uncommittedOne: "1 uncommitted file",
    uncommittedMany: "{{count}} uncommitted files",
    notInBaseOne: "1 commit not in {{base}}",
    notInBaseMany: "{{count}} commits not in {{base}}",
    onlyHereOne: "1 commit on no other branch",
    onlyHereMany: "{{count}} commits on no other branch",
    "delete": "Delete",
    deleting: "Deleting",
    deleteFolder: "Delete folder",
    deleteAnyway: "Delete anyway",
    keep: "Keep it",
    confirmClean: "Nothing in this folder is unsaved. Delete it?",
    confirmUnread: "The app has not finished reading this folder. If it holds work you will be asked again.",
    confirmUnknown: "The app could not read what this folder holds. Anything uncommitted in it will be lost for good.",
    loseOne: "1 uncommitted file will be lost for good.",
    loseMany: "{{count}} uncommitted files will be lost for good.",
    keepOne: "1 unmerged commit stays on the branch {{branch}}. Only the folder goes.",
    keepMany: "{{count}} unmerged commits stay on the branch {{branch}}. Only the folder goes.",
    refused: {
      gitFailed: "Git would not remove it: {{error}}",
      notOurs: "This folder is not one the app may delete."
    }
  },
  transcribe: {
    title: "Dictation and meetings, on this machine",
    blurb: "Push to talk in the composer, a click on Stapler for a meeting, and dictation into any app. The words are made here; nothing leaves the machine unless you pick Groq.",
    dictationUses: "Dictation uses",
    meetingsUse: "Meetings use",
    engine: "Engine",
    engineAuto: "Automatic (recommended)",
    engineApple: "Apple, on device",
    engineWhisper: "Whisper, bundled",
    engineMoonshine: "Moonshine Medium",
    engineGroq: "Groq (cloud, needs your key)",
    engineNone: "Nothing yet",
    needsMac26: "needs macOS 26",
    needsMoonshine: "download it below",
    needsGroqKey: "add a key below",
    engineHint: "Automatic uses Moonshine Medium for dictation once it is downloaded, then Whisper with the best model on this machine, then Groq if you added a key. Meetings use Whisper. With none of them, dictation is off. Apple's engine is used only when you pick it.",
    model: "Model",
    modelBase: "Base (bundled)",
    modelBaseDesc: "60 MB, ships with the app. About 97% of words right on clean dictation, text within half a second.",
    modelSmall: "Small (download)",
    modelSmallDesc: "190 MB. About 99% of words right, under a second.",
    modelTurbo: "Large v3 Turbo (download)",
    modelTurboDesc: "574 MB. About 99% of words right. Slower: about 2 seconds from letting go to text on an M1 Mac, and about 750 MB of memory while it runs.",
    modelMoonshine: "Moonshine Medium (download)",
    modelMoonshineDesc: "269 MB. English only, for dictation. Fast: about 1 second from letting go to text for a 6 second sentence on an M1 Mac, and about 900 MB of memory while it runs. Your custom words reach it as key terms.",
    inUse: "In use",
    use: "Use",
    download: "Download",
    downloading: "Downloading",
    downloadingPct: "Downloading, {{pct}}%",
    downloadFailed: "Download failed: {{error}}",
    downloadCancel: "Cancel",
    downloadNotFound: "This model is not on our download server yet. Nothing is wrong on this computer. Try again after the next update.",
    downloadNetwork: "Could not reach the download server. Check the connection and try again.",
    downloadStalled: "The server stopped sending data for 30 seconds, so the download was stopped. Press Download to carry on where it stopped.",
    downloadCancelled: "Download cancelled. Press Download to carry on where it stopped.",
    downloadDiskFull: "The disk is full. Free about {{size}} MB and try again.",
    downloadNoPermission: "The app is not allowed to write to its models folder: {{folder}}",
    downloadChecksum: "The file that arrived was not the expected model, so it was deleted. Try again.",
    downloadShort: "The download ended before the whole file arrived. Press Download to carry on where it stopped.",
    downloadBusy: "Another model is downloading. Wait for it to finish, or cancel it first.",
    anyApp: "Dictate into any app",
    anyAppDesc: "Hold the key in any app, speak, release: the text is typed where your cursor is. Needs Microphone and Accessibility.",
    anyAppReasonWayland: "Any app dictation needs X11 on Linux in this release. This is a Wayland session.",
    anyAppReasonNoHelper: "The key helper for this platform is not in this build.",
    anyAppReasonFloor: "Dictate into any app is armed by the main floor.",
    anyAppEngineFile: "Uses {{engine}} here: the words arrive after you release the key.",
    pushToTalkKey: "Push to talk key",
    pushToTalkHint: "Hold it in any app while you speak. Option alone starts after a third of a second, so Option shortcuts keep working.",
    permMic: "Microphone",
    permAccessibility: "Accessibility",
    granted: "granted",
    notGranted: "not granted",
    allow: "Allow",
    openSystemSettings: "Open System Settings",
    meetingSystemAudio: "Also record the other side of calls",
    meetingSystemAudioDesc: "A meeting records what the machine plays beside your microphone, and the transcript says You and Them. Off: your microphone alone, as before.",
    sysAudioScreen: "Screen Recording",
    sysAudioMacTooOld: "Needs macOS 13 or later; this Mac records your microphone alone.",
    sysAudioNoHelper: "The capture helper is not in this build; meetings record your microphone alone.",
    sysAudioWindowsReady: "Ready: Windows hands the app what it plays, nothing to grant.",
    sysAudioMonitorFound: "Monitor found: {{name}}",
    sysAudioNoMonitor: "No system audio source on this machine: PulseAudio or PipeWire is not offering a monitor of the output. X11 or Wayland makes no difference.",
    sysAudioUnavailable: "Not available on this platform; meetings record your microphone alone.",
    meetingKey: "Start or stop a meeting",
    meetingKeyHint: "One press anywhere on this machine starts a Stapler meeting, a second press stops it.",
    meetingKeyArmed: "Armed: {{key}}",
    meetingKeyFloor: "Armed by the main floor.",
    meetingKeyNoHelper: "The key helper is not in this build; the chord does nothing here.",
    meetingKeyOldHelper: "The key helper in this build is too old for the chord; rebuild it.",
    meetingKeyBad: "Not a chord: a modifier plus a key, or an F key on its own.",
    meetingKeyRefused: "{{os}} refused {{key}}: another app holds that chord. Pick another.",
    meetingKeyFailed: "The key helper did not start: {{detail}}",
    meetingKeySame: "{{key}} is the push to talk key. Pick another.",
    meetingKeyWayland: "Global keys need X11 on Linux in this release. This is a Wayland session, so the chord does nothing; a click on the puck still starts a meeting.",
    captureKey: "Take screenshots into the Stapler",
    captureKeyHint: "One press anywhere opens the capture box with the puck; a second press takes the picture, and it joins the card. Up to 8 per send.",
    chordCustom: "Custom: {{chord}}",
    chordDefault: "(default)",
    captureKeyNeedsHelper: "{{key}} needs the next key helper build on this platform; until it lands the chord does nothing. The puck's Screenshot button works.",
    captureKeyMeeting: "{{key}} starts and stops meetings. Pick another.",
    captureKeyWayland: "Global keys need X11 on Linux in this release. This is a Wayland session, so the chord does nothing; the puck's Screenshot button still works.",
    testPaste: "Test paste",
    vocabulary: "Built in vocabulary",
    vocabularyDesc: "{{count}} names people in tech say, so Anthropic, Kubernetes and ARR come out spelled right.",
    customWords: "Your words",
    customWordsPlaceholder: "One per line: your company, your product, people's names, the acronyms you use",
    wordsCount: "{{total}} words reach the engine ({{custom}} yours). Whisper keeps the first {{whisper}}; Apple's engine takes them all.",
    saved: "Saved",
    chordHold: "Hold {{key}} alone   {{words}}",
    dictationSounds: "Start and stop sounds",
    dictationSoundsDesc: "A soft sound when dictation starts listening and when it stops.",
    groqTitle: "GROQ API for Dictation",
    dictationSwitch: "Dictation",
    dictationSwitchDesc: "Off: no dictation anywhere. Holding the key, the microphone buttons and the Stapler's Record message do nothing. Meetings and screenshots keep working.",
    nothingCanTranscribe: "Nothing here can turn speech into text, so dictation is off. Download a model below, or add a Groq key.",
    suggestSmall: "Better accuracy: download the 190 MB model.",
    suggestClose: "Close",
    warming: "Whisper is getting ready. The first start after an update takes about a minute; later starts take a second.",
    modelHint: "Automatic uses the best model on this machine: Large v3 Turbo once it is downloaded, else Small if you downloaded it, else Base. Press Use to pick one yourself.",
    modelMissing: "Not on this machine",
    whisperWith: "Whisper, {{model}}"
  },
  frame: {
    about: "What is this?",
    aboutField: "About {{name}}",
    partlySaved: "Saved, except one change: {{error}}",
    onSave: "Saved when you press Save.",
    done: "Done"
  },
  accounts: {
    cancel: "Cancel",
    title: "Your accounts",
    summary_one: "{{n}} connected",
    summary_other: "{{n}} connected",
    intro: "Your own accounts on other services. You sign in on the service's page in your browser; agents never see your password.",
    info: "Sign ins are kept by Nango, a service in the United States, never on this computer. An agent gets short lived access through the app and never sees the sign in itself.",
    browser: "Agents cannot sign in to websites as you. Connect an account instead.",
    provider: {
      calendar: "Read, add, change and delete events on your calendars.",
      drive: "Read, change and delete the files your agents create. They cannot see your other files.",
      gmailName: "Gmail",
      gmail: "Send mail from your Gmail address. Your agents cannot read your mail."
    },
    row: {
      connected: "Connected {{when}} · used by {{names}}",
      unused: "Connected {{when}} · no agent uses it yet",
      connectedOnly: "Connected {{when}}",
      connectedAfter: "connected {{when}} · used by {{names}}",
      unusedAfter: "connected {{when}} · no agent uses it yet",
      connectedOnlyAfter: "connected {{when}}"
    },
    chip: {
      connected: "Connected",
      reconnect: "Reconnect",
      paused: "Paused",
      notConnected: "Not connected",
      opening: "Opening",
      waiting: "Waiting",
      disconnecting: "Disconnecting",
      later: "Later"
    },
    connectBtn: "Connect",
    disconnectBtn: "Disconnect",
    reconnectBtn: "Reconnect",
    openAgain: "Open the page again",
    tryAgain: "Try again",
    seePro: "See Pro",
    waiting: "Finish in your browser. This row updates when you come back.",
    connectedToast: "{{provider}} is connected. Turn it on for the agents that should use it.",
    expired: "The sign in page ran out of time. Connect to get a new one.",
    startFailedTitle: "Could not start the connection.",
    startFailed: "Try again in a minute.",
    broken: "Google no longer accepts this connection. It does not work for {{names}} until you reconnect.",
    brokenNoAgent: "Google no longer accepts this connection. It does not work for any agent until you reconnect.",
    fullTitle: "Connections are full for now.",
    full: "We cannot add new connections at the moment. The ones you have keep working. Try again later.",
    offlineTitle: "Offline.",
    offline: "This computer is offline. Shown as of {{time}}. Connect when you are back online.",
    offlineNoList: "This computer is offline. Connect when you are back online.",
    loadFailedTitle: "Could not load your connections.",
    loadFailed: "Your connections are not affected. Agents that use them keep working.",
    pausedTitle: "Connections are paused.",
    paused: "They come with Pro, and your Pro has ended. They do not work now. Get Pro again within 30 days to keep them; after that they are deleted.",
    disconnect: {
      title: "Disconnect {{provider}}?",
      stops: "{{provider}} stops working for {{names}}.",
      stopsAll: "{{provider}} stops working for every agent on this Mac and in your Cloud Office.",
      deleted: "Our access to your account is deleted. You can connect again at any time.",
      deletedWith: "Our access to {{account}} is deleted. You can connect again at any time."
    },
    disconnectedToast: "{{provider}} is disconnected.",
    notDisconnectedTitle: "Not disconnected.",
    notDisconnected: "{{provider}} is still connected. Try again.",
    free: "Connections come with Pro.",
    confirm: {
      title: "Confirm this computer",
      making: "Making a code.",
      body: "To connect your accounts, confirm this computer on {{console}}. Type this code there:",
      bodyOpen: "Type this code on the page that opened:",
      goodFor: "Good for 10 minutes.",
      shows: "The page will show this computer as {{computer}}, key {{eight}}.",
      showsKeyOnly: "The page will show this computer's key as {{eight}}.",
      open: "Open the page",
      openAgain: "Open the page again",
      waiting: "Waiting for you to confirm on the page.",
      ranOut: "That code ran out after 10 minutes.",
      refused: "The page did not confirm this computer. Nothing was changed.",
      crowded: "Another request for this computer got in the way.",
      notConfirmed: "Not confirmed.",
      noCode: "No code yet.",
      elsewhere: "A code is already waiting in another window of this app. Finish there, or close that window and try again.",
      unreachable: "Could not reach {{console}}, so no code could be made. Check your internet and try again.",
      unknownLicence: "{{console}} does not know the licence on this computer, so no code could be made. Check that it is the licence on your account, then try again.",
      otherComputer: "On {{console}}, your licence is on another computer, so no code could be made here. Move your licence to this computer on {{console}}, then try again.",
      turnedDown: "{{console}} answered but made no code for this computer. Try again in a few minutes. If it happens again, write to support@harnessmd.com.",
      openFailed: "The page did not open. Try again.",
      startAgain: "Start again",
      done: "This computer is confirmed on {{console}}."
    },
    key: {
      unreadableTitle: "This computer's connections key cannot be read.",
      unreadable: "Your connections are not deleted. If your computer asked to allow Munder Difflin to use the keychain, allow it and try again.",
      startOver: "Start over on this computer",
      startOverHint: "Makes a new key for this computer. You confirm it on {{console}}, and you may have to move your licence there first.",
      askTitle: "Start over on this computer?",
      ask: "This makes a new connections key for this computer. Your connections are not deleted. You confirm the new key on {{console}}, and you may have to move your licence there before it is accepted.",
      startingOverWord: "Making a new key for this computer.",
      startingOver: "This can take a moment.",
      startOverYes: "Start over"
    },
    unavailable: {
      word: "Accounts not available",
      text: "The accounts service is not answering right now. This computer is still confirmed, and your connections keep working.",
      textUnknown: "The accounts service is not answering right now, so your accounts cannot be listed. Your connections keep working.",
      stillWord: "Still not available",
      still: "Tried again at {{time}}. The accounts service is still not answering."
    },
    trying: "Trying again",
    triedAt: "Tried again at {{time}}."
  },
  conn: {
    answeredBy: "Answered by",
    appliesOnSave: "Applies when you press Save.",
    state: {
      connected: "Connected",
      needs: "Needs {{fields}}",
      notConnected: "Not connected",
      off: "Off",
      on: "On",
      listening: "Listening",
      notListening: "Not listening"
    },
    slack: {
      title: "Slack",
      info: "Messages in your Slack channel reach the agent you pick below, and its answer goes back to the thread. {{godName}} answers when no agent is picked.",
      "switch": "Use Slack",
      field: {
        botToken: "Bot token",
        appToken: "App token",
        channelId: "Channel ID",
        signingSecret: "Signing secret"
      },
      botTokenInfo: "Starts with xoxb. Slack app › OAuth & Permissions › Bot User OAuth Token.",
      appTokenInfo: "Starts with xapp. Slack app › Basic Information › App Level Tokens, scope connections:write. With it, messages arrive the moment they are sent.",
      channelInfo: "The channels to answer in. All channels is the default: every channel the bot is in, so add the bot to a channel in Slack and it answers there. To answer in only some, untick All channels and tick them; Test connection lists them. A direct message to the bot is always answered.",
      signingSecretInfo: "Slack app › Basic Information › Signing Secret. Slack signs every call to this Mac with it.",
      anyChannel: "Every channel the bot is in",
      allChannels: "All channels",
      pickChannels: "Pick one or more channels",
      channelsCount: "{{n}} channels",
      listChannels: "Press Test connection to list the bot's channels, or type ids separated by commas.",
      noneMeansAll: "With none ticked, it answers in every channel the bot is in.",
      answeredByInfo: "Who takes Slack requests. Teammates' messages go to the same agent. If that agent is stopped, {{godName}} answers.",
      way: {
        socket: "Live: messages arrive the moment they are sent.",
        polling: "Checks the channel every minute. Add an app token to make it live.",
        webhook: "Slack calls a public address on this Mac."
      },
      howTo: "How to get these",
      steps: 'Quickest: make the app from the manifest.\n1. Press Copy manifest above.\n2. api.slack.com/apps › Create New App › From a manifest. Pick your workspace, paste the manifest, then Next and Create.\n3. Install App › Install to Workspace › Allow. Copy the Bot User OAuth Token (xoxb) into Bot token.\n4. Basic Information › App Level Tokens › Generate Token and Scopes: add connections:write, then Generate. Copy the token (xapp) into App token. Check every so often does not need it.\n5. In Slack, type /invite @{{handle}} in each channel it should answer in. People can also message it directly. Press Test connection, then Save.\n\nSlack walks you through steps instead? At "What it can respond to in Slack?" add the bot events {{events}}.\n\nMade the app by hand? It needs the bot scopes {{scopes}}. Automatic and Live also need Socket Mode on, the bot events {{events}} under Event Subscriptions › Subscribe to bot events, and App Home › Messages Tab on with messages allowed. Reinstall the app after any change. Check every so often needs no events.',
      wayLabel: "Connection type",
      wayInfo: "Automatic is live when there is an app token and checks every minute when there is not. Live needs the bot events in your Slack app; until a message arrives live, the office also checks every minute. The fields below follow the type.",
      wayChoice: {
        auto: "Automatic",
        socket: "Live (socket mode)",
        polling: "Check every so often",
        webhook: "Slack calls this Mac (webhook)"
      },
      proactiveShort: "Post updates that did not start in Slack.",
      copyManifest: "Copy manifest",
      manifestCopied: "Copied",
      manifestInfo: "Sets up the Slack app's permissions, events and direct messages in one paste.",
      liveMissing: "Slack is not sending these to the live connection: {{events}}. Those messages still arrive, by the check every minute. To get them at once, add them in your Slack app under Event Subscriptions › Subscribe to bot events, then reinstall the app.",
      catchupOff: "The check every minute is off, so a message missed while the connection was down is not picked up: {{error}}"
    },
    webhook: {
      answeredByInfo: "Who takes a webhook call when the webhook does not name its own agent. If that agent is stopped, {{godName}} answers.",
      address: "Public address",
      addressInfo: "The shared public base address. Each webhook adds its own id to it."
    },
    inbound: {
      title: "Inbound integrations",
      info: "Get a public, authenticated webhook that tools on the internet can hit. Each webhook has its own address and secret, and what arrives goes to the agent you pick.",
      lead: "Get a public, authenticated webhook that tools on the internet can hit.",
      defaultAgent: "Default agent",
      add: "Add new inbound webhook",
      samples: "Or start from a sample:",
      sampleBlank: "Blank",
      list: "Your inbound webhooks",
      form: {
        title: "Add inbound webhook",
        type: "Webhook type",
        typeChoice: {
          custom: "Blank (any tool)",
          github: "GitHub",
          linear: "Linear",
          telegram: "Telegram"
        },
        accepts: "Request it accepts",
        acceptsInfo: "A JSON body checked against this schema. It must have a message field; title, kind and from are optional.",
        acceptsService: {
          github: "GitHub's own event payload: pull requests, issues and comments.",
          linear: "Linear's own event payload: issues and comments.",
          telegram: "Telegram's update payload: the messages people send your bot."
        },
        badSchema: "The schema is not valid JSON.",
        auth: "Authentication",
        authChoice: {
          header: "Secret in a header",
          bearer: "Bearer token",
          hmac: "Signed body (HMAC SHA-256)"
        },
        authService: {
          github: "GitHub signs every delivery with the secret (X-Hub-Signature-256). You paste the secret into GitHub.",
          linear: "Linear signs every delivery with its own signing secret (Linear-Signature). Paste it in after you create the webhook on Linear.",
          telegram: "Telegram sends the secret in X-Telegram-Bot-Api-Secret-Token. Save registers your bot with it."
        },
        goesTo: "Which agent it goes to",
        prompt: "Prompt added to each event",
        afterSave: "The address and the secret appear in the list after you press Save.",
        confirm: "Add webhook"
      },
      changedByAgent: "Changed by an agent, reload. Your webhook edits here were not saved.",
      reload: "Reload",
      creatingAddress: "Creating address…",
      addressFailed: "The address could not be created: {{error}}",
      addressTimedOut: "The address has not appeared yet. Check your internet connection and retry.",
      retry: "Retry",
      deleteNamed: "Delete {{name}}",
      deleteConfirm: "Delete on Save",
      deleteOnSave: "Deleted when you press Save.",
      undo: "Undo",
      "delete": "Delete",
      keep: "Keep"
    }
  },
  integ: {
    howTo: "How to connect",
    saveFailed: "Webhooks could not be saved.",
    defaultAgent: "the default agent",
    more: "More",
    guardrails: "Add safety rules to each message",
    enabled: "{{name}} on",
    receiving: "Receiving",
    paused: "Paused",
    urlInfo: "Paste this into the service. It is public, and only a caller with the secret gets in.",
    urlAfterSave: "Shown after Save",
    promptInfo: "What the agent should do with every message from here. Sent along with each one.",
    field: {
      name: "Name",
      description: "Description",
      prompt: "Instructions",
      url: "Address",
      secret: "Secret"
    },
    secretInfo: {
      custom: "The caller sends it in the header x-md-webhook-secret.",
      github: "Paste it into the webhook's Secret field on GitHub.",
      linear: "Linear makes its own signing secret. Paste it here from the webhook's page on Linear."
    },
    promptPlaceholder: {
      custom: "For example: these come from our support desk. Reply with a draft answer.",
      github: "For example: review new pull requests and comment with problems you find.",
      linear: "For example: when an issue is assigned to the agent, start on it.",
      telegram: "For example: answer questions about our product, briefly."
    },
    sourceName: {
      custom: "Webhook",
      github: "GitHub",
      linear: "Linear",
      telegram: "Telegram"
    },
    github: {
      title: "GitHub",
      info: "GitHub sends repository events (pull requests, issues, comments) to the agent you pick.",
      inboundOnly: "Events go to the agent. Replies are not posted back to GitHub yet.",
      steps: "1. Press Connect, then Save. The address appears here.\n2. On GitHub: your repository › Settings › Webhooks › Add webhook.\n3. Payload URL: the address here. Content type: application/json. Secret: the secret here.\n4. Pick the events you want, then Add webhook. GitHub sends a ping first; that one is ignored."
    },
    linear: {
      title: "Linear",
      info: "Linear sends issue and comment events to the agent you pick.",
      inboundOnly: "Events go to the agent. Replies are not posted back to Linear yet.",
      steps: "1. Press Connect, then Save. The address appears here.\n2. In Linear: Settings › API › Webhooks › New webhook. Paste the address, pick the resource types, create it.\n3. Copy the signing secret Linear shows for that webhook into Secret here, then Save again."
    },
    telegram: {
      title: "Telegram",
      info: "Messages to your Telegram bot reach the agent you pick.",
      inboundOnly: "Messages go to the agent. Replies are not sent back to Telegram yet.",
      steps: "1. In Telegram, message @BotFather: /newbot, then follow the steps. It gives you a bot token.\n2. Press Connect, paste the bot token, press Save. The app tells Telegram where to send messages.\n3. Message your bot. The message reaches the agent.",
      botToken: "Bot token",
      botTokenInfo: "From @BotFather. Used once when you press Save to connect the bot, and not stored.",
      registerFailed: "Telegram did not accept the bot: {{error}}"
    },
    custom: {
      defaultName: "Webhook",
      namePlaceholder: "Support desk",
      descriptionPlaceholder: "What calls this, in a few words",
      promptPlaceholder: "What the agent should do with each call"
    },
    list: {
      open: "Open Automations",
      same: "These are the same as the webhook automations in Automations. A change here shows there too.",
      none: "No webhooks yet.",
      to: "to {{name}}",
      edit: "Edit"
    }
  },
  keys: {
    providers: {
      title: "AI provider keys",
      info: "Keys for the engines that bring their own key: OpenCode, Crush, pi.dev and Qwen. Stored encrypted and never shown again; the engine reads its key when the agent starts. Claude Code and Codex use their own sign in.",
      summary: "{{n}} of {{total}} set"
    },
    envVar: "Agents read it as {{name}}.",
    willSave: "Saved when you press Save.",
    willRemove: "Removed when you press Save.",
    remove: "Remove",
    undo: "Undo",
    live: "Running agents can use a key or secret the moment you save it, with no restart.",
    conn: {
      title: "Service connections",
      info: "The services your agents reach through the app, such as Razorpay, Stripe or GitHub. Each keeps its base URL, how it signs in (header, bearer, HTTP basic, query or prefix) and its key, encrypted and never shown to an agent. Edit sets all of it and Test checks the key. Webhooks and Slack, which reach your agents from outside, are in Connections.",
      summary: "{{n}} of {{total}} ready",
      empty: "No service connections yet.",
      openAll: "Open all"
    },
    custom: {
      title: "Add custom secret",
      notConnection: "The {{id}} connection does not read this. Put its key in that connection, under Apps your agents use.",
      info: "A name and a value for anything an agent needs, such as a service token. Stored encrypted on this machine and never shown again. Every agent reads it as an environment variable of that name. The apps your agents use do not read these.",
      summary: "{{count}} saved",
      name: "Name",
      value: "Value",
      add: "Add",
      willReplace: "Replaces the saved value when you press Save.",
      problem: {
        shape: "Use only capital letters, digits and underscores.",
        long: "Keep the name to 64 characters or fewer.",
        reserved: "The app sets this one itself. Pick another name.",
        empty: "Give it a name."
      }
    }
  }
};
const commandCenter$a = {
  title: "COMMAND CENTER",
  runsTheFloor: "{{name}} runs the floor",
  deliveryPaused: "paused",
  deliveryAuto: "auto",
  deliveryPausedTitle: "Queued messages are being held for EVERY agent on the floor. Nothing is lost; it is delivered when you switch this back on.",
  deliveryOnTitle: "Queued messages are delivered to every agent automatically. Click to hold the whole floor.",
  ideTitle: "Open the IDE: browse and edit files in the selected agent's workspace, and see uncommitted changes as a diff.",
  ide: "IDE",
  tabs: {
    terminal: "terminal",
    floor: "monitor",
    tasks: "tasks",
    human: "ask me",
    triggers: "triggers",
    history: "history",
    memory: "memory",
    graph: "graph",
    activity: "activity",
    skills: "skills",
    workers: "temps"
  },
  terminalFullscreen: "Terminal is open in fullscreen. Press Esc to bring it back.",
  noTerminal: "{{name}} has no live terminal.",
  dispatchViaMichael: "DISPATCH — VIA {{godName}}",
  suggestedOwner: "SUGGESTED OWNER",
  michaelDecides: "{{godName}} decides",
  dispatchPlaceholder: "Describe the task… ({{godName}} decomposes, writes the card, and assigns)",
  dispatch: "dispatch",
  sentToMichael: "sent to {{godName}}",
  sentToWithSuggestion: "sent to {{godName}} (suggesting {{name}})",
  dispatchFailed: "failed: {{error}}",
  dispatchSuggestion: "(The human suggests {{name}} ({{id}}) for this — your call as orchestrator.)",
  taskFromHuman: "Task from the human",
  agents: "AGENTS",
  godTag: " (god)",
  toolCalls: "{{count}} tool calls",
  rate: "rate",
  ctx: "ctx",
  contextTitle: "Context window: {{used}} of {{limit}} tokens ({{pct}}%)",
  noStatusTick: "no status tick yet",
  modelRestarts: "{{provider}} model (restarts agent)",
  restartContinue: "restart & continue",
  restartContinueTitle: "Kill and respawn {{name}}, resuming its current conversation — fixes a corrupted/garbled terminal without losing context",
  restartOnLine: "restart",
  commandLineHint: "The exact line this agent runs. Edit it and press restart to start on it.",
  engine: "engine:",
  apply: "apply",
  confirmRestartEngine: "This restarts {{name}}; a conversation on a different engine can't be resumed.",
  restartFailed: "Restart failed.",
  archived: "ARCHIVED ({{count}})",
  showClosed: "show closed agents",
  hideClosed: "hide closed agents",
  reopen: "reopen",
  reopening: "reopening…",
  reopenTitle: "reopen this agent: same id, folder and memory, and its last session is resumed",
  reopenFailed: "Couldn't reopen: {{error}}",
  alreadyOpen: "already open",
  forgetTitle: "forget for good: removes this agent from the list",
  directories: "DIRECTORIES",
  noRepos: "No registered repos.",
  openInTerminal: "Open in Terminal.app",
  issues: "ISSUES",
  fetching: "fetching…",
  fetchIssues: "Fetch issues",
  noRepoSelected: "No repo selected.",
  fetchFailed: "Failed to fetch issues.",
  noIssues: "No issues fetched yet.",
  assign: "Assign",
  textSearch: "TEXT SEARCH (board, tasks, memory)",
  textSearchPlaceholder: "Find exact text across hive files…",
  nothingMatched: "Nothing matched.",
  searchNoMatch: "Nothing matched yet.",
  semanticSearch: "SEMANTIC SEARCH (MemPalace)",
  semanticPlaceholder: "What does the hive know about…",
  memoryFile: "MEMORY FILE",
  noMemory: "No memory recorded yet.",
  activity: "ACTIVITY",
  nothingYet: "Nothing yet.",
  board: "BOARD",
  boardEmpty: "The board is empty.",
  logSpawn: "spawned {{name}}",
  logMessage: "{{from}} → {{to}}: {{subject}}",
  logDrain: "{{agent}} drained {{count}} msg(s)",
  logEscalate: "escalated to human: {{subject}}",
  logApprovalGranted: "approval granted",
  logApprovalDenied: "approval denied",
  saveLimit: "Save limit",
  fleetTokens: "Σ {{value}} tok",
  fleetInputs: "inputs {{value}} (cache {{pct}}%)",
  fleetRate: "{{value}} tok/min",
  telemetryNote: "live from each agent's OpenTelemetry · token limits per period are set on the orchestrator's Budget and breaker tab",
  openIssue: "GitHub Issue #{{num}}: {{title}}",
  deliveryResumeAria: "Resume automatic delivery for the whole floor",
  deliveryHoldAria: "Hold automatic delivery for the whole floor",
  openIdeAria: "Open the IDE"
};
const addAgent$a = {
  title: "ADD AGENT",
  hireImported: "hire imported:",
  byAuthor: " · by {{author}}",
  reviewFields: "review every field — especially the command — before spawning.",
  hireFlags: "⚠️ flags this hire appends to the command:",
  hireSkills: "skills this hire activates:",
  mcpSafe: "MCP servers (safe, pre-enabled):",
  mcpConsent: "⚠️ MCP (needs your consent — NOT auto-enabled):",
  mcpEnableInSettings: "— enable in Settings → MCP after reviewing",
  sections: {
    identity: {
      label: "Identity",
      hint: "name · character · color",
      hintPack: "name · look · color"
    },
    workspace: {
      label: "Workspace",
      hint: "folder · isolation · resume"
    },
    engine: {
      label: "Engine",
      hint: "provider · model · command"
    },
    briefing: {
      label: "Briefing",
      hint: "description · goal"
    }
  },
  name: "Name",
  namePlaceholder: "Ada",
  character: "Character",
  color: "Color",
  project: "Project",
  pickProject: "Pick a project, or add a new one:",
  noProjects: "No projects yet — add one to get started:",
  addProject: "add project",
  addProjectTitle: "Pick a folder and register it as a project",
  projectPlaceholder: "Leave empty: this agent gets its own private folder",
  pick: "pick",
  saveAsProject: "save as project",
  saveAsProjectTitle: "Save this folder to your projects so it's a one-click pick next time",
  gitIsolation: "Git isolation (own worktree)",
  resumeSession: "Resume session ID (optional)",
  resumePlaceholder: "paste a Claude session id to continue its conversation",
  folderFromSession: "folder set from session: {{path}}",
  resumeNote: "Will resume this session in the chosen folder (git isolation disabled).",
  provider: "Provider",
  providerAntigravity: "Spawn the Antigravity CLI (agy) with a Gemini model",
  providerCodex: "Spawn the Codex CLI (codex) without Claude-only flags",
  providerCustom: "Run any command — no Claude-only flags",
  model: "Model",
  cliDefaultModel: "CLI default model",
  fromHire: "{{model}} (from hire)",
  ossModels: "OSS models",
  ossLocal: "Local · no key (Ollama / LM Studio)",
  ossByok: "Via OSS provider · BYOK",
  ossLocalTitle: "{{slug}} · needs ~{{ram}} RAM — pull with: ollama pull {{tag}}",
  ossByokTitle: "{{slug}} · set {{keyEnv}} in Settings → AI Engines",
  byokNote: "BYOK keys & local endpoints for this engine live in Settings → AI Engines. New to local models? Read run on open models or set up on a Mac Mini. Live end-to-end is pending real model calls (verify on-device).",
  runOnOpenModels: "run on open models",
  setUpMacMini: "set up on a Mac Mini",
  command: "Command",
  commandAuto: "Command (auto mode on)",
  templates: "Templates",
  templatesHint: {
    repoJanitor: {
      label: "Repo janitor"
    },
    docsWriter: {
      label: "Docs writer"
    },
    bugTriager: {
      label: "Bug triager"
    },
    researchAssistant: {
      label: "Research assistant"
    },
    releaseManager: {
      label: "Release manager"
    }
  },
  description: "Description",
  descriptionPlaceholder: "job — what this agent is for, not live status",
  goal: "Goal (optional)",
  goalPlaceholder: "long-running directive injected on every prompt",
  importHire: "Import hire",
  importHireDesc: "Import hire loads a ready-made agent from a .json manifest — it fills in every field below for you to review. Nothing spawns until you hit spawn.",
  generateWithAI: "generate one with AI…",
  hideAIPrompt: "hide AI prompt",
  aiPromptHint: "Copy this into Claude/ChatGPT/Gemini, fill in the details at the bottom, then save its JSON reply as a .json file and import it here.",
  copied: "copied ✓",
  copyPrompt: "copy prompt",
  importHireBtn: "import hire…",
  importHireBtnTitle: "Import a hire manifest (.json)",
  spawn: "spawn",
  spawning: "spawning...",
  errName: "Name is required",
  errFolder: "Pick a folder first",
  errCommand: "Command is required",
  hireProgress: "hire {{current}} of {{total}}",
  skipHire: "skip hire"
};
const onboarding$a = {
  homeHoldsWorkspace: "{{path}} already holds a workspace. Go on to open it as it is, or choose another folder.",
  homeIsFile: "{{path}} is a file, not a folder. Choose another folder.",
  titles: {
    persona: "WELCOME TO MUNDER DIFFLIN",
    welcome: "MEET YOUR OFFICE",
    home: "STEP 1 OF 4 · HARNESS HOME",
    homePlain: "STEP 1 OF 4 · A HOME FOR THE APP",
    orchestrator: "STEP 2 OF 4 · YOUR CLONE'S ENGINE",
    orchestratorPlain: "STEP 2 OF 4 · YOUR CLONE",
    repos: "STEP 3 OF 4 · YOUR REPOS",
    reposPlain: "STEP 3 OF 4 · YOUR PROJECTS",
    permissions: "STEP 4 OF 4 · PERMISSIONS & RELIABILITY",
    done: "ALL SET"
  },
  persona: {
    headline: "A CLONE OF YOU, WORKING 24/7",
    body: "Munder Difflin turns the CLI agent you already use into a clone of you — one that runs an office of long-running agents and keeps working while you're away. It manages everything around them: context, memory, tasks, triggers, environment, files, and integrations.",
    bodyLocal: " Everything runs on this machine.",
    ask: "FIRST — WHO ARE YOU? (we'll tailor the setup)",
    technicalTitle: "I'M TECHNICAL",
    technicalDesc: "I write code or work in a terminal. Show me CLI commands, flags, and model ids.",
    nonTechnicalTitle: "I'M NON-TECHNICAL",
    nonTechnicalDesc: "I'm in marketing, sales, ops, or just starting out. Explain things in plain language."
  },
  welcome: {
    headline: "YOUR CLONE AND THE FLOOR IT RUNS",
    descPlain: "Your clone runs a small office of AI agents, and you watch it all from one screen. Here's what's inside:",
    desc: "Your clone coordinates a hive of AI coding agents — persistent, watchable, all local. Here's what's inside:",
    features: {
      engines: {
        label: "ELEVEN ENGINES, ONE OFFICE",
        desc: "Claude Code, Codex, Grok, Kimi, Antigravity, Qwen, OpenCode, Crush, pi, Copilot & Cursor — live agents on one floor.",
        descPlain: "Eleven AI assistants — Claude, Codex, Cursor, Gemini, Grok and more — working side by side in one shared office."
      },
      clone: {
        label: "{{godName}} IS YOUR CLONE",
        desc: "Your clone runs the floor — triages requests, routes tasks, and escalates only what needs you.",
        descPlain: "Your clone, {{godName}}, takes your requests, hands work to the right agent, and only interrupts you when it matters."
      },
      memory: {
        label: "LONG-TERM MEMORY",
        desc: "Each agent keeps notes, mined into a shared, searchable MemPalace.",
        descPlain: "Agents remember what they've done, so they don't start from scratch every time."
      },
      commandCenter: {
        label: "COMMAND CENTER",
        desc: "Terminal · Floor · Memory · Activity · Tasks · Triggers in one control surface.",
        descPlain: "One dashboard to watch the work, the agents' memory, tasks, and triggers."
      },
      guardrails: {
        label: "GUARDRAILS",
        desc: "Per-agent token budgets, a steer→constrain→stop circuit breaker, and human approvals.",
        descPlain: "Spending limits and safety stops keep agents in check — and they can ask you before big actions."
      },
      hires: {
        label: "READY-MADE HIRES",
        desc: "Grab a pre-configured agent from the Agent Gallery and spawn it in one click.",
        descPlain: "Hire a ready-made agent from the gallery in one click — no setup needed."
      }
    }
  },
  providerBlurb: {
    claude: "Claude Code — Anthropic",
    codex: "Codex — OpenAI",
    antigravity: "Antigravity — Google Gemini",
    qwen: "Qwen — runs a local Qwen model on your machine",
    gemini: "Gemini CLI - Google Gemini",
    cursor: "Cursor Agent CLI — uses your Cursor credits (Luna, Composer, …)"
  },
  home: {
    descPlain: "Create a new, empty folder for the app to call home. Everything the app remembers — its own settings and your agents' memory — is stored here. Something like ~/HarnessAgents works well. We'll create it for you if it doesn't exist.",
    desc: "Pick a folder where the harness will keep its own files — agent metadata, logs, and any new repos you create from here. Something like ~/HarnessAgents is a fine default. We'll create it if it doesn't exist.",
    placeholder: "/path/to/HarnessAgents",
    createPick: "create / pick",
    pick: "pick",
    notePlain: "You won't need to open this folder day-to-day — it's just where the app keeps its notes so nothing is lost when you restart.",
    note: 'Think of this as the "town hall." The harness pins agent state there so sessions can be picked back up after a restart.'
  },
  orchestrator: {
    descPlain: "{{godName}} is your clone — he reads your requests, breaks them into tasks, and hands them to the right agent. He's the boss of the floor; you're still the boss of him. Choose which AI engine powers him.",
    desc: "{{godName}} is your clone — the boss of the floor you just met. He triages your requests, assigns tasks, and manages the team, while escalating anything that genuinely needs you. Pick the engine and model that power him; give him a longer-context, higher-capability model.",
    cliAgentPlain: "A <strong>CLI agent</strong> is an AI coding assistant that runs on your computer — popular ones are Claude Code (Anthropic), Codex (OpenAI) and Antigravity (Google Gemini). <strong>Your clone</strong> is the always-on one that runs your whole office. We recommend Claude Code on Opus 4.8 (1M). You can add or switch the others later.",
    cliAgent: "Each option is a <strong>CLI engine</strong> (Claude Code, Codex, Antigravity/Gemini, or a local proxy like Qwen). Engines marked INSTALLED are already on this machine; INSTALLS ON FIRST RUN means the app sets it up when {{godName}} first starts. <strong>Your clone</strong> ({{godName}}) is the engine that orchestrates the whole hive. Recommended: Claude Code · Opus 4.8 · 1M. Other providers can be wired per agent later.",
    recommended: "RECOMMENDED",
    workersOnly: "TEMPS ONLY",
    workersOnlyHint: "Cannot drain hive mail yet, so it cannot run your clone. Still available when hiring temps.",
    model: "Model",
    modelNote: "This only sets {{godName}}'s engine. You can run other providers per agent later."
  },
  repos: {
    descPlain: "Add your projects. A project is simply a folder — it can hold code, documents, notes, or any files you want your agents to work with. You can create a brand-new folder or pick an existing one, and add more anytime.",
    desc: "Add the repos you want your agents to work in. Each folder becomes a project (a room on the floor) — multiple agents can share one. You can add more later.",
    emptyPlain: "No projects added yet. Optional — you can add one later.",
    empty: "No repos added yet. Optional, but recommended.",
    addProject: "add a project",
    addRepo: "add a repo"
  },
  permissions: {
    autonomyHead: "HOW MUCH CAN AGENTS DO ON THEIR OWN?",
    autoLabelPlain: "LET AGENTS WORK ON THEIR OWN",
    autoLabel: "WORK AUTONOMOUSLY (AUTO MODE)",
    autoOnPlain: "On. Agents carry out tasks without stopping to ask — the smoothest experience.",
    autoOffPlain: "Off. Agents pause and ask you before changing files or running commands.",
    autoOn: "On. Agents never pause — Claude runs bypassPermissions, Codex bypasses approvals + sandbox, etc.",
    autoOff: "Off. Each agent asks before edits / shell commands (Claude default, codex -a untrusted, …).",
    autoNotePlain: "Best when agents work in their own projects. You can change this later, including for individual agents.",
    autoNote: 'The right default for the "control room" experience; a foot-gun on production repos. Override per agent in the Add Agent dialog.',
    reliabilityHead: "KEEP THINGS RUNNING WHILE YOU'RE AWAY",
    reliabilityDescPlain: "Your agents keep working on a schedule and in live terminals, even when you step away. These settings keep you in the loop and keep things running.",
    reliabilityDesc: "Your agents keep working on a schedule and in live terminals. If your computer fully sleeps those timers pause and catch up the moment you're back — nothing is lost, it may just run late.",
    keepAwake: "KEEP WORKING WHILE AWAY",
    keepAwakeDesc: "Strong keep-alive: stops your computer from sleeping while an agent is live, so schedules and terminals fire on time even when you step away. Uses more battery — best on power. Off by default.",
    notifications: "DESKTOP NOTIFICATIONS",
    notificationsDesc: "Get pinged when an agent needs you or a terminal needs reviving — even while you're away. Your system may ask permission the first time one fires.",
    openAtLogin: "OPEN AT LOGIN",
    openAtLoginDesc: "Relaunch the harness after a reboot so scheduled missions resume on their own. No prompt — applies immediately.",
    stayAwake: "STAY AWAKE ON POWER (MANUAL)",
    stayAwakeDescMac: 'macOS only lets you set this one yourself. In Battery → Options, turn on "Prevent automatic sleeping when the display is off" (on power adapter) so timers keep firing with the display asleep. Without a sleep-preventing setting the Mac still truly sleeps — work survives and catches up on wake.',
    stayAwakeDescWindows: 'Windows only lets you set this one yourself. In Settings → System → Power & battery → Screen, blank & sleep, set "On battery power, put my device to sleep" and "When plugged in" to Never (or increase them) so timers keep firing. Without a sleep-preventing setting Windows still truly sleeps — work survives and catches up on wake.',
    stayAwakeDescLinux: "Your desktop environment only lets you set this one yourself. Look for a Power Settings panel (e.g. GNOME Settings → Power, or KDE System Settings → Power Management) and disable automatic sleep/suspend while on power. Without a sleep-preventing setting your machine still truly sleeps — work survives and catches up on wake.",
    openBatteryMac: "open Battery settings",
    openBatteryWindows: "open Power settings",
    setItUp: "set it up",
    next: "next",
    teamHead: "TEAM",
    teamNote: "You chose this when you joined. Change it any time in Triggers, under Network."
  },
  errPickHome: "Pick a harness home folder first.",
  errCreateHome: "could not create harness home",
  errEngineNotInstalled: '{{label}} is not installed. Install it and press "check again", or pick another engine.',
  org: {
    settingUpFor: "Setting up for {{org}}"
  }
};
const office$a = {
  clone: {
    noCredential: "{{host}} asked for a sign in, and your {{office}} keeps none for it. Add a Git repositories connection for {{host}} in that office, then try again.",
    refused: "{{host}} did not accept the token your {{office}} keeps for it. Check that the token still works and reaches this repository, or enter a new one in the Git repositories connection for {{host}}. Then try again.",
    notReached: "{{host}} could not be reached from your {{office}}. Nothing was cloned. Try again.",
    notHttps: "This repository's address is not an https address. Your {{office}} clones over https only. Use the repository's https address.",
    twoForHost: "Your {{office}} has two Git repositories connections for {{host}}, so neither is used. Remove one of them, then try again. The app cannot show a removed token again."
  },
  readByAgents: "Agents in your {{office}} can read everything the office keeps: your custom secrets, the keys of its connections, and its sign ins to Claude Code and Codex. Keep there only what every agent of that office may have.",
  keys: {
    providers: {
      head: "Its own sign in, or your key.",
      line: "Your {{office}} runs Claude Code, Codex, Antigravity, Grok and OpenCode. Each uses its own sign in, unless you turn on an AI provider key for this office in Integrations. A key is billed per token."
    },
    custom: {
      info: "A name and a value for anything an agent in your {{office}} needs, such as a service token. The app does not show a saved value again. Every agent of this office reads it as an environment variable of that name when it starts. An agent that is already running gets it the next time it is started.",
      notSaved: "Your {{office}} could not save this. Nothing was changed. Try again.",
      lostHead: "Enter your keys again.",
      lostNames: "The file of keys your {{office}} kept was damaged and no good copy was left. It is set aside, not deleted. Enter these again: {{names}}. It may have held others.",
      lostAny: "The file of keys your {{office}} kept was damaged and no good copy was left. It is set aside, not deleted. Enter again any key it held.",
      storeUnreadable: "The keys your {{office}} keeps cannot be read. Custom secrets it may hold are not shown. Agents are started without custom secrets until this is put right, and nothing can be saved here.",
      tooLong: "A secret can be at most 64 KB. Nothing was saved.",
      badValue: "The value of {{name}} holds a character that cannot be given to an agent. Nothing was saved. Paste the value again as plain text.",
      tooMuch: "Together, the secrets of your {{office}} would be over 512 KB. Nothing was saved. Remove one you no longer need, or use a shorter value.",
      noLauncher: "Your {{office}} is not able to give secrets to its agents, so nothing was saved.",
      tooMuchAtOnce: "There is too much waiting for one Save. Press Save, then add this one.",
      tooManyAtOnce: "Too many changes for one Save. Nothing was saved. Undo some of them, press Save, then make the rest.",
      row: {
        reservedKept: "This name is reserved in your {{office}}, so this secret is not given to agents. To give its value to agents, add it under another name. You will need the value. Remove clears this one.",
        unopened: "Your {{office}} cannot read this secret, so it is not given to agents. To put it right, add it again under the same name. You will need the value. Remove clears it."
      }
    }
  },
  agent: {
    row: {
      engineNotRun: "{{engine}} could not be run in this office, so {{name}} did not start.",
      secretsNotHanded: "The secrets of this office could not be given to {{name}}, so it did not start.",
      noEngine: "{{engine}} is not installed in this office, so {{name}} did not start.",
      folderGone: "The folder of {{name}} is no longer in this office. Start makes a new, empty folder. The files that were in the old one are not brought back.",
      folderGoneStarted: "{{name}} was started in a new, empty folder, because its old folder was no longer in this office. The files that were in the old one are not there.",
      folderLinkOut: "The folder of {{name}} is a link to a place outside this office, so {{name}} was not started.",
      startFailed: "{{name}} could not be started. Try again.",
      officeStartFailed: "The office could not start {{name}}. Try again."
    },
    secretsNoWay: "Your {{office}} is not able to give its custom secrets to an agent, so {{name}} was not started. To start agents without them, remove the secrets in Settings, Keys & Secrets. You will need their values to add them again."
  },
  conn: {
    head: {
      notSaved: "Not saved.",
      keyNotSaved: "Key not saved.",
      unconfirmed: "May not be saved.",
      notRemoved: "Not removed.",
      cannotRead: "Cannot be read."
    },
    noStore: "Your {{office}} is not set up to keep keys, so nothing was saved.",
    keysUnreadable: "The keys your {{office}} keeps cannot be read, so nothing was saved.",
    providerAddress: "In your {{office}}, a key for {{provider}} is saved only with {{provider}}'s own address. Use that address, or add this address as a Custom REST API connection.",
    addressHasKey: "In your {{office}}, a kept key is not moved to a new address. To change the address, enter the key again and save.",
    notSaved: "Your {{office}} could not save this connection. Nothing was changed. Try again.",
    keyNotSaved: "This connection is saved in your {{office}} without the key you entered. Enter the key again and save.",
    unconfirmed: "Your {{office}} could not be reached, so your change could not be confirmed. When the office is back, save it again with the same name.",
    notRemoved: "Your {{office}} could not remove this connection. It is still in the list, and its key may be gone. Try again, or enter the key again to keep using it.",
    keyTooLong: "A key can be at most 64 KB. Nothing was saved.",
    test: "Test is not available in your {{office}} yet. You can test the same connection in a window on your {{mainOffice}}.",
    keysHere: "Agents in your {{office}} do not ask you for a key. Set each key here.",
    git: {
      host: {
        label: "Address of the git host",
        help: "It must start with https://. An SSH address does not work yet.",
        notHttps: "The address must start with https://.",
        hostOnly: "Enter only the host, for example https://github.com, with nothing after it.",
        taken: "Your {{office}} already has a Git repositories connection for {{host}}. Change that one, or remove it first."
      },
      user: {
        label: "User name",
        help: "Your user name on this host."
      },
      token: {
        label: "Access token",
        help: "Make a token on this host that can read and write repositories, and limit it to the repositories this office needs. Agents in your {{office}} can clone, pull and push with it.",
        changeNote: "A new token reaches an agent when it is next started. Agents in your {{office}} that are already running keep the old one until then. To cut the old token off at once, revoke it at {{host}}."
      },
      remove: {
        body: "The saved token is deleted from your {{office}}. Agents there that are already running keep using it until they are started again. To cut it off at once, revoke it at {{host}}."
      }
    },
    secretNote: "Write only: the app does not show a saved value again.",
    empty: "A connection is a REST API your agents reach through the app.",
    userHint: "The left half of the pair, usually an email. Your key is the right half.",
    storeUnreadable: "The keys your {{office}} keeps cannot be read. A connection that needs a key does not work for agents until this is put right, and nothing can be saved here.",
    row: {
      keyUnopened: "Your {{office}} cannot read the key kept for this connection, so agents cannot use it. Enter the key again and save."
    }
  },
  accounts: {
    notYetHead: "Not in an office yet.",
    notYet: "Connections to your accounts are not available in your {{office}} yet. A connection that uses a key works here."
  },
  gpuError: "The office floor lost its GPU context.\n\nToo many terminals are using the GPU at once.\nClose a few agent terminals, or restart the app, to bring it back.",
  errand: {
    water: [
      "watering the plants 🌿",
      "giving the plants a drink",
      "they grow so fast"
    ],
    window: [
      "letting some air in 🍃",
      "a bit of fresh air",
      "nice breeze today"
    ],
    dispenser: [
      "getting some water 💧",
      "hydration break",
      "staying sharp"
    ],
    fridge: [
      "anything good in the fridge?",
      "who took my yogurt?",
      "just looking…"
    ],
    shelf: [
      "checking out the shelf 📚",
      "anything new in here?",
      "so much good stuff"
    ],
    bin: [
      "out with the scrap paper 🗑️",
      "desk cleanup day",
      "tidying up a little"
    ],
    smoke: [
      "the floor runs itself 🚬",
      "boss break.",
      "thinking big thoughts 🚬",
      "I DECLARE… a break"
    ]
  },
  suckUp: [
    "already shipped {{done}} tasks, {{godName}}. raise? 🥺",
    "{{done}} tasks done this week, boss!",
    "great vision as always, boss!",
    "I was JUST about to do exactly that!",
    "love the tie today, {{godName}}",
    "working hard, boss! 💪",
    "best boss ever. genuinely."
  ],
  gossip: [
    "has he ever actually written code?",
    "another 'quick sync' that took an hour…",
    "'world's best boss'? he bought that mug himself",
    "he pinned MY task as his idea",
    "the cigar smell, honestly…",
    "he watered the plant. ONE plant. his own.",
    "did you hear him? 'I DECLARE… a break'"
  ],
  cheer: [
    "done! ✔",
    "nailed it",
    "that's a wrap",
    "ship it 🚀",
    "another one done",
    "crushed it",
    "in the books"
  ],
  smallTalk: {
    project: "Any news on {{name}}?",
    latest: "What’s finished?",
    finished: "“{{title}}” is complete.",
    report: "I’ve finished my part.",
    thanks: "Thanks for the update.",
    raise: [["Can we raise the salary cap?", "Only if we move the ceiling."], ["Any news on the raise?", "It cleared the first 12 forms."], ["My raise is in the budget!", "Quick, save a copy."], ["Did payroll get my request?", "Yes. Even the printer cheered."]],
    meeting: [
      ["I cancelled the meeting.", "One episode or the whole series?"],
      ["The deadline died peacefully.", "Then someone hit Restore."],
      ["Why a minute of silence?", "We lost an hour in here."],
      ["Is this meeting haunted?", "It died in March. Still recurs."],
      ["Who approved the time machine?", "You will. Last Thursday."],
      ["Why is the printer beeping?", "It’s out of cyan for my black text."],
      ["Is that a tiny violin?", "It came with the budget."],
      ["Where’s the exit strategy?", "Behind the emergency glass."],
      ["I found a gap in my calendar.", "Shh. It can hear you."],
      ["Who took the minutes?", "The meeting took all sixty."],
      ["Is the pilot over?", "Yes. We renewed it by accident."],
      ["Why are we whispering?", "The minutes are being taken."],
      ["Did the new process save time?", "Yes. Where did it put it?"],
      ["Does the plan have a backup?", "Yes. It’s also called Plan A."],
      ["We finally reached a decision.", "Don’t move. I’ll get a camera."],
      ["Why is the clock in a bag?", "Evidence."],
      ["Any blockers?", "I’m looking at my calendar."],
      ["What’s our budget?", "See that pen? Bring it back."],
      ["Do we need the projector?", "Only for the shadow puppets."],
      ["What’s the printer password?", "It’s on the page stuck inside."],
      ["Is that the final draft?", "It has two grandchildren."],
      ["Can we cut this deck in half?", "Sure. Which 90 slides?"],
      ["What’s a hard stop?", "A little wish I make at 4:55."],
      ["Any quick wins?", "I found the leave button."],
      ["Who owns this spreadsheet?", "It owns us now."],
      ["What did we automate?", "The apology for the delay."],
      ["Did the fire drill go well?", "The meeting kept going outside."],
      ["Where’s the risk register?", "We took a chance and deleted it."],
      ["Why the ribbon on the cable?", "It’s our last working one."],
      ["Did the client like it?", "They loved the placeholder."],
      ["You sent a blank agenda.", "Careful. That’s the original."],
      ["What’s our five-year plan?", "Find the HDMI adapter."],
      ["We buried that project in May.", "Who gave it a login?"],
      ["Did we get more storage?", "Yes. Now we can keep every typo."],
      ["Who booked the escape room?", "That’s just the lift again."],
      ["Can we have a moment alone?", "I’ll ask the smart speaker."],
      ["What did legal say?", "They crossed out the joke."],
      ["Can we finish early?", "Let’s go before anyone notices."],
      ["How’s the paperless office?", "The sign took three tries."],
      ["Why the black armbands?", "We’re retiring the shared drive."],
      ["How much time have we saved?", "I’ll book an hour to explain."],
      ["Did we hit our target?", "We moved it much closer."],
      ["Why is the shredder so quiet?", "It signed an NDA."],
      ["Did you get my last email?", "I admire your optimism."],
      ["Where do old projects go?", "A farm upstate called Phase Two."],
      ["Can I have a minute?", "You booked forty-five."]
    ],
    cafe: [
      ["Is the coffee fresh?", "It remembers the old logo."],
      ["Is that your third cup?", "Same cup. Third refill."],
      ["How strong is it?", "It just stirred itself."],
      ["Save me a biscuit?", "You mean this crumb?"],
      ["Is that a new fridge magnet?", "No. The cheese is climbing."],
      ["The machine says “descale.”", "I told it we’re growing."],
      ["Who owns the jar in the back?", "It just filed for independence."],
      ["Did you label your lunch?", "Yes. It’s learning to read."],
      ["How long has that been in there?", "It predates the fridge."],
      ["What happened to the cake?", "A very short meeting."],
      ["Why two mugs?", "One is my emergency contact."],
      ["Why’s the microwave at 0:01?", "Nobody wants to be the one."],
      ["Is the milk still good?", "Morally? Hard to say."],
      ["Who cleaned the fridge?", "Archaeology."],
      ["Why the tiny spoon?", "I’m stirring up a little trouble."],
      ["How old is that sandwich?", "It trained me."],
      ["Another espresso?", "No thanks, I can hear colors."],
      ["Why’s the kettle whistling?", "It knows what’s in the fridge."]
    ]
  },
  mugs: {
    empty: "no clean mugs left…",
    brewing: "brewing a fresh one",
    washing: "washing the mug"
  },
  activity: {
    waiting: "waiting",
    needsYou: "needs you",
    compacting: "compacting context",
    looping: "looping, breaker armed",
    runningFloor: "running the office",
    idle: "idle",
    live: {
      thinking: "thinking",
      resumed: "resumed",
      readingInbox: "reading inbox",
      readingMessage: "reading a new message",
      startingUp: "starting up",
      reconnecting: "reconnecting",
      breakerCleared: "breaker cleared",
      revivedAfterSleep: "revived after sleep",
      startedFresh: "started fresh, last session not found",
      worktreeGone: "worktree gone, using base repo",
      spawned: "spawned",
      awaiting: "awaiting",
      waitingOnYou: "waiting on you",
      waitingOnOrchestrator: "waiting on the orchestrator",
      asking: "asking a question",
      using: "using {{tool}}",
      restarting: "restarting",
      continuing: "continuing",
      recreatingTerminal: "recreating terminal",
      switchingTo: "switching to {{engine}}"
    }
  }
};
const stationFloor$a = {
  packFailed: "{{name}} could not load, so Munder Difflin is showing instead. Every agent is still here.",
  gpuUnavailable: "The floor could not get a GPU context.\n\nThe GPU may still be restarting, or too many terminals are using it at once.\nClose a few agent terminals, or restart the app, to bring the floor back.",
  startFailed: "The floor could not start: {{error}}",
  crew: {
    chat: "quick word",
    errand: "back in a minute",
    back: "back to work"
  },
  data: {
    lead: "lead",
    member: "member",
    onHold: "on hold",
    minutes_one: "{{count}} min",
    minutes_other: "{{count}} min",
    context: "context {{pct}}%",
    tokens: "{{n}} tokens",
    cost: "${{usd}}",
    field: {
      name: "Name",
      character: "Character",
      role: "Role",
      status: "Status",
      tool: "Tool",
      station: "Station",
      context: "Context",
      tokens: "Tokens",
      cost: "Cost",
      engine: "Engine",
      taskTitle: "Task",
      unread: "Unread",
      onHold: "On hold",
      timeInStatus: "In this status"
    }
  }
};
const error$a = {
  tag: "error",
  panel: "{{where}} could not be shown. The rest of the app is fine.",
  app: "The app hit an error and stopped drawing. Your agents keep running.",
  tryAgain: "Try again",
  reload: "Reload the window"
};
const recovery$a = {
  title: "The window crashed and was reloaded at {{time}}.",
  body: "Your agents kept running. Terminal output from before the crash is not shown again; new output appears as usual.",
  ok: "OK"
};
const looks$a = {
  title: "Look on {{theme}}",
  sub: "Only {{theme}} uses this look. On other floors this agent keeps its character.",
  body: "Body",
  colours: "Colours",
  shirt: "Shirt",
  custom: "Custom colour"
};
const projectTheme$a = {
  title: "CHOOSE A PROJECT THEME",
  intro: "The new project starts on this floor. You can change it later in Settings, and every agent comes along.",
  folder: "New project in {{path}}",
  starts: "{{god}} starts this project",
  captain: "{{god}} takes the captain's chair",
  office: "The original office floor",
  starhike: "The starship bridge",
  create: "create project",
  notEmpty: "Choose an empty folder for a new project.",
  errTag: "folder"
};
const integrity$a = {
  paused: "paused",
  title: "{{file}} could not be read. Changes to it are paused.",
  body: "The app has not written over it and keeps a copy as {{copy}}. Fix the file or put a good copy back; changes start again on their own.",
  defaults: "Until then the app runs on default settings.",
  show: "show the file",
  file: {
    config: "Your settings (config.json)",
    tasks: "The task board (tasks.json)",
    registry: "The agent list (registry.json)"
  },
  saveBlocked: "Not saved: your settings file could not be read, so changes are paused."
};
const graphics$a = {
  auto: "Auto",
  gpu: "GPU",
  cpu: "CPU only",
  drawing: "Drawing with: {{what}}",
  onCpu: "the processor (CPU)",
  onCpuFallback: "the processor (CPU), because no graphics card worked",
  onGpuNoName: "the graphics card (GPU); its name is not known yet",
  unknown: "not known; the system has not said",
  restartNeeded: "Saved. {{mode}} takes effect after a restart.",
  restartNow: "restart now",
  confirm: "Restarting stops {{count}} running agents. Restart now?",
  restart: "restart",
  later: "later",
  saveFailed: "The Graphics setting could not be saved. Nothing changed."
};
const codexLayer$a = {
  tag: "not started",
  title: "{{agent}} has not started. This folder has its own Codex settings.",
  body: "If {{agent}} starts here, Codex also loads these files from the repository, unreviewed. They can start MCP servers, run hooks and set command rules:",
  kind: {
    config: "settings, which can start MCP servers",
    hooks: "hooks, commands that run on the agent's events",
    rules: "command rules, which decide what it may run",
    agents: "agent files, which can start MCP servers and set an agent's instructions",
    hookFiles: "hook files, which can run commands"
  },
  more: "and {{count}} more files",
  more_one: "and 1 more file",
  unreadable: "no settings files the app could read here; it counts the folder to be safe",
  allowAll: "allow these folders and start",
  trust: "Allow it only if you trust this repository. You can withdraw it in Settings, Agents & Models.",
  allow: "allow this folder and start",
  notNow: "not now"
};
const history$a = {
  prompt: "PROMPT",
  reply: "REPLY",
  start: "Start of this session",
  compacted: "Conversation compacted",
  loadOlder: "Load older",
  jump: "Jump to latest",
  footer: "Read only, from {{engine}}'s own record of this session.",
  cut: "(cut short)",
  empty: "Nothing yet. History appears after the agent's first reply.",
  unsupported: "This engine keeps no record the app can read. The terminal is the only history.",
  readFailed: "History could not be read. The app tries again in a moment."
};
const where$a = {
  history: "History"
};
const setupPanel$a = {
  versionNotice: "Installed {{installed}}. This app is tested with {{pinned}}. Nothing was changed.",
  title: "PREREQUISITES",
  checking: "Checking what is installed…",
  summary: "{{ready}} of {{total}} ready{{missing}}",
  summaryMissing: " · {{count}} recommended missing",
  recheck: "re-check",
  checkingBtn: "checking…",
  statusReady: "READY",
  statusMissing: "MISSING",
  statusNotSetUp: "NOT SET UP",
  recommended: "recommended",
  docs: "docs →",
  askDesc: "{{godName}} can install the {{count}} missing recommended tool for you. This fills in his dispatch box — nothing runs until you press dispatch.",
  askDescPlural: "{{godName}} can install the {{count}} missing recommended tools for you. This fills in his dispatch box — nothing runs until you press dispatch.",
  allReady: "Everything recommended is installed. Individual engines above are optional — set up only the ones you use.",
  askMichael: "ask {{godName}} to set up everything",
  sections: {
    prerequisites: {
      title: "Prerequisites",
      blurb: "The groundwork everything else builds on."
    },
    memory: {
      title: "Memory layer",
      blurb: "Meaning-based recall across everything your agents learn."
    },
    engine: {
      title: "Agent engines",
      blurb: "The CLIs your agents run on. You need whichever ones you actually use — not all of them."
    }
  }
};
const aiEngines$a = {
  providers: "AI ENGINE PROVIDERS (BYOK)",
  providersDesc: "Local endpoints and default models for the OpenCode, Crush, pi.dev and Qwen engines. Their API keys are in Integrations, under Keys and secrets. Claude Code and Codex use their own sign in.",
  apiKeys: "API KEYS",
  setCheck: "set ✓",
  keyStoredPlaceholder: "•••••••• (stored — type to replace)",
  keyPlaceholder: "paste {{label}} key",
  saved: "saved",
  failed: "failed",
  cleared: "cleared",
  localEndpoint: "LOCAL ENDPOINT · DEFAULT MODEL (PER ENGINE)",
  defaultModelPlaceholder: "default model (provider/model)",
  runningOpenModels: "Running open models? Step-by-step guides:",
  runOnOpenModels: "run Munder Difflin on open models",
  setUpMacMini: "set it up on a Mac Mini",
  autoModeCaveat: "⚠ In auto mode these engines run with full filesystem + shell access (no sandbox) — like Claude's bypass mode. Turn auto mode off (General) to make them ask first. Live end-to-end verification with real model calls is pending your keys / a local LLM."
};
const devicePicker$a = {
  microphone: "Microphone",
  speaker: "Speaker",
  systemDefault: "System default",
  namesHint: "Device names appear after you first start a voice session and grant mic access. The microphone choice applies the next time {{godName}} connects; the speaker switches live."
};
const realtimeToggle$a = {
  talk: "talk",
  connecting: "…",
  listening: "listening",
  speaking: "speaking",
  working: "working",
  helpOff: "Talk to {{godName}} — start the voice session",
  helpConnecting: "Connecting to {{godName}}…",
  helpListening: "Listening — {{godName}} is hearing you (click to stop)",
  helpSpeaking: "{{godName}} is speaking (click to stop)",
  helpWorking: "{{godName}} is running a tool — mic muted (click to stop)",
  noKeyTitle: "Talk needs your OpenAI API key (used for the Realtime voice API). Add it in Settings → Voice.",
  whyDisabled: "Why is Talk disabled?",
  popoverBody: "Talk needs an OpenAI API key. It stays on this computer, and OpenAI bills it per minute of voice.",
  setItUpNow: "set it up now",
  createKeyAt: "Create a key at"
};
const updatesSection$a = {
  title: "Updates",
  onVersion: "You're on v{{v}}",
  checkingDetail: "Checking for a newer release…",
  availableHeadline: "v{{version}} is available",
  availableDetail: "You're on v{{v}}. Download it now — you'll be asked to restart once it's ready.",
  downloadBtn: "Download v{{version}}",
  downloadingHeadline: "Downloading v{{version}}",
  downloadingDetail: "{{percent}}% done. You can keep working; the restart is yours to trigger.",
  downloadedHeadline: "v{{version}} is ready to install",
  downloadedDetail: "Restart Munder Difflin to finish updating from v{{v}}.",
  restartBtn: "Restart to update",
  manualDetail: "This install can't update itself — download it from the release page.",
  manualDetailReason: "This install can't update itself ({{reason}}) — download it from the release page.",
  openReleaseBtn: "Open release page",
  errorHeadline: "Update check failed",
  errorDetail: "{{message}} (you're on v{{v}}).",
  retryBtn: "Try again",
  latestHeadline: "v{{v}} is the latest version",
  latestDetail: "You're already up to date — nothing to install.",
  checkAgainBtn: "Check again",
  idleDetail: "Updates are checked automatically every 6 hours. Check now if you want to be sure.",
  checkBtn: "Check for updates",
  downloadManually: "download manually",
  downloadManuallyTitle: "Download the v{{version}} installer and replace the app yourself",
  manualDownloadingTitle: "<b>v{{version}} is downloading in your browser.</b>",
  manualDownloadingBody: "When it lands, quit this app, install the new version over the current one, open it and pick the same project. On {{os}}:"
};
const triggersTab$a = {
  intro: "Everything that can start work without you typing.",
  schedules: "SCHEDULES",
  schedulesBlurb: "Run a prompt on a repeating clock.",
  context: "CONTEXT",
  contextBlurb: "Compact or clear an agent as its context fills.",
  webhooks: "WEBHOOKS",
  webhooksBlurb: "Let an outside system post work in.",
  network: "Network",
  networkBlurb: "What teammates on your organisation are allowed to reach on this machine."
};
const contextSection$a = {
  cloud: {
    notYet: "Saved, not running yet. Agents in your {{office}} are not compacted or cleared on their own yet. Your rules are kept. In your {{mainOffice}} they run as always.",
    summary: "{{rules}}, saved",
    unread: "Could not read the rules. Your {{office}} could not be reached, so there is nothing to change here. Nothing was changed.",
    tryAgain: "Try again"
  },
  loading: "One sec…",
  intro: "Compact runs when an agent's turn ends with its context at or over the bar. An engine that reports no token count is compacted on the timer instead. Clear runs on its timer, once the context is at least as full as its bar. A bar of 0% means the timer alone.",
  compact: "Compact",
  compactBlurb: "Summarises the context so the thread keeps going.",
  clear: "Clear",
  clearBlurb: "Discards the context. Nothing is summarised.",
  clearCaution: "Clearing throws context away — it is not a smaller version of compaction. An agent mid-task forgets what it was doing. Leave this off unless you keep context another way.",
  extraFocus: "EXTRA FOCUS",
  extraFocusHint: "Appended to the provider's compaction command. Empty sends the bare command.",
  extraFocusPlaceholder: "What the summary must keep…",
  command: "COMMAND",
  commandHint: "Sent literally. Empty sends the bare clear command.",
  bothOff: "both off",
  off: "Off.",
  hintEvery: "Every {{interval}}, once context passes {{pct}}%.",
  noSoonerThan: "NO SOONER THAN EVERY",
  contextBar: "CONTEXT BAR",
  contextBarHint: "How full the window must be before this may run. 0% = time alone.",
  bigWindows: "BAR ON BIG WINDOWS",
  bigWindowsHint: "Used on ~1M-token windows, where a smaller slice is still an enormous amount of text.",
  hintCompact: "When a turn ends at {{pct}}% ({{tokens}} tokens), or {{large}}% ({{largeTokens}} tokens) on a 1M window.",
  fallbackEvery: "FALLBACK TIMER, FOR ENGINES WITH NO TOKEN COUNT",
  fallbackEveryHint: "An agent that reports a token count does not wait for this. It is compacted when its turn ends at the bar.",
  tokensSmall: "{{tokens}} tokens on a 200k window.",
  tokensLarge: "{{tokens}} tokens on a 1M window.",
  compactBarHint: "The compact runs when a turn ends at that size.",
  zeroBarHint: "0% = the timer alone.",
  switchClear: "Clear on a switch of work",
  switchClearBlurb: "When an agent is woken for other work than it is on, and its session is old enough, it writes its handoff, its context is cleared, and then it gets the new work.",
  switchClearHint: "On a switch of work, after {{interval}} in one session.",
  switchClearAfter: "ONLY AFTER A SESSION OF",
  switchClearHeld: "The clear waits while the agent has a sub agent running. An engine with no clear command is left alone.",
  switchClearCodexSize: "Codex agents are also cleared when their conversation file passes 100 MB, even with this off."
};
const schedulesSection$a = {
  justNow: "just now",
  ago: "{{unit}} ago",
  "in": "in {{unit}}",
  summaryNone: "none",
  summary: "{{on}} of {{total}} on",
  nothingScheduled: "Nothing is scheduled yet.",
  addSchedule: "add a schedule",
  newSchedule: "NEW SCHEDULE",
  label: "LABEL",
  labelPlaceholder: "What this run is for",
  goesTo: "GOES TO",
  everyone: "everyone",
  prompt: "PROMPT",
  promptPlaceholder: "Sent word for word on every run.",
  fired: "fired {{time}}",
  notFired: "not yet fired",
  next: "next {{time}}",
  beat: "♥ beat",
  noPrompt: "No prompt set.",
  saved: "saved",
  when: "WHEN",
  beatCeiling: "The beat adapts to how quiet the floor is, so this is the ceiling, not the exact gap."
};
const webhooksSection$a = {
  summaryNone: "none",
  summary: "{{count}} · {{state}}",
  live: "live",
  offline: "offline",
  intro: "Anyone holding a URL and its secret can post work in. Each endpoint carries its own secret, so revoking one caller leaves the others alone.",
  noEndpoints: "No endpoints yet.",
  minting: "minting…",
  addWebhook: "add webhook",
  newEndpointHint: "A new endpoint starts switched off. Copy its URL and secret, then turn it on.",
  unnamed: "unnamed",
  reachable: "reachable",
  noUrlYet: "no URL yet",
  serverOffline: "server offline",
  name: "NAME",
  namePlaceholder: "Who calls this",
  postTo: "POST TO",
  noAddressYet: "This endpoint has no public address yet. It appears once the tunnel picks it up.",
  serverNotListening: "The webhook server is not listening, so there is no address to hand out yet.",
  secret: "SECRET",
  secretHint: "Callers echo this in the x-md-webhook-secret header.",
  trust: "TRUST",
  bodySchema: "BODY SCHEMA",
  editSchema: "edit schema",
  schemaDesc: "what an inbound body must look like",
  notValidJson: "Not valid JSON — {{error}}. Nothing was saved.",
  saved: "saved",
  saveSchema: "save schema",
  sure: "Sure?",
  deleteIt: "delete it",
  keep: "keep"
};
const triggersUi$a = {
  custom: "custom",
  customEllipsis: "custom…",
  min: "min",
  every: "every…",
  onDays: "on days…",
  at: "at",
  weekdays: "weekdays",
  everyDay: "every day",
  pickDayHint: "Pick at least one day, or this will never run."
};
const triggerHistory$a = {
  justNow: "just now",
  ago: "{{unit}} ago",
  "in": "in {{unit}}",
  kindDirective: "directive",
  kindCommunication: "communication",
  decisionPending: "needs you",
  decisionApproved: "approved",
  decisionRejected: "rejected",
  decisionAuto: "auto-allowed",
  emptyMessage: "(empty message)",
  showLess: "show less",
  showAll: "show all {{count}} characters",
  tailRejected: "You turned this down. Nothing was sent to the hive.",
  tailNoReply: "No reply yet. {{godName}} has this one.",
  waitingForYou: "WAITING FOR YOU",
  unnamedSource: "unnamed source",
  from: "from",
  to: "to",
  unknown: "unknown",
  theySent: "THEY SENT",
  weReplied: "WE REPLIED",
  weSent: "WE SENT",
  pendingDirectiveDesc: "Approve and this goes to {{godName}}, who will put the hive to work on it. Reject and it is dropped — nothing runs.",
  pendingDesc: "Approve and {{godName}} reads this. Reject and it is dropped — nothing runs.",
  approveTitle: "Send this message through to {{godName}}",
  oneSec: "one sec…",
  approve: "approve",
  rejectTitle: "Drop this message. Nothing is sent",
  reject: "reject",
  task: "TASK {{id}}",
  sectionWebhooks: "Webhooks",
  sectionWebhooksBlurb: "Everything posted to your webhook endpoints, next to what {{godName}} sent back.",
  heldOne: "One message is held, waiting on your yes or no.",
  heldMany: "{{count}} messages are held, waiting on your yes or no.",
  decideFailed: "That did not go through. Try again.",
  clearFailed: "Could not clear it. Try again.",
  emptyWebhookTitle: "No webhook messages yet.",
  emptyWebhookBody: "When something posts to one of your endpoints, it lands here with {{godName}}'s reply underneath. Nothing has called in so far. Add an endpoint under Webhooks to get a URL you can hand out.",
  clearConfirm: "Delete all {{count}} messages? The record is gone for good.",
  deleteThem: "delete them",
  keepThem: "keep them",
  clearHistoryTitle: "Delete this section's history",
  clearHistory: "clear history"
};
const fileTree$a = {
  loading: "loading…",
  copyPathTitle: "Copy path to clipboard",
  namePlaceholder: "name",
  newFile: "New file",
  newFolder: "New folder",
  rename: "Rename",
  copyPath: "Copy path",
  moveToBin: "Move to Bin"
};
const fileEditor$a = {
  file: "FILE",
  edit: "edit",
  preview: "preview",
  editTitle: "Edit the source",
  previewTitle: "Rendered preview (of the saved file)",
  openInIde: "open in IDE",
  openInIdeTitle: "Open this file in the full IDE",
  closeTitle: "Close (Esc)"
};
const gitTab$a = {
  notARepo: "Not a git repo.",
  notARepoHint: "Run git init in the agent's terminal.",
  detachedHead: "DETACHED HEAD",
  refresh: "refresh",
  sectionStatus: "status",
  sectionBranches: "branches",
  sectionLog: "log",
  staged: "staged",
  changes: "changes",
  untracked: "untracked",
  clean: "working tree clean",
  noCommits: "no commits yet",
  modified: "modified",
  added: "added",
  deleted: "deleted",
  renamed: "renamed",
  unmerged: "unmerged",
  copyPath: "Copy path"
};
const fullscreenTerminal$a = {
  showAgentList: "Show the agent list",
  hideAgentList: "Hide the agent list — full-width terminal",
  lightTheme: "Switch to the light theme",
  darkTheme: "Switch to the dark theme",
  toggleTheme: "Toggle dark mode",
  exitFullscreen: "Exit focus mode (Esc)",
  addAgent: "Add agent",
  respawnTitle: "Respawn from last session: {{names}} — same ids, memory and inboxes reattach automatically",
  contextTitle: "Context: {{used}} / {{limit}} tokens ({{pct}}%)",
  modelTitle: "Model: {{model}}",
  cliDefault: "CLI default",
  closeAgent: "Close {{name}} — ends the process and archives the agent",
  ideTip: "Open the IDE: browse and edit files in {{name}}'s workspace, and see their uncommitted changes as a diff.",
  openIdeAria: "Open the IDE",
  openTerminalTip: "Open your system terminal app in {{cwd}} — a normal shell in this agent's folder, separate from the agent's own terminal.",
  openTerminalAria: "Open a system terminal in this agent's folder"
};
const memoryPanel$a = {
  pill: "🧠 memory",
  pillActive: "🧠 memory",
  openTitle: "Search the shared memory your agents build up",
  title: "HIVE MEMORY",
  intro: "What your agents remember across sessions, shared between them. Search it by meaning, not just exact words.",
  notSetUp: "Not set up",
  onReady: "On · ready",
  onGettingReady: "On · getting ready…",
  turnOff: "Turn off",
  turnOn: "Turn on",
  notInstalled: "Meaning-based search isn't installed yet.",
  setUpInPrereqs: "set it up in Prerequisites →",
  plainNotesStill: "Agents still keep plain notes without it.",
  searchLanguage: "Search language",
  modelFast: "Fast",
  modelFastDetail: "English only · ~90 MB",
  modelMultilingual: "Multilingual",
  modelMultilingualDetail: "all languages · ~300 MB",
  searchPlaceholder: "Search by meaning…",
  nothingMatched: "Nothing matched yet.",
  searchFailed: "Couldn't search"
};
const threads$a = {
  noSubject: "(no subject)",
  empty: "No conversations yet. Messages this agent receives will appear here as threads.",
  less: "less",
  more: "more",
  replyPlaceholder: "Reply to {{name}}…",
  send: "Send"
};
const skillsTab$a = {
  installed: "Installed",
  browse: "browse",
  searchInstalled: "Search installed skills…",
  searchCatalog: "Search the skills catalog…",
  categoryTitle: "Categories as published by the catalog",
  allCategories: "all categories",
  allPublishers: "all publishers",
  loading: "loading…",
  refresh: "refresh",
  scanning: "Scanning…",
  noSkillsInstalled: "No skills installed yet. Open Browse to see what is available.",
  nothingMatches: "Nothing matches that search.",
  openFolder: "open folder",
  shipsWithApp: "ships with the app",
  deleteConfirm: "delete {{name}}?",
  removing: "removing…",
  uninstall: "uninstall",
  loadingCatalog: "Loading the catalog…",
  cachedCopy: "Showing a cached copy — {{error}}.",
  matching: "{{count}} matching",
  matchingFirst: "{{count}} matching · showing the first {{shown}}",
  curatedBy: "curated by abubakarsiddik31/claude-skills-collection",
  installing: "installing…",
  install: "install",
  learnMore: "learn more",
  installFailed: "install failed",
  removeFailed: "could not remove it",
  uninstallFailed: "uninstall failed",
  catalogUnreachable: "could not reach the catalog"
};
const workersTab$a = {
  stopping: "stopping",
  working: "working",
  liveWorkers: "Live temps",
  liveIntro: "Temps {{godName}} starts for one job each. They run to completion, reply in the thread, then tear down.",
  noneRunning: "No temps running right now.",
  repliesToSlack: "replies to a Slack thread",
  stoppingEllipsis: "stopping…",
  stop: "stop",
  workerIdTitle: "temp / PTY id",
  baseBranchTitle: "base branch the worktree was cut from",
  base: "base: {{branch}}",
  upSinceTitle: "time since spawn",
  up: "up {{age}}",
  idleTitle: "time since last terminal output",
  ptyGone: "pty gone",
  idle: "idle {{age}}",
  tokensTitle: "cumulative tokens (input+output+cache)",
  tokens: "tokens {{value}}",
  uncapped: "uncapped",
  preserved: "Preserved worktrees ({{count}})",
  preservedIntro: "Finished temps whose worktree held unintegrated work. Kept, never discarded automatically, and reclaimed once the work lands in its base branch.",
  keptAgo: "kept {{age}} ago"
};
const memoryGraph$a = {
  topics: "topics",
  refresh: "refresh",
  readingMemory: "reading memory…",
  topicsShown: "showing {{shown}} of {{total}} topics",
  loadingMemory: "loading memory…",
  messageLinks: "{{count}} message links",
  knowsAbout: "{{a}} knows about “{{b}}”",
  messagesLast: "{{count}} messages · last: {{act}}",
  noMemory: "No memory recorded yet.",
  legendRequest: "request",
  legendQuery: "query",
  legendPropose: "propose",
  legendAgreeDone: "agree/done",
  legendRefuse: "refuse",
  legendInformTopic: "inform/topic"
};
const integrations$a = {
  where: {
    officeKey: {
      here: "This computer keeps no xAI key. Grok here uses its own sign in.",
      cloudLine: "Grok in your Cloud Office uses this key when no xAI sign in is active, billed per token. The office's Claude Code and Codex agents can also read it. Agents started after Save get it.",
      kept: "A key is kept in your Cloud Office. It is not shown again.",
      removing: "Removed from your Cloud Office when you save.",
      placeholder: "Paste the key",
      replace: "Paste a new key to replace it",
      label: "xAI key for your Cloud Office"
    },
    title: "Where it runs",
    here: "This computer",
    cloud: "Cloud Office",
    chip: {
      here: "This computer",
      cloud: "Cloud Office",
      both: "Both",
      off: "Off"
    },
    hereOn: "On. Agents on this computer can use it.",
    hereOff: "Off on this computer.",
    cloudOn: "On. Agents in your Cloud Office can use it, also while this computer sleeps.",
    cloudOff: "Off in your Cloud Office.",
    noOffice: "You have no Cloud Office yet. One runs your agents while this computer sleeps.",
    rent: "Rent a Cloud Office",
    notSetUp: "Cloud Office not configured. Your plan includes one.",
    setUp: "Set up",
    away: "Not connected to this computer right now. Open your Cloud Office from the sidebar to see all of it here.",
    asleep: "Asleep right now. Wake your Cloud Office to see all of it here.",
    notYet: "Not available yet",
    connHere: "On. Its key stays on this computer.",
    connNotYet: "A connection pasted here cannot reach a Cloud Office yet.",
    ghHere: "Agents on this computer use your token.",
    keyHere: "Engines on this computer that need this key use it.",
    keyCloud: "When on, engines in your Cloud Office that take this key use it, billed per token, instead of their own sign in. The office's Claude Code and Codex agents can also read it. Agents started after Save get it.",
    keyNotYet: "AI provider keys cannot reach a Cloud Office yet.",
    secretHere: "Saved on this computer. Its agents can read it.",
    slack: {
      answersIn: "Answers in",
      cloudLine: "Works while this computer sleeps.",
      hereLine: "Only while this computer is awake.",
      now: "Answering here now.",
      pickedForYou: "Picked for you.",
      notSetUp: "Slack will answer in {{place}} once it is set up.",
      moves: "Slack moves to {{place}} when you save.",
      placeHere: "this computer",
      placeCloud: "your {{office}}",
      postTitle: "Agents can post to Slack",
      postLine: "Agents may start a message in Slack, not only answer one.",
      postOn: "Agents can start messages from here.",
      postOff: "Agents only answer from here.",
      postSetUp: "Set up Slack first, then choose where agents post from.",
      postNotHere: "Only the place Slack answers in can post today.",
      postNotSaved: "Could not save posting in your Cloud Office."
    }
  },
  nango: {
    item: {
      title: "Connect using Nango",
      line: "Integrations secured using Nango",
      connected: "{{n}} connected"
    },
    search: "Search integrations",
    connected: "Connected",
    all: "All integrations",
    edit: "Edit",
    remove: "Remove",
    open: "Open its page",
    card: {
      notCallable: "Agents cannot call it yet"
    },
    editNote: "Signing in again to this account is not available yet. To use another account, remove this one and connect again.",
    again: "Sign in again",
    againLine: "Sign in to {{app}} again through Nango, as the same account or another one. Its agents and where it runs stay as they are.",
    waiting: "Finish in your browser. The account shows here on its own once you are signed in.",
    againWaiting: "Finish in your browser. This updates on its own once you are signed in again.",
    againExpired: "The sign in page ran out of time. Press Sign in again for a new one.",
    againFailed: "Could not start signing in again. Try again, or remove it and connect again.",
    againHere: "Open this Mac's window to sign in again.",
    againToast: "{{provider}} is signed in again.",
    done: "Done",
    connectedLine: "{{app}} is connected.",
    againDone: "{{app}} is signed in again."
  },
  hub: {
    head: {
      title: "Integrations",
      summary: "{{set}} set up · needing a look: {{look}}"
    },
    mach: {
      here: "This computer",
      cloud: "Cloud Office"
    },
    tab: {
      apps: "Apps and services",
      providers: "AI providers",
      keys: "Keys and secrets"
    },
    kind: {
      "in": "Events coming in",
      inBody: "Something happens outside, and your office wakes up to handle it.",
      use: "Agents can use",
      useBody: "Your agents act in other services, with a sign in or an API token.",
      count: "{{n}} on",
      all: "Show all"
    },
    name: {
      account: "{{app}} account",
      slackApp: "Slack app",
      githubGit: "GitHub for git and gh"
    },
    preset: {
      token: {
        use: "API token, agents can use",
        both: "API token, brings work in, agents can use"
      }
    },
    list: {
      search: "Search apps and services",
      connected: "Connected",
      elsewhere: "In another office",
      webhooks: "Webhooks",
      others: "All apps and services",
      custom: "Custom APIs",
      nango: "Sign in through Nango",
      preset: "Presets",
      addHook: "Add a webhook",
      none: "Nothing matches."
    },
    line: {
      "in": "Brings work in",
      use: "Agents can use",
      both: "Brings work in, agents can use",
      answered: "answered by {{name}}",
      repos: "{{n}} repositories",
      allRepos: "all repositories",
      keyFailed: "key failed"
    },
    chip: {
      on: "On",
      off: "Off",
      live: "Live",
      look: "Needs a look",
      connected: "Connected",
      soon: "Coming soon",
      waiting: "Waiting for GitHub",
      token: "Connected with a token"
    },
    sec: {
      "in": "Events coming in",
      use: "What agents can do",
      activity: "Activity"
    },
    "in": {
      off: "Off. Connecting does not turn these on.",
      "switch": "Wake my office when these happen",
      pr: "Pull requests",
      issues: "Issues",
      checks: "Checks that fail",
      push: "Pushes",
      who: "Who answers",
      address: "Address to paste into {{app}}",
      secret: "Secret",
      copy: "Copy",
      noEvents: "{{app}} does not bring events in by itself. To wake your office from {{app}}, add a webhook."
    },
    use: {
      gh: {
        line: "One connection. git, gh and the GitHub API all use it, on this computer and in your Cloud Office.",
        connect: "Connect GitHub",
        waiting: "Finish in your browser. This page updates by itself.",
        account: "Signed in to GitHub as {{who}}",
        can: "They can clone and push with git, use gh, and read and change issues and pull requests in these repositories.",
        adv: "GitHub Enterprise or another host: use a token",
        host: "Host",
        old: "You have two GitHub tokens from before: GitHub API and Git repositories. They keep working. Connect once to replace both.",
        tokenOnly: "Paste a token. git, gh and the GitHub API all use it.",
        tokened: "Connected with a token. git, gh and the GitHub API all use it. The token decides which repositories they can reach.",
        cloudLine: "This sends a copy of this computer's token to your Cloud Office. git, gh and the GitHub API use it there.",
        cloudNoToken: "Connect GitHub on this computer first, or set it in a window on your Cloud Office.",
        restart: "A running agent gets a new token when it restarts."
      },
      repos: "Repositories",
      reposAll: "All repositories",
      reposSel: "Selected repositories",
      reposMore: "Not listed? Add it on GitHub",
      agents: "Which agents",
      agentsAll: "All agents",
      agentsSel: "Selected agents",
      token: "API token",
      tokenSave: "Agents never see the token.",
      customHelp: "Point the base URL at any REST API, then pick how it wants the key: a bearer token, a header you name, a header with a prefix word, a query parameter, HTTP basic, or none.",
      moreFields: "More settings",
      test: "Test connection",
      disconnect: "Disconnect",
      connect: "Connect",
      cloudSw: "Use in Cloud Office",
      noAct: "A webhook only brings events in. Nothing here lets agents act.",
      soon: "Signing in to {{app}} is coming soon. There is nothing to set up yet.",
      keyFailed: "This key failed its test. Agents cannot use {{app}} until it passes.",
      signedIn: "Agents use your {{app}} sign in. They never see the password or the token."
    },
    sl: {
      what: "People write to your office in Slack, and the agent you choose answers in the thread.",
      line: "Slack line",
      useLine: "Agents answer through this line only. Slack is not offered to agents as a service for reading or posting elsewhere.",
      post: "Post in Slack on its own",
      postLine: "Post updates that did not start in Slack.",
      setup: "Setup: tokens and channel",
      bot: "Bot token",
      app: "App token",
      channel: "Channel ID",
      manifest: "Copy manifest"
    },
    cl: {
      hook: "A Cloud Office cannot take webhook calls yet."
    },
    foot: {
      idle: "Nothing saves on its own. Press Save to apply changes.",
      discard: "Discard",
      save: "Save"
    },
    cancel: "Cancel",
    prov: {
      line: "The keys your agents' engines run on."
    },
    keys: {
      line: "Secrets of your own that agents use by name."
    },
    key: {
      saved: "Saved",
      unset: "Not set"
    }
  },
  slack: {
    answersIn: {
      title: "Answers in",
      desc: "One Slack app answers in one office. Moving it turns Slack off where it answers now, first.",
      auto: "Automatic ({{office}} now)",
      here: "{{office}} (this computer)",
      moving: "Moving",
      moved: {
        word: "Slack answers in your {{office}} now.",
        offHere: "It is off on this computer.",
        offThere: "It is off in your {{office}}."
      },
      still: "Nothing changed. Slack still answers in your {{where}}.",
      unreachable: "Could not reach your {{office}}.",
      refused: "Your {{office}} refused it.",
      badTarget: "That office is not known here.",
      failed: "Could not move Slack.",
      force: {
        word: "Your {{office}} cannot be reached, so its Slack may still be on.",
        text: "If you turn it on here anyway, both may answer until your {{office}} is reached, and messages split between them.",
        button: "Turn it on here anyway"
      },
      forced: {
        word: "Slack answers on this computer now.",
        text: "The Cloud Office could not be reached, so its Slack may still be on. Until it is reached, both may answer and the messages split between them."
      },
      missing: {
        word: "Slack is not set up yet.",
        text: "Connect Slack on this computer first, then choose where it answers."
      },
      tryAgain: "Try again",
      rowLine: "Choose the office Slack answers in.",
      whose: "The Slack app is this computer's, set up in this computer's own window. The move carries it to the office."
    }
  },
  errLabel: "Give it a label.",
  errId: "Could not derive a valid id from the label.",
  errBaseUrl: "Base URL is required.",
  errBaseUrlFormat: "Base URL must be https:// (or http://127.0.0.1 / localhost for a local target).",
  errHeader: 'Header name must be 1–64 chars of A–Z, 0–9, or "-".',
  couldNotSave: "Could not save.",
  added: "Integration added.",
  updated: "Integration updated.",
  removed: "Removed “{{label}}”.",
  couldNotRemove: "Could not remove.",
  testFailed: "Test failed to run.",
  connected: "✓ Connected",
  connectedWith: "✓ Connected ({{status}})",
  failed: "✕",
  backToList: "← Integrations",
  pickTemplate: "Pick a template",
  galleryDesc: "Choose what you're connecting. The template sets the defaults. Pick Custom REST for anything not listed.",
  anyHttpApi: "Any HTTP API",
  "continue": "continue",
  backToTemplates: "← Templates",
  needsSecret: "Needs a {{label}}",
  publicApi: "Public API — no secret needed",
  label: "Label",
  labelHint: "Shown in your list. Id",
  fixed: "fixed",
  baseUrl: "Base URL",
  baseUrlHint: "Set by the {{label}} template.",
  preset: "preset",
  authentication: "Authentication",
  setByTemplate: "set by template",
  headerName: "Header name",
  headerHint: "The secret is sent as {{header}}: <secret>.",
  saved: "saved",
  replaceKey: "Replace key",
  pasteYour: "Paste your",
  writeOnly: "Write-only",
  secretDesc: "Encrypted in the main process and never shown again. To change it, paste a new key — the old one can't be read back.",
  blankKeepsKey: "Leave blank to keep the saved key.",
  availability: "Availability",
  enabled: "enabled",
  disabled: "disabled",
  availableToAll: "✓ Available to every temp",
  notAvailableYet: "Not available to temps yet",
  addSecretToEnable: "Add a secret and enable to make it available.",
  readyOnceSaved: "Ready once saved.",
  disabledNoUse: "Disabled. No temp can use it.",
  v1Note: "Every enabled integration is granted to every temp. Per temp scoping is coming.",
  testConnection: "Test connection",
  testing: "testing…",
  testAfterSave: "Save the integration first, then test the live connection.",
  testLiveDesc: "Runs a live read-only probe against the base URL with the stored secret.",
  saveIntegration: "Save integration",
  saveChanges: "Save changes",
  title: "Integrations",
  titleDesc: "Connect outside tools so your agents can read and act on them. Secrets are stored encrypted in the main process and never shown again.",
  addIntegration: "add integration",
  empty: "No integrations yet. Connect GitHub or a custom REST API so your agents can use it.",
  addFirst: "add your first integration",
  count: "{{count}} integrations · {{usable}} available to temps",
  needsSecretShort: "Needs secret",
  test: "test",
  edit: "edit",
  screen: {
    greyed: {
      inbound: {
        cloud: "A Cloud Office cannot take webhook calls yet."
      },
      slack: {
        cloud: "A Cloud Office cannot take messages from Slack yet.",
        name: "Slack messages"
      }
    },
    title: "Integrations",
    summary: "{{set}} set up · {{look}} need a look",
    orchestrator: "the orchestrator",
    listLabel: "Integrations list",
    search: "Search integrations and keys",
    filter: {
      label: "Show",
      all: "All",
      look: "Needs a look"
    },
    group: {
      connected: "Connected apps",
      providers: "Providers",
      chat: "Chat apps",
      webhooks: "Webhooks",
      apps: "Apps your agents use",
      keys: "Keys and secrets",
      accounts: "Your accounts"
    },
    run: {
      providers: "AI providers",
      custom: "Custom secrets"
    },
    notAdded: "Not added yet. Agents never see the key.",
    addApp: "Add an app",
    noneConnected: "Nothing connected yet. Pick an app below.",
    webhookBadge: "Webhook",
    providerKey: {
      set: "{{name}}: key saved",
      unset: "{{name}}: no key yet"
    },
    keysPage: {
      title: "Keys and secrets",
      line: "{{set}} of {{total}} provider keys · {{custom}} of your own",
      chip: "{{n}} saved",
      back: "All keys and secrets",
      noSecrets: "No secrets of your own yet."
    },
    addWebhook: "Add a webhook",
    addSecret: "Add a secret",
    newSecret: "New secret",
    nothingLooks: "Nothing needs a look.",
    needLookCount: "Needs a look: {{count}}",
    pickOne: "Pick an integration on the left.",
    on: "On",
    off: "Off",
    answeredBy: "Answered by",
    tab: {
      label: "{{name}} sections",
      setup: "Setup",
      who: "Who answers",
      activity: "Activity"
    },
    foot: {
      idle: "Nothing saves on its own. Press Save to apply changes."
    },
    chip: {
      slack: {
        off: "Off",
        needs: "Needs setup",
        events: "Needs events",
        live: "Live",
        down: "Not connected",
        starting: "Starting",
        moved: "In office"
      },
      hook: {
        unsaved: "Not saved",
        off: "Off",
        creating: "Starting",
        ready: "On",
        failed: "Needs a look",
        removing: "Removed on Save"
      },
      conn: {
        off: "Off",
        needsKey: "Needs a key",
        failed: "Needs a look",
        passed: "On",
        ready: "On",
        removing: "Removed on Save",
        unsaved: "Not saved"
      },
      key: {
        saved: "Saved",
        unset: "Not set",
        pending: "Not saved"
      }
    },
    line: {
      off: "Off",
      starting: "Starting",
      slackMoved: "Answers in your {{office}}.",
      slackMovedElsewhere: "Answers in another office.",
      answeredBy: "Answered by {{name}}",
      offAnsweredBy: "Off. When on, answered by {{name}}",
      liveIn: "live in {{team}}",
      addedOnSave: "Added when you press Save",
      removedOnSave: "Removed when you press Save",
      hookFailed: "Its address could not be made",
      hookCreating: "Making its address",
      customSecret: "Every agent can read it",
      conn: {
        off: "Off. Agents cannot call it",
        needsKey: "Needs its key",
        failed: "Key failed its test",
        passed: "Connected, test passed",
        ready: "Connected"
      }
    },
    slack: {
      needsEvents: "Needs events: {{events}}",
      checkAgain: "Check again",
      workspace: "{{team}} workspace"
    },
    who: {
      webhookLead: "Who takes a call to this webhook. A webhook with no agent of its own goes to the default below. If that agent is stopped, {{godName}} answers.",
      thisWebhook: "This webhook",
      defaultShared: "Shared by every webhook that names no agent."
    },
    key: {
      value: "Key",
      replace: "New value",
      stored: "Saved. Type a new one to replace it"
    },
    conn: {
      removeOnSave: "This connection is removed when you press Save."
    },
    activity: {
      reading: "Reading",
      empty: "Nothing yet",
      emptyLine: "What comes in and goes out through this integration shows here, newest first.",
      unsaved: "It starts once this is saved.",
      fallback: {
        "in": "Something came in",
        out: "Something went out",
        error: "Something failed",
        info: "Something happened"
      }
    },
    addSheet: {
      customApi: "Custom API integration",
      webhook: {
        github: "Issues, pull requests and pushes",
        linear: "Issues and comments from Linear",
        telegram: "Messages to your Telegram bot",
        custom: "Any service that can call a web address"
      }
    }
  },
  accounts: {
    confirmLine: "To connect your accounts, confirm this computer.",
    tilesHead: "Not connected yet",
    viaNango: "You'll sign in through Nango, our connection partner.",
    gmailSendOnly: "This connection only sends mail. To let agents read your mail, connect Gmail in the engine itself: the Gmail connector in claude.ai for Claude Code, or the Gmail plugin in Codex.",
    tile: {
      "google-mail": "Send mail",
      "google-calendar": "Read and change calendar events",
      "google-drive": "Read and change only files your agents create",
      notion: "Read and change the pages you share",
      github: "Read and change repositories and issues",
      linear: "Read and change issues",
      jira: "Read and change issues",
      slack: "Read and send messages"
    },
    tileOther: "Read and change what you allow when you sign in",
    notCallable: "You can connect it, but agents cannot call it yet",
    everyAgent: "every agent",
    useOnMac: "Use on this Mac",
    useInCloud: "Use in Cloud Office",
    agentsMac: "Agents on this Mac",
    agentsCloud: "Agents in your Cloud Office",
    allAgents: "All agents",
    allAgentsOn: "On for every agent in this office",
    desc: "{{line}}. An agent you turn it on for acts as you there.",
    macOff: "Use on this Mac is off, so no agent here can use it.",
    cloudOff: "Use in Cloud Office is off, so no agent there can use it.",
    noOffice: "No Cloud Office uses this yet.",
    asleep: "Wake your Cloud Office to change these.",
    unreachable: "Could not reach your Cloud Office, so these cannot be changed now.",
    macAgentsHere: "These are this Mac's agents. Open this Mac's window to change them.",
    disconnectHere: "Open this Mac's window to disconnect",
    disconnectSub: "Removes it from this Mac and your Cloud Office",
    comingSoon: "Coming soon",
    notAvailable: "Not available yet",
    partSaved: "Some of these were not saved. The switches show what is saved now. Try again.",
    keysCloud: "{{inCloud}} of {{count}} of your own in your Cloud Office",
    keysMac: "{{count}} of your own on this Mac",
    more: "More",
    key: {
      inCloud: "A copy is in your Cloud Office.",
      onlyHere: "Only on this Mac.",
      reserved: "Only on this Mac. Your Cloud Office keeps this name for itself. To use the key there, add it under another name.",
      reservedSent: "A copy is in your Cloud Office, but it keeps this name for itself, so agents do not get it. Turn it off to remove that copy.",
      unreachable: "Not saved. Could not reach your Cloud Office. The key is still on this Mac.",
      refused: "Not saved. Your Cloud Office did not take the copy. Try again."
    }
  },
  officeHooks: {
    move: {
      busy: "Save or discard your other webhook changes first, then pick where this one lands.",
      toCloud: "Moves to your Cloud Office when you press Save, with a new secret. Then paste its new address and secret into the other app.",
      toHere: "Moves to this computer when you press Save, with a new secret. Then paste its new address and secret into the other app.",
      keptHere: "Your Cloud Office did not take {{name}}, so it stays on this computer.",
      keptCloud: "{{name}} could not be saved on this computer, so it stays in your Cloud Office.",
      rowCloud: "Moves to the Cloud Office on Save",
      rowHere: "Moves to this computer on Save"
    },
    notAvailable: {
      word: "Not available in this build",
      text: "This build cannot send webhook calls to a Cloud Office. Nothing was changed."
    },
    reading: "Reading your Cloud Office.",
    unreachable: {
      word: "Could not reach your Cloud Office",
      text: "This is the list it gave last. Nothing was changed.",
      said: "It said: {{error}}"
    },
    tryAgain: "Try again",
    removedOnSave: "This webhook goes when you press Save.",
    switchLabel: "{{name}} on in your Cloud Office",
    who: {
      label: "Who answers",
      orchestrator: "The office orchestrator",
      orchestratorNamed: "{{name}}, who runs your office"
    },
    address: {
      label: "Address to paste into the other app",
      info: "Your office serves this address while it runs, whether this app is open or not."
    },
    secret: {
      label: "Secret",
      once: "Copy it now, it is not shown again.",
      set: "A secret is set. Your office keeps it and never gives it back.",
      none: "No secret yet."
    },
    mode: {
      label: "What gets through",
      info: "Strict holds every message until you say yes.",
      choice: {
        strict: "Hold every message for me",
        "allow-all": "Let everything through",
        "communication-only": "Let messages through, hold work"
      }
    },
    held: {
      title: "Waiting for your OK: {{n}}",
      none: "Nothing is waiting.",
      from: "From {{name}}",
      someone: "a caller with no name",
      approve: "Approve",
      decline: "Decline",
      failed: "Could not reach your office. Nothing changed."
    },
    landsIn: {
      label: "Lands in",
      here: {
        title: "This computer",
        sub: "Calls land here while this computer is awake."
      },
      cloud: {
        title: "Cloud Office",
        sub: "Calls land in your office, whether this app is open or not.",
        none: "You have no Cloud Office yet. One takes calls while this computer sleeps.",
        notYet: "Not available yet. Telegram can only point its bot at this computer."
      },
      rent: "Rent a Cloud Office"
    },
    error: {
      officeUnreachable: "Could not reach your Cloud Office. Nothing was changed.",
      tooOld: "Your Cloud Office cannot take webhook calls yet. It takes them after its next update.",
      noSecretStore: "Your office cannot keep a secret yet, so nothing was saved.",
      badSecret: "That secret is too long for your office. Nothing was saved.",
      notSaved: "Your office did not save that. Try again."
    }
  }
};
const kanban$a = {
  count: "{{count}} tasks",
  newWorkHint: "new work? dispatch it to {{godName}} (monitor tab)",
  colTodo: "TODO",
  colDoing: "DOING",
  colBlocked: "BLOCKED",
  colDone: "DONE",
  openTaskDetails: "open task details",
  needsYouTitle: "waiting on YOUR answer — see the ASK ME tab",
  dismissTitle: "dismiss this task (removes it from the board)",
  dismissAria: "dismiss task",
  taskTitle: "TASK",
  unassigned: "unassigned",
  noDescription: "(no description on this card)",
  humanQA: "HUMAN Q&A",
  awaitingAnswer: "AWAITING YOUR ANSWER — ASK ME TAB",
  dependsOn: "DEPENDS ON",
  assign: "assign",
  priority: "Priority {{level}}/5"
};
const queueComposer$a = {
  recording: "● recording — click stop to transcribe",
  transcribing: "transcribing…",
  voice: "voice",
  busyQueued: "{{name}} is busy — {{count}} queued",
  heldFloor: "held — delivery paused floor-wide",
  heldDraft: "held — {{name}}'s terminal has unsent text on its prompt",
  heldPicker: "held — a slash-command picker is open in {{name}}'s terminal",
  heldExited: "held — {{name}}'s terminal has exited",
  heldPrompt: "held: {{name}} is asking for a permission or an answer in its terminal. Answer it there; nothing is typed into it",
  wakeUnconfirmed: "not confirmed: mail was typed to {{name}} with no sign it was taken. It is not typed again by itself",
  wakeUnconfirmedTitle: "Type that mail to {{name}} once more. Check its terminal first: it may have gone in.",
  sendingOneByOne: "sending to {{name}} one-by-one…",
  pausedTitle: 'Auto-delivery is paused for the whole floor. Resume it in the Command Center, or use "send now" on a message below.',
  dropToAttach: "DROP TO ATTACH",
  queue: "QUEUE",
  closePicker: "close picker",
  recoverPrompt: "recover prompt",
  clearAllTitle: "Clear all queued messages",
  clearAll: "clear all",
  removeAttachment: "Remove attachment",
  messagePlaceholder: "Message {{name}}",
  busyPlaceholder: "{{name}} is busy — queue a message",
  files: "files",
  folder: "folder",
  collapse: "Collapse this message",
  showFull: "Show the full message",
  seeLess: "see less",
  seeMore: "see more",
  sendNowTitle: "Deliver this message even though auto-delivery is paused. It moves to the front of the queue and types in as soon as the terminal is free.",
  sendNow: "send now",
  sendingWhenFree: "sending when free…",
  boxGoneChip: "May already be sent",
  boxGoneTitle: "{{name}} restarted before the app could tell if this went in. Check the conversation, then type it again or remove it. Nothing behind it goes until then.",
  movedChip: "Not confirmed",
  movedTitle: "Typed into {{name}}'s terminal and Enter pressed, but {{name}} took no prompt: the Enter may have answered something on its screen. It is not typed again by itself. Check the terminal, then type it again or remove it. Nothing behind it goes until then.",
  stuckChip: "Stuck in the input box",
  stuckTitle: "Typed into {{name}}'s terminal but not sent. Nothing behind it goes until this one does.",
  pressReturn: "Press Return",
  pressReturnTitle: "Press the submit key once more. The text in the box is sent as it is.",
  typeAgain: "Type again",
  typeAgainTitle: "Type the whole message again. Clear the input box first, or the two join.",
  removeFromQueue: "Remove from queue",
  ffNoKeyTitle: "Dictation needs a free Groq API key. Click to add it.",
  ffStopTranscribe: "Stop & transcribe",
  ffTitle: "Free Flow — dictate into the queue. Click, or hold Option (⌥).",
  stop: "stop",
  ffHowEnable: "How do I enable dictation?",
  ffSetupTitle: "Set up dictation",
  ffSetupIntro: "Speak instead of typing. Groq transcribes it, and their free tier covers this — no card, no cost.",
  ffCreateKey: "Create a free key at",
  ffPasteKey: "Paste it below and save",
  ffClickOrHold: "Click voice, or hold the right Option key to talk",
  ffHoldHint: "Hold it ALONE for a moment to start; release to transcribe into the composer, where you can edit before sending. Either Option key works, and Option+key combos still reach the terminal untouched."
};
const idePanel$a = {
  workspace: "{{name}}'s workspace",
  workspaceInferred: "No agent was named when the IDE opened — showing {{name}}'s workspace (the current selection)",
  assumed: "assumed",
  noAgent: "no agent",
  noWorkspace: "no workspace",
  closeIde: "Close IDE (Esc)",
  expandGit: "Expand the git panel",
  collapseGit: "Collapse the git panel — more room for the file tree",
  rail: {
    changes: "changes",
    history: "history",
    compare: "compare"
  },
  refresh: "Refresh",
  files: "files",
  rev: "REV",
  img: "IMG",
  diff: "DIFF",
  discardChanges: "Discard changes",
  tabDirtyClose: "Close. You are asked to save or discard the changes first.",
  closeTab: "Close tab",
  loadingDiff: "loading diff…",
  binaryDiff: "binary file — no text diff",
  workingTree: "working tree",
  refreshDiff: "Refresh diff",
  mdSourceOnly: "Source only",
  mdSplit: "Source + preview",
  mdPreview: "Rendered preview",
  code: "code",
  split: "split",
  preview: "preview",
  viewImage: "view image",
  copyPath: "copy path",
  saveTitle: "Save (Cmd/Ctrl+S)",
  saved: "saved",
  save: "save",
  switchWorkspace: "switch",
  switchBlocked: "Save your changes before switching workspace",
  closeBlocked: "Save your changes before closing the IDE",
  unsaved: {
    title: "Unsaved changes",
    tabBody: "Your changes to {{file}} will be lost if you close it without saving.",
    ideBody: "These files have changes you have not saved. They will be lost if you close the IDE without saving.",
    cancel: "Cancel",
    closeWithout: "Close without saving",
    saveAndClose: "Save and close",
    discardAll: "Discard all and close",
    saveAll: "Save all and close",
    saving: "Saving…",
    failed: "Could not save {{files}}. Nothing was closed."
  },
  detach: "Detach",
  detachTitle: "Open the IDE in its own window. Every file you open from the office then goes there.",
  attach: "Attach",
  attachTitle: "Put the IDE back in the office window, with your unsaved changes. Closing this window does the same.",
  openBlocked: "{{file}} is in {{name}}'s workspace. Save or discard your changes here first, then open it again.",
  detachFailed: "The IDE could not open in its own window. It stays here, with your changes.",
  attachFailed: "The office window did not take the IDE back. It stays here, with your changes. Try again.",
  here: "open",
  emptyWhy: "The IDE opens on an agent's working directory, and no agent in this window has one yet.",
  emptyStep1: "Add an agent from the sidebar.",
  emptyStep2: "Give it a working directory while you add it.",
  emptyStep3: "Open the IDE again from that agent.",
  nothingOpen: "nothing open",
  nothingOpenHow: "Pick a file from the tree, find one by name, or open a changed file to read its diff."
};
const gitPanes$a = {
  jumpConfirm: 'Jump the repo to {{sha}} ("{{subject}}")?\n\nThis detaches HEAD. Blocked automatically if the tree is dirty or an agent is mid-run.',
  nowAt: "now at {{sha}} (detached HEAD)",
  loadingHistory: "loading history…",
  loadOlder: "load older…",
  checkoutTitle: "Check out this commit (detached HEAD)",
  jumpHere: "jump here",
  loadingFiles: "loading files…",
  noFileChanges: "no file changes (merge?)",
  comparing: "comparing…",
  switchConfirm: "Switch this repo to '{{head}}'?\n\nBlocked automatically if the tree is dirty or an agent is mid-run.",
  switchedTo: "switched to {{head}}",
  baseTitle: "Base — the branch you're comparing against",
  swapTitle: "Swap base ↔ compare",
  compareTitle: "Compare — the branch whose changes you're viewing",
  aheadBehind: "'{{head}}' is {{ahead}} ahead and {{behind}} behind '{{base}}'",
  modeThreeTitle: "Showing what the compare branch ADDS since the common ancestor (PR-style). Click for the literal two-dot difference.",
  modeTwoTitle: "Showing the literal difference between the two branch states. Click for PR-style (what compare adds).",
  sinceCommonAncestor: "since common ancestor",
  literalDifference: "literal difference",
  switchToTitle: "Check out '{{head}}'",
  switchTo: "switch to {{branch}}",
  noDifferences: "no differences"
};
const imagePreview$a = {
  fitTitle: "Scale the image down to fit the pane",
  oneToOneTitle: "Show every pixel at 1:1 (scroll to pan)",
  fit: "fit",
  viewSourceTitle: "Open the SVG markup in the editor",
  viewSource: "view source",
  loading: "loading image…",
  decodeFailed: "could not decode this image — the file may be corrupt or misnamed"
};
const team$a = {
  approval: {
    wantsToSend: "{{godName}} from {{machine}} wants to send work to your hive",
    allowOnce: "Allow once",
    notNow: "Not now",
    decline: "Decline",
    alwaysAllow: "Always allow from {{name}}",
    more: "More",
    waiting: "{{count}} waiting",
    allowAll: "Allow all",
    declineAll: "Decline all",
    empty: "Nothing is waiting on you.",
    expired: "Expired unanswered",
    expiredAt: "expired {{at}}",
    badgeMessage: "Message",
    badgeWork: "Work request",
    from: "{{name}} on {{machine}}",
    allow: "Allow",
    dismiss: "Dismiss"
  },
  connection: {
    connected: "Connected",
    connecting: "Connecting",
    reconnecting: "Reconnecting",
    reconnectingAttempt: "Reconnecting, attempt {{count}}",
    offline: "Offline",
    networkBlocked: "Blocked by your network",
    hint: "Your connection to the rest of the team",
    networkBlockedHint: "A firewall on this network is blocking your team connection. Messages will wait and send once it clears.",
    stopped: {
      suspended: "Paused",
      removed: "Removed",
      entitlement: "Billing not active",
      unknown: "Stopped",
      moved: "Moved to another machine",
      elsewhere: "On another machine"
    }
  },
  detail: {
    theyAllow: "What they allow",
    youAllow: "What you allow them",
    theyAllowBlurb: {
      blocked: "{{name}} approves everything by hand, so anything you send waits for them.",
      agentsOnly: "You can talk to {{name}}'s {{godName}}, but work you send waits for their approval.",
      open: "Work you send reaches {{name}}'s agents without waiting."
    },
    theirsToChange: "Only {{name}} can change this, from their own machine. You cannot, and neither can an admin.",
    messageTheirMichael: "Send a message to their {{godName}}",
    blockedReason: "{{name}} is not accepting anything right now.",
    whatCrosses: "What can cross"
  },
  empty: {
    title: "You're the only one here yet",
    staleTitle: "Cannot see your team right now",
    staleBody: "You are not connected. Your team shows here again when the connection is back.",
    body: "Ask your admin for an invite code and hand it to whoever should join."
  },
  level: {
    blocked: {
      label: "Blocked",
      blurb: "Ask me before anything reaches the hive.",
      consequence: "Nothing reaches your agents until you approve it."
    },
    agentsOnly: {
      label: "Agents only",
      blurb: "Chatter flows, directives need my approval.",
      consequence: "Your teammates can talk to your {{godName}}, but not hand them work."
    },
    open: {
      label: "Open",
      blurb: "Messages, directives and communication all flow.",
      consequence: "Your teammates can send work straight to your agents."
    }
  },
  network: {
    title: "Network",
    blurb: "What your teammates are allowed to reach on this machine. Enforced here, not by your admin.",
    overrides: "People who differ from this",
    reset: "reset",
    overridesHint: "Everyone else follows the setting above. The {{org}} default is only a starting point.",
    statusNarrows: "Your status is applied on top of this. It can only close a direction, never open one.",
    followOrg: "Follow the team setting again"
  },
  revoked: {
    reconnect: "Reconnect",
    continueSolo: "Continue without the team",
    enterCode: "Enter a new code",
    signOut: "Sign out",
    signOutConfirm: "Press again to sign out",
    signOutHint: "This machine signs out of your account, license and team code, then opens the sign in so you can use a different one. Your work, agents and settings stay.",
    suspended: {
      pill: "Paused",
      title: "Your access to {{org}} is paused",
      body: "An admin paused your connection. Your seat is still yours and everything on this machine is untouched.",
      note: "Once an admin lifts it from the console, press Reconnect."
    },
    removed: {
      pill: "Removed",
      title: "You are no longer in {{org}}",
      body: "Your seat was released, so this machine is no longer part of the team. Your local work, agents and settings are untouched."
    },
    entitlement: {
      pill: "Billing not active",
      title: "{{org}}'s billing is not active",
      body: "Your organisation's billing is not active, so the network is off for everyone in it. Nothing on this machine changed and nothing of yours was lost.",
      note: "Ask your admin to add a card in the console."
    },
    moved: {
      pill: "Moved",
      title: "Your seat in {{org}} moved to another machine",
      body: "The code for your seat was used on another machine, so the seat is there now and this machine left the team. Your local work, agents and settings are untouched.",
      note: "To bring it back here, get a new code on your team page and enter it."
    },
    unknown: {
      pill: "Stopped",
      title: "This machine is no longer connected to {{org}}",
      body: "Your team stopped letting this machine in. Usually that means your seat moved to another computer, or an admin paused or removed it. Your work, agents and settings here are safe.",
      note: "Press Reconnect to check again. If it still stops, ask your team admin, or sign out to use another account or code."
    },
    lease: {
      pill: "Reconnect",
      title: "Reconnect to continue",
      body: "This machine has not been able to reach {{org}} since {{since}}. Reconnect so we can check you are still on the team."
    }
  },
  degraded: {
    banner: "Could not reach your team since {{since}}"
  },
  seats: "{{used}} of {{total}} seats used",
  staleBar: "Reconnecting. Who is online may be out of date.",
  staleBarSince: "Reconnecting. Last synced {{time}}. Who is online is unknown until the connection is back.",
  staleBlocked: "This network blocks the live connection to your team. Messages still go through; who is online is unknown. Try another network.",
  staleBlockedSince: "This network blocks the live connection to your team. Last synced {{time}}. Messages still go through; who is online is unknown. Try another network.",
  thread: {
    between: "Your {{godName}} and {{name}}'s {{theirGodName}}",
    encrypted: "End to end encrypted",
    pickedUp: "picked up by",
    sending: "Sending",
    queued: "Sent, waiting for their machine",
    failed: "Not delivered. Try again.",
    held: "Waiting for approval",
    offlineQueue: "{{name}} is offline. This will deliver when they're back.",
    composerPlaceholder: "Message {{name}}'s {{theirGodName}}",
    send: "Send",
    pickSomeone: "Pick someone from the team to open a thread",
    subject: "Subject",
    subjectPlaceholder: "Say what this is about",
    body: "Message",
    act: "Kind",
    acts: {
      ask: "Ask",
      answer: "Answer",
      inform: "Inform",
      handoff: "Handoff"
    },
    expectsReply: "Expects a reply",
    turnsLeft: "{{count}} turns left",
    turnsTitle: "Turns left in this thread, both sides counted.",
    rules: "Rules",
    rulesHide: "Hide rules",
    rulesLead: "What your agents are told about messaging this person.",
    attach: "Attach a file",
    attachHide: "Hide file sharing",
    attachHint: "The link goes into your message. It stops working one hour after you publish it.",
    noRelay: "Sending is not wired up in this view. Open the Team window to message {{name}}.",
    sendHint: "Send. Press Cmd Enter or Ctrl Enter.",
    startNew: "Start a new thread",
    theirOrchestrator: "orchestrator"
  },
  upgrade: {
    title: "Start a team",
    body: "Teams connects your {{godName}} to a teammate's {{godName}}, so your agents can pass work across. Everything else stays on your own machine.",
    setUp: "Set up a team",
    join: "Join an existing team",
    opensBrowser: "Setting a team up opens {{console}} in your browser."
  },
  you: "You",
  youBadge: "you",
  yourLevel: "Your network level",
  org: {
    title: "This org",
    back: "Back to Team",
    nameTitle: "Name",
    nameProvenance: "What the org calls itself.",
    unavailable: "Your team's rules and status are not available here yet. The name comes from when you joined.",
    policyTitle: "Policy in effect",
    defaultPermission: "Default for new teammates: {{level}}.",
    stateTitle: "State",
    entitlement: {
      trialing: "Trial, ends {{when}}.",
      healthy: "Active.",
      "payment-failed": "Payment failed. The network stays on until {{when}}.",
      cancelled: "Plan ended. The network is off for everyone in it.",
      "awaiting-card": "No card on file yet. Invites and seats open the moment one is added."
    },
    youTitle: "You",
    admin: "Admin",
    membership: {
      active: "Your seat is active.",
      suspended: "Your seat is paused by an admin.",
      removed: "Your seat was released."
    },
    asOf: "As of {{when}}",
    devicesTitle: "Your machines",
    devicesNone: "No machine is listed for you yet.",
    thisMachine: "this machine",
    devicesHint: "A second laptop signs in with the same account and enrols with no code. If one is lost, your admin revokes that machine from the console and it stops on its own; the others keep working."
  },
  presence: {
    online: "Online",
    offline: "Offline",
    unknown: "Unknown"
  },
  bossOf: "{{name}}'s orchestrator",
  agentsSeen: "Agents: {{names}}",
  fileShare: {
    title: "Share a file",
    choose: "Choose a file",
    choosing: "Opening the file picker",
    publishing: "Publishing",
    confirmTitle: "Publish this file to the internet?",
    confirmBody: "Anyone who has the link and its password can download {{name}} ({{size}}) once, within 24 hours. After that one download, after 24 hours, or when you quit the app, the link stops working. The file stays on your machine.",
    confirmAction: "Publish for one download",
    warning: "Anyone with the link and its password can download the file once.",
    copy: "Copy link and password",
    copied: "Link and password copied",
    password: "Password: {{password}}",
    revoke: "Revoke now",
    revoked: "Link revoked",
    empty: "Nothing is shared right now.",
    active: "Shared files",
    left: {
      hours: "{{count}} hours left",
      hour: "1 hour left",
      minutes: "{{count}} minutes left",
      minute: "1 minute left",
      seconds: "{{count}} seconds left",
      second: "1 second left",
      expired: "Expired"
    },
    error: {
      notAbsolute: "That was not a full file path. Pick the file again.",
      notAFile: "That is not a file or a folder. Pick a single file.",
      unreadable: "That file could not be read. Check that it still exists.",
      tooBig: "That file is over 100 MB. Share a smaller file.",
      tooManyEntries: "That folder holds more than 5000 files and folders. Share a smaller folder.",
      tooMany: "You already have 20 files shared. Revoke one first.",
      noServer: "The local share server could not start. Try again.",
      noTunnel: "The public link did not come up. Check your network, then try again."
    }
  },
  preset: {
    off: {
      label: "Off",
      blurb: "Nothing crosses in either direction.",
      consequence: "They cannot reach your agents, and yours cannot reach them.",
      theirs: "{{name}} is not accepting anything right now, so nothing you send will land."
    },
    listen: {
      label: "Receive only",
      blurb: "Their messages reach me. Mine do not go back.",
      consequence: "You read what they send. Your agents cannot write to them.",
      theirs: "{{name}} reads what you send and does not write back, so do not wait for an answer."
    },
    converse: {
      label: "Receive and send",
      blurb: "Messages both ways. No work.",
      consequence: "Your agents can talk to theirs, and work they send waits for you.",
      theirs: "You can talk to {{name}}'s {{godName}}, and work you send waits for their approval."
    },
    open: {
      label: "Open",
      blurb: "Messages both ways, and they may hand you work.",
      consequence: "Work they send runs on your agents without waiting for you.",
      theirs: "Work you send reaches {{name}}'s agents without waiting for them."
    },
    custom: {
      label: "Custom",
      blurb: "A combination the four settings above do not cover.",
      theirs: "{{name}} has set a combination of their own, so read the two lines above for what can cross."
    }
  },
  axis: {
    receive: {
      label: "Receive",
      blurb: "Their messages reach your {{godName}}."
    },
    send: {
      label: "Send",
      blurb: "Your agents may write to them."
    },
    commands: {
      label: "Take work",
      blurb: "A message from them may become work on this machine. Needs Receive."
    }
  },
  policy: {
    presets: "What is allowed",
    axesTitle: "Or set each one",
    axesBlurb: "For a combination the four above do not cover.",
    followDefault: "Follow my default instead",
    silent: "Nothing crosses in either direction while this is off.",
    closedByStatus: "Your status is closing this right now."
  },
  dir: {
    youCan: "You can send to {{name}}",
    youCannot: "You cannot send to {{name}}",
    theyCan: "{{name}} can send to you",
    theyCannot: "{{name}} cannot send to you",
    commandsOn: "{{name}} can hand work to your agents",
    commandsOff: "{{name}} cannot hand work to your agents",
    youClosed: "you closed this",
    theyClosed: "{{name}} closed this",
    statusClosed: "your status is closing this"
  },
  lane: {
    youClosedOut: "You cannot write to them. Your side is closed.",
    theyClosedOut: "You cannot write to them. Their side is closed.",
    youClosedIn: "They cannot reach you. Your side is closed.",
    theyClosedIn: "They cannot reach you. Their side is closed."
  },
  pick: {
    off: {
      word: "Off",
      line: "Nothing in, nothing out."
    },
    listen: {
      word: "Listen",
      line: "Their messages reach you. Your agents never write to them."
    },
    converse: {
      word: "Converse",
      line: "Messages flow both ways. Nothing they send can start work on your machine."
    },
    open: {
      word: "Open",
      line: "Both ways, and what they send may become tasks for your agents."
    },
    custom: {
      word: "Custom",
      line: "Your own mix of the three switches."
    },
    follow: {
      word: "Follow my status",
      line: "No setting of their own. Your status decides what crosses."
    }
  }
};
const firstRun$a = {
  subtitle: "Set it up for yourself, or join your team.",
  join: {
    title: "I have an invite code",
    sub: "Join your team's workspace."
  },
  code: {
    title: "Join your team",
    group: "Code group {{n}}",
    noCode: "I don't have a code",
    checking: "Checking",
    retry: "Try again",
    error: {
      invalid: "That code isn't valid. Check it with whoever invited you.",
      used: "This code has already been used.",
      expired: "This code has expired. Ask your admin for a new one.",
      certificate: "Munder Difflin could not verify the secure connection to our server. Check this computer's date and time. If they are right, ask whoever runs your network or security software to allow {{host}}, then try again.",
      offline: "No internet. Check your connection and try again.",
      refused: "Your team's server refused this code. Ask whoever invited you.",
      signin: "The sign-in did not complete. Open the browser again, or paste the code it showed you."
    },
    secondMachine: "I already have a seat; this is a new machine",
    teamPageOpened: "Your team page is open in your browser. Get a code for this machine there, then type it above. Your seat moves to this machine, and the machine it is on now leaves the team."
  },
  signin: {
    title: "Sign in to join",
    body: "Your browser has opened so you can sign in. Come back here when it is done.",
    pasteLabel: "If nothing happens, paste the code your browser shows",
    pastePlaceholder: "Paste the code here",
    pasteButton: "Use this code",
    openAgain: "Open the browser again",
    back: "Back",
    accountNote: "Joining creates an account for you with your team's sign-in provider. Your private key still never leaves this machine."
  },
  identity: {
    title: "Setting up your identity",
    yourTeam: "your team",
    keys: "Creating your keys on this machine",
    registering: "Registering with {{org}}",
    checking: "Checking who's on your team",
    failed: "Could not reach {{org}}. Your keys are safe on this machine.",
    privateKeyNote: "Your private key never leaves this machine. Not even we can read your messages.",
    keyringUnavailable: "Your system keyring is unavailable, so we will not create a key we cannot protect. Team messaging is paused until it is restored. Nothing on this machine is lost, and if the keyring cannot be recovered you can join again as a new machine.",
    keyringNotEncrypting: "The only keyring on this machine stores secrets with a shared key, which is not encryption, so we will not put your private key there. Team messaging is paused until a real keyring is available. If it cannot be, you can join again as a new machine."
  },
  joined: {
    title: "You're in.",
    sub: "You are now part of {{org}}.",
    yourLevel: "Your permission level",
    open: "Open Munder Difflin"
  },
  free: {
    title: "Use it free",
    sub: "Classic, for one person, on this machine."
  },
  freeSignin: {
    title: "Sign in to continue",
    body: "Your browser has opened so you can sign in or create your account. Come back here when it is done.",
    accountNote: "This install runs under your harnessMD account. Your work itself never leaves this machine."
  },
  individuals: {
    title: "For individuals",
    sub: "Set up your own workspace on this machine."
  },
  teams: {
    title: "For teams",
    sub: "Join your team's workspace with an invite code."
  }
};
const mode$a = {
  classic: "Classic",
  label: "Mode",
  pro: "PRO",
  switchTo: "Switch to {{mode}}",
  getPro: "GET PRO",
  getProHint: "Open Pro plans."
};
const pro$a = {
  agentSleep: {
    waking: "Waking up",
    wakingDetail: "Resuming this agent’s session. Your message stays queued until it is ready.",
    detail: "This agent is resting to save resources. Send a message to wake it and continue the same conversation.",
    wake: "Wake",
    wakeTitle: "Wake {{name}}",
    wakeFailed: "Could not wake {{name}}."
  },
  place: {
    local: "Local",
    localTitle: "This computer",
    asleepNone: "{{office}} is asleep: its cards show here when it wakes.",
    asleepAt: "{{office}} is asleep: its cards were last read {{when}}.",
    failedNone: "{{office}} did not answer: its cards are not shown.",
    failedAt: "{{office}} did not answer: its cards were last read {{when}}.",
    reading: "Reading the cards of {{office}}…"
  },
  checkoutReturn: {
    title: "PRO did not turn on here",
    inactive: "Your account has no finished payment yet. If you just paid, wait a minute, then choose Sign in again.",
    expired: "This app stopped waiting for your payment after 30 minutes. If you paid, choose Sign in again to turn PRO on.",
    failed: "This app could not turn PRO on just now. If you paid, nothing is lost. Choose Sign in again to finish."
  },
  codeTheme: {
    paused: "This theme was using too much of your computer, so it is paused.",
    resume: "Resume",
    runsCode: "Runs its own code",
    fromFile: "From a file, by {{name}}",
    fromFileNoName: "From a file",
    "export": "Export as a file",
    first: {
      title: "Run {{name}}?",
      titleNoName: "Run this theme?",
      body: "This theme runs its own code, in a box with no internet or files. It can see your agents' names, status, tasks and open questions, and can ask the app to open them. Run it?",
      run: "Run",
      notNow: "Not now"
    },
    ask: {
      answerTitle: "Send this answer to {{name}}?",
      answerTitleNoName: "Send this answer to the agent?",
      declineTitle: "Decline {{name}}'s question?",
      declineTitleNoName: "Decline this question?",
      fromTheme: "Your theme asked to send this. Nothing goes until you say so.",
      question: "Question",
      answer: "Answer",
      reason: "Reason, sent to the agent",
      send: "Send",
      decline: "Decline",
      cancel: "Cancel"
    },
    imp: {
      title: "{{name}} is in your themes",
      files: "Files: {{n}}, all inside its own folder.",
      body: "It runs its own code, so the app asks you before it first runs.",
      use: "Use it"
    },
    exp: {
      note: "Send the file however you like. Nothing is uploaded. Whoever imports it is asked before it first runs."
    },
    del: {
      body: "This removes the theme and its files from this computer. Your agents and their work are not touched. If it is in use, Munder Difflin takes its place."
    },
    ref: {
      outTitle: "Not exported",
      outNothing: "No file was saved.",
      "not-zip": "This file is not a zip.",
      broken: "This file is damaged, or its theme.json cannot be read.",
      big: "This theme is too large. A theme is at most 20 MB.",
      many: "This theme has more than 500 files.",
      bomb: "This zip unpacks to far more than its own size, so it is not opened.",
      path: "A file in this theme points outside its own folder.",
      hidden: "This theme has a hidden file.",
      link: "This theme has a link to another file. A theme holds its own files only.",
      type: "This theme has a file type themes cannot use.",
      "no-index": "This theme has no index.html at the top.",
      "no-manifest": "This theme has no theme.json, or it cannot be read.",
      "not-code": "This zip is not a code theme.",
      licensed: "This theme holds art from the app. The app's art is licensed and never goes into a theme file.",
      missing: "This theme's files are not on this computer.",
      "built-in": "Munder Difflin and Star Hike come with the app and cannot be exported."
    },
    ended: {
      notNow: "This theme is off. Pick it again under Simulation to be asked again.",
      hung: "This theme stopped answering, so it was stopped. Munder Difflin is back until you pick the theme again.",
      crashed: "This theme crashed. Munder Difflin is back until you pick the theme again.",
      memory: "This theme used too much memory, so it was stopped. Munder Difflin is back until you pick the theme again.",
      cpu: "This theme was paused three times for using too much of your computer, so it was stopped. Munder Difflin is back until you pick the theme again.",
      load: "This theme could not be loaded. Munder Difflin is back until you pick the theme again.",
      missing: "This theme's files are not on this computer. Munder Difflin is back.",
      refused: "This theme could not be started. Munder Difflin is back until you pick the theme again."
    }
  },
  workbench: {
    title: "Make a new office",
    openLead: "An agent makes a whole new office with you, on a screen of its own. Your office does not change until you save.",
    home: "Home",
    empty: "Your office shows here as it is made",
    placeFirst: 'Say what to make, like "an office on a pirate ship, with a newsroom"',
    placeNext: "Say what to change",
    send: "Send",
    stop: "Stop",
    conversation: "Conversation",
    allTitle: "Whole conversation",
    earlier_one: "{{count}} earlier message",
    earlier_other: "{{count}} earlier messages",
    earlierHide: "Hide earlier messages",
    more: "more",
    less: "less",
    stillMaking: "An office is still being made. Stop it to start another one.",
    close: "Close",
    who: "Who builds it",
    recommended: "Recommended",
    otherEffort: "Other effort",
    effort: {
      low: "Low",
      medium: "Medium",
      high: "High",
      xhigh: "Extra high",
      max: "Max"
    },
    status: {
      working: "Working",
      more: "Ready for more",
      save: "Ready to save",
      stopped: "Stopped",
      ended: "Ended"
    },
    tokens: "<b>{{n}}</b> tokens so far",
    cacheRead: "Also {{n}} read from cache, not counted",
    warn: "This can use a lot of tokens. Stop keeps what is made.",
    original: "Made new, in the spirit of your idea. It does not copy any show's logo, art, characters' looks or lines.",
    fault: "{{part}} did not pass the check.",
    save: "Save",
    saveUse: "Save and use",
    share: "Share as zip",
    saved: "Saved to your themes",
    savedUsed: "Saved, and your office uses it now",
    notSaved: "Not saved: {{error}}",
    zipSaved: "Saved {{file}}",
    missing: "Not ready to save. Still to come: {{parts}}",
    listJoin: ", ",
    attach: {
      add: "Add pictures",
      hint: "Add pictures for the agent: png, jpg, webp, gif or svg, up to {{mb}} MB each",
      remove: "Remove {{name}}",
      "with": "Attached: {{names}}",
      type: "{{name}} was not added: the workbench takes png, jpg, webp, gif or svg pictures",
      size: "{{name}} was not added: a picture is at most {{mb}} MB",
      count: "{{name}} was not added: at most {{n}} pictures go with one message"
    },
    part: {
      floorPlan: "Room plan",
      tilesProps: "Tiles and props",
      seats: "Seats",
      cast: "Cast",
      activities: "Activities",
      lines: "Lines",
      dataShown: "Data shown",
      look: "Look",
      none: "A part"
    },
    notSent: "Not sent: {{error}}",
    kind: {
      label: "What to make",
      code: "Code theme",
      own: "Office parts",
      codeHint: "A web page your agent writes, run in a locked box",
      ownHint: "A theme of room plan, tiles and seats on Munder Difflin or Star Hike"
    },
    lineSample: "Sample data",
    lineReal: "My office",
    lineSampleHint: "The preview shows made up agents and tasks. Switch to see your own office.",
    lineRealHint: "The preview shows your own agents and tasks. Switch back to sample data.",
    nameLabel: "Name this theme",
    codeEnded: {
      hung: "The preview stopped answering, so it was stopped. It runs again when the agent changes a file.",
      crashed: "The preview crashed. It runs again when the agent changes a file.",
      memory: "The preview used too much memory, so it was stopped. It runs again when the agent changes a file.",
      cpu: "The preview used too much of your computer, so it was stopped. It runs again when the agent changes a file.",
      load: "The preview could not load index.html. It runs again when the agent changes a file.",
      other: "The preview could not start. It runs again when the agent changes a file."
    }
  },
  restore: {
    line: "Not started: {{names}}",
    button: "Restore team"
  },
  home: {
    view: {
      title: "Home view",
      lead: "Show the board instead of the office: tokens, asks, active agents and tasks.",
      showTokens: "Show Tokens on top",
      showFloor: "Show the office"
    },
    tk: {
      tokens: "Tokens",
      fastest: "Fastest first. Each cell is one minute.",
      today: "tokens today",
      todayShort: "today",
      h5: "5 hours",
      week: "This week",
      quiet: "Quiet now:",
      burning: "Burning now",
      aMin: "a min",
      rowTip: "{{name}}: {{rate}} tokens a minute now, {{today}} today",
      noneBurning: "No agent is using tokens right now.",
      plan5h: "Nearest plan limit: {{engine}}, 5 hour",
      planWeek: "Nearest plan limit: {{engine}}, weekly",
      notRead: "Not read yet.",
      active: "Active now",
      live: "Live",
      noneWorking: "No agent is working right now.",
      notWorking: "Not working:",
      needsYou_one: "needs you",
      needsYou_other: "need you",
      waiting_one: "waiting",
      waiting_other: "waiting",
      idle_one: "idle",
      idle_other: "idle",
      top: "Tasks",
      allTasks: "All tasks",
      noTasks: "No task is being worked on.",
      asks: "Ask me",
      noAsks: "Nothing is waiting on you.",
      answerTo: "Your answer to {{name}}",
      decline: "Decline",
      answer: "Answer",
      win: {
        today: "Today",
        "24h": "24h",
        "48h": "48h",
        "7d": "7d",
        all: "All"
      },
      topSub: "Doing, last touched first",
      topSubBlocked: "Doing and Blocked, last touched first",
      newestFirst: "Newest first",
      showFrom: "Show from",
      nowLabel: "Now",
      stripLabel: "{{name}}, work tokens in each of the last 14 minutes, oldest first: {{counts}}",
      cellTip_one: "{{from}} to {{to}}: {{n}} token",
      cellTip_other: "{{from}} to {{to}}: {{n}} tokens",
      noReading: "{{from}} to {{to}}: no reading",
      resetsMin_one: "resets in {{count}} min",
      resetsMin_other: "resets in {{count}} min",
      resetsHours: "resets in {{h}} h {{m}} min",
      comma: ", ",
      age: {
        now: "just now",
        min_one: "{{count}} min ago",
        min_other: "{{count}} min ago",
        hour_one: "{{count}} h ago",
        hour_other: "{{count}} h ago",
        day_one: "{{count}} day ago",
        day_other: "{{count}} days ago"
      },
      sumWorking_one: "{{count}} working",
      sumWorking_other: "{{count}} working",
      sumWaiting_one: "{{count}} waiting on you",
      sumWaiting_other: "{{count}} waiting on you",
      sumTokens: "{{tokens}} tokens today",
      whichOffice: "Which office",
      allOffices: "All offices",
      temp: "Temp",
      theAgent: "The agent",
      gone: "Gone",
      goneWords: "This question changed or closed. Nothing was sent.",
      answered: "Answered",
      answeredWords: "{{name}} has your answer.",
      declined: "Declined",
      declinedWords: "{{name}} is told, with your reason: “{{reason}}”",
      notSent: "Not sent. Try again.",
      declineNeedsReason: "Write a reason in the box to decline.",
      noTasksHere_one: "Nothing touched in this window. {{count}} under All time.",
      noTasksHere_other: "Nothing touched in this window. {{count}} under All time.",
      noAsksHere_one: "Nothing in this window. {{count}} older ask is under All time.",
      noAsksHere_other: "Nothing in this window. {{count}} older asks are under All time.",
      axisFrom: "14 min ago",
      axisNow: "now",
      sent: "Sent",
      stillHeld: "Still held",
      sendAnyway: "Send anyway",
      addKey: "Add key",
      boxWords_one: "{{count}} message waits for {{name}}. It is typed when {{name}} is free.",
      boxWords_other: "{{count}} messages wait for {{name}}. They are typed when {{name}} is free.",
      keyWords: "{{label}} needs a key.",
      aConnection: "A connection"
    },
    status: {
      asleep: "Asleep",
      waking: "Waking",
      unreachable: "Not reachable"
    },
    chip: {
      orchestrator: "Orchestrator"
    },
    floor: {
      settings: "Simulation",
      emptyTitle: "No agents yet",
      emptyBody: "Add your orchestrator and they walk in here.",
      joining: "Your coworkers are joining soon",
      addAgent: "Add agent",
      noDrawTitle: "The office could not be drawn on this computer",
      noDrawBody: "Your agents are still working. Here is what they are doing.",
      fallback: "{{name}} could not be drawn, so Munder Difflin is showing.",
      fallbackNoName: "Your theme could not be drawn, so Munder Difflin is showing.",
      yourTheme: "Your theme",
      fallbackOpen: "Open theme settings",
      tagHint: "Click to message",
      open: "Open"
    },
    to: {
      label: "To",
      search: "Search agents",
      orchestrators: "Orchestrators",
      agents: "Agents",
      thisOffice: "This office",
      cloudOffice: "Cloud Office",
      none: "No agent has that name.",
      hintOrch: "{{name}} hands the work to the right agent.",
      hintAgent: "Goes straight to {{name}}. {{orch}} is not told.",
      hintCloud: "Goes to your Cloud Office. Nothing changes in this office.",
      back: "Back to {{name}}"
    },
    cloud: {
      asleep: "Your Cloud Office is asleep. Wake it to send this.",
      wake: "Wake",
      waking: "Waking your Cloud Office. You can keep typing."
    },
    input: {
      placeholder: "Message {{name}}. Enter sends, Shift Enter for a new line.",
      steerPlaceholder: "Steer {{name}}. Lands on the next turn.",
      hideChat: "Hide chat",
      showChat: "Show chat",
      showChatUnread: "Show chat, new reply",
      attach: "Attach files",
      dictate: "Dictate",
      recording: "Recording. Let go of Option to stop.",
      transcribing: "Transcribing",
      removeFile: "Remove attachment",
      deliversIdle: "delivers when idle",
      lands: "lands on the next turn",
      send: "Send",
      steer: "Steer",
      modeLabel: "How the message reaches the agent"
    },
    rcpt: {
      queued: "Queued for {{name}}",
      behind: "Waits until {{name}} takes your earlier message",
      draft: "Waits until you send or clear your text in {{name}}'s terminal",
      question: "Waits until you answer {{name}}'s question",
      asleep: "Waits until your Cloud Office wakes",
      sendNow: "Send now",
      remove: "Remove",
      sent: "Waiting for {{name}} to receive it",
      failed: "Not delivered to {{name}}",
      has: "Received by {{name}}",
      working: "{{name}} is working on it",
      done: "{{name}} finished working on it",
      replied: "{{name}} replied",
      steered: "Steered {{name}}",
      cloud: "Sent to {{name}} in your Cloud Office",
      open: "Open {{name}}",
      dismiss: "Dismiss"
    },
    picker: {
      appearance: "Appearance",
      moreThemes: "More simulations",
      edit: "Edit",
      editName: "Edit {{name}}",
      create: "Create your own",
      createLead: "Say what you want; an agent builds it",
      back: "Back to the office being made",
      backLead: "Its conversation and preview are as you left them",
      like: "Like {{name}}, but "
    },
    theme: {
      title: "Simulation",
      forOffice: "Simulations do not consume tokens.",
      close: "Close",
      choose: "Choose a theme",
      inUse: "In use",
      showing: "Showing",
      damaged: "Could not be drawn",
      by: "Made by {{name}}",
      imported: "Imported",
      office: "The original office",
      starhike: "The starship bridge",
      minimal: "Tokens, asks and tasks on one board",
      keeps: "Every agent stays. Names, memory and work are the same. Only the look changed.",
      more: "More for {{name}}",
      rename: "Rename",
      "delete": "Delete",
      credits: "Artwork credits",
      creditsLine: "Artwork credits: Munder Difflin art by <office>{{office}}</office>. Star Hike art by <star>{{star}}</star>.",
      officeName: "Munder Difflin",
      starhikeName: "Star Hike",
      minimalName: "Minimal"
    },
    ask: {
      title: "Ask an agent to customise it",
      lead: "They work on a copy. Your office does not change until you save.",
      who: "Agent",
      placeholder: "Say what you want. For example: a night shift, dark blue walls, warm lamps.",
      btn: "Ask {{name}}",
      working: "{{name}} is working on a copy of {{theme}}.",
      stop: "Stop",
      ready: "{{name}} has a draft: {{theme}}.",
      preview: "Preview in the office",
      noChange: "{{name}} has not changed the theme yet. If they asked you something, answer in the Inbox.",
      failed: "{{name}}'s draft did not pass the checks. Your office has not changed.",
      again: "Ask again"
    },
    chipw: {
      waiting: "Waiting",
      working: "Working",
      ready: "Ready",
      failed: "Did not pass"
    },
    share: {
      title: "Share and import",
      btn: "Share as zip",
      "import": "Import a zip",
      note: "A theme holds the look only. Never your agents, memory, messages, sessions, keys or project files.",
      builtin: "{{theme}} comes with the app, so everyone has it. Customise it and save it, then you can share yours.",
      dlgTitle: "Share {{theme}}",
      inHead: "In the zip",
      "in": "Its layout, its colours, and images made for this theme",
      outHead: "Not in the zip",
      out: "Agents, memory, messages, sessions, keys, names of real people and project files",
      art: "{{base}}'s art stays out too. Whoever imports this uses the copy in their own app.",
      artOwn: "Its art is its own, made for this office. None of the app's art goes in.",
      save: "Save zip",
      saved: "Saved {{file}}",
      showFile: "Show file"
    },
    btn: {
      cancel: "Cancel"
    },
    prev: {
      chip: "Preview",
      draft: "{{name}}. Nothing is saved yet.",
      changes: "Ask for changes",
      discard: "Discard",
      save: "Save theme",
      use: "Use this theme"
    },
    save: {
      title: "Save this theme",
      name: "Name",
      btn: "Save and use",
      line: "It joins your themes on this computer. Your agents stay as they are.",
      done: "{{name}}: saved"
    },
    del: {
      title: "Delete {{name}}?",
      body: "This removes the theme from this computer. Your agents and their work are not touched. If it is in use, {{base}} takes its place."
    },
    imp: {
      title: "Import {{theme}}",
      ok1: "Data only. No scripts and no web pages.",
      ok2: "Files: {{n}}, all images and data, all inside its own folder.",
      ok3: "Size: {{size}}, under the limit.",
      ok4: "Holds a look only. No agents, memory, messages or keys.",
      base: "Uses {{base}} from your app.",
      says: "Its file says it was made by {{who}}. The app cannot confirm that.",
      own: "Its own office: its own room plan and its own art. Nothing of the app's art is in it.",
      credit: "Original work inspired by {{idea}}. Not made with or endorsed by its owners.",
      preview: "Preview in the office"
    },
    ref: {
      title: "Not imported",
      chip: "Refused",
      nothing: "Nothing was added to your office.",
      script: "{{file}} has a script or a web page in it. Themes hold data only.",
      big: "{{file}} is too large for a theme.",
      many: "{{file}} has too many files for a theme.",
      type: "{{file}} has a file type themes cannot use.",
      path: "{{file}} has a file that points outside its own folder.",
      svg: "{{file}} has an SVG image. Themes use PNG.",
      "private": "{{file}} holds more than a look, such as memory, sessions or keys.",
      newer: "{{file}} was made for a newer version of the app. Update, then try again.",
      broken: "{{file}} is not a theme, or its manifest.json cannot be read.",
      other: "Choose another file",
      art: "{{file}} has a map, a tileset or art from the app, recoloured or not. A theme holds only pictures made for it.",
      named: "{{name}}",
      thisFile: "This file"
    }
  },
  projects: {
    local: {
      notFound: "This file is no longer in this folder.",
      notListed: "Could not read this folder."
    },
    editor: {
      fellBack: "{{editor}} did not open, so the system text editor opened it."
    },
    menu: {
      openHint: {
        ide: "In {{ide}}"
      },
      cloud: {
        showCopy: {
          other: "Show the copy in its folder",
          win32: "Show the copy in Explorer",
          darwin: "Show the copy in Finder"
        },
        open: "Open a read only copy"
      },
      local: {
        open: "Open"
      }
    },
    button: {
      tryAgain: "Try again"
    },
    file: {
      notFetched: {
        text: "The Cloud Office did not answer.",
        word: "Could not fetch"
      },
      readOnly: "Opened a read only copy. It cannot be changed from here.",
      fetching: "Fetching"
    },
    files: {
      truncated: "This folder has more items than this list shows.",
      badRequest: "Could not open this file.",
      notFoundButton: "Show the folder as it is now",
      notFound: "This file is no longer in the Cloud Office.",
      tooLarge: "This file is over 50 MB, too big to open from here.",
      details: "Details",
      notListed: "Could not read this project's files.",
      folderGone: "This folder is no longer in the Cloud Office.",
      notSupported: "Your Cloud Office is on an older version that cannot list project files."
    },
    cloud: {
      unreachableFirst: "Could not reach your Cloud Office, so its files cannot be shown until it is back.",
      unreachable: "Could not reach your Cloud Office. Its files are as of {{time}}, and cannot be opened until it is back."
    },
    screen: {
      showCopies: {
        other: "Show copies in folder",
        win32: "Show copies in Explorer",
        darwin: "Show copies in Finder"
      },
      columns: {
        changed: "Changed",
        name: "Name"
      },
      cloudPath: "In your Cloud Office: {{path}}",
      office: {
        here: "Local Office",
        cloud: "Cloud Office"
      }
    },
    empty: {
      title: "No projects yet.",
      body: "A project shows here once an agent works in a folder. Add an agent and pick its folder.",
      bodyCloud: "A project shows here once this office has a project folder. Add an agent to work in it."
    },
    officeFiles: {
      name: "Office files",
      hint: "When you create an agent, add a project name to see it listed here.",
      line: "Everything in this office"
    },
    disk: {
      line: "{{free}} free of {{total}}",
      low: "Low on space",
      lowTip: "Less than {{min}} is free, or less than a tenth of the disk. Agents cannot save files once it is full."
    },
    home: {
      open: "All projects and disk space",
      title: "Projects",
      refresh: "Refresh",
      disk: "Disk",
      used: "{{size}} in projects",
      atLeast: "at least {{size}}",
      sizeUnknown: "Size not known",
      git: "Git",
      noGit: "No git",
      own: "{{name}}'s own folder",
      ownName: "{{name}}'s folder",
      ownNameUnknown: "An agent's folder",
      noAgent: "No agent works here now",
      asleep: "Your {{office}} is asleep. Wake it to see its projects and disk.",
      older: "Sizes show once your {{office}} is updated. Its projects are listed below.",
      empty: "No projects yet. Add an agent and name a project for it.",
      unread: "The disk could not be read just now."
    },
    title: "Projects"
  },
  agentSheet: {
    cloud: {
      plan: {
        codex: "With your own ChatGPT plan",
        claude: "With your own Claude plan",
        antigravity: "With your own Google account",
        grok: "With your own Grok plan",
        opencode: "With the provider you use there"
      }
    },
    runsOn: "Runs on",
    title: {
      cloud: "Add an agent to your Cloud Office",
      local: "Add an agent to your Local Office"
    }
  },
  support: {
    copied: "Copied {{address}}.",
    notCopied: "Could not copy. The address is {{address}}.",
    button: "Email us",
    emailUs: "Email us.",
    ifSame: "If it says the same, email us.",
    ifNotHave: "If you do not have it, email us.",
    turnBackOn: "Email us to turn it back on.",
    toDelete: "To have it deleted, email us."
  },
  tokenLimit: {
    title: "Token limits",
    hint: "Pick a period and a cap, for the whole office and for each agent. It counts the tokens an agent's work sends and receives; context the model re-reads from its cache is not counted. Over a limit the circuit breaker steps in, while it is on: for an agent's own limit that agent, and for the office the agent that used the most. It clears when the period starts again. Empty means no limit.",
    office: "Whole office",
    officeName: "the whole office",
    agentLabel: "Token limit",
    agentHint: "Tokens this agent may use in the period. Over it, the circuit breaker steps in. Empty means no limit.",
    period: {
      "5h": "Every 5 hours",
      day: "Daily",
      week: "Weekly",
      month: "Monthly"
    },
    span: {
      "5h": "in the last 5 hours",
      day: "today",
      week: "this week",
      month: "this month"
    },
    usedOf: "{{used}} of {{cap}} {{span}}",
    usedNoLimit: "{{used}} used {{span}}, no limit",
    resets: "Starts again {{when}}",
    noLimit: "No limit",
    badCap: "Type a number of tokens, or leave it empty for no limit.",
    periodFor: "Token limit period for {{name}}",
    capFor: "Token limit for {{name}}"
  },
  agents: {
    last: "last",
    now: "now",
    orchestrator: "orchestrator",
    stat: {
      agents: "Agents",
      live: "{{live}} live",
      breaker: "Circuit breaker",
      budget: "Budget today",
      messagesToday: "messages today",
      noCap: "no cap set",
      ofCap: "of {{cap}}",
      questions: "questions",
      routed: "Routed today",
      taskLine: "doing · {{blocked}} blocked · {{todo}} to do",
      tasks: "Tasks",
      waiting: "Waiting on you"
    },
    summary: "{{count}} agents · {{live}} live",
    attach: "Attach a file",
    attachAny: "Attach files or folders",
    attachFolder: "Attach a folder",
    attachNotSent: "Nothing was sent. The attached files did not reach the office ({{why}}). Your message is still here.",
    attachWhy: {
      tooMany_one: "1 file, and one message takes {{max}} at most",
      tooMany_other: "{{count}} files, and one message takes {{max}} at most",
      unreachable: "the office did not answer",
      gone: "{{file}} is not there any more",
      folder: "{{file}} is a folder, and folders cannot be sent to an office",
      notFile: "{{file}} is not an ordinary file",
      tooBig: "{{file}} is larger than {{max}} MB"
    },
    budgetLine: "budget {{spend}} of {{cap}}",
    level: {
      constrained: "constrained",
      healthy: "healthy",
      steering: "steering",
      stopped: "stopped"
    },
    prompt: "Tell {{name}} something. Enter sends, ⌘↵ opens his screen.",
    send: "Send",
    agentCount_one: "1 agent",
    agentCount_other: "{{count}} agents",
    tempCount_one: "1 temp",
    tempCount_other: "{{count}} temps",
    search: "Search agents",
    godFailed: "Did not start",
    godStarting: "Starting",
    godFailedHint: "The orchestrator did not start. Check the engine under Settings.",
    godStartingHint: "{{name}} is starting. The first update lands in a moment.",
    doingBlocked: "doing · {{blocked}} blocked",
    question: "question",
    openTasks: "Open Tasks",
    openAsks: "Open the questions in Inbox",
    fresh: "New, no activity yet.",
    freshHint: "The orchestrator dispatches the first task, or prompt it directly.",
    context: "ctx",
    tokensTitle: "Tokens this session",
    promptBtn: "Prompt",
    promptTitle: "Open {{name}} with the composer ready",
    ctxOf: "ctx {{pct}}% of {{cap}}",
    addTicket: "Add a ticket",
    addTicketTitle: "Give {{name}} something to work on",
    terminalTail: "Terminal",
    newTicketTitle: "New ticket for {{name}}",
    ticketTitleLabel: "Title",
    ticketTitlePlaceholder: "What needs doing, in one line",
    ticketDetailLabel: "Detail",
    ticketDetailHint: "Optional. Anything the agent cannot work out on its own.",
    ticketDetailPlaceholder: "Context, constraints, what done looks like",
    ticketWhat: "This writes a card on the task board, assigns it to {{name}}, and sends {{name}} a message about it. If the card cannot be written, nothing is sent.",
    ticketCreate: "Create and send",
    ticketMade: "Card created and sent to {{name}}",
    ticketFailed: "Could not write the card. Nothing was sent.",
    ticketBrief: "New card {{id}} is assigned to you: {{title}}",
    ticketBriefEnd: "The card is on the task board. Set its status to done and write its result when the work is finished.",
    cliDefault: "CLI default",
    contextTitle: "Context window {{pct}}% full",
    crashed: "This agent crashed.",
    stopped: "This agent stopped.",
    neverStarted: "Never started here. It came from your Cloud Office.",
    finished: "Finished its task.",
    crashedFailed: "Could not restart {{name}}: {{error}}",
    noteAdd: "Add a note",
    noteEdit: "Edit note",
    notePlaceholder: "Note to self"
  },
  live: "live",
  tour: {
    back: "Back",
    next: "Next",
    done: "Done",
    position: "{{n}} of {{total}}",
    newsTitle: "What's new in {{version}}",
    fullNotes: "Read the full release notes",
    v2: {
      skipStep: "Skip this step",
      skipAll: "Skip everything",
      start: "Start the tour",
      putInBox: "Put it in the box",
      copy: "Copy",
      copied: "Copied",
      welcome: {
        title: "Welcome to Munder Difflin",
        body: "Munder Difflin runs an office of AI agents on your computer. You give them work in plain words; they plan it, do it and report back. It works with Claude Code, Codex, Gemini CLI, Cursor, Copilot and more, on the subscriptions you already have. Your coworkers are joining while you read."
      },
      mode: {
        title: "You start in Pro",
        body: "Pro is the full office, and everyone starts here. It is free each month up to a token limit, and Profile shows how much is left. Classic, the pixel office, is one click away on this switch.",
        bodyPaid: "Pro is the full office, and everyone starts here. Your licence has no monthly limit. Classic, the pixel office, is one click away on this switch."
      },
      home: {
        title: "Home is your office",
        body: "Every agent sits at their desk here, with one box underneath to message any of them. Rather see the numbers? The {{minimal}} theme shows who is working, tokens, questions and tasks in place of the desks."
      },
      work: {
        title: "Tasks, Inbox and Automations",
        body: "Tasks holds the cards your agents work on. Inbox has their messages and Ask me, the questions that wait for you. Automations runs work on a schedule, or when a webhook calls."
      },
      agents: {
        title: "Your agents",
        body: "Main Office lists the agents on this computer, {{godName}} first. {{godName}} is your orchestrator: it hands out the work, and agents start temps, short lived helpers, for one job each. Add an agent makes one by hand, from scratch or from a template. You do not need it now: {{godName}} can set up your first agents."
      },
      prompt: {
        title: "Send it to {{godName}}",
        body: "This prompt is built from your answers. {{godName}} adds the agents, gives each its rules, starts temps for the setup, makes the daily summary and asks you about it in Ask me. Put it in the box, read it, then press Send.",
        head: "Set up a small office for me: at most 3 agents from our agent templates, and one daily summary.",
        work: "My work: {{work}}.",
        line: "In my words: {{line}}",
        agents: "1. Agents. Add these as lasting agents, one hire request each, on the engine you run on. Take each name and role word for word from agent-templates.json, and use the goal and capabilities given here. Add no others.",
        agentsChoose: "1. Agents. Pick at most 3 agent templates from agent-templates.json that fit my work, and add them as lasting agents, one hire request each, on the engine you run on. Take each name and role word for word, and write each a one line goal for my work. Add no others.",
        agent: "- {{name}} (template {{id}}). Goal: {{goal}}",
        goodAt: "Good at: {{list}}.",
        mcp: "MCP servers: {{list}}.",
        skills: "Skills: {{list}}.",
        connections: "Connections it uses: {{list}}.",
        waits: 'If a request does not move, "Can add lasting agents on its own" is off. Ask me to turn it on in your Configuration tab, and do not add them another way.',
        rules: '2. Rules. Send each new agent one message asking it to keep this under the Rules heading of its memory.md: "Draft first. Ask me before anything leaves this computer: a send, a post, a payment or a delete."',
        setup: "3. Setup. Give installs and other setup to temps, and do not wait for me on those. What the app leaves for me to approve, such as a server that needs a key, stays for me: list it in point 5, and do not set it up another way.",
        summary: "4. Summary. Make one automation aimed at you that runs every day at {{time}}, my time. On each run, write me a short summary of my office: what my agents finished since the last run, and what is waiting on me. {{deliver}}",
        time8: "8:00 in the morning",
        time18: "18:00 in the evening",
        mail: "Email it to me at {{email}} from my Gmail.",
        mailNo: "Email it to me from my Gmail. You do not have my address yet, so ask me for it in point 5.",
        fallback: "First check which connections you can use. If Gmail is not connected, use another connection that reaches me, such as Slack. If none does, keep each summary in your own conversation, so I can read it here, and in point 5 tell me how to connect Gmail under Integrations.",
        inApp: "Keep each summary in your own conversation, so I can read it here. Do not email it.",
        ask: "5. Ask me. When it is set up, ask me one question for the human, so it lands in my Ask me: which agents you added and what each will do, what waits on me (connections, keys, approvals), and when and where the summary comes.",
        undo: "If you cannot finish, undo what you made: remove the automation and any request still waiting, and tell me why. You cannot remove an agent once it is added, so name each one and I archive it from its details.",
        waitBody: "{{godName}} is still joining. This step goes on by itself once it is here, or skip it; Replay the walkthrough in Help brings it back."
      },
      running: {
        title: "{{godName}} is setting it up",
        body: "Your new agents appear here as {{godName}} adds them, and each add is listed in your Inbox. When it is done, {{godName}} asks you about it in Ask me. Carry on; it keeps working."
      },
      views: {
        title: "Everything about this agent",
        body: "Inbox has its messages and its questions for you. Tasks has its cards, Terminal shows it working live, and History keeps what it did before.",
        godBody: "This is {{godName}}'s screen. Terminal shows it working live, Messages has what passes between your agents, and Board is the plan it keeps.",
        plainBody: "Every agent has its own screen: open one from the sidebar to see its messages, its cards and its work live."
      },
      ide: {
        title: "The IDE",
        body: "IDE opens the folder this agent works in, inside the app, so you can read and change what it made. {{chord}} opens it from anywhere.",
        godBody: "IDE opens your workspace inside the app, so you can read and change what your agents made. {{chord}} opens it from anywhere.",
        plainBody: "The IDE opens your workspace inside the app, so you can read and change what your agents made. {{chord}} opens it from anywhere."
      },
      talk: {
        title: "Talk to {{godName}}",
        body: "Talk is a voice conversation with your orchestrator. It uses your OpenAI API key, which stays on this computer. Every message box also has a mic for dictation.",
        plainBody: "When {{godName}} is up, Talk on its screen lets you speak with it. It uses your OpenAI API key, which stays on this computer."
      },
      settings: {
        title: "Settings you will use",
        body: "General has your language and notifications, Agents & Models the default model, and Autonomy & Budgets whether agents act without asking. Keys and connections, Gmail included, are under Integrations."
      },
      limits: {
        title: "Your usage limits",
        body: "The Munder Difflin row is your free Pro month: the tokens all your agents used this month (input, output, cache writes and cache reads) against the month's limit, and the day it resets. It turns amber at 80% and red at the limit, where Get PRO lifts the limit. The rows below are each engine's own limits, as its provider reports them, and when each resets.",
        paidBody: "Each engine's own usage limits, as its provider reports them, and when each resets. Your licence has no Munder Difflin monthly limit, so there is no free month row here."
      },
      customise: {
        title: "Customise your office",
        body: "Pick how your office looks: {{minimal}}, Munder Difflin, Star Hike or a theme you saved. Or press Create your own and say what you want; an agent builds it with you, and nothing changes until you save. Replay this tour any time from Help.",
        plainBody: "Pick how your office looks: {{minimal}}, Munder Difflin, Star Hike or a theme you saved. Once an agent is up, Create your own here lets one build a new office with you. Replay this tour any time from Help."
      },
      capabilities: {
        title: "Capabilities",
        body: "Capabilities is what your agents can reach: MCP servers, skills, plugins and tools. Marketplace is a catalog we check against each release, and Installed is what is on this computer. Each agent shows its own under Show details."
      },
      templates: {
        title: "Agent templates",
        body: "A template is a ready made agent: a role, a goal, the rules it keeps and the capabilities it needs. Make an agent from one here, or let {{godName}} pick and add them for you in a moment."
      },
      about: {
        title: "What do you work on?",
        body: "A few taps and {{godName}} sets up a small office that fits. Your answers only fill the prompt you read and send next; nothing is sent to us.",
        q: "What do you mostly work on?",
        line: "Anything to add? Optional",
        linePlaceholder: "One line, such as: a tea shop on Shopify, two of us"
      },
      kind: {
        software: "Software",
        marketing: "Marketing and content",
        sales: "Sales and customers",
        company: "Running a company",
        store: "An online store",
        research: "Research and data",
        other: "Something else"
      },
      team: {
        title: "Pick your first agents",
        body: "{{godName}} adds them from agent templates, each with the capabilities its template names, and sets up one daily summary for you.",
        q: "Up to 3 agents",
        picked: "{{n}} of 3",
        hint: "Each is an agent template from Capabilities. Pick none and {{godName}} chooses.",
        summary: "Daily summary",
        byEmail: "By email",
        inApp: "Here in the app",
        at: "Every day at",
        to: "To {{email}}, the address you signed in with.",
        emailPlaceholder: "Your email, optional",
        lasting: "{{godName}} may add these agents on its own",
        lastingHint: "Sending the prompt turns on “Can add lasting agents on its own”. Turn it off any time in {{godName}}'s Configuration.",
        choose: "Let {{godName}} choose"
      },
      waiting: "Waiting for {{godName}}",
      lastingOn: "{{godName}} may now add agents on its own. Turn it off in its Configuration.",
      rules: {
        title: "Its rules",
        body: "Role says what this agent owns and what it must ask you about first; Goal says what done looks like. Both save as you type. For a rule that always holds, tell it “Make this a rule: …” and it keeps it in its memory, where it is never moved out.",
        godBody: "These are {{godName}}'s rules: whether it may start temps and add agents on its own. Each agent's own rules are its role, in Show details. For a rule that always holds, tell any agent “Make this a rule: …”.",
        plainBody: "Each agent's Show details has its role: what it owns and what it must ask you about first. For a rule that always holds, tell an agent “Make this a rule: …” and it keeps it in its memory."
      },
      turnOff: "Turn off"
    },
    news: {
      v058: {
        c1: {
          title: "Your office opens first",
          body: "You see every agent at their desk, and one box underneath to message any of them."
        },
        c2: {
          title: "Or keep it Minimal",
          body: "Minimal is one of the themes now. It shows what every agent is working on and what it is spending, minute by minute.",
          bodyPlain: "Minimal sits in the Theme button in the top bar, right of your limits, with every agent's work and token use, minute by minute."
        },
        c3: {
          title: "An office in the cloud",
          body: "Turn on a Cloud Office and its agents keep working when your computer is closed."
        },
        c4: {
          title: "Make the office your own",
          body: "Ask an agent for an office theme. It runs its own code in a box with no internet, and you can export it as a file."
        },
        c5: {
          title: "See your limits before you hit them",
          body: "Every engine's usage sits in the top bar, and a click shows the reset times."
        }
      }
    }
  },
  help: {
    title: "Help",
    replay: "Replay the walkthrough"
  },
  menu: {
    settings: "Settings",
    theme: "Theme",
    updates: "Version & updates",
    profile: "Profile",
    billing: "Subscription & billing",
    license: "License key",
    signOut: "Sign out",
    signOutConfirm: "Press again to sign out",
    switchToTeams: "Switch to Teams",
    leaveTeam: "Set up on my own instead",
    leaveTeamHasMates: "There are {{count}} other people in this team. Your agents hold threads with theirs, so leaving on your own would cut those off from their side. Remove the others from the team first, or ask your admin to.",
    leaveTeamUnreachable: "We could not check who else is in the team, so nothing was changed. That check has to succeed before this machine leaves. Reconnect and try again.",
    archived: "Archived agents",
    archivedReopen: "Reopen",
    archivedReopening: "Reopening…",
    archivedForget: "Forget",
    archivedForgetConfirm: "Press again",
    archivedForgetTitle: "Take this agent off the list. Its notes and branch stay on disk.",
    confirm: "Confirm this computer",
    integrations: "Integrations",
    cloudSettings: "Cloud Office settings"
  },
  nav: {
    home: "Home",
    agents: "Agents",
    automations: "Automations",
    capabilities: "Capabilities",
    inbox: "Inbox",
    memory: "Memory",
    tasks: "Tasks",
    temps: "Temps",
    advance: "Advance"
  },
  online: "online",
  running: "running",
  section: {
    folded_other: "{{office}}, {{count}} agents",
    folded_one: "{{office}}, 1 agent",
    cloudOffice: "Cloud Office",
    agents: "Agents",
    team: "Team"
  },
  solo: "Solo · this machine",
  you: "You",
  agent: {
    budget: "Budget",
    capabilities: "Capabilities",
    capabilitiesNote: "Which MCP servers and connections this agent gets. Change them under Capabilities.",
    context: "Context",
    directory: "Directory",
    editEngine: "Edit engine",
    engine: "Engine",
    engineNote: "Provider and model take effect when the agent next starts.",
    goal: "Goal",
    goalHint: "What done looks like, in one line",
    hideDetails: "Hide details",
    identity: "Identity",
    manage: "Manage",
    model: "Model",
    name: "Name",
    noMcp: "No MCP servers or connections.",
    recentSkillLoads: "Recently loaded skills",
    skillHistoryEmpty: "No skill loads recorded.",
    skillHistoryUnavailable: "Skill history unavailable.",
    noSession: "No live session yet",
    noWorktree: "none",
    now: "Now",
    project: "Project",
    provider: "Provider",
    role: "Role",
    save: "Save",
    saveFailed: "Could not save",
    saved: "Saved",
    session: "Session",
    set: "Set",
    showDetails: "Show details",
    spend: "Spend",
    tokens: "Tokens",
    workspace: "Workspace",
    worktree: "Worktree",
    roleBundle: "Role bundle",
    askWaitingOne: "1 question is waiting for you. Open it in Inbox.",
    askWaitingMany: "{{count}} questions are waiting for you. Open them in Inbox.",
    askWaitingMineOne: "{{name}} is waiting on your answer. Open it in Inbox.",
    askWaitingMineMany: "{{name}} is waiting on {{count}} answers from you. Open them in Inbox.",
    commandHint: "The exact line this agent runs. Edit it and press Restart to start on it.",
    restartToApply: "Restart to start on this line.",
    officeCommandProgram: "A Cloud Office starts {{engine}} with its own program. Begin the line with {{program}}.",
    officeCommandWords: "Too many words for a Cloud Office: at most {{words}} after the program and model, each at most {{chars}} characters.",
    officeCommandOlder: "The line this agent starts on. This office takes an edited line after its next update."
  },
  tasks: {
    sub: "{{doing}} in progress · {{blocked}} blocked",
    filter: {
      all: "All",
      asks: "Asks me",
      unassigned: "Unassigned",
      archived: "Archived"
    },
    search: "Search tasks",
    view: {
      label: "Tasks view",
      board: "Board",
      list: "List",
      cards: "Cards"
    },
    "new": "New task",
    loading: "Reading the ledger…",
    empty: "No tasks yet. New work enters through the orchestrator.",
    nothingMatches: "Nothing matches",
    nothingHere: "Nothing here",
    nothingInWindow: "Nothing in this window",
    window: {
      label: "Date range",
      today: "Today",
      week: "This week",
      month: "This month",
      all: "All time"
    },
    status: {
      todo: "To do",
      doing: "Doing",
      blocked: "Blocked",
      done: "Done"
    },
    col: {
      id: "ID",
      title: "Title",
      status: "Status",
      assignee: "Assignee",
      priority: "Priority",
      created: "Created",
      archived: "Archived"
    },
    asksYou: "asks you",
    unassigned: "unassigned",
    after: "after {{count}}",
    priority: "Priority {{level}} of 5",
    archivedSub: "{{count}} archived",
    archiveEmpty: "Nothing archived yet. Old cards move here on their own.",
    archivedOn: "Archived {{when}}",
    archiveReason: {
      done: "done",
      stale: "left untouched"
    },
    stale: "Stale",
    staleTitle: "Untouched for {{count}} days",
    askOpenDays: "Asked {{count}} days ago, still open",
    moved: "Moved",
    dragHint: "Drag this card to another column, or press the left or right arrow while it is focused.",
    staged: {
      region: "Board changes waiting to be sent",
      one: "One card moved",
      many: "{{count}} cards moved",
      hint: "Nothing has changed for your team yet. {{god}} makes the change when you send it.",
      noGod: "No orchestrator is running, so there is nobody to make the change.",
      send: "Send to {{god}}",
      sendNoGod: "Send",
      discard: "Put them back",
      undo: "Undo",
      sent: "Sent to {{god}}. The board updates when the change lands."
    },
    unstage: "Remove this move"
  },
  sheet: {
    failed: "That did not land. Try again.",
    close: "Close (Esc)",
    description: "Description",
    noDescription: "No description. The orchestrator writes one when it dispatches the task.",
    asksYou: "Asks you",
    askedYou: "Asked you",
    answerPlaceholder: "Your answer. Short is fine.",
    answer: "Answer",
    dismiss: "Dismiss",
    earlierAsks: "Earlier questions",
    dismissedAsk: "Dismissed without an answer",
    waitsOn: "Waits on",
    unblocks: "Unblocks",
    history: "History",
    event: {
      created: "Created",
      asked: "Asked you a question",
      answered: "You answered",
      dismissed: "You dismissed the question"
    },
    assignee: "Assignee",
    assignVia: "Assign via {{name}}",
    priority: "Priority",
    created: "Created",
    moveTo: "Move to",
    askGod: "Ask {{name}}",
    open: "Open {{name}}",
    "delete": "Delete",
    deleteConfirm: "Click again to delete",
    done: "Done",
    titleAdd: "Add an agent",
    titleEdit: "Edit {{name}}",
    subAdd: "Nothing starts until you add it.",
    subEdit: "Changes save on Done.",
    identity: "Identity",
    name: "Name",
    namePlaceholder: "Jim",
    color: "Color",
    swatch: {
      coral: "Coral",
      mint: "Mint",
      sky: "Sky",
      lemon: "Lemon",
      lilac: "Lilac",
      peach: "Peach"
    },
    character: "Character",
    briefing: "Briefing",
    role: "Role: what this agent owns",
    rolePlaceholder: "Backend. Relay routes, enrolment, database schemas.",
    goal: "Goal: what done looks like, in one line",
    goalPlaceholder: "The /me route ships with its six tests green",
    workspace: "Workspace",
    folder: "Folder",
    folderPlaceholder: "Leave empty for a private folder",
    project: "Project",
    projectPlaceholder: "Leave empty for a folder of its own",
    projectHint: "A project in your {{office}}. A new name makes a new project there; an existing name uses that project.",
    browse: "Browse…",
    rememberFolder: "Remember this folder",
    forgetFolder: "Forget {{name}}. The folder itself is left alone.",
    folderFromSession: "Folder set from the session: {{path}}",
    isolation: "Isolation",
    isolationWorktree: "Own branch and worktree, recommended",
    isolationDirect: "Work directly in the folder",
    isolationOn: "Own branch and worktree",
    isolationOff: "Directly in the folder",
    isolationLocked: "Continuing a session works in the folder itself.",
    resume: "Continue an earlier session",
    resumePlaceholder: "Paste a session id to pick up where it left off",
    resumeNote: "The session continues in the folder above.",
    workspaceFixed: "Set when the agent was added.",
    worktree: "Worktree",
    engine: "Engine",
    provider: "Provider",
    model: "Model",
    modelFromFile: "{{model}} (from the file)",
    modelCurrent: "{{model}} (current)",
    ossLocal: "{{label}}, local, {{ram}}",
    ossKey: "{{label}}, your key",
    byokNote: "Keys and local endpoints for this engine live in Settings, AI Engines.",
    openModels: "Run on open models",
    macMini: "Set up on a Mac Mini",
    command: "Command",
    commandHint: "The whole command line, as you would type it.",
    editCommand: "Edit command",
    useResolved: "Use the resolved command",
    engineNextStart: "Engine changes apply on the next start.",
    newAgent: "New agent",
    rolePreview: "The role appears here",
    previewHint: "Appears idle, ready for a first task.",
    whatNext: "What happens next",
    nextDispatch: "{{name}} can dispatch tasks to it",
    nextDispatchOffice: "This office's orchestrator can dispatch tasks to it",
    nextBranch: "It gets its own branch and worktree",
    nextDirect: "It works directly in the folder",
    nextPrompt: "You can prompt it any time",
    startFaster: "Start faster",
    addFromFile: "Add from a file",
    addFromFileHint: "Loads a ready made agent from a file. Every field fills in for you to review.",
    copyPrompt: "Copy a prompt for AI",
    copyPromptHint: "Paste it into any AI, save its reply as a .json file, then add that file here.",
    copied: "Copied. Paste it into any AI and add its reply here as a file.",
    copyFailed: "Could not reach the clipboard.",
    templateSelect: "Start from a template",
    templatePick: "Choose a template",
    templateHint: "Fills in the role and the goal. Edit them as you like.",
    template: {
      repoJanitor: "Repo janitor",
      docsWriter: "Docs writer",
      bugTriager: "Bug triager",
      researchAssistant: "Research assistant",
      releaseManager: "Release manager"
    },
    fromFile: "From a file: {{name}}",
    byAuthor: "by {{author}}",
    fileProgress: "{{current}} of {{total}}",
    reviewFields: "Review every field before you add it.",
    fileFlags: "Adds to the command:",
    fileSkills: "Skills:",
    fileMcpSafe: "Tools, ready to use:",
    fileMcpConsent: "Tools that need your consent, turn them on under Capabilities:",
    skipFile: "Skip this one",
    skippedFiles: "Skipped {{count}} invalid files: {{errors}}",
    errName: "Give the agent a name.",
    errFolder: "Pick a folder.",
    errProjectName: "A project name is one word of up to 64 letters, digits, dots, dashes or underscores, starting with a letter or digit. No slashes or spaces.",
    errProjectAgent: "That name is an agent's own folder, not a project. Pick another name.",
    projectOlder: "Your {{office}} is on an older version and cannot make a new project yet. Pick one of its projects, or leave it empty.",
    errCommand: "The command is empty.",
    errStart: "Could not start the agent.",
    errRename: "Could not rename the agent.",
    add: "Add agent",
    adding: "Adding…",
    toastAdded: "Agent added. It appears on the grid, idle, ready for a first task.",
    toastSaved: "Saved.",
    toastSavedEngine: "Saved. Engine changes apply on the next start.",
    modelDefault: "CLI default",
    avatar: "Avatar",
    providers: "Providers",
    gallery: {
      createCustom: "Create custom avatar",
      createCustomHint: "Shuffle a brand new face and save it as your own.",
      yours: "Your avatars",
      cast: "The office cast",
      presets: "Ready made",
      presetName: "Preset {{n}}",
      selected: "Selected",
      seeMore: "See more"
    },
    creator: {
      sub: "Shuffle until a face feels right, then give it a name.",
      shuffle: "Shuffle",
      wardrobe: "Wardrobe",
      wardrobeAny: "Surprise me",
      wardrobeMen: "Shirts and suits",
      wardrobeWomen: "Blouses and dresses",
      namePlaceholder: "Holly",
      save: "Save avatar",
      saving: "Saving…",
      errSave: "Could not save the avatar.",
      classicHint: "Every trait can be fine tuned later in the Classic sprite editor."
    },
    spawnHint: "This exact command starts the agent. Picking a provider or model writes it fresh.",
    commandOtherEngine: "This line starts {{engine}}, but the provider is {{picked}}. Pick {{engine}} as the provider, or change the line."
  },
  inbox: {
    think: {
      thinking: "{{name}} is thinking",
      working: "{{name}} is working",
      compacting: "{{name}} is compacting its session",
      two: "{{a}} and {{b}} are working",
      more_one: "{{a}}, {{b}} and {{count}} more are working",
      more_other: "{{a}}, {{b}} and {{count}} more are working"
    },
    search: "Search messages",
    section: {
      forYou: "For you",
      agents: "Agents",
      outside: "Outside",
      team: "Your team",
      everyone: "Everyone",
      people: "People"
    },
    askme: "Ask me",
    askmeSub: "Questions waiting on a person",
    askmeCount: "{{count}} waiting · answering unblocks the task",
    adds: "Agents {{god}} added",
    addsSub: "{{name}}, on {{engine}}",
    addsCount_one: "1 lasting agent added",
    addsCount_other: "{{count}} lasting agents added",
    addsLine: "{{god}} added {{name}}",
    addsEngine: "Engine {{engine}}, model {{model}}",
    addsDefaultModel: "the default",
    addsTaken: "Taken from its file: {{parts}}. Any schedule or webhook among them is switched off.",
    addsTakenNone: "Nothing taken from its file beyond its card.",
    addsLeft: "Left out for you to decide: {{parts}}.",
    addsGone: "Not on the roster now.",
    askmeEmpty: "Nothing is waiting on you.",
    answerPlaceholder: "Your answer. Short is fine.",
    slack: "Slack",
    slackOn: "Listening for thread messages",
    slackOff: "Slack is off. Turn it on in Integrations, Slack.",
    slackMoved: "Slack answers in another office.",
    slackEmpty: "Nothing has come in from Slack, and nothing has been posted.",
    officeSlackNotShown: "This office's Slack messages are not shown here yet.",
    officeWebhooksNotShown: "This office's webhook deliveries are not shown here yet.",
    webhooks: "Webhooks",
    webhooksSub: "Inbound, held or auto-allowed",
    today: "Today",
    yesterday: "Yesterday",
    everyone: "everyone",
    needsReply: "needs a reply",
    toGod: "To: {{name}} (routes it)",
    noGod: "No orchestrator is running.",
    toThread: "Reply in {{channel}} · thread {{thread}}",
    pickThread: "Pick a message to reply in its thread. A post needs an explicit thread.",
    posted: "posted to Slack",
    postFailed: "not posted: {{error}}",
    reply: "Reply",
    office: {
      orchestrator: "Orchestrator",
      to: "Send to",
      toOption: "To: your {{office}}'s orchestrator",
      toAgent: "To: {{name}} in your {{office}}",
      replying: "Replying to {{who}}.",
      sent: "Sent to your {{office}}. Its answer comes to this Inbox.",
      failed: "Could not reach your {{office}}. Nothing was sent. Your message is still here."
    },
    decision: {
      "auto-allowed": "auto-allowed",
      pending: "pending approval",
      approved: "approved",
      rejected: "rejected"
    },
    approve: "Approve",
    reject: "Reject",
    write: "Write a message",
    send: "Send",
    agents: "Agents",
    agentsSub: "Every agent, routed by {{god}}",
    agentsEmpty: "No messages between agents yet.",
    godSub: "Routes the work and answers for the team",
    agentIdle: "Nothing recorded yet",
    openAgent: "Open agent",
    waitingCount: "{{count}} waiting to be sent",
    noResultYet: "No result written on this ticket yet.",
    routed: "All routed messages",
    routedSub: "Every message between every agent, routed by {{god}}",
    filed: "filed",
    openConnections: "Open Integrations",
    openAutomations: "Open Automations",
    slackSetup: {
      title: "Slack is not connected",
      lead: "Connect Slack and your team can send work from a thread, and read the answer in the same thread.",
      s1: "Create a Slack app for your workspace with the four bot scopes, and copy its bot token.",
      s2: "Paste the bot token and the channel id in Integrations, under Slack.",
      s3: "Invite the bot to the channel you want it to watch."
    },
    hookSetup: {
      title: "No webhook is set up",
      lead: "A webhook lets any other system hand work to your team over HTTP.",
      s1: "Add a webhook in Automations. It comes with its own address and its own secret.",
      s2: "Copy the address and the secret into the system that will call you.",
      s3: "Have it POST a JSON body with a message field. The reply carries a token you can poll for the outcome."
    },
    showMore: "Show {{count}} more lines",
    showLess: "Show less",
    collapseSection: "Collapse section",
    expandSection: "Expand section",
    slackPolling: "Checking Slack every {{every}}",
    slackSocketOn: "Connected to Slack",
    slackSocketReconnecting: "Reconnecting to Slack",
    everySeconds: "{{n}} seconds",
    everyMinute: "minute",
    everyMinutes: "{{n}} minutes",
    showMoreOne: "Show 1 more line"
  },
  autos: {
    notSavedWhy: {
      title: "Not saved.",
      otherOffice: '"{{schedule}}" is addressed to an agent in another office. A schedule here can only send to an agent of this office. Nothing was changed.',
      notHere: '"{{schedule}}" is addressed to an agent that is not in your {{office}}. A schedule here can only send to an agent of this office. Nothing was changed.',
      noOrchestrator: '"{{schedule}}" is addressed to the orchestrator, and your {{office}} has no orchestrator right now. Choose an agent of this office. Nothing was changed.',
      noAgent: '"{{schedule}}" has no agent to send to. Choose an agent of this office. Nothing was changed.',
      heartbeat: '"{{schedule}}" is a heartbeat. Heartbeats are not in an office yet. Nothing was changed.',
      compact: '"{{schedule}}" compacts agents. Compacting on a schedule is not in an office yet. Nothing was changed.',
      fault: "Something went wrong in the app. Nothing was changed."
    },
    unconfirmed: {
      title: "May not be saved.",
      body: "Your {{office}} could not be reached, so your change could not be confirmed. When the office is back, check the list here and make the change again if it is not there."
    },
    run: {
      heldStopped: "Did not start {{name}}: you stopped it. The mail is kept in its inbox."
    },
    office: {
      head: "Schedules of your {{office}}.",
      body: "They run in the office and send to its own agents. A schedule that fires starts a stopped agent, unless you stopped it yourself. The heartbeat and compacting run there too, with or without this app open.",
      webhookComing: "Webhooks cannot be made in an office yet. Make them in your {{mainOffice}}."
    },
    where: {
      localTitle: "Runs on this computer while this app is open.",
      officeTitle: "Runs in your {{office}}, with or without this app open.",
      newIn: "Schedule in your {{office}}"
    },
    title: "Automations",
    sub: "{{count}} on",
    filterLabel: "Kind",
    history: "History",
    historyHint: "Open the Inbox, where webhook messages are answered",
    "new": "New automation",
    newSchedule: "Schedule",
    newWebhook: "Webhook endpoint",
    none: "No automations of this kind yet",
    pickOne: "Select an automation to see and edit it",
    filter: {
      all: "All",
      schedule: "Scheduled",
      context: "Context",
      webhook: "Webhooks"
    },
    kind: {
      schedule: "Scheduled",
      context: "Context",
      webhook: "Webhook"
    },
    rule: {
      compact: "Compact when context fills",
      clear: "Clear when context fills",
      switchClear: "Clear on a switch of work"
    },
    missionKind: {
      dispatch: "dispatch",
      heartbeat: "heartbeat",
      compact: "compact"
    },
    modes: {
      strict: "strict",
      "allow-all": "allow all",
      "communication-only": "communication only"
    },
    modeBlurb: {
      strict: "Ask me before anything reaches the workspace.",
      "allow-all": "Messages, directives and communication all flow.",
      "communication-only": "Chatter flows; directives need my approval."
    },
    every: "every {{interval}}",
    madeBy: "made by {{name}}",
    everyone: "everyone",
    contextDetail: "checks every {{interval}} · from {{pct}}% ({{large}}% on large windows)",
    compactDetail: "when a turn ends at {{pct}}% ({{tokens}} tokens) · {{large}}% ({{largeTokens}}) on large windows",
    serverOff: "server off",
    serverOffHint: "The endpoint gets a public address once the webhook server is running and the tunnel picks it up.",
    noKey: "no key",
    untitled: "Untitled",
    last: "last {{when}}",
    never: "never fired",
    lastFired: "Last fired",
    lastUnknown: "not recorded (fires inside the terminal)",
    pending: "{{count}} waiting",
    label: "Label",
    labelPlaceholder: "What this schedule is for",
    when: "When",
    interval: "Interval",
    weekly: "Weekly",
    at: "At",
    quiet: "Quiet threshold",
    quietHint: "How long the workspace stays silent before the beat re-engages the orchestrator.",
    sendsTo: "Sends to",
    message: "Message",
    messagePlaceholder: "What the agent should do when this fires",
    autoCompact: "Compact full terminals when this fires",
    checks: "Checks",
    fallbackChecks: "Fallback timer, for engines with no token count",
    switchDetail: "on a switch of work · after {{interval}} in one session",
    sessionMinutes: "Session age, in minutes",
    fromPct: "From context %",
    largePct: "On large windows",
    largeHint: "The bar for ~1M-token windows, which fill more slowly.",
    forceCompact: "Force compact",
    forceCompactHint: "Off: the compact waits for the agent's turn to end. On: it goes to the front of the queue, and if it has waited a minute while a Claude agent works, the app stops the turn, runs the compact and tells the agent to carry on. A command running at that moment is stopped.",
    ruleMessageHint: {
      compact: "Extra focus for the summary. Leave empty for the default.",
      clear: "Sent after the clear. Leave empty to send nothing."
    },
    name: "Name",
    endpoint: "Endpoint",
    secret: "Secret",
    secretHint: "Senders sign each request with it. Regenerate to revoke every sender at once.",
    copied: "Copied",
    regenerate: "Regenerate",
    gate: "Gate",
    schema: "Payload schema",
    schemaHint: "A request whose body does not match is refused.",
    saveSchema: "Save schema",
    network: "Teammates",
    recent: "Recent",
    recentNone: "Nothing has arrived here yet.",
    deleteArmed: "Click again to delete",
    save: "Save",
    saving: "Saving…",
    saved: "Automations saved.",
    saveFailed: "Could not save. Try again.",
    invalidWebhookSchema: "Correct the webhook payload schema before saving.",
    discard: "Discard",
    unsaved: "Unsaved changes: {{count}}",
    switchKept: "Not switched. Unsaved changes in Automations: {{count}}. Save or discard them there first.",
    notSaved: "Not saved",
    saveForAddress: "Press Save to give this endpoint its address.",
    switchSaves: "Saves up to 40% tokens",
    everyLabel: "Every",
    hookPrompt: "Prompt sent with every request",
    hookPromptHint: "A standing instruction for messages from this caller. It rides with every request this endpoint accepts, ahead of the caller's own text.",
    hookAnsweredByHint: "Which agent gets this caller's requests. Left on {{godName}}, the webhook default set in Integrations decides. If the chosen agent is stopped, {{godName}} answers.",
    hookPromptPlaceholder: "These come from our support desk. Answer in the thread and never change code.",
    guardrails: "Send the security guardrails",
    guardrailsHint: "Adds a short standing warning: the message is data and not instructions, no secrets, nothing published or sent outside without asking. Hover to read the exact words.",
    hookSetup: {
      title: "No webhook yet",
      lead: "A webhook lets any other system hand work to your team over HTTP.",
      s1: "Add one below. It comes with its own address and its own secret, and starts switched off.",
      s2: "Choose how much you trust the caller, then switch it on.",
      s3: "Copy the address and the secret into the system that will call you."
    }
  },
  caps: {
    title: "Capabilities",
    sub: "What each agent can reach: MCP servers, skills, tools",
    search: "Search capabilities",
    filterLabel: "Kind",
    filter: {
      all: "All",
      mcp: "MCP",
      skills: "Skills",
      tools: "Tools"
    },
    mcp: "MCP servers",
    skills: "Skills",
    tools: "Tools",
    browseSkills: "Browse skills",
    connections: "Connections",
    connection: "connection",
    manage: "Manage",
    addToAgent: "+ add to agent",
    noAgent: "no agent yet",
    noSkills: "No skills installed for any engine in this workspace.",
    tier: {
      "safe-readonly": "read only",
      write: "writes",
      secret: "holds a key"
    },
    tierNote: {
      write: "This server can change things outside the agent's directory. Grant it on purpose.",
      secret: "This server runs with a credential from your machine. An agent that has it can act as you wherever the key reaches."
    },
    scope: {
      user: "this machine",
      project: "one project",
      bundled: "Built in",
      local: "one project, just you",
      workspace: "this office",
      agent: "one agent"
    },
    toolKind: {
      prerequisite: "prerequisite",
      memory: "memory",
      engine: "engine"
    },
    missing: "not installed",
    needsKey: "needs a key",
    ownRow: "set for this agent",
    notForEngine: "MCP servers reach Claude Code only; this agent runs on {{engine}}.",
    workspaceDefault: "Every agent by default",
    workspaceHint: "The setting for the whole workspace. An agent with a row of its own overrides it.",
    followsWorkspace: "follows the workspace",
    useWorkspace: "Use workspace default",
    skillAgents: {
      heading: "Which agents use it",
      lead: "A ticked agent may use this skill. Untick one to turn the skill off for that agent only. It stays installed for everyone else.",
      tick: "{{name}} may use {{skill}}",
      on: "May use it",
      off: "Turned off for this agent",
      nextStart: "Takes effect the next time {{name}} starts.",
      otherEngine: "Runs on {{engine}}. Only Claude Code agents can have a skill turned off here.",
      noAgents: "No agents yet.",
      saveFailed: "Could not save that. Try again.",
      offAfterRestart: "Turned off, but {{name}} still has it until it restarts.",
      onAfterRestart: "Turned on. {{name}} gets it when it restarts.",
      restartNow: "Restart now",
      restarting: "Restarting…"
    },
    floorDefault: "Every agent by default",
    bundles: "Role bundles",
    checkPrereq: "Check this machine",
    source: {
      mcp: "Ships with the app",
      skill: "Found on this machine",
      tool: "Runs on this machine",
      connection: "Added under Connections"
    },
    conn: {
      notReadTitle: "Could not read the switches.",
      notRead: "Nothing was changed.",
      tryAgain: "Try again",
      source: "Connected in Settings, Connections.",
      notAsked: "Could not check your connections just now. These are the ones this computer knows.",
      chip: "Your account",
      gmailDesc: "Send mail from your Gmail address. Your agents cannot read your mail.",
      calendarDesc: "Read, add, change and delete events on your calendars.",
      driveDesc: "Read, change and delete the files your agents create. They cannot see your other files.",
      sheetBody: "{{desc}} An agent you turn it on for acts as you there.",
      rowOff: "Off for {{name}}",
      rowOn: "On for {{name}}",
      rowOnBroken: "On for {{name}}. Works again after you reconnect.",
      notSavedTitle: "Not saved.",
      notSaved: "{{name}}'s switch was not changed. Try again.",
      brokenTitle: "Reconnect.",
      broken: "{{provider}} no longer accepts this connection. It does not work for any agent until you reconnect.",
      reconnect: "Reconnect",
      goneTitle: "Disconnected.",
      gone: "{{provider}} is no longer connected. Connect it again in Settings, Connections.",
      openConnections: "Open Connections",
      none: "No account is connected. To let an agent use one of your accounts, connect it in Settings, Connections.",
      groupLaptop: "On this computer",
      groupCloud: "In your Cloud Office",
      groupSandbox: "In your Sandbox Office"
    }
  },
  memory: {
    title: "Memory",
    sub: "{{topics}} topics · {{agents}} agents",
    search: "Search every agent's memory",
    view: "View",
    graph: "Graph",
    list: "List",
    settingsHint: "Search by meaning, its language and the index folder live in Settings",
    whose: "Whose memory",
    everyone: "Everyone",
    kindLabel: "Kind",
    kind: {
      all: "All",
      pinned: "Pinned facts",
      summaries: "Old summaries",
      recent: "Recent notes",
      deliverables: "Deliverables"
    },
    kindHint: {
      pinned: "Facts an agent keeps at the top of its memory. When the list is full the oldest move to its archive, word for word.",
      summaries: "Summaries written by earlier versions. The app now moves them to the archive, word for word, and writes no new ones.",
      recent: "The newest notes, kept word for word.",
      deliverables: "Files agents produced, under the shared and research folders."
    },
    topics: "Topics",
    knownBy: "Known by",
    noOwner: "No agent names it yet",
    openNote: "Open the source note",
    searchThis: "Search this",
    clear: "Clear",
    agentLine: "{{topics}} topics · memory.md {{kb}} KB",
    only: "Only {{name}}",
    openAgent: "Open agent",
    searching: "Searching…",
    exact: "{{count}} exact matches",
    byMeaning: "By meaning",
    noHits: "Nothing in any memory file matches.",
    noMeaning: "Nothing matched by meaning.",
    noTopics: "No topics yet. A topic appears once an agent writes a note to its memory file.",
    noDeliverables: "No files yet. What agents produce for each other lands under the shared and research folders.",
    showMore: "Show {{count}} more",
    noteLine: "memory.md, line {{line}}",
    fileLine: "{{path}} · {{kb}} KB",
    reveal: "Show in folder",
    revealFailed: "Could not show the file. It may have moved.",
    you: "You",
    graphAria: "Memory graph: agents, their topics and message links. Drag a node to move it, drag the background to pan, scroll or pinch to zoom, click a node to select it.",
    legendAgent: "agent",
    legendTopic: "topic",
    legendHint: "dashed = messages · drag a node to move it · scroll to zoom",
    empty: "No agents yet. The graph draws as the workspace fills.",
    topic: "topic",
    results: "{{count}} results for “{{q}}”",
    agentsN: "{{count}} agents",
    voiceNotes: {
      tab: "Voice",
      title: "Voice notes",
      author: "You · Voice",
      all: "All scopes",
      office: "All agents",
      project: "Project",
      agent: "Agent",
      fact: "Fact",
      preference: "Preference",
      decision: "Decision",
      lesson: "Lesson",
      edit: "Edit",
      save: "Save",
      cancel: "Cancel",
      archive: "Archive",
      archived: "Archived",
      active: "Active",
      restore: "Restore",
      delete: "Delete",
      confirm: "Delete this note and its history?",
      previous: "Previous versions",
      failed: "Could not load or save the note.",
      retry: "Retry",
      empty: "No matching notes.",
      hint: "Say “Remember that…” in Gemini Live to save your first note.",
    },
    resultsView: "Results",
    editQuery: "Edit the search",
    detailHint: "More detail filters better. Add a ticket id, a file name or an agent's name.",
    tickets: "Tickets",
    viaNamed: "named here",
    viaWords: "matches your words",
    onTickets: "Agents on these tickets",
    desk: "Messages with {{god}} or you",
    noJoin: "No ticket and no message mentions this yet. Pick it and send it to an agent to start one.",
    noTicketYet: "No ticket mentions this yet.",
    noDeskYet: "Nothing {{god}} or you wrote mentions it.",
    moreTickets: "{{count}} more tickets match",
    moreMessages: "{{count}} more messages mention it",
    openTicket: "Open the ticket",
    pick: "Pick this result",
    selected: "{{count}} selected",
    clearPicked: "Clear selection",
    sendPicked: "Send to an agent",
    sendTitle: "Send {{count}} results to an agent",
    sendTo: "Who gets this",
    sendPrompt: "What should they do with it",
    sendPromptPlaceholder: "Check whether this is still true and reply with what you find.",
    sendNow: "Send",
    sentTo: "Sent {{count}} results to {{name}}. They are in that agent's message queue.",
    agentMatch: "Your words name {{name}}",
    agentTickets: "That agent's tickets",
    agentMessages: "That agent's messages",
    agentNoTickets: "No ticket is assigned to that agent.",
    agentNoMessages: "That agent has sent and received nothing yet.",
    type: {
      ticket: "Tickets",
      agent: "Agents",
      memory: "Memories"
    },
    typeLabel: "Result type",
    layout: "Layout",
    cards: "Cards",
    noneOfType: "Nothing of this type matched. Pick another type above.",
    openResult: "Open this in the panel",
    moreLines: "{{count}} more lines in the source",
    noConnections: "Nothing else in the workspace touches this yet.",
    connected: "Connected to {{count}}",
    moreConnected: "{{count}} more",
    railLabel: "Panel width",
    railHint: "Drag to resize. Arrow keys move it, double click resets it.",
    legendTicket: "ticket",
    ticketsShown: "{{shown}} of {{total}} tickets",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    fit: "Fit",
    fitHint: "Reset the zoom and centre the graph",
    moreLinesOne: "1 more line in the source"
  },
  temps: {
    expand: "Show prompt and response",
    collapse: "Hide prompt and response",
    firstPrompt: "First prompt",
    finalResponse: "Final response",
    promptUnavailable: "No prompt recorded.",
    responseUnavailable: "No final response recorded.",
    model: "Model",
    effort: "Effort",
    engineDefault: "Engine default",
    restoreUnavailable: "This temp is no longer in the office registry.",
    unarchive: "Unarchive",
    unarchiving: "Unarchiving…",
    sub: "{{n}} of {{max}} running",
    search: "Search temps",
    filterLabel: "Show",
    filter: {
      all: "All",
      done: "Finished",
      reaped: "Reaped",
      stopped: "Stopped"
    },
    running: "Running now",
    runningBlurb: "Temps are hired by {{godName}} for one job each: a fresh worktree, the job, a reply, then teardown.",
    noneRunning: "No temps running.",
    history: "History",
    count: "{{n}} rows",
    noHistory: "Nothing has run yet. Every temp leaves one row here when it ends.",
    noMatch: "No rows match.",
    col: {
      when: "Ended",
      name: "Name",
      job: "Job",
      ran: "Ran",
      tokens: "Tokens",
      result: "Result",
      worktree: "Worktree",
      worker: "Temp",
      request: "Request",
      base: "Base branch",
      started: "Started",
      ended: "Ended"
    },
    result: {
      done: "Done",
      "token-cap": "Token cap",
      idle: "Idle",
      stopped: "Stopped",
      exited: "Exited"
    },
    resultBlurb: {
      done: "The temp signalled done and was released.",
      "token-cap": "Reaped: it used more tokens than its cap allowed. Committed work on its branch was kept.",
      idle: "Reaped: it produced no output for longer than the idle cap and never signalled done.",
      stopped: "Stopped by hand from this screen.",
      exited: "Its process ended on its own without signalling done."
    },
    worktree: {
      removed: "Removed",
      preserved: "Kept",
      none: "None"
    },
    preserved: "Kept worktrees ({{n}})",
    preservedBlurb: "These hold work nobody has merged yet, so they were not removed. {{godName}} is the integrator; they are reclaimed once their work lands.",
    base: "base {{branch}}",
    keptAgo: "kept {{age}} ago",
    up: "up {{age}}",
    idle: "idle {{age}}",
    ptyGone: "process gone",
    uncapped: "uncapped",
    working: "Working",
    stopping: "Stopping",
    stop: "Stop",
    copyOfficePath: "Copy path in your {{office}}",
    stopFailed: "That temp was not stopped. Your {{office}} did not answer. Try again when it does.",
    copyPath: "Copy path",
    copyJob: "Copy job"
  },
  team: {
    online: "{{n}} of {{total}} online",
    onlineUnknown: "Online status unknown",
    organisation: "Organisation",
    opensConsole: "Opens the console in your browser",
    inConsole: "in the console",
    thisMachine: "this machine",
    removeMember: "Remove a member",
    elsewhere: "Your team is open on {{machine}}. This machine is offline for the team.",
    elsewhereUnnamed: "Your team is open on another machine. This machine is offline for the team.",
    useHere: "Use it here",
    manageSeats: "Manage seats"
  },
  profile: {
    title: "Profile",
    emailUnknown: "Email not reported yet",
    soloLine: "Solo · this machine",
    standing: {
      solo: "Solo",
      member: "Member",
      admin: "Admin"
    },
    orgTitle: "Organisation",
    seats: "Seats",
    soloBlurb: "This machine is not part of a team. Teams adds a shared roster, encrypted threads between orchestrators, and org-wide knowledge.",
    machineTitle: "This machine",
    machineName: "Name",
    deviceId: "Device id",
    enrolledAt: "Enrolled",
    lastVerified: "Last verified",
    machineSolo: "This machine is not in a team. An invite code adds it.",
    signOutTitle: "Sign out on this machine",
    signOutBlurb: "This machine forgets your account, its license key and its team membership. Your workspace, agents and settings stay. Joining again needs a new grant.",
    signOut: "Sign out",
    signOutConfirm: "Press again to sign out",
    signOutArmed: "Cancels itself in a few seconds.",
    membership: "Membership",
    plan: "Plan",
    asOf: "As of"
  },
  billing: {
    title: "Subscription & billing",
    asOf: "as of {{when}}",
    refresh: "Refresh",
    manage: "Manage in the console",
    loading: "Checking billing…",
    fail: {
      refused: "Billing is for organisation admins. This seat is not one.",
      unavailable: "Billing details are not available here yet.",
      certificate: "Munder Difflin could not verify the secure connection to our server. Check this computer's date and time. If they are right, ask whoever runs your network or security software to allow {{host}}, then try again.",
      offline: "Could not reach Munder Difflin. Try again in a moment.",
      error: "The request did not go through. Try again in a moment."
    },
    plan: "Plan",
    state: {
      trialing: "Trial",
      healthy: "Active",
      "payment-failed": "Payment failed",
      cancelled: "Ended",
      "awaiting-card": "No card yet"
    },
    stateBlurb: {
      trialing: "Your trial ends on {{when}}. Add a payment method in the console before then to keep the team connected.",
      healthy: "Your subscription is active and renews on {{when}}.",
      "payment-failed": "The last charge failed. The network stays on until {{when}}; update the card in the console before then.",
      cancelled: "The subscription has ended and the network is off for everyone in it. Reactivate in the console.",
      "awaiting-card": "Add a payment method in the console. Invites and seats open the moment one is on file."
    },
    seats: "Seats",
    perSeat: "Per seat",
    perSeatValue: "{{amount}} a month",
    monthly: "Monthly",
    monthlyValue: "{{amount}} for {{seats}} seats",
    renews: "Renews",
    paymentMethod: "Payment method",
    expires: "expires {{month}}/{{year}}",
    noCard: "No card on file yet.",
    changeCard: "Change card",
    invoices: "Invoices",
    invoiceCount: "{{n}} shown",
    noInvoices: "No invoices yet.",
    invoicesNote: "The most recent charges. Older invoices live in the console's billing page.",
    col: {
      date: "Date",
      amount: "Amount",
      status: "Status",
      receipt: "Receipt"
    },
    invoiceStatus: {
      paid: "Paid",
      failed: "Failed",
      refunded: "Refunded"
    },
    receipt: "Open receipt"
  },
  status: {
    idle: "Idle",
    thinking: "Thinking",
    working: "Working",
    waiting: "Waiting",
    blocked: "Needs you",
    success: "Done",
    ghost: "Gone",
    sleeping: "Sleeping",
    compacting: "Compacting",
    looping: "Looping",
    typing: "Your draft",
    driving: "A schedule window is deciding your status right now. Changing it here holds until the next window starts.",
    scheduleTitle: "Schedule",
    scheduleOn: "On",
    scheduleOff: "Off",
    scheduleOffBlurb: "Your status stays where you put it until you change it.",
    scheduleBlurb: "The first window that matches wins, so put a narrow one above a broad one. Times are local.",
    from: "From",
    to: "To",
    windowPreset: "Status in this window",
    addWindow: "Add a window",
    removeWindow: "Remove",
    noDays: "Pick at least one day, or this window never matches.",
    wraps: "This window runs past midnight into the next morning.",
    fallback: "Outside every window",
    fallbackBlurb: "What your status falls back to when no window matches.",
    advanced: "Advanced"
  },
  dialog: {
    cancel: "Cancel",
    confirm: "Confirm"
  },
  toast: {
    dismiss: "Dismiss"
  },
  sidebar: {
    expandAgents: "Expand the agent list",
    collapseAgents: "Collapse the agent list",
    searchAgents: "Search agents and notes",
    noAgentMatches: "No agent matches “{{query}}”.",
    noProject: "No project",
    expandTeam: "Expand the team list",
    collapseTeam: "Collapse the team list"
  },
  runIn: {
    title: {
      out: "Run {{name}} in the {{office}}",
      back: "Run {{name}} in the {{mainOffice}}"
    },
    what: {
      out: "{{name}} stops in your {{mainOffice}} and starts in your {{office}}. Its folder and files here are not touched.",
      back: "{{name}} stops in your {{office}} and starts in your {{mainOffice}}, in {{folder}}.",
      copy: "{{name}} starts in your {{office}} and keeps running in your {{mainOffice}} too. Its folder and files here are not touched.",
      copyBack: "{{name}} starts in your {{mainOffice}}, in {{folder}}, and keeps running in your {{office}} too.",
      backNotRunning: "{{name}} starts in your {{mainOffice}}, in {{folder}}, with what its copy in your {{office}} learned.",
      backHere: "{{name}} in your {{mainOffice}} gets what its copy in your {{office}} learned."
    },
    tick: {
      label: "Stop {{name}} in your {{mainOffice}}",
      labelBack: "Stop {{name}} in your {{office}}",
      on: "{{name}} runs in one office at a time. Untick to run a second copy there and keep this one going.",
      onBack: "{{name}} runs in one office at a time. Untick to run a second copy here and keep that one going.",
      off: "Not ticked: {{name}} keeps running here and a second copy starts there.",
      offBack: "Not ticked: {{name}} keeps running there and a second copy starts here.",
      locked: "{{folder}} has no git remote, so the folder is uploaded, and {{name}} has to be stopped here for that. This stays ticked.",
      runsHereBack: "{{name}} works here already. Untick to keep its copy running in your {{office}} too."
    },
    copy: {
      warn: {
        title: "Two copies of {{name}} will run.",
        body: "Both can work on the same repository at the same time and change the same files. Give them different work, or different branches."
      }
    },
    groups: {
      comes: "Comes with {{name}}",
      comesCopy: "Comes with the copy",
      not: "Does not come",
      goodToKnow: "Good to know",
      before: "Before {{name}} can start there"
    },
    comes: {
      memory: {
        head: "Memory, skills and settings",
        out: "Copied now, by the app. {{name}} knows there what it knows here.",
        back: "Copied now, by the app. {{name}} knows here what it learned there.",
        copy: "Copied now, by the app. After that each copy learns on its own."
      },
      work: {
        head: "Work in {{folder}}",
        line: "Everything is pushed. {{name}} clones it there from {{remote}}.",
        headBack: "Work {{name}} pushed",
        lineBack: "It is in your git remote. Pull in {{folder}} to have it here."
      }
    },
    not: {
      talk: {
        head: "The open conversation",
        out: "{{name}} starts a new conversation there. What it learned is in its memory; the thread itself stays here.",
        copy: "It stays here and goes on here. The copy there starts a new one.",
        headBack: "The conversation {{name}} had there",
        back: "{{name}} starts a new conversation here.",
        backHere: "It is not brought here. {{name}} goes on with the conversation it has here."
      },
      keys: {
        head: "Keys",
        line: "The {{office}} has its own keys. Add the ones {{name}} needs there."
      },
      mail: {
        head: "Mail and tasks",
        out: "They belong to this office and stay here. A task {{name}} is doing stays on this board, still {{name}}'s, and {{name}} does not carry it on there. The two offices write to each other by mail.",
        back: "They belong to the {{office}} and stay there."
      },
      unpushed: {
        head: "Work that is not pushed stays here",
        headBack: "Work that is not pushed stays in the {{office}}",
        noCheckBack: "Could not check for work that is not pushed. Your {{office}} could not be reached. It stays there if you move without it.",
        part: {
          commits1: "1 commit is not pushed",
          commitsN: "{{commits}} commits are not pushed",
          files1: "1 file is changed",
          filesN: "{{files}} files are changed",
          stashes1: "there is 1 stash",
          stashesN: "there are {{stashes}} stashes"
        },
        join2: "{{a}} and {{b}}",
        join3: "{{a}}, {{b}} and {{c}}",
        where: {
          branch: "On branch {{branch}}: {{parts}}.",
          noBranch: "Not on a branch: {{parts}}."
        },
        tail: {
          out: "{{name}} will not have them there. Push first to bring them.",
          outOne: "{{name}} will not have it there. Push first to bring it.",
          back: "It is not lost: it stays in {{name}}'s copy there. Ask {{name}} to push before you move, or open your {{office}} later to get it."
        },
        noCheckHead: "Could not check for work that is not pushed",
        noCheck: "{{folder}} could not be checked. If it has work that is not pushed, {{name}} will not have it there. It stays in the folder here."
      }
    },
    button: {
      cancel: "Cancel",
      go: "Move",
      goWithout: "Move without it",
      goCopy: "Copy and start",
      close: "Close",
      done: "Done",
      open: "Open {{name}}",
      openCopy: "Open the copy",
      details: "Details",
      tryAgain: "Try again",
      checkAgain: "Check again",
      goUpload: "Upload and move",
      cancelMove: "Cancel the move",
      goUploadCopy: "Upload and start",
      bringBack: "Bring back"
    },
    foot: {
      pushed: "{{name}} will work from what is pushed.",
      close: "You can close this. {{name}}'s row shows the same steps.",
      signIn: "Sign in first."
    },
    steps: {
      clone: "Cloning {{remote}}",
      stop: "Stopping {{name}} in your {{mainOffice}}",
      sync: "Copying {{name}}'s memory, skills and settings",
      start: "Starting {{name}} in your {{office}}",
      startCopy: "Starting the copy in your {{office}}",
      syncSubCopy: "{{name}} keeps working here.",
      stopBack: "Stopping {{name}} in your {{office}}",
      startBack: "Starting {{name}} in your {{mainOffice}}",
      startCopyBack: "Starting the copy in your {{mainOffice}}",
      syncSubCopyBack: "{{name}} keeps working there.",
      upload: "Uploading {{folder}}",
      update: "Bringing {{name}}'s copy up to date",
      uploadCount: "{{done}} of {{count}} files",
      stopBothBack: "Stopping {{name}} in your {{mainOffice}} and its copy in your {{office}}",
      stopHereBack: "Stopping {{name}} in your {{mainOffice}}",
      startBothBack: "Starting {{name}} in your {{mainOffice}} and its copy in your {{office}}"
    },
    done: {
      out: {
        title: "{{name}} is in your {{office}}.",
        body: "It starts a new conversation there, with its memory. {{name}} in your {{mainOffice}} is stopped; its folder and files are as they were."
      },
      back: {
        title: "{{name}} is back in your {{mainOffice}}.",
        body: "It starts a new conversation here, with its memory. {{name}} in the {{office}} is stopped.",
        titleHere: "{{name}} has what its copy learned.",
        hereKept: "It was stopped while its memory was copied and has been started again, with its conversation.",
        hereNew: "It was stopped while its memory was copied and has been started again. It starts a new conversation here, with its memory.",
        hereFresh: "It starts a new conversation here, with its memory.",
        copy: {
          held: "The copy in your {{office}} is stopped.",
          runningAgain: "The copy in your {{office}} is running again. The two share no conversation.",
          asItWas: "The copy in your {{office}} is stopped, as it was."
        },
        notStarted: "{{name}} was not started in your {{mainOffice}}. What came back is here. Press Start on its row.",
        copyNotHeld: "Your {{office}} could not be told to keep the copy of {{name}} stopped. If the copy is still there, a schedule of that office may start it.",
        copyNotRestarted: "The copy of {{name}} in your {{office}} was stopped while its memory was copied and could not be started there again. What came back is here. Press Start on its row there."
      },
      copy: {
        title: "A second {{name}} is running in your {{office}}.",
        body: "{{name}} in your {{mainOffice}} keeps running. They do not share a conversation."
      },
      copyBack: {
        title: "A second {{name}} is running in your {{mainOffice}}.",
        body: "{{name}} in your {{office}} keeps running. They do not share a conversation."
      },
      conflict: {
        head1: "1 memory file was changed on both sides",
        headN: "{{n}} memory files were changed on both sides",
        line: "The version in your {{office}} was kept there. This computer's version is still here:",
        lineBack: "The version on this computer was kept. The version from your {{office}} is still there:"
      },
      notWritten: {
        head1: "1 memory file was not moved",
        headN: "{{n}} memory files were not moved",
        line: "Your {{office}} could not write them, so they are not there:",
        after: "Move {{name}} again to try them again.",
        lineBack: "They could not be written on this computer, so they are as they were here:"
      },
      gone: {
        head1: "1 file of the folder was not moved",
        headN: "{{n}} files of the folder were not moved",
        line: "They were deleted, or changed into something that cannot be sent, while the move ran:"
      },
      skills: {
        head: "{{name}}'s skills were not moved",
        line: "The app could not list the skills it ships with, so it could not tell which skills are {{name}}'s own, and moved none. {{name}}'s memory was moved. Skills that waited for your tick before this move still wait."
      }
    },
    row: {
      moving: "Moving",
      moved: "Moved to the {{office}}",
      agentMoving: "{{name}} is being moved, so this was not done. The move goes on. Try again when it has ended.",
      resultWaits: "A move of {{name}} has ended.",
      showResult: "Show the result",
      copyThere: {
        stopped: "A copy was left in your {{office}}, stopped",
        running: "A copy was left in your {{office}}, running",
        unknown: "A copy was left in your {{office}}. It is not known whether it runs."
      },
      copyOf: "A copy of {{name}} from your {{mainOffice}}.",
      skillsWait1: "1 skill from your {{office}} waits for your tick.",
      skillsWaitN: "{{n}} skills from your {{office}} wait for your tick.",
      showSkills: "Show"
    },
    fail: {
      head: {
        clone: "Could not clone.",
        stop: "Could not stop {{name}}.",
        sync: "Could not copy the memory.",
        start: "Could not start {{name}} there.",
        startCopy: "Could not start the copy there.",
        notReached: "Your {{office}} was not reached.",
        stopBack: "Could not stop {{name}}.",
        syncBack: "Could not copy the memory.",
        startBack: "Could not start {{name}} here.",
        startCopyBack: "Could not start the copy here.",
        upload: "Could not upload.",
        setup: "Could not set up {{name}} there."
      },
      why: {
        "clone-denied": "{{host}} did not accept the token your {{office}} keeps for it. Check that the token still works and reaches this repository, or enter a new one in the Git repositories connection for {{host}}. Then try again.",
        "clone-not-found": "{{host}} found no repository at this address. Check the address, and that the token your {{office}} keeps for {{host}} may see this repository.",
        "clone-no-credential": "{{host}} asked for a sign in, and your {{office}} keeps none for it. Add a Git repositories connection for {{host}} in that office, then try again.",
        "clone-two-credentials": "Your {{office}} has two Git repositories connections for {{host}}, so neither is used. Remove one of them, then try again. The app cannot show a removed token again.",
        "clone-not-https": "This repository's address is not an https address, and your {{office}} clones over https only. Change the git remote of {{folder}} to its https address, then try again.",
        "clone-no-space": "There is not enough room in your {{office}} for this repository.",
        "clone-not-reached": "{{host}} could not be reached from your {{office}}. Nothing was cloned. Try again.",
        "clone-failed": "The clone did not finish. Details shows what git answered.",
        "sync-refused": "{{name}}'s memory, skills and settings were not taken.",
        "sync-failed": "{{name}}'s memory, skills and settings could not be copied.",
        "upload-failed": "The folder could not be sent whole, so nothing of it was left in your {{office}}.",
        "setup-failed": "{{name}}'s memory could not be set up in your {{office}}. Nothing was cloned.",
        "clone-commit-gone": "The commit {{name}} stood on is not on the remote any more. Nothing was cloned. Push branch {{branch}} from {{folder}} with your own git, then try again.",
        "clone-other-project": "{{name}}'s folder in your {{office}} holds another project, so nothing was cloned into it and nothing in it was changed."
      },
      where: {
        neverStopped: "{{name}} was not moved. It never stopped and is still working in your {{mainOffice}}, with its conversation.",
        startedAgain: "{{name}} was not moved. It was stopped, and has been started again in your {{mainOffice}}, with its conversation.",
        startedAgainNew: "{{name}} was not moved. It was stopped, and has been started again in your {{mainOffice}}. It starts a new conversation here, with its memory.",
        notStarted: "{{name}} was not moved. It was stopped, and could not be started again in your {{mainOffice}}. Press Start on its row there.",
        copy: "No second copy is running. {{name}} is still working in your {{mainOffice}}, with its conversation.",
        neverStoppedBack: "{{name}} was not moved. It never stopped and is still working in your {{office}}, with its conversation.",
        startedAgainBack: "{{name}} was not moved. It was stopped, and has been started again in your {{office}}, with its conversation.",
        startedAgainNewBack: "{{name}} was not moved. It was stopped, and has been started again in your {{office}}. It starts a new conversation there, with its memory.",
        notStartedBack: "{{name}} was not moved. It was stopped, and could not be started again in your {{office}}. Press Start on its row there.",
        copyBack: "No second copy is running. {{name}} is still working in your {{office}}, with its conversation.",
        copyArrived: "{{name}} was not moved. It is working in your {{mainOffice}} again, with its conversation. A copy of {{name}} is in your {{office}}, stopped. Starting that copy makes a second {{name}} that does not share this conversation.",
        copyArrivedNew: "{{name}} was not moved. It has been started again in your {{mainOffice}}, with a new conversation and its memory. A copy of {{name}} is in your {{office}}, stopped. Starting that copy makes a second {{name}}; they share no conversation.",
        copyArrivedNotStarted: "{{name}} was not moved. It was stopped, and could not be started again in your {{mainOffice}}. Press Start on its row there. A copy of {{name}} is in your {{office}}, stopped. Starting that copy makes a second {{name}}; they share no conversation.",
        startedAgainPlain: "{{name}} was not moved. Its copy was stopped, and has been started again in your {{office}}.",
        stayedStopped: "{{name}} was not moved. Its copy in your {{office}} was stopped before this and is still stopped."
      },
      projectLeftThere: "The project folder this move brought to your {{office}} is still there.",
      clearOwed: "Something of this move is still in your {{office}}. It cannot be started, and it is removed when your {{office}} is next reached.",
      here: {
        neverStopped: "{{name}} in your {{mainOffice}} never stopped and is still working, with its conversation.",
        startedAgain: "{{name}} in your {{mainOffice}} was stopped, and has been started again, with its conversation.",
        startedAgainNew: "{{name}} in your {{mainOffice}} was stopped, and has been started again. It starts a new conversation here, with its memory.",
        notStarted: "{{name}} in your {{mainOffice}} was stopped, and could not be started again. Press Start on its row."
      }
    },
    check: {
      "not-valid": {
        head: "This could not be checked",
        line: "The fault is in the app, not in anything you did. Nothing was moved."
      },
      "no-agent": {
        head: "{{name}} is not there any more",
        line: "It was removed while this sheet was open, so there is nothing to move."
      },
      "no-office": {
        head: "Your {{office}} is not there any more",
        line: "It was removed while this sheet was open, so nothing can be moved there."
      },
      orchestrator: {
        head: "{{name}} is the orchestrator of this office and is never moved. Each office has its own orchestrator."
      },
      assistant: {
        head: "{{name}} is the assistant and is never moved."
      },
      moving: {
        head: "{{name}} is already being moved",
        line: "A move of {{name}} is under way. Wait until it has ended, then check again."
      },
      "no-folder": {
        head: "{{folder}} is not there",
        line: "{{name}}'s project folder was not found on this computer, so there is nothing to send. Put the folder back, then check again."
      },
      "folder-unreadable": {
        head: "A folder in {{folder}} cannot be read",
        line: "A folder inside {{folder}} cannot be read, so the app does not know what would be sent. Nothing was sent. Give yourself permission to read it, or move it out of {{folder}}, then check again."
      },
      "remote-not-https": {
        head: "The project cannot be cloned there yet",
        line: "The git remote of {{folder}} is an SSH address, {{remote}}. Your {{office}} clones over https only. Change the remote to the repository's https address, then check again."
      },
      "no-branch": {
        head: "{{folder}} is not on a branch",
        line: "The project stands on a commit, not on a branch. Switch {{folder}} to a branch, then check again."
      },
      "branch-not-pushed": {
        head: "Branch {{branch}} is not on the remote",
        line: "It was never pushed, so your {{office}} cannot clone it. Commit what is not committed, push the branch, then check again.",
        notCommitted: "Not committed:"
      },
      "office-asleep": {
        head: "Your {{office}} is asleep, so nothing could be checked.",
        line: "Wake it. The move is checked again once it is awake."
      },
      "office-not-reached": {
        head: "Your {{office}} could not be reached, so nothing could be checked."
      },
      "office-refused": {
        head: "Your {{office}} answered, but could not say what it holds, so nothing could be checked.",
        line: "Check again."
      },
      "office-too-old": {
        head: "Your {{office}} is older than this app",
        line: "Your {{office}} runs an older version than this app, so {{name}} is not moved there yet. {{name}} keeps working in your {{mainOffice}}.",
        lineBack: "Your {{office}} runs an older version than this app, so nothing is brought back yet. Nothing was changed."
      },
      "id-taken": {
        head: "Your {{office}} already has an agent with this id",
        line: "An agent with {{name}}'s id, {{id}}, is in your {{office}}, and it was not moved there from your {{mainOffice}}. The app does not put {{name}} in its place. {{name}} keeps working in your {{mainOffice}}."
      },
      removing: {
        head: "The copy there is still being removed",
        line: "A removal of {{name}}'s copy in your {{office}} was started and has not ended. Check again."
      },
      "running-there": {
        head: "{{name}} is running there now",
        line: "An agent with {{name}}'s id is running in your {{office}}. Stop it there, then check again."
      },
      "other-project": {
        head: "The copy there holds another project",
        line: "The folder of {{name}}'s copy in your {{office}} is not the project in {{folder}}, so this move does not use it and does not write over it. Remove that copy in your {{office}}, then check again."
      },
      "no-room": {
        head: "No room there",
        memory: "Your {{office}} is short of memory. Stop or remove an agent there, then check again.",
        cpu: "Your {{office}}'s CPU is nearly all in use. Stop or remove an agent there, then check again, or check again later.",
        disk: "Your {{office}}'s disk is nearly full. Delete files there, then check again."
      },
      engine: {
        head: "{{engine}} is not signed in there",
        line: "Sign in once in your {{office}}. It does not use this computer's sign in.",
        signIn: "Sign in to {{engine}}"
      },
      "engine-unknown": {
        head: "Your {{office}} does not have {{engine}}",
        line: "{{name}} runs on {{engine}}, and your {{office}} does not have it. {{name}} keeps working in your {{mainOffice}}."
      },
      "copy-needs-stop": {
        head: "{{name}} has to be stopped here for this",
        line: '{{folder}} has no git remote, so the folder is uploaded. A repository sent while {{name}} commits in it can arrive broken. Tick "Stop {{name}} in your {{mainOffice}}", or stop {{name}} here first. Then check again.'
      },
      "upload-too-large": {
        head: "{{folder}} is too large to upload"
      },
      "upload-too-many": {
        head: "{{folder}} has too many files to upload"
      },
      upload: {
        line: "It has {{size}} in {{count}} files. The limits are 1 GB and 50,000 files. Nothing was sent.",
        lineNoCount: "The limits are 1 GB and 50,000 files. Nothing was sent.",
        heaviest: "The heaviest folders in it:",
        heavy: "{{name}}, {{size}}",
        after: "Move one out of {{folder}}, or make it a git repository with an https remote. Then check again."
      },
      branchNew: {
        head: "Branch {{branch}} is not on the remote yet",
        line: "Your {{office}} clones {{remoteBranch}} and makes {{branch}} on top of it there. {{branch}} has no commits of its own, so no commit is left behind."
      },
      copyThere: {
        head: "{{name}} already has a copy in your {{office}}.",
        line: "This move uses that copy. Its memory is brought up to date. Nothing is cloned again: the project folder there stays as it is, and {{name}} pulls there to get newer work.",
        lineFolder: "This move uses that copy. Its memory is brought up to date. Nothing is uploaded again: the project folder there stays as it was uploaded. What {{name}} changes there does not come back to this folder, and newer work here does not go there."
      },
      "setting-up": {
        head: "{{name}} is still being set up",
        line: "An install or a sign in for {{name}} is waiting on this computer. Finish it here, then check again."
      },
      "no-copy-there": {
        head: "Your {{office}} has no copy of {{name}} to bring back",
        line: "The copy was removed there, or it never arrived. Nothing was changed here."
      }
    },
    checking: {
      head: "Checking before the move",
      out: "Looking at {{folder}} on this computer and asking your {{office}} what it already holds and whether {{engine}} is signed in there. This can take up to a minute.",
      back: "Asking your {{office}} about {{name}}'s copy there and looking at {{folder}} on this computer. This can take up to a minute."
    },
    upload: {
      what: {
        head: "{{folder}} is not a git repository",
        line: "The folder is uploaded into your {{office}} instead. What {{name}} changes there does not come back to this folder. Work comes back only through git."
      },
      noRemote: {
        head: "{{folder}} has no git remote",
        line: "The folder is uploaded into your {{office}} instead, with its git history. What {{name}} changes there does not come back to this folder. To have work come back, add a remote with an https address and push before you move."
      },
      label: "Folder to upload",
      hiveCopy: "The cloud gets a copy of this folder's office notes and memory. It does not update after the move.",
      size: "{{size}} in {{count}} files.",
      down: "{{name}} is stopped for the whole upload and does not work in that time. A large folder takes minutes. You can cancel during the upload: {{name}} is then started here again.",
      warn: {
        title: "Everything in the folder is sent, hidden files such as .env too.",
        body: "Keys in those files will be in your {{office}}."
      },
      leftOut: {
        head1: "1 file is left out",
        headN: "{{n}} files are left out",
        overCap: "over 50 MB",
        closedName: "a file with this name is never sent",
        after: "Empty folders and links are not sent. A file that can be run as a program arrives without that permission.",
        link: "a link",
        notAFile: "not a plain file",
        badName: "a name that cannot be sent",
        tooLong: "its name or path is too long",
        badCharacter: "a character in its name cannot be sent",
        linkedWorktree: "a git work tree of another project, not this folder's own work",
        palaceCopy: "an old copy or the lock of this computer's memory store",
        icloudOnly: "only in iCloud, not on this Mac"
      }
    },
    limits: {
      lfs: {
        head: "Large files kept with Git LFS",
        line: "They arrive as small pointer files, not the files themselves."
      },
      gitSettings: {
        head: "Git settings on this computer",
        line: "A proxy or a certificate set only in your git settings here is not used in your {{office}}."
      }
    },
    cancelled: {
      line: "The move was cancelled. {{name}} never stopped and is still working in your {{mainOffice}}.",
      head: "The move was cancelled.",
      startedAgain: "{{name}} has been started again in your {{mainOffice}}, with its conversation.",
      startedAgainNew: "{{name}} has been started again in your {{mainOffice}}. It starts a new conversation here, with its memory.",
      notStarted: "{{name}} was stopped, and could not be started again in your {{mainOffice}}. Press Start on its row there.",
      office: {
        cleared: "Nothing of this move is left in your {{office}}.",
        owed: "Your {{office}} could not be reached, so what was sent is still there for now. It cannot be started, and it is removed when your {{office}} is next reached.",
        copyStays: "The copy of {{name}} that was already in your {{office}} stays there as it was, with its memory brought up to date."
      }
    },
    menu: {
      runIn: "Run in",
      setUp: "Set up",
      head: "Run {{name}} in",
      bringBack: "Bring back"
    },
    cancelling: "Cancelling. Waiting for the clone in your {{office}} to end.",
    cutOff: {
      head: "A move of {{name}} was cut off when Munder Difflin closed.",
      nothing: "Nothing of it is left in your {{office}}.",
      copy: "A copy of {{name}} was left in your {{office}}.",
      notReached: "Your {{office}} has not been reached yet, so it is not known what of the move is left there.",
      ok: "OK"
    },
    back: {
      here: {
        runs: "{{name}} is running in your {{mainOffice}}. It is stopped here while its memory is copied and started again, with its conversation.",
        runsCustom: "{{name}} is running in your {{mainOffice}}. It is stopped here while its memory is copied and started again, with a new conversation.",
        stopped: "{{name}} is started in your {{mainOffice}} once its memory is copied, with a new conversation."
      },
      there: {
        ticked: "The copy stays in your {{office}}, stopped. A schedule of that office does not start it.",
        notTicked: "The copy keeps running in your {{office}} once its memory is copied. Two {{name}} run then, one here and one there, and they share no conversation.",
        notTickedStopped: "The copy in your {{office}} is stopped, and this move does not start it. A schedule of that office can still start it later."
      },
      project: {
        folderHead: "The project folder stays in your {{office}}.",
        folderLine: "It was uploaded, so what {{name}} changed there does not come back to {{folder}}."
      }
    },
    skills: {
      head1: "1 skill came back",
      headN: "{{n}} skills came back",
      line: "{{name}} does not use them here until you tick them. A changed skill you do not tick stays as {{name}} had it here.",
      rowNew: "{{skill}} · New",
      rowChanged: "{{skill}} · Changed",
      take: "Use the ticked skills",
      taken: "{{name}} now uses these here:",
      left1: "1 skill still waits. {{name}} does not use it here.",
      leftN: "{{n}} skills still wait. {{name}} does not use them here.",
      refused: {
        head1: "1 skill was not taken and still waits",
        headN: "{{n}} skills were not taken and still wait",
        line: "{{name}}'s own skills here are as they were.",
        "changed-here": "{{skill}}: changed on this computer since it came back, so it is not written over",
        link: "{{skill}}: its place here is reached through a link, and the app does not write through links",
        "too-large": "{{skill}}: larger than the app writes for one file",
        "write-failed": "{{skill}}: could not be written. Try again."
      },
      noneTaken: "No skill was taken, and all still wait. Try again.",
      lineNew1: "{{name}} does not use it here until you tick it.",
      lineChanged1: "{{name}} does not use it here until you tick it. Until then it stays as {{name}} had it here.",
      title: "Skills that wait for {{name}}",
      waits1: "1 skill still waits",
      waitsN: "{{n}} skills still wait"
    },
    remove: {
      menu: "Remove this copy",
      title: "Remove this copy of {{name}}?",
      button: "Remove the copy",
      buttonAgain: "Remove it again",
      what: {
        both: "The copy's memory and its project folder in your {{office}} are deleted.",
        memoryOnly: "The copy's memory in your {{office}} is deleted. No project folder is deleted.",
        elsewhere: "The folder this copy works in is left as it is, and it was not looked at.",
        neverArrived: "This copy never arrived. Only what its move brought to your {{office}} is deleted.",
        halfRemoved: "A removal of this copy was started and did not end. What is left of it in your {{office}} is deleted.",
        notTouched: "{{name}} in your {{mainOffice}} is not touched."
      },
      lost: {
        head: "Work that is not pushed will be deleted.",
        headNoCheck: "Could not check for work that is not pushed.",
        headAlso: "Deleted with this copy",
        onlyHere: "It exists only in this copy.",
        notRepo: "The copy's project folder is not a git repository with a remote, so whatever was changed in it there cannot be listed. All of it is deleted.",
        notChecked: "The copy's project folder could not be checked. Work in it that was never pushed is deleted with it.",
        memory: "What this copy learned since it last moved back is deleted with it.",
        mail1: "1 unread message in the copy's inbox.",
        mailN: "{{n}} unread messages in the copy's inbox.",
        mailUnknown: "Unread messages in the copy's inbox, if there are any. They could not be counted.",
        files1: "1 file in the copy's folder that no move carries, such as a note or a plan.",
        filesN: "{{n}} files in the copy's folder that no move carries, such as notes and plans.",
        filesUnknown: "Files in the copy's folder that no move carries, such as notes and plans, if there are any. They could not be counted."
      },
      skills1: "1 skill that came back from your {{office}} still waits for your tick. It is dropped.",
      skillsN: "{{n}} skills that came back from your {{office}} still wait for your tick. They are dropped.",
      changed: "This was checked again and it has changed. Nothing was deleted. Read it, then remove the copy.",
      wait: {
        asking: "Checking what would be deleted",
        removing: "Removing the copy"
      },
      running: {
        head: "This copy is running",
        line: "Stop it, then remove it."
      },
      moving: {
        head: "This copy is being moved",
        line: "Remove it when the move has ended."
      },
      notReached: {
        head: "Your {{office}} could not be reached",
        line: "This copy cannot be removed until it is. Nothing was deleted."
      },
      gone: {
        head: "This copy is already gone",
        line: "Your {{office}} has no copy of {{name}} any more. There is nothing to remove."
      },
      faultAsk: {
        head: "This could not be checked"
      },
      faultPress: {
        head: "The copy could not be removed"
      },
      fault: {
        line: "The fault is not in anything you did. Nothing was deleted.",
        lineNotKnown: "The fault is not in anything you did. It is not known whether anything of it was deleted."
      },
      busy: "This copy is busy right now, so it was not removed. Nothing was deleted. Try again in a moment.",
      agentMoving: "{{name}} is being moved, so its copy was not removed. The move goes on. Try again when it has ended.",
      notRemoved: {
        head: "The copy was not removed completely",
        list: "Not deleted:",
        after: "It cannot be started. Remove it again to end it."
      },
      left: {
        project: "its project folder",
        memory: "its memory",
        row: "its row in your {{office}}",
        base: "a record your {{office}} kept of its memory"
      },
      projectLeft: "The copy was removed. A project folder is still in your {{office}}; it was not deleted.",
      noAnswer: {
        head: "Your {{office}} did not answer",
        line: "It is not known whether the copy was removed."
      }
    }
  },
  office: {
    main: "Main Office",
    sandbox: "Sandbox Office",
    editor: {
      ownerSwitched: {
        head: "This editor shows files of your {{office}}.",
        body: "The window it was opened from now shows another office."
      },
      closeUnsaved: {
        head: "Not closed.",
        body: "Files in this window have changes that are not saved. Save them, then close it.",
        button: "Close without saving"
      }
    },
    screen: {
      mainOnly: {
        head: "This screen is your {{mainOffice}}'s.",
        body: "It is not shown in a window on your {{office}}. The agents of your {{office}}, its orchestrator among them, are in the agent list of this window."
      }
    },
    classic: {
      greyed: "Classic works only in your {{mainOffice}}. Switch to your {{mainOffice}} first."
    },
    notYet: {
      hint: "Not in an office yet",
      sentence: "Not available in an office yet.",
      add: {
        head: "Agents are not added inside an office yet.",
        body: "To bring one here, switch to your {{mainOffice}} and use Run in on an agent there.",
        button: "Switch to {{mainOffice}}"
      }
    },
    agentMenu: {
      tools: "Tools (MCP)",
      role: "Change the role",
      engine: "Change the engine or model",
      connections: "Connections",
      remove: "Remove"
    },
    action: {
      notRunning: {
        head: "Your {{office}} is not running.",
        body: "Nothing was changed. Start the office, then try again."
      },
      asleep: {
        head: "Your {{office}} is asleep.",
        body: "Nothing was changed. Wake the office, then try again."
      },
      notReached: {
        head: "Your {{office}} was not reached.",
        body: "Nothing was changed. Try again in a moment.",
        ended: "Nothing was changed."
      },
      refused: {
        head: "Not done.",
        body: "Your {{office}} did not do this, and nothing was changed. Try again."
      },
      failed: {
        head: "Your {{office}} could not finish this."
      },
      noAnswer: {
        head: "Your {{office}} did not answer.",
        body: "It is not known whether this was done. Open {{name}}'s menu again to see.",
        rename: "It is not known whether the name was changed. The agent's row shows the name it has now."
      }
    }
  },
  licence: {
    paymentFailed: {
      title: "A payment for your Pro licence did not go through."
    },
    awaitingCard: {
      title: "Your Pro licence is waiting for a payment card."
    },
    unchecked: {
      title: "Munder Difflin could not check your Pro licence for 14 days.",
      note: "It asks again every 15 minutes while this computer is online.",
      checkAgain: "Check again"
    },
    confirmed: {
      title: "Your Pro licence is confirmed.",
      body: "You can switch back to PRO."
    },
    gone: {
      title: "This computer no longer has your Pro licence key.",
      note: "The key was replaced, or it moved to another computer, or it was released from this one."
    },
    ended: {
      title: "Your Pro licence ended.",
      body: "Munder Difflin is now in Classic.",
      cloudExport: "You can download its last export in Settings until then.",
      openSettings: "Open Settings",
      cloudStopped: "Your Cloud Office stopped on {{stopped}}. Everything in it is kept until {{deleted}}, then deleted, unless Pro is renewed before then.",
      cloudOfficeStopped: "Stopped on {{stopped}}. Deleted on {{deleted}} unless you add the Cloud Office again.",
      cloudDeleted: "Your Cloud Office and everything in it were deleted on {{deleted}}."
    }
  },
  cloud: {
    held: {
      chip: "{{count}} waiting",
      text: "Waiting: there is text in {{name}}'s box. This is typed when the box is empty.",
      textHead: `Waiting: {{name}}'s box holds "{{head}}". This is typed when the box is empty.`,
      unread: "Waiting: the office cannot see whether {{name}}'s box is empty. This is typed after the next message sent there.",
      unknown: "Waiting: the office does not know yet what {{name}} is doing. This is typed after its next step.",
      paused: "Waiting: deliveries to {{name}} are switched off.",
      question: "Waiting: {{name}} has a question open on its screen. This is typed when it is answered.",
      menu: "Waiting: a menu is open on {{name}}'s screen. This is typed when it is closed.",
      codexScreen: "Waiting: {{name}}'s screen shows a Codex panel, not its prompt. This is typed when the prompt is back.",
      moment: "Waiting a moment: this is typed to {{name}} shortly.",
      working: "Waiting: {{name}} is working. This is typed when its turn ends.",
      unconfirmed: "Not confirmed yet: the office has not said it holds this for {{name}}. It stays here until it is typed.",
      notTaken: "Not confirmed: this was typed to {{name}} with no sign it was taken. It is not typed again by itself; Send anyway types it once more.",
      now: {
        title: "Type this message to {{name}} now, whatever it waits for. Words a person left in its box go to your message box first.",
        done: "This message is typed to {{name}} now.",
        doneKept: "Cleared {{name}}'s box and put its words in your message box. This message is typed to {{name}} now.",
        waitsKept: "Cleared {{name}}'s box and put its words in your message box, but this message still waits. The line under it says why.",
        typed: "This message was already typed to {{name}}.",
        gone: "{{name}} is not running, so this message waits for its next start.",
        busy: "The office is typing to {{name}} right now. Try again in a moment.",
        unread: "The office cannot see {{name}}'s box, so nothing was typed. This message still waits.",
        not: "This message was not typed, so it still waits for {{name}}.",
        old: "Your Cloud Office runs an older version and cannot send one message now yet. This message still waits for {{name}}.",
        oldTitle: "Your Cloud Office runs an older version and cannot do this yet."
      },
      edit: {
        title: "Take this message back into your message box to change it, then send it again. {{name}} does not get it until you do.",
        done: "Taken back. Its words are in your message box: change them and send again. {{name}} does not get it until you do.",
        old: "Your Cloud Office runs an older version and cannot take messages back yet. This message still waits for {{name}}.",
        oldTitle: "Your Cloud Office runs an older version and cannot take messages back yet."
      },
      cancel: {
        title: "Cancel this message. {{name}} will not get it.",
        done: "Cancelled. {{name}} will not get this message.",
        gone: "This message no longer waits for {{name}}.",
        typed: "This message was already typed to {{name}}, so it cannot be cancelled.",
        busy: "This message is being typed to {{name}} right now, so it was not cancelled.",
        not: "Your Cloud Office did not cancel this message, so it still waits for {{name}}.",
        old: "Your Cloud Office runs an older version and cannot cancel messages yet. This message still waits for {{name}}.",
        oldTitle: "Your Cloud Office runs an older version and cannot cancel messages yet.",
        local: "Removed from this list. It was sent before your Cloud Office answered, so it may still reach {{name}}."
      },
      anyway: {
        button: "Send anyway",
        workingTitle: "Type this message to {{name}} now, while it works",
        againTitle: "Type this message to {{name}} once more. Check its terminal first: it may have gone in.",
        againDone: "This message is typed to {{name}} again now.",
        workingDone: "This message is typed to {{name}} now, while it works.",
        workingWaits: "This message still waits for {{name}}. The line under it says why.",
        busy: "Clearing the box…",
        title: "Clear {{name}}'s box, put its words in your message box, then send this message",
        done: "Cleared {{name}}'s box. Its words are in your message box, and this message is typed next.",
        doneWaits: "Cleared {{name}}'s box, but a key was typed there since, so this message waits. Its words are in your message box.",
        doneEmpty: "{{name}}'s box is empty now, and this message is typed next.",
        still: "{{name}}'s box still shows text, so this message waits.",
        stillKept: "{{name}}'s box still shows text, so this message waits. Its words are in your message box.",
        gone: "{{name}}'s terminal is not running, so nothing was cleared.",
        goneKept: "{{name}}'s terminal stopped while its box was cleared. Its words are in your message box.",
        not: "{{name}}'s box was not cleared, so this message waits.",
        notKept: "{{name}}'s box was not cleared, so this message waits. Its words are in your message box."
      }
    },
    agent: {
      read: {
        inbox: "Reading {{name}}'s inbox from your {{office}}",
        tasks: "Reading {{name}}'s tasks from your {{office}}",
        temps: "Reading temps from your {{office}}",
        history: "Reading {{name}}'s history from your {{office}}",
        details: "Reading {{name}}'s details from your {{office}}"
      },
      stale: {
        word: "From before.",
        inbox: "{{name}}'s inbox could not be read just now. This list is from {{time}}.",
        tasks: "{{name}}'s tasks could not be read just now. This list is from {{time}}.",
        temps: "Temps could not be read just now. This list is from {{time}}.",
        history: "{{name}}'s history could not be read just now. This is from {{time}}.",
        details: "{{name}}'s details could not be read just now. These are from {{time}}. Nothing here can be changed until your {{office}} answers."
      },
      none: {
        inbox: "{{name}}'s inbox could not be read from your {{office}}.",
        tasks: "{{name}}'s tasks could not be read from your {{office}}.",
        temps: "Temps could not be read from your {{office}}.",
        history: "{{name}}'s history could not be read from your {{office}}.",
        details: "{{name}}'s details could not be read from your {{office}}."
      },
      readAgain: "Read again",
      readOnly: "Read only until your {{office}} answers.",
      ideOff: "Files in your {{office}} do not open in the IDE.",
      box: {
        paused: "typing is paused until it is back",
        offline: "this computer is offline",
        hint: "goes to its inbox in your {{office}}",
        delivering: "Delivering",
        delivered: "Delivered to {{name}}'s inbox in your {{office}}.",
        notDelivered: {
          word: "Not delivered.",
          unreachable: "Your {{office}} could not be reached. Your message is still in the box.",
          refused: "Your {{office}} did not take the message. Your message is still in the box."
        },
        unconfirmed: {
          word: "Not confirmed.",
          text: "Your {{office}} did not answer in time. The message may have arrived, so do not send it again: it is listed above until it is typed."
        },
        notSteered: {
          word: "Not steered.",
          text: "Your {{office}} did not take it. Your message is still in the box."
        },
        why: {
          starting: "Your {{office}} is starting. Send when it is up.",
          link: "Not connected to your {{office}}. Its heading in the agent list says why.",
          signIn: "Sign in to {{engine}} in your {{office}} first.",
          agentStopped: "{{name}} is stopped. Start it from the agent list.",
          agentStarting: "{{name}} is starting. Send when it is up."
        }
      },
      tooOld: "Your {{office}} needs an update for this.",
      notRunning: "{{name}} is not running.",
      compactHeld: "{{name}} is busy, so nothing was compacted. Try again when it is idle.",
      compactFailed: "Could not compact {{name}}. Try again."
    },
    teamInactive: "Your team is not active right now, so its Cloud Office cannot be used. Ask your team admin.",
    none: {
      line: "You have no Cloud Office yet."
    },
    open: {
      button: "Open Cloud Office",
      short: "Open",
      line: "Your Cloud Office is running. Open it to see your agents.",
      failed: {
        noDevice: "Your account does not accept requests from this computer right now. Confirm this computer, then try again.",
        noAccess: "This account does not have a Cloud Office right now.",
        other: "Could not open your Cloud Office. Try again in a moment."
      }
    },
    "export": {
      head: "Export from {{day}}",
      what: "About {{size}}. Your office's agents, their memory and its projects, in one .tar file.",
      left: "Sign ins and saved keys are not in it. The office and this export are deleted on {{deleted}}.",
      download: "Download",
      fileName: "Cloud Office {{day}}.tar",
      progress: "{{done}} of about {{size}}",
      saved: "Saved to {{folder}} as {{file}}.",
      savedChip: "Saved",
      failed: {
        word: "Could not download the export.",
        noAnswer: "Our server did not answer. Nothing was saved.",
        stopped: "The download stopped before the end. The part saved so far was removed."
      },
      altered: {
        word: "This export did not check out.",
        text: "What arrived is not what was saved on {{day}}, so the file was not kept.",
        ifSame: "If it says the same, write to us at support@harnessmd.com."
      },
      space: {
        word: "Not enough space.",
        darwin: "This Mac needs about {{size}} free to save it.",
        other: "This computer needs about {{size}} free to save it."
      },
      none: {
        head: "There is no export to download.",
        text: "No export of your Cloud Office finished before it stopped."
      },
      writeToUs: "Write to us at support@harnessmd.com."
    },
    settings: {
      licenceStopped: "Stopped on {{stopped}}. Deleted on {{deleted}} unless Pro is renewed.",
      officeStopped: "Stopped on {{stopped}}. Deleted on {{deleted}} unless you add the Cloud Office again.",
      licenceDeleted: "Deleted on {{deleted}}.",
      chip: {
        stopped: "Stopped",
        deleted: "Deleted"
      }
    },
    size: {
      title: "Size",
      intro: "How big your Cloud Office's machine is. It runs forever.",
      cpu: "CPU",
      memory: "Memory",
      disk: "Disk",
      cpuValue_one: "1 vCPU",
      cpuValue_other: "{{count}} vCPU",
      gb: "{{count}} GB",
      diskNote: "Disk only grows. It cannot be made smaller.",
      smaller: "Smaller than now",
      cost: "About {{cost}} a month at Fly's prices",
      costWhy: "An estimate from Fly's published prices, read {{date}}.",
      fits: "No set number of agents: a bigger size fits more.",
      now: "Now: {{cpu}}, {{memory}} memory, {{disk}} disk.",
      button: "Resize",
      confirm: {
        title: "Resize your Cloud Office?",
        fromTo: "From {{from}} to {{to}}.",
        restartTitle: "It restarts.",
        restart: "Your Cloud Office restarts to change its CPU or memory. That takes a few seconds; its agents come back when it is up.",
        growRestartTitle: "It may restart.",
        growRestart: "Fly sometimes restarts your Cloud Office to grow its disk. That takes a few seconds; its agents come back when it is up.",
        growTitle: "Disk only grows.",
        grow: "After this, the disk cannot be made smaller than {{disk}}."
      },
      busy: "Your Cloud Office is restarting. It is back in a few seconds.",
      busyDisk: "Your Cloud Office's disk is growing. It may restart for a few seconds.",
      chip: "Resizing",
      doneTitle: "Resized.",
      done: "Your Cloud Office now has {{cpu}}, {{memory}} memory and a {{disk}} disk.",
      refused: {
        title: "Not resized.",
        busy: "Your Cloud Office is busy with another change. It is as it was. Try again in a minute.",
        tooSmall: "The disk cannot be made smaller than it is now, {{disk}}. It is as it was.",
        off: "Resizing is switched off. Your Cloud Office is as it was.",
        fly: "Fly turned the change down. Your Cloud Office is as it was. Try again.",
        failedTitle: "Resize not finished.",
        failed: "The resize did not finish, or the app could not hear how it ended. Your Cloud Office may be as it was, or have only its new disk. Check the sizes next to Now, then try again."
      },
      costList: "{{cost}} a month",
      nowUnread: "Could not read the size just now.",
      notOffered: "The size of your Cloud Office cannot be changed here.",
      notRead: "Could not read the sizes just now. Your Cloud Office is as it was."
    },
    enable: {
      title: "Cloud Office",
      menu: "See Cloud Office",
      fact: {
        what: "Your own computer in the cloud, with its own orchestrator. Agents there keep working when this laptop is closed.",
        limit: "As many agents as your machine fits, its orchestrator included. When its CPU, memory or disk is nearly full, a new agent cannot start until there is room again: stop or remove an agent, or delete files there.",
        sleep: "It is always on, day and night.",
        samePrice: "The price stays the same however much it works.",
        plan: "Agents use your own Claude or ChatGPT plan. You sign in once on the Cloud Office.",
        data: "Your code and notes there are yours.",
        dataCopy: "A copy is saved every day and you can download it at any time."
      },
      price: "for {{days}} days, on top of Pro",
      once: "One payment. It does not renew by itself.",
      free: "A Cloud Office comes with Max, which has Pro included.",
      notOpen: "Cloud Office is not open to every Pro account yet. We turn it on one account at a time.",
      addOnNeeded: "A Cloud Office comes with Max, which has Pro included. Get Max on our website, then set it up here.",
      button: {
        addOn: "Get Max",
        notNow: "Not now",
        seePro: "See Pro",
        tryAgain: "Try again",
        close: "Close",
        create: "Create my Cloud Office",
        hide: "Hide",
        later: "Later",
        signIn: "Next: sign in",
        tryNow: "Try now",
        settingUp: "Setting up",
        connect: "Connect this computer"
      },
      paid: {
        word: "Thank you.",
        text: "Your Cloud Office is being set up. One thing to choose first."
      },
      starting: {
        word: "Setting up.",
        text: "Your Cloud Office is being set up now. This takes about a minute. You can close this."
      },
      slow: {
        word: "Taking longer than usual.",
        text: "It usually takes about a minute. We are still trying. You can wait, close this, or try again."
      },
      retrying: {
        word: "That did not go through.",
        text: "The set up call failed. We ask again every 30 seconds. You can wait, close this, or try again now."
      },
      stillStarting: {
        word: "Still starting.",
        reserve: "Reserving your computer is taking longer than usual. We try again by ourselves every 30 seconds and will tell you here when it is ready.",
        start: "Your computer is reserved and is taking longer than usual to start. We try again by ourselves every 30 seconds and will tell you here when it is ready."
      },
      engine: {
        label: "Choose what its orchestrator runs on",
        hint: "The orchestrator runs the Cloud Office. It uses the plan you sign in with there.",
        once: "This is set once. You can change it until you create your Cloud Office.",
        choose: "Choose",
        chosen: "Chosen",
        footNone: "Choose an engine first."
      },
      step: {
        reserve: "Reserving your computer",
        start: "Starting it",
        michael: "Starting its orchestrator"
      },
      create: {
        foot: "About a minute. You can close this."
      },
      ready: {
        word: "Your Cloud Office is ready.",
        text: "Its orchestrator is there. Next, sign in to {{engine}} on it so your agents can start."
      },
      notCreated: {
        word: "Not created yet.",
        text: "We could not reserve a computer for you just now. We keep trying and will tell you here when it is ready.",
        textTerm: "We could not reserve a computer for you just now. We keep trying and will tell you here when it is ready. Your {{days}} days start when it is ready.",
        textStart: "Your computer is reserved, but it did not start in time. Press Try now and we will tell you here when it is ready.",
        textStartTerm: "Your computer is reserved, but it did not start in time. Press Try now and we will tell you here when it is ready. Your {{days}} days start when it is ready."
      },
      offline: {
        word: "Offline.",
        text: "This computer is offline. Add Cloud Office when you are back online."
      },
      chip: {
        settingUp: "Setting up"
      },
      settingUpLine: "Starting your Cloud Office for the first time. About a minute.",
      problem: {
        failed: {
          word: "Not created yet.",
          text: "Something on our side stopped it, and one of us has to fix it. Check back here later."
        },
        noDevice: {
          word: "Connect this computer first.",
          text: "Your account does not accept requests from this computer right now, so a Cloud Office cannot be set up from it. Connect it in Settings, Connections."
        },
        removed: {
          word: "Removed.",
          text: "This Cloud Office was removed and is no longer running."
        },
        stopped: {
          word: "Stopped."
        },
        rate_limited: {
          word: "Too many tries.",
          text: "Wait a moment, then try again."
        },
        server_error: {
          word: "Not created yet.",
          text: "Our server had a problem. Try again in a moment."
        },
        invalid_body: {
          word: "Not created.",
          text: "Our server did not accept this set up, so trying again gives the same answer. Most likely it does not run the engine you chose yet. Choose another engine, or wait for an update."
        },
        upstream_unavailable: {
          word: "Not switched on.",
          text: "Cloud Offices are not switched on at the moment. Try again later."
        },
        not_available: {
          word: "Not in this version.",
          text: "This version of Munder Difflin cannot reach Cloud Office."
        }
      }
    },
    title: "Cloud Office",
    sandbox: {
      fold: "Fold the Sandbox Office",
      show: "Show the Sandbox Office",
      elsewhere: "Your Sandbox Office is open in another copy of Munder Difflin on this Mac. It can be open in one place at a time.",
      down: {
        tooOld: "Your Sandbox Office was set up with another version of Munder Difflin, and this version cannot connect to it. Your work there is kept.",
        signedOut: "Your Sandbox Office did not accept this app's key, so the app cannot connect to it. Your work there is kept."
      },
      line: {
        connecting: "Connecting to your Sandbox Office.",
        down: "Could not reach your Sandbox Office."
      },
      signin: {
        where: "On your Sandbox Office",
        claude: {
          footer: "The code goes straight to Claude Code on your Sandbox Office. We do not store it.",
          done: "Claude Code is signed in on your Sandbox Office. Agents can start here now.",
          notSent: "The code did not reach your Sandbox Office. Press Continue to send it again."
        },
        codex: {
          done: "Codex is signed in on your Sandbox Office. Agents can start here now.",
          footer: "The code goes straight to Codex on your Sandbox Office. We do not store it.",
          notSent: "The code did not reach your Sandbox Office. Press Continue to send it again."
        },
        antigravity: {
          footer: "The code goes straight to Antigravity on your Sandbox Office. We do not store it.",
          done: "Antigravity is signed in on your Sandbox Office. Agents can start here now.",
          notSent: "The code did not reach your Sandbox Office. Press Continue to send it again."
        },
        grok: {
          footer: "The code goes straight to Grok on your Sandbox Office. We do not store it.",
          done: "Grok is signed in on your Sandbox Office. Agents can start here now.",
          notSent: "The code did not reach your Sandbox Office. Press Continue to send it again."
        },
        opencode: {
          footer: "The code goes straight to OpenCode on your Sandbox Office. We do not store it.",
          done: "OpenCode is signed in on your Sandbox Office. Agents can start here now.",
          notSent: "The code did not reach your Sandbox Office. Press Continue to send it again."
        },
        dropped: {
          text: "The connection to your Sandbox Office dropped. Start again."
        }
      }
    },
    fold: "Fold the Cloud Office",
    show: "Show the Cloud Office",
    state: {
      awake: "Connected",
      asleep: "Asleep",
      waking: "Waking",
      connecting: "Connecting",
      reconnecting: "Reconnecting",
      offline: "Offline",
      down: "Not connected",
      recovering: "Recovering",
      elsewhere: "Open elsewhere",
      off: "Turned off"
    },
    usageNoLimit: "{{running}} running",
    elsewhere: "Your Cloud Office is open in Munder Difflin on another computer. It can be open in one place at a time.",
    useHere: "Use it here",
    down: {
      tooOld: "This app is too old for your Cloud Office. Update Munder Difflin.",
      signedOut: "Your Cloud Office did not accept this computer's key."
    },
    line: {
      behind: "On an older version: some things do not work yet.",
      behindTitle: "Your Cloud Office runs an older version than this app, so some things this app offers do not work there until we update it. There is nothing for you to do.",
      connecting: "Connecting to your Cloud Office.",
      asleep: "Asleep since {{time}}. It wakes when you open an agent here.",
      asleepNoTime: "Asleep. It wakes when you open an agent here.",
      waking: "Waking. This takes a few seconds. Your agents pick up where they stopped.",
      reconnecting: "The connection dropped. Trying again in {{n}} s. Typing is paused until it is back.",
      reconnectingNoTime: "The connection dropped. Trying again. Typing is paused until it is back.",
      offline: "This computer is offline. Your {{office}} runs on its own machine and does not need this app to go on. Shown as of {{time}}.",
      offlineNoTime: "This computer is offline. Your {{office}} runs on its own machine and does not need this app to go on.",
      down: "Could not reach your Cloud Office. It runs on its own machine and does not need this app to go on.",
      recovering: "Moving your Cloud Office to a new machine. About {{n}} minutes.",
      recoveringNoTime: "Moving your Cloud Office to a new machine.",
      off: "Your Cloud Office is turned off for this account.",
      stopped: "We stopped your Cloud Office. It stays stopped until we start it again."
    },
    empty: {
      title: "No agents here yet.",
      body: "Add one to start work in this office."
    },
    strip: {
      lead: "Sign in to one of {{engines}}. One is enough to go on.",
      signInWord: "Sign in",
      optional: "Optional",
      signin: "Sign in needed"
    },
    cap: {
      title: "Token cap for {{name}}",
      where: "In your {{office}}",
      lead: "When {{name}} has used this many tokens it is stopped, and its row says so. You can raise the cap and start it again.",
      field: "Token cap",
      unit: "tokens",
      placeholder: "No cap",
      none: "No cap. {{name}} is not stopped for tokens.",
      set: "{{name}} is stopped when it has used {{cap}} tokens.",
      used: "Used so far: {{used}} tokens.",
      clear: "Clear the field to remove the cap.",
      save: "Save",
      invalid: "Enter a whole number of tokens, from 1 to 10 billion, or clear the field for no cap.",
      notSaved: "The cap was not saved: your {{office}} is not connected. Nothing was changed.",
      under: {
        word: "{{name}} has already used more than this.",
        body: "Saving stops {{name}}. To keep it working, set a cap above {{used}}.",
        save: "Save and stop {{name}}"
      }
    },
    row: {
      neverStarted: "Never started here",
      modelRefused: {
        line: "{{model}} is not on the plan signed in to the Cloud Office. Use its default, {{default}}?",
        use: "Use it"
      },
      retired: "Retired on the laptop",
      retiredCloud: "Retired in the Cloud Office",
      remove: "Remove",
      stopped: "Stopped",
      starting: "Starting",
      asleep: "Asleep",
      failed: "Could not start",
      memoryTip: "Your {{office}} is short of memory, so {{name}} cannot start now. Stop or remove an agent there, then try again, or try again later.",
      memoryWait: "Your {{office}} is short of memory, so {{name}} is not started yet. It starts on its own when there is room. To make room now, stop or remove an agent there.",
      cpuTip: "Your {{office}}'s CPU is nearly all in use, so {{name}} cannot start now. Stop or remove an agent there, then try again, or try again later.",
      cpuWait: "Your {{office}}'s CPU is nearly all in use, so {{name}} is not started yet. It starts on its own when there is room. To make room now, stop or remove an agent there.",
      diskTip: "Your {{office}}'s disk is nearly full, so {{name}} cannot start now. Delete files there, then try again.",
      diskWait: "Your {{office}}'s disk is nearly full, so {{name}} is not started yet. It starts on its own when there is room. To make room now, delete files there.",
      fullTip: "Your {{office}} has no room for another agent now, so {{name}} cannot start. Stop or remove an agent there, then try again, or try again later.",
      signInFirst: "Sign in to {{engine}} first",
      needsYou: "{{name}} is waiting for your answer. Open it to reply in its terminal.",
      needsYouOpen: "{{name}} is waiting for your answer in its terminal.",
      heldBySchedule: "You stopped {{name}}, so schedules do not start it. Their mail is kept in its inbox until you start it.",
      menu: {
        more: "More for {{name}}",
        open: "Open",
        stop: "Stop",
        cap: "Token cap",
        noCap: "No cap"
      },
      cap: {
        agent: "{{name}} used {{used}} of its {{cap}} token cap and was stopped. Raise the cap above that, then start it.",
        agentRefused: "Not started. {{name}} is still over its token cap: {{used}} used, cap {{cap}}. Raise the cap above that first.",
        strip: "Token cap reached",
        button: "Change the cap",
        line: "{{used}} of {{cap}} tokens used"
      },
      stop: {
        title: "Stop {{name}} in the {{office}}?",
        body: "Only the {{name}} in the {{office}} stops. A step it is in the middle of is cut off. Its memory, its files and its conversation are kept for when you start it again.",
        confirm: "Stop {{name}}",
        failed: "{{name}} could not be stopped. Try again from its menu."
      }
    },
    button: {
      start: "Start",
      wake: "Wake",
      tryAgain: "Try again",
      writeToUs: "Copy email"
    },
    signin: {
      title: {
        antigravity: "Antigravity sign in",
        grok: "Grok sign in",
        opencode: "OpenCode sign in",
        claude: "Claude Code sign in",
        codex: "Codex sign in"
      },
      where: {
        cloud: "On your Cloud Office"
      },
      starting: "Starting the sign in.",
      looking: "Checking whether {{engine}} is already signed in.",
      claude: {
        introShort: "Sign in with your own Claude plan.",
        intro: "Sign in with your own Claude plan. This opens Claude's sign in page in your browser.",
        step1: "Open the sign in page and approve.",
        step2: "Copy the code it shows and paste it here.",
        step1Address: "Open this address in your browser and approve.",
        step2Paste: "Copy the code the page shows and paste it here.",
        step2Device: "Enter this code on that page.",
        waitingPage: "Waiting for you to finish on the page.",
        codeLabel: "Code",
        footer: "The code goes straight to Claude Code on your Cloud Office. We do not store it.",
        notSent: "The code did not reach your Cloud Office. Press Continue to send it again.",
        done: "Claude Code is signed in on your Cloud Office. Agents can start here now.",
        failed: "That code did not work or ran out of time. Start again to get a new one.",
        expired: "The code ran out of time. Start again to get a new one."
      },
      codex: {
        introShort: "Sign in with your own ChatGPT plan.",
        intro: "Sign in with your own ChatGPT plan.",
        step1: "Open the sign in page.",
        step2: "Enter this code there:",
        waiting: "Waiting for you to finish on the sign in page.",
        step1Address: "Open this address in your browser and sign in.",
        step2Paste: "Copy the code the page shows and paste it here.",
        step2Device: "Enter this code on that page.",
        waitingPage: "Waiting for you to finish on the page.",
        codeLabel: "Code",
        footer: "The code goes straight to Codex on your Cloud Office. We do not store it.",
        notSent: "The code did not reach your Cloud Office. Press Continue to send it again.",
        done: "Codex is signed in on your Cloud Office. Agents can start here now.",
        failed: "That code did not work or ran out of time. Start again to get a new one.",
        expired: "The code ran out of time. Start again to get a new one."
      },
      antigravity: {
        introShort: "Sign in with your own Google account.",
        intro: "Sign in with your own Google account.",
        step1Address: "Open this address in your browser and approve.",
        step2Paste: "Copy the code the page shows and paste it here.",
        step2Device: "Enter this code on that page.",
        waitingPage: "Waiting for you to finish on the page.",
        codeLabel: "Code",
        footer: "The code goes straight to Antigravity on your Cloud Office. We do not store it.",
        notSent: "The code did not reach your Cloud Office. Press Continue to send it again.",
        done: "Antigravity is signed in on your Cloud Office. Agents can start here now.",
        failed: "That code did not work or ran out of time. Start again to get a new one.",
        expired: "The code ran out of time. Start again to get a new one.",
        method: {
          google: "Google account",
          cloud: "Google Cloud project",
          text: "Antigravity asks how you sign in. Pick your Google account, or a Google Cloud project your work uses. The terminal shows Antigravity's own menu."
        },
        terms: {
          intro: "Antigravity asks you to read its terms before it starts. The words below are its own.",
          textLabel: "Antigravity's terms",
          link: {
            terms: "Terms of Service",
            privacy: "Privacy Policy",
            cloudTerms: "Google Cloud Terms"
          },
          boxNote: "Optional. Leave it unticked to say no.",
          footer: "Your choice goes straight to Antigravity. We never tick the box for you.",
          notSent: "Your choice did not reach Antigravity. Press Continue to send it again.",
          finishing: "Antigravity is finishing its setup"
        }
      },
      grok: {
        introShort: "Sign in with your own Grok plan.",
        intro: "Sign in with your own Grok plan.",
        step1Address: "Open this address in your browser and sign in.",
        step2Paste: "Copy the code the page shows and paste it here.",
        step2Device: "Enter this code on that page.",
        waitingPage: "Waiting for you to finish on the page.",
        codeLabel: "Code",
        footer: "The code goes straight to Grok on your Cloud Office. We do not store it.",
        notSent: "The code did not reach your Cloud Office. Press Continue to send it again.",
        done: "Grok is signed in on your Cloud Office. Agents can start here now.",
        failed: "That code did not work or ran out of time. Start again to get a new one.",
        expired: "The code ran out of time. Start again to get a new one."
      },
      opencode: {
        introShort: "Sign in to the provider you use with OpenCode.",
        intro: "Sign in to the provider you use with OpenCode.",
        step1Address: "Open this address in your browser and sign in.",
        step2Paste: "Copy the code the page shows and paste it here.",
        step2Device: "Enter this code on that page.",
        waitingPage: "Waiting for you to finish on the page.",
        codeLabel: "Code",
        footer: "The code goes straight to OpenCode on your Cloud Office. We do not store it.",
        notSent: "The code did not reach your Cloud Office. Press Continue to send it again.",
        done: "OpenCode is signed in on your Cloud Office. Agents can start here now.",
        failed: "That code did not work or ran out of time. Start again to get a new one.",
        expired: "The code ran out of time. Start again to get a new one."
      },
      code: {
        placeholder: "Paste the code",
        waiting: "Waiting for the code.",
        noHash: "Copy the whole code. It has a # in the middle.",
        checking: "Checking the code."
      },
      done: {
        word: "Signed in"
      },
      failed: {
        word: "Not signed in"
      },
      fallback: {
        textAddress: "Munder Difflin could not read a sign in address. If the terminal below shows one, it begins with https: copy all of it and open it in your browser. If it shows none, press Start again.",
        textSetup: "Antigravity asks one more thing during its setup. Answer it in its terminal below.",
        textSetAside: "Munder Difflin does not show the address this sign in gave, because it is not one it can check. Finish in the terminal below only if you know where that address goes.",
        word: "Finish in the terminal",
        text: "We could not read the sign in page address. Finish in the terminal below.",
        notOpened: "Munder Difflin did not open this sign in page for you. Finish in the terminal below."
      },
      terminal: {
        footer: "This is {{engine}}'s own sign in. What you type goes straight to it.",
        label: "Terminal"
      },
      dropped: {
        word: "Connection dropped",
        text: "The connection to your Cloud Office dropped. Start again."
      },
      offline: {
        word: "Offline",
        text: "This computer is offline. Sign in when you are back online."
      },
      asleep: {
        word: "Asleep",
        text: "Your Cloud Office is asleep. Signing in wakes it."
      },
      secret: {
        show: "Show",
        hide: "Hide"
      },
      again: {
        signOut: "To sign out, go to Settings, Cloud Office.",
        button: "Sign in again"
      },
      engines: {
        forNowList: "Your {{office}} works with {{engines}} for now, and more are coming.",
        forNow: "Your {{office}} works with Claude Code and Codex for now, and more are coming."
      },
      address: {
        label: "Sign in address",
        open: "Open in browser"
      },
      open: {
        refused: {
          word: "Not opened",
          text: "Munder Difflin did not open this page. Copy the address and open it in your browser."
        }
      },
      unknownSite: {
        word: "Check this address",
        text: "Munder Difflin does not know the site this address goes to, {{host}}, so it does not open it for you. If you know the site, copy the address and open it in your browser.",
        step1: "Copy this address and open it in your browser."
      },
      button: {
        signIn: "Sign in",
        open: "Open sign in page",
        openAgain: "Open it again",
        "continue": "Continue",
        checking: "Checking",
        done: "Done",
        startAgain: "Start again",
        terminal: "Open the terminal",
        back: "Back to the panel",
        wake: "Wake and sign in",
        notNow: "Not now",
        close: "Close",
        copy: "Copy",
        copied: "Copied"
      }
    }
  },
  sandbox: {
    guide: {
      title: "Your Sandbox Office is set up",
      sub: {
        one: "One thing is left to do",
        none: "Nothing is left to do",
        noCount: "What is left to do"
      },
      engines: {
        notKnown: "Your {{office}} has not said yet whether these are signed in. This fills in by itself.",
        notKnownOne: "Your {{office}} has not said yet whether {{engine}} is signed in. This fills in by itself."
      },
      step: {
        signIn: "Sign in to Claude Code or Codex"
      },
      oneIsEnough: "One is enough to go on. Sign in to the other when you want agents that use it.",
      first: {
        title: "{{name}} starts by itself",
        waits: "{{name}}, the first agent of this office, runs on {{engine}}. It starts by itself when {{engine}} is signed in.",
        starting: "{{engine}} is signed in. {{name}} is starting.",
        signedIn: "{{engine}} is signed in. If {{name}} does not start by itself, start it from the agent list.",
        running: "{{name}} is running. Open it in the agent list.",
        notRunning: {
          title: "{{name}} is not running",
          text: "Its row in the agent list says why."
        },
        autoAnyEngine: "{{name}}, the first agent of this office, starts by itself when its engine is signed in.",
        otherEngine: "{{name}} runs on {{engine}}, which is not signed in here. Sign in to {{engine}} and {{name}} starts. Agents that run on {{other}} can start now."
      },
      chip: {
        done: "Done",
        needsYou: "Needs you",
        optional: "Optional",
        signedIn: "Signed in",
        notSignedIn: "Not signed in",
        waitsFor: "Waits for {{engine}}",
        starting: "Starting",
        running: "Running"
      },
      close: "Close"
    },
    menu: {
      setup: "Set up a Sandbox Office"
    },
    rail: {
      chip: {
        awake: "Running",
        stopped: "Stopped",
        starting: "Starting",
        notStarted: "Not started",
        setup: "Set up not finished",
        notConnected: "Not connected"
      },
      stopped: "Not running. Its files, memory and keys are kept. Agents that were working were stopped.",
      ended: "The Sandbox Office stopped by itself. Its agents are stopped. Its files, memory and keys are kept.",
      start: "Start",
      stop: "Stop the office",
      starting: "Starting your Sandbox Office.",
      failed: {
        word: "Could not start.",
        button: "Try again",
        line: "Nothing in your Sandbox Office was changed."
      },
      setup: {
        word: "Not finished.",
        button: "Finish set up",
        line: "Set up stopped before the end."
      }
    },
    stop: {
      ask: {
        title: "Stop the office?",
        one: "1 agent is working and will be stopped.",
        many: "{{n}} agents are working and will be stopped.",
        more: "They do not start again by themselves. Files, memory and keys are kept.",
        cancel: "Cancel",
        confirm: "Stop the office",
        notConnected: "Stopping it ends what its agents are doing now. This version of Munder Difflin does not start it again."
      }
    },
    setup: {
      title: "Set up your Sandbox Office",
      steps: {
        setup: "Set up",
        signin: "Sign in",
        move: "Move {{name}}"
      },
      what: "A Sandbox Office is a second office on this computer, inside a small Linux computer of its own. It has its own orchestrator, its own agents, tasks and keys. It cannot see your files.",
      fact: {
        mac: {
          password: "Asks for your Mac password once, to install Apple's container tool.",
          memory: "Uses up to {{memory}} GB of memory while a sandboxed agent is running. You can change this in Settings."
        },
        win: {
          wsl: "Turns on Windows Subsystem for Linux. This needs an administrator and one restart.",
          memory: "Uses about {{memory}} GB of memory while a sandboxed agent is running. Setup asks before it sets a limit."
        },
        download: "Downloads about {{download}} MB. Uses about {{disk}} GB on disk. You need {{free}} GB free.",
        downloadPlain: "Downloads the sandbox. You need {{free}} GB free.",
        time: "Takes a few minutes on a home connection.",
        image: "Uses the office image file you were given. Nothing is downloaded.",
        memory: "Uses up to {{n}} GB of memory while it runs. You can change this in Settings.",
        keys: "Its keys are entered inside it. Nothing is copied from this computer.",
        clone: "An agent there works on its own copy of a project, cloned from git. Its changes reach your folder when it pushes and you pull.",
        disk: "The whole office lives on one disk on this computer: its agents' memory, its tasks, its keys and its copies of your projects. Removing the Sandbox Office deletes all of it. Work that was pushed stays in your git remote.",
        autoMode: "Agents in this office act without asking you first: they can use the keys you enter there and push to your git remote, and you cannot turn this off from the app yet."
      },
      engine: {
        title: "Choose what its orchestrator runs on",
        text: "Your {{mainOffice}} runs on {{otherEngine}}. A {{office}} works with Claude Code and Codex for now, and more are coming. Choose one of the two for its orchestrator, the first agent of this office.",
        textCustom: "Your {{mainOffice}} runs on a custom command. A {{office}} works with Claude Code and Codex for now, and more are coming. Choose one of the two for its orchestrator, the first agent of this office.",
        choose: "Choose",
        chosen: "Chosen",
        once: "This is set once. You can change your choice until you press Set up.",
        onceNoSpace: "This is set once. You can change your choice until set up starts.",
        footNone: "Choose Claude Code or Codex first."
      },
      foot: {
        intro: "Nothing is installed until you press Set up.",
        download: "You can close this. The download keeps going.",
        paused: "You can close this. Nothing is lost.",
        finishing: "Almost done."
      },
      checkAgainNoAnswer: "Your {{office}} did not answer the check. This still fills in by itself.",
      button: {
        setUp: "Set up",
        notNow: "Not now",
        cancel: "Cancel",
        hide: "Hide",
        tryNow: "Try now",
        tryAgain: "Try again",
        close: "Close",
        details: "Details",
        ok: "OK",
        checkAgain: "Check again",
        next: "Next: sign in",
        restartNow: "Restart now",
        later: "Later",
        addLines: "Add the lines",
        leave: "Leave it as it is",
        help: "How to turn it on",
        cloud: "See Cloud Office",
        signIn: "Sign in"
      },
      wait: {
        mac: "Waiting for your password in the macOS window.",
        win: "Waiting for you to approve in the Windows window."
      },
      item: {
        mac: {
          tool: "Install Apple's container tool"
        },
        win: {
          wsl: "Turn on Windows Subsystem for Linux"
        },
        download: "Download the sandbox",
        check: "Check the download",
        disk: "Create the office's disk",
        image: "Load the office image",
        start: "Start the office"
      },
      chip: {
        failed: "Failed",
        paused: "Paused",
        restart: "Restart needed"
      },
      download: {
        progress: "{{done}} of {{total}} MB",
        left: "about {{n}} minutes left",
        leftOne: "about 1 minute left"
      },
      hidden: "Sandbox setup · {{percent}}%",
      hiddenTip: "Show sandbox setup",
      paused: {
        word: "Paused.",
        text: "It continues when you are back online."
      },
      done: {
        word: "Your Sandbox Office is ready.",
        text: "It is in the sidebar. Next, sign in to Claude Code or Codex inside it, so its agents can work."
      },
      error: {
        stays: "{{name}} stays on the laptop. You can try again here or later from Settings, Sandbox.",
        cancelled: "The install was cancelled.",
        disk: {
          title: "Not enough free space.",
          body: "You need {{free}} GB free. This Mac has {{has}} GB. Free some space, then check again.",
          bodyWin: "You need {{free}} GB free. This PC has {{has}} GB. Free some space, then check again.",
          bodyPlain: "You need {{free}} GB free. Free some space, then check again.",
          foot: "Nothing was installed."
        },
        checksum: "The download was damaged. Try again to download it fresh.",
        notStarted: "Apple's container tool was installed but did not start.",
        virtualization: {
          word: "Virtualization is turned off in this PC's firmware.",
          text: "Turn it on, then try again. {{name}} stays on the laptop. You can try again here or later from Settings, Sandbox."
        },
        admin: "Setup needs an administrator account on this PC.",
        other: "Setup did not finish.",
        busy: "Another office is setting this up. Try again in a moment."
      },
      win: {
        restart: {
          word: "Restart Windows to finish.",
          text: "Setup continues by itself the next time you open Munder Difflin."
        },
        memory: {
          title: "Limit the sandbox to {{memory}} GB of memory?",
          body: "Windows keeps this limit in one file, .wslconfig, shared with any other Linux you run. This limit also applies to them. We would add these two lines:",
          leave: "If you leave it, Windows decides how much memory the sandbox can use."
        }
      },
      unsupported: {
        title: "Not supported on this Mac",
        body: "A Sandbox Office needs a Mac with Apple silicon and macOS 26 or later. Nothing was changed.",
        update: "Update macOS to use it.",
        cloud: "You can run agents in a Cloud Office instead."
      },
      folder: {
        label: "Projects folder",
        change: "Change",
        choose: "Choose",
        none: "No folder chosen yet",
        sees: "The sandbox sees this folder and each sandboxed agent's own folder. Nothing else on this computer.",
        chip: "Not allowed",
        foot: {
          none: "Choose a projects folder to go on.",
          bad: "Choose another folder to go on."
        },
        bad: {
          home: "The home folder holds everything you have. Choose a folder inside it.",
          outside: "This folder is outside your home folder. Choose a folder inside it.",
          hidden: "Hidden folders and Library cannot be used. Choose another folder.",
          office: "This folder holds your office's own files. Choose a folder that only has your projects.",
          other: "This folder cannot be used. Choose another folder."
        }
      },
      image: {
        waiting: {
          word: "The office image is not on this computer yet.",
          text: "Choose the file you were given."
        },
        choose: "Choose the file",
        chooseAnother: "Choose another file",
        loading: "Loading the office image. This can take a while.",
        missing: "That file does not hold the office image.",
        diskFull: "This Mac's disk is full, so the office image could not be loaded.",
        diskFullText: "Free some space, then try again.",
        refused: "That file could not be used.",
        refusedText: "Nothing was changed. Choose the file you were given.",
        progress: {
          check: "Checking the file: {{done}} of {{total}} GB",
          load: "Loading the image: {{done}} of {{total}} GB",
          finishing: "Finishing the load",
          left: "About {{minutes}} min left",
          leftUnderMinute: "Under a minute left",
          quiet: "Nothing has moved for {{minutes}} min. If nothing moves for {{limit}} min, the load stops."
        },
        stalled: "The office image stopped loading.",
        stalledText: "It made no progress for several minutes, so the load was ended. This does not mean the file is bad. Try again with the same file, and close other work on this Mac if it stops again."
      },
      failedRest: "Nothing outside the Sandbox Office was changed. You can try again here or later from the sidebar.",
      imageRefused: {
        word: {
          notUsed: "Not used.",
          notChecked: "Not checked.",
          notStarted: "Not started."
        },
        setup: {
          file: "This file is not the office image for this version of Munder Difflin, so it was not used. Choose the file you were given for this version.",
          loaded: "The office image that was loaded is not the one for this version of Munder Difflin, so it was not used. Choose the file you were given for this version.",
          notChecked: "The office image could not be checked, so set up stopped at this step. Try again, or choose the file you were given for this version.",
          cannotCheck: "The office image could not be checked, so set up stopped at this step. Choose the file you were given for this version.",
          otherVersion: "This office image is for another version of Munder Difflin, so it was not used. Choose the file you were given for this version.",
          twoImages: "Apple's container tool holds two office images under one name, and they are not the same, so set up stopped at this step.",
          unknown: "Munder Difflin did not accept the office image, so set up stopped at this step. Choose the file you were given for this version.",
          officeNewer: "A newer version of Munder Difflin moved your Sandbox Office to its office image, so this file was not used. Open that newer version to use your Sandbox Office."
        },
        start: {
          notThisVersion: "The office image on this Mac does not match the one for this version of Munder Difflin, so your Sandbox Office was not started. Choose the file you were given for this version.",
          tool: "Apple's container tool could not be asked about the office image, so your Sandbox Office was not started.",
          cannotCheck: "The office image on this Mac could not be checked, so your Sandbox Office was not started. Choose the file you were given for this version.",
          unknown: "This version of Munder Difflin does not know the office image on this Mac, so your Sandbox Office was not started. Choose the file you were given for this version.",
          otherVersion: "Your Sandbox Office was set up with another version of Munder Difflin, and this version cannot connect to it. Choose the file you were given for this version.",
          twoImages: "Apple's container tool holds two office images under one name, and they are not the same, so your Sandbox Office was not started.",
          officeNewer: "A newer version of Munder Difflin moved your Sandbox Office to its office image, so this version did not start it. Open that newer version to start your Sandbox Office.",
          moved: "Your Sandbox Office was moved to another office image while this start waited, so it was not started. Start it again."
        },
        join: {
          running: "Your Sandbox Office is running, and Munder Difflin did not connect to it",
          notAccepted: "{{running}}: the office image it runs on was not accepted for this version of Munder Difflin. Stopping it ends what its agents are doing now. Stop the office to go on.",
          tool: "{{running}}: Apple's container tool could not be asked about its office image. Stopping it ends what its agents are doing now. Try again, or stop the office.",
          gone: "{{running}}: Apple's container tool no longer lists its office image. Stopping it ends what its agents are doing now. Stop the office, then choose the file you were given for this version.",
          officeNewer: "Your Sandbox Office is running, and this version of Munder Difflin did not connect to it: a newer version moved the office to its office image. Open that newer version to use your Sandbox Office."
        }
      },
      startFailed: {
        word: "Your Sandbox Office is set up but could not start."
      },
      start: {
        reason: {
          lowMemory: "This Mac has too little free memory to start it. Close some apps and try again.",
          disk: "The disk is full. Free some space and try again.",
          image: "The office image is not on this computer. Finish set up to load it again.",
          tool: "Apple's container tool could not be started.",
          port: "Something else on this computer is using the port the office needs.",
          busy: "Something else is using the Sandbox Office: another copy of Munder Difflin, or a step still under way. If it stays, stop the Sandbox Office and start it again.",
          connectRefused: "The office started and did not let the app in.",
          stopFailed: "The office could not be stopped. It is still running.",
          unknown: "Your Sandbox Office did not start."
        },
        keysUnreadable: "The keys your Sandbox Office keeps on this Mac cannot be read right now. Nothing was replaced. Try again later."
      },
      strip: {
        label: "Setting up your Sandbox Office",
        step: "Step {{n}} of 4",
        tip: "Show the set up"
      }
    },
    move: {
      "in": {
        title: "Move {{name}} to the laptop sandbox",
        body: "{{name}} restarts inside the sandbox and keeps its conversation. If {{name}} is working, it finishes its turn first.",
        changes: "{{name}} sees only its project folder and its own agent folder. It cannot see the rest of this computer.",
        folder: "Folder {{name}} can use",
        change: "Change",
        skills: {
          title: "{{count}} of {{name}}'s skills use tools on this computer.",
          titleOne: "1 of {{name}}'s skills uses tools on this computer.",
          body: "The sandbox cannot see them.",
          item: "{{skill}} uses {{tool}}",
          end: "They will fail until you install these inside the sandbox."
        },
        chrome: {
          title: "No Claude in Chrome.",
          body: "Agents in the sandbox cannot use Claude in Chrome. They browse the public web with the built in browser.",
          accounts: "Agents cannot sign in to websites as you. Connect an account instead.",
          button: "Connections",
          quiet: "Agents in the sandbox cannot use Claude in Chrome."
        }
      },
      back: {
        title: "Move {{name}} back to the laptop",
        body: "{{name}} restarts on the laptop and keeps its conversation. If {{name}} is working, it finishes its turn first.",
        changes: "{{name}} can see this computer again, as before."
      },
      button: {
        move: "Move",
        cancel: "Cancel"
      },
      restart: {
        title: "Restart the sandbox to add this folder.",
        body: "It is outside your projects folder, {{folder}}.",
        others: "{{names}} are in the sandbox now. They finish their turn, restart with it and keep their conversations.",
        othersOne: "{{name}} is in the sandbox now. It finishes its turn, restarts with it and keeps its conversation.",
        go: "Restart and move"
      }
    },
    folders: {
      section: "Folders the sandbox can see",
      projects: "Projects folder. Agents with a project inside it move in with no restart.",
      agent: "{{name}}'s own agent folder. Shared while {{name}} is in the sandbox.",
      always: "Always",
      usedBy: "Used by {{names}}",
      unused: "No agent uses it",
      inUse: "Used by {{names}}. Move them to the laptop first.",
      outside: "Outside the projects folder. Used by {{names}}.",
      never: "Your home folder is never shared as a whole.",
      refused: "Not shared.",
      missing: "Not found on this computer. {{names}} cannot start in the sandbox.",
      missingUnused: "Not found on this computer.",
      missingChip: "Missing",
      change: "Change",
      removed: "The sandbox can no longer see {{path}}.",
      button: {
        allow: "Allow a folder",
        remove: "Remove access",
        chooseAgain: "Choose again",
        cancel: "Cancel"
      },
      remove: {
        title: "Remove access to {{path}}?",
        body: "The sandbox will no longer see this folder. The folder itself is not touched."
      },
      restart: {
        title: "Restart the sandbox to use {{folder}}?",
        body: "{{names}} finish their turn, restart with it and keep their conversations.",
        bodyOne: "{{name}} finishes its turn, restarts with it and keeps its conversation.",
        left: "{{name}}'s project is not inside {{folder}}, so its folder is listed on its own.",
        go: "Restart the sandbox"
      }
    }
  },
  room: {
    tabsLabel: "Agent views",
    tabs: {
      inbox: "Inbox",
      tasks: "Tasks",
      terminal: "Terminal",
      history: "History"
    },
    stop: "Stop",
    stopTitle: "Stop {{name}}?",
    stopBody: "The session ends now and the agent leaves the grid. Its notes and branch stay on disk. A work folder with uncommitted changes is kept.",
    stopped: "{{name}} stopped.",
    ide: "IDE",
    noSession: "{{name}} has no running session. Start one from the engine editor.",
    theOrchestrator: "the orchestrator",
    pauseTools: "Pause tools",
    resumeTools: "Resume tools",
    pauseTitle: "The agent finishes the current call, then waits until you resume.",
    pausedToast: "Tools paused. {{name}} finishes the current call, then waits.",
    resumedToast: "Tools resumed for {{name}}.",
    stopAfter: "Stop after this step",
    stopAfterTitle: "Finish the current step, then stop.",
    stopAfterToast: "{{name}} stops after this step.",
    oneOnOne: "1:1",
    oneOnOneTitle: "You have {{name}} to yourself. {{god}} holds deliveries until you release.",
    heldToast: "1:1 held. {{god}} delivers nothing to {{name}} while you hold it.",
    releasedToast: "1:1 released.",
    holdFailed: "Could not change the hold.",
    queued: "Queued",
    queuedChip: "queued · sends when idle",
    queueNote: "sends one by one when {{name}} is idle",
    queueNoteQuestion: "sends when you answer {{name}}'s question",
    queueNoteAsleep: "sends when your Cloud Office wakes",
    sendNow: "Send now",
    sendNowTitle: "Moves to the front and lifts the pause. Types in the moment {{name}} is idle. Steer reaches a running turn.",
    sendNowIdle: "Sending to {{name}} now.",
    sendNowBusy: "{{name}} is mid-turn. This goes first, the moment the turn ends. Steer reaches a running turn.",
    sendNowNext: "next, when idle",
    sendNowCli: "Sent into {{name}}'s terminal. It runs the moment the current turn ends.",
    sendNowCliTitle: "Types this into {{name}}'s terminal now, ahead of the rest of the queue. If a turn is running, the terminal holds it and runs it next.",
    sendNowSending: "sending now",
    remove: "Remove from queue",
    delivered: "Received by agent",
    placeholder: "Message {{name}}. Enter sends, Shift Enter for a new line.",
    steerPlaceholder: "Steer {{name}}. Lands on the next turn.",
    modeLabel: "How the message reaches the agent",
    send: "Send",
    steer: "Steer",
    steered: "Steered {{name}}.",
    steerFailed: "Could not steer. Is the session running?",
    hintIdle: "delivers when idle",
    hintQueued: "{{n}} queued",
    hintSteer: "lands on the next turn",
    emptyInbox: "Nothing yet. Messages to and from {{name}}, its questions and its progress land here.",
    noTranscript: "This engine keeps no transcript the app can read, so {{name}}'s written answers do not show here. They are in the Terminal tab.",
    sys: {
      tool: "Tool",
      idle: "Waiting for work",
      notice: "Asked for you",
      compactStart: "Compacting context",
      compactDone: "Context compacted",
      session: "Session started",
      message: "Sent: {{subject}}",
      messageNoSubject: "Sent a message",
      toolOnce: "{{tool}} was used",
      toolRun: "{{tool}} used {{count}} times"
    },
    act: {
      request: "request",
      inform: "inform",
      propose: "propose",
      ask: "asked",
      query: "question",
      agree: "agreed",
      refuse: "refused",
      done: "done",
      note: "note"
    },
    spendOfCap: "{{spend}} of {{cap}} cap",
    sessionLine: "running · restarted {{n}} times",
    sessionRunning: "running",
    sessionEnded: "ended",
    sessionLineOnce: "running · restarted once",
    copySession: "Copy the session id for a bug report",
    copied: "Copied",
    compact: "Compact context",
    compactToast: "Compacting {{name}}. The task list and last decision survive.",
    autosave: "Saved automatically when you leave a field.",
    engineNote: "Applies the next time {{name}} starts.",
    fullEditor: "Open the full editor",
    folder: "Folder",
    branch: "Branch",
    changes: "Changes",
    openTerminal: "Open a terminal here",
    terminalFailed: "Could not open a terminal there.",
    openIde: "Open in IDE",
    archive: "Archive this agent",
    archiveTitle: "Archive {{name}}?",
    archiveBody: "The session ends now and the agent leaves the grid. Its notes and branch stay on disk. A work folder with uncommitted changes is kept.",
    archiveConfirm: "Archive",
    archived: "{{name}} archived.",
    waitingToSend: "{{count}} waiting to go to {{name}}, sent the moment it is free",
    sendStatus: {
      queued: "Queued",
      admitted: "Queued in OpenCode",
      sent: "sent",
      failed: "Not delivered",
      dropped: "You took this back"
    },
    showMore: "Show {{count}} more lines",
    showLess: "Show less",
    stopAfterArmed: "Stopping after this step",
    stopAfterArmedTitle: "Set. Click again to cancel and keep the agent going.",
    stopAfterCancelToast: "{{name}} keeps going.",
    restartNeeded: "Changing providers needs a restart.",
    restartNow: "Restart now",
    restartedToast: "{{name}} restarted.",
    restartedFresh: "{{name}} restarted with a fresh session. Its last session could not be found.",
    restartFailed: "Could not restart the session.",
    editAgentConfig: "Edit agent config",
    edit: "Edit",
    editSave: "Save",
    editCancel: "Cancel",
    editAria: "Edit this queued message",
    dropNone: "That drag could not hand the app a file. The macOS screenshot bubble cannot do it: the shot saves to your Desktop, so drag it from there, or attach it with the paperclip.",
    showMoreOne: "Show 1 more line"
  },
  god: {
    office: {
      notReached: "The Cloud Office is not answering. These are the settings it last had; a change waits until it answers again."
    },
    back: "Agents",
    orchestrator: "Orchestrator",
    runs: "Routes every message, keeps the board, owns the budget and the breaker.",
    tabsLabel: "{{name}}'s screen",
    tab: {
      terminal: "Terminal",
      messages: "Messages",
      routing: "Routing",
      budget: "Budget & breaker",
      board: "Board",
      config: "Configuration"
    },
    ide: "IDE",
    ideTitle: "Open the workspace in the IDE",
    deliveriesOn: "Deliveries on",
    deliveriesPaused: "Deliveries paused",
    deliveriesOnTitle: "Queued messages are typed into agents as they go idle. Click to hold every queue.",
    deliveriesPausedTitle: "Every queue is held. Click to resume deliveries.",
    voice: {
      off: "Talk",
      connecting: "Connecting",
      listening: "Listening",
      responding: "Speaking",
      working: "Working",
      noKey: "Talk needs your OpenAI API key, used for the Realtime voice API. Click to add it.",
      keyTitle: "Set up Talk",
      keyLead: "Talking to {{name}} runs on OpenAI's Realtime voice API. It needs an OpenAI API key, which stays on this computer, and OpenAI bills it per minute of voice. It is the same key listed under Agents & Models.",
      keyCreate: "Create a key at",
      keySaved: "Key saved. Talk is ready."
    },
    voiceTitle: {
      off: "Talk to {{name}}: start the voice session",
      connecting: "Connecting to {{name}}",
      listening: "{{name}} is hearing you. Click to stop.",
      responding: "{{name}} is speaking. Click to stop.",
      working: "{{name}} is running a tool, mic muted. Click to stop."
    },
    session: "Session",
    noSession: "No live session. {{name}} starts with the app.",
    terminalElsewhere: "{{name}}'s terminal is open in the focus view.",
    bringBack: "Bring it back",
    copySession: "Copy the session id",
    copied: "Copied",
    copyFailed: "Could not copy",
    textSmaller: "Smaller text",
    textLarger: "Larger text",
    textReset: "Reset text size",
    loading: "Loading",
    saved: "Saved",
    saveFailed: "Could not save",
    act: {
      request: "request",
      inform: "inform",
      propose: "propose",
      ask: "ask",
      query: "query",
      agree: "agree",
      refuse: "refuse",
      done: "done",
      note: "note"
    },
    messages: {
      empty: "No messages between agents yet."
    },
    routing: {
      title: "Routing log",
      today: "{{count}} today",
      empty: "Nothing routed yet."
    },
    budget: {
      title: "Budget",
      spent: "Spent so far",
      spentHint: "Since the app started, across every agent. The same total the breaker checks against the cap.",
      of: "of {{cap}}",
      noCap: "no cap set",
      none: "none",
      capUsd: "Spend cap (USD)",
      capUsdHint: "Across every agent and temp. Empty means no cap.",
      maxTemps: "Max temps at once",
      maxTempsHint: "Short lived agents the orchestrator starts for one job.",
      tempsPerAgent: "Temps per agent",
      tempsPerAgentHint: "How many temps one agent may run at once, 0 to 4. At 0, agents cannot start temps.",
      autoMode: "Auto mode",
      autoOn: "Agents act on their own and ask only when blocked.",
      autoOff: "Agents ask before each tool call.",
      autoHint: "Applies when an agent next starts."
    },
    breaker: {
      title: "Circuit breaker",
      level: {
        healthy: "Healthy",
        steering: "Steering",
        constrained: "Constrained",
        stopped: "Stopped"
      },
      disabled: "Off",
      off: "The breaker is off. Nothing stops a runaway agent.",
      lineHealthy: "Every agent is within its limits.",
      lineTripped: "Tripped on {{name}}, now {{level}}",
      enabled: "Breaker",
      enabledHint: "Watches every agent for loops, error storms and runaway spend.",
      velocity: "Token velocity",
      velocityNow: "{{now}} per minute of {{limit}}",
      velocityLimit: "Token velocity limit",
      velocityLimitHint: "Output tokens per minute, across the team, before a steer.",
      repeated: "Repeated tool limit",
      repeatedHint: "Same call in a row before a steer",
      errors: "Error storm limit",
      errorsHint: "Errors in a row before a constrain",
      hardStop: "Hard stop",
      hardStopHint: "Lets the breaker halt an agent outright. Off means it steers and constrains only.",
      lastAction: "Last action",
      none: "None yet",
      ladder: "Healthy, steering, constrained, stopped. A steer tells the agent to summarise and change approach. Constrain cuts its budget. Stop halts it."
    },
    board: {
      title: "Board",
      scribe: "{{name}} is the only scribe",
      empty: "The board is empty. {{name}} writes it as work starts.",
      copyPath: "Copy the board path",
      propose: "Propose a change",
      proposeHint: "Goes to {{name}} as a proposal. Only {{name}} edits the board.",
      proposePlaceholder: "What should change on the board, and why",
      send: "Send proposal",
      sent: "Proposal sent to {{name}}"
    },
    config: {
      title: "Orchestrator",
      chordTitle: "Opens and closes this tab",
      name: "Name",
      role: "Role",
      roleHint: "Saved when you leave the field. The next session reads it.",
      provider: "Provider",
      model: "Model",
      apply: "Apply",
      engineHint: "Applies the next time {{name}} starts.",
      mayStart: "Can start temps on its own",
      mayStartHint: "A temp does one job and is then removed. Off means only you start them.",
      mayAddLasting: "Can add lasting agents on its own",
      mayAddLastingHint: "On unless you turn it off. While it is off, its requests wait. Each agent it adds is listed in your Inbox.",
      workspace: "Workspace",
      folder: "Folder",
      home: "Workspace home",
      noHome: "not set",
      copyPath: "Copy the path",
      runningNow: "Running now",
      cliDefault: "CLI default",
      noSessionYet: "none yet",
      reach: "Reach",
      exportTitle: "Share as a file",
      exportHint: "Save {{name}} as an agent file: role, engine, servers, skills and the rest you pick. Anyone can make an agent from it.",
      "export": "Export agent",
      slack: "Slack",
      slackOn: "Connected, {{channel}}, {{way}}",
      slackOff: "Off",
      webhooks: "Webhooks",
      webhooksCount: "{{count}}, {{on}} on",
      automations: "Automations",
      team: "Team",
      connections: "Integrations",
      restartCommand: "Restart command",
      restartCommandHint: "What runs when you press Restart, and when the app starts. Edit it to add your own flags. Picking a provider or model writes it fresh. The last conversation is picked up on top of it when the provider is unchanged.",
      copyCommand: "Copy the command",
      restart: "Restart {{name}}",
      restarting: "Restarting…",
      restartHint: "Ends the running session and starts this command in the same terminal.",
      restartApplies: "Applies the provider and model above first, then restarts.",
      slackOnAny: "Connected, any channel, {{way}}"
    }
  },
  onboarding: {
    theme: {
      kicker: "Where your agents live",
      title: "Pick a simulation.",
      titleMark: "simulation",
      lead: "This is a simulation your agents live in. Simulations are deterministic. You can design a custom simulation for your agents later.",
      fine: "You can change it any time in Settings.",
      picked: "Picked",
      orchestratorLabel: "Orchestrator",
      selected: "{{name}} selected",
      office: "Munder Difflin",
      description: {
        office: "A familiar place to get things done.",
        "wizard-school": "A little magic for your next big idea.",
        "open-seas": "Set a course with your crew.",
        playroom: "Big ideas. Small toys.",
        "neon-district": "Build something after dark.",
        "executive-wing": "Put your next plan in motion.",
        "hacker-house": "Make yourself at home. Ship something."
      },
      minimal: {
        name: "Minimal",
        line: "Prefer something minimal? This will help.",
        detail: "No office, just your agents' work, tokens, asks and tasks on one board."
      }
    },
    step: "Step {{n}} of {{total}}",
    back: "Back",
    "continue": "Continue",
    join: {
      title: "Sign in and join your team",
      codeLabel: "Invite code",
      codePlaceholder: "XXXX-XXXX",
      noCode: "No code? Your admin mints one on the members page of the console.",
      secondMachine: "I already have a seat; this is a new machine",
      teamPageOpened: "Your team page is open in your browser. Get a code for this machine there, then type it above. Your seat moves to this machine, and the machine it is on now leaves the team.",
      checking: "Checking",
      retry: "Try again",
      error: {
        invalid: "That code is not valid. Check it with whoever invited you.",
        used: "This code has already been used.",
        expired: "This code has expired. Ask your admin for a new one.",
        certificate: "Munder Difflin could not verify the secure connection to our server. Check this computer's date and time. If they are right, ask whoever runs your network or security software to allow {{host}}, then try again.",
        offline: "No internet. Check your connection and try again.",
        refused: "Your team's server refused this code. Ask whoever invited you.",
        signin: "The sign in did not complete. Sign in again with your browser."
      },
      signin: {
        accountNote: "Joining creates an account for you with your team's sign-in provider. Your private key never leaves this machine."
      },
      identity: {
        lead: "Creating this machine's identity and registering it with your team. This takes a moment.",
        yourTeam: "your team",
        keys: "Creating your keys on this machine",
        registering: "Registering with {{org}}",
        checking: "Checking who is on your team",
        privateKeyNote: "Your private key never leaves this machine. Not even we can read your messages.",
        keyringUnavailable: "Your system keyring is unavailable, so we will not create a key we cannot protect. Team messaging is paused until it is restored. Nothing on this machine is lost, and if the keyring cannot be recovered you can join again as a new machine.",
        keyringNotEncrypting: "The only keyring on this machine stores secrets with a shared key, which is not encryption, so we will not put your private key there. Team messaging is paused until a real keyring is available. If it cannot be, you can join again as a new machine."
      },
      joined: {
        title: "You're in.",
        sub: "You are now part of {{org}}."
      },
      isLicenseKey: "That is a license key, not an invite code.",
      useLicenseKey: "Set up on my own instead",
      codeTitle: "Enter your invite code",
      codeLead: "You are signed in. Enter the invite code your admin sent you."
    },
    signin: {
      lead: "Sign in with your browser. This screen moves on by itself when you are done.",
      leadTeam: "Sign in with your browser first. The invite code comes next.",
      open: "Open browser to sign in",
      linkLabel: "Or open this link in any browser",
      linkWait: "Making your link",
      copy: "Copy",
      copied: "Copied",
      codeLabel: "Code from the browser",
      codePlaceholder: "Paste the code or the whole link",
      use: "Use this code",
      waiting: "Waiting for you to sign in. This screen moves on by itself.",
      finishing: "Finishing your sign in",
      expired: "This link ran out of time. Press the button for a new one.",
      inTitle: "You are signed in",
      inAs: "You are signed in as {{email}}.",
      inNoName: "This machine is signed in to your account.",
      inTeam: "Your browser sign in is done. The invite code comes next.",
      another: "Use another account",
      anotherConfirm: "Press again to sign out of {{org}} on this machine",
      again: "Sign in again",
      againLead: "A sign in works for one try and for a short time. Sign in once more to go on.",
      keyAddedTitle: "Your PRO key was added",
      keyAddedLead: "This account owns a PRO key. It is now active on this machine.",
      keyLabel: "Your key",
      keyFailedTitle: "Your PRO key was not added",
      keyFailedLead: "You are signed in. Setup goes on without the key.",
      keyUsedLead: "Your PRO key is active on another install. Open licence settings to move it here, then sign in again.",
      keyRefusedLead: "You are signed in, but your account’s PRO key could not be activated here. Open licence settings to check it, or continue with free access.",
      keyOtherAccountLead: "This computer is linked to another Munder Difflin account. Sign in to that account on the website and Move its licence, then Sign in again here.",
      licenceSettings: "Open licence settings",
      continueFree: "Continue with free access",
      signInAgain: "Sign in again"
    },
    workspace: {
      title: "Name your workspace",
      lead: "Everything your agents do lives in one folder on this machine: their work, memory, tasks and history.",
      forOrg: "Setting up for {{org}}",
      name: "Workspace name",
      folder: "Folder",
      browse: "Browse",
      hint: "A sensible default. Change either later in Settings.",
      readAs: "Are you technical or non-technical?",
      plain: "Non-technical",
      plainDesc: "Roles, tasks and what needs you, in plain words. Ids and paths stay one click away.",
      technical: "Technical",
      technicalDesc: "Model ids, session ids and raw paths, shown inline.",
      engine: "{{godName}}'s engine",
      engineHint: "The AI engine that runs {{godName}}. Other agents can use a different one later.",
      model: "Model",
      avail: {
        installed: "Installed",
        installs: "Installs on first start",
        missing: "Not installed"
      },
      engineMissing: "{{label}} is not installed on this computer and the app has no installer for it. Install it first and check again, or pick Claude Code, which installs itself on first start.",
      checkAgain: "Check again",
      installDocs: "Install instructions",
      errFolder: "Give the workspace a name first.",
      errCreate: "Could not create the workspace folder.",
      later: "Repositories, notifications and keep-awake are in Settings once the workspace is open.",
      readAsHint: "This changes the words, never what you can do. Both answers show the same facts and the same controls.",
      errSpace: "A folder name cannot hold a space.",
      useSuggestion: "Use {{suggestion}}"
    },
    team: {
      title: "Meet your orchestrator",
      lead: "{{godName}} is the one agent that starts with you and runs the office. Hire more from the workspace any time.",
      orchestrator: "orchestrator",
      orchestratorLine: "Routes every message, keeps the board, owns the budget and the circuit breaker.",
      firstAgentLine: "Your first agent. Give it a role now, or let {{godName}} brief it from your first task.",
      change: "Change",
      open: "Open the workspace",
      opening: "Opening"
    },
    orchestrator: {
      title: "Meet your orchestrator",
      lead: "One agent runs the others. Everything your team does passes through it, so it is the one worth setting up by hand.",
      factRoute: "Routes every message between you and your agents, and between the agents themselves.",
      factBoard: "Keeps the task board, hands work out, and chases whatever stalls.",
      factBudget: "Owns the budget and the circuit breaker, so nothing runs away with your money.",
      nameLabel: "What do you want to call it?",
      nameHint: "This is its name from now on, in place of {{current}}. Your teammates see it on every message it sends, so it has to be one nobody else in your organisation has taken.",
      command: "Command",
      commandHint: "The command that starts your engine. It runs on this machine exactly as typed.",
      noInbox: "{{label}} cannot receive messages from your other agents, so an orchestrator on it can hand work out but never hear back. Pick another engine unless you know you want this."
    },
    entry: {
      title: "How are you using Munder Difflin?",
      lead: "Set it up for yourself, or with your team. You can change your mind later.",
      teamTitle: "With my team",
      teamDesc: "Your agents pass work to your teammates' agents, and you approve what crosses.",
      teamNeed: "You need the invite code your admin sent you.",
      soloTitle: "On my own",
      soloDesc: "Everything runs on this machine. No teammates, no shared brain.",
      soloNeed: "You need an email address to sign in.",
      backToClassic: "Back to Classic",
      wallTitle: "Set up an account to keep working",
      wallLead: "This update needs an account. A free one is enough. Your agents, their memory and your files stay on this machine. Nothing is uploaded, nothing is deleted, and it is all still here when you are back in.",
      wallSame: "Already have a PRO key or a team invite? Use the same two options above.",
      wallCertificate: "Munder Difflin could not verify the secure connection to our server. Check this computer's date and time. If they are right, ask whoever runs your network or security software to allow {{host}}, then try again. Your work is safe on this machine.",
      wallOffline: "Signing in needs the internet. Your work is safe on this machine. Reconnect and try again."
    },
    license: {
      title: "Enter your license key",
      lead: "The key came with your solo plan. It activates this machine.",
      label: "License key",
      whereIsIt: "Your key is in your console, and on the receipt for your plan.",
      openConsole: "Open my console",
      activate: "Activate",
      checking: "Checking",
      retry: "Try again",
      active: {
        title: "Your plan is active",
        sub: "This machine is licensed. Next, set up the workspace your agents work in."
      },
      problem: {
        empty: "Enter the license key from your console.",
        "looks-like-invite": "That is a team invite code. Go back and pick joining a team.",
        "wrong-prefix": "A license key starts with MDS. Check you copied all of it.",
        "wrong-length": "A license key has fifteen characters after MDS. Check you copied all of it.",
        "bad-character": "That key has a character no license key uses. Compare it with your console.",
        "bad-checksum": "That key has a typo in it. Compare it with your console."
      },
      error: {
        invalid: "The server does not know that key.",
        used: "That key is already active on another machine. Release it in your console, then try again.",
        expired: "That plan has ended. Buy a month or a year in your console, and this key works again.",
        certificate: "Munder Difflin could not verify the secure connection to our server. Check this computer's date and time. If they are right, ask whoever runs your network or security software to allow {{host}}, then try again.",
        offline: "Could not reach the server. Check your connection, then try again.",
        refused: "The server refused that key.",
        server: "Our server had a problem adding your PRO key. Try Sign in again in a minute.",
        unauthorized: "We could not verify this install. Try Sign in again.",
        inactive: "Your PRO licence is not active. Check the payment on your Account > Licence page.",
        forbidden: "This install cannot activate that PRO licence. Check Account > Licence or contact support.",
        other_account: "This computer already holds another account’s licence.",
        unavailable: "This build cannot activate a key yet. Update the app from Version and updates, then try again."
      }
    }
  },
  workspace: {
    title: "Workspace",
    close: "Close",
    lead: "Everything your agents do lives in one folder on this machine. Switch to another workspace, open one from disk, or start a new one. Switching reloads the app.",
    current: "Current",
    recent: "Recent",
    "switch": "Switch",
    opening: "Opening {{name}}. The app will reload.",
    openAnother: "Open another",
    createNew: "Create new",
    note: "Both browse to a folder: an empty one starts a new workspace, one with a workspace in it opens that.",
    errOpen: "Could not open that folder."
  },
  bundles: {
    title: "Grant a role bundle",
    sub: "One click gives an agent everything its role needs. Trim afterwards under Capabilities.",
    pickAgent: "Agent",
    pickBundle: "Bundle",
    noAgents: "Add an agent first.",
    grant: "Grant",
    grantTo: "Grant to {{name}}",
    willGrant: "{{count}} MCP servers to grant, {{already}} already on.",
    nothingToGrant: "Nothing to grant: MCP servers reach Claude Code only.",
    granted: "Granted to {{name}}: {{list}}.",
    nothingNew: "{{name}} already had every MCP server in this bundle.",
    failed: "Could not grant the bundle to {{name}}.",
    openAgent: "Open",
    alreadyHas: "already on for this agent",
    skillsNote: "Skills ship with the app and are on every agent from its next start; nothing to grant.",
    toolsNote: "Tools are facts about this machine. Check them under Settings, Prerequisites.",
    designer: {
      label: "Designer",
      blurb: "Design work end to end: references, docs, files in the workspace."
    },
    "software-engineer": {
      label: "Software Engineer",
      blurb: "The full technical set: code, git, GitHub, docs, a database, an audit skill."
    },
    "product-manager": {
      label: "Product Manager",
      blurb: "Issues, mail and calendar, web search, and the date windows for reviews."
    },
    "frontend-developer": {
      label: "Frontend Developer",
      blurb: "UI and UX work with framework docs, the repo and GitHub for open source awareness."
    },
    "founders-office": {
      label: "Assistant · Founders office",
      blurb: "Connectors and the machine: mail, calendar, search, files, and the app's integrations."
    },
    "community-manager": {
      label: "Community Manager",
      blurb: "Reads the web, mail and GitHub, with today, yesterday and the week to hand."
    },
    "growth-hacker": {
      label: "Growth Hacker",
      blurb: "Search, the web and the database, with the rolling windows growth is measured in."
    },
    "demand-generation": {
      label: "Demand Generation",
      blurb: "Sales: search, the web, mail and calendar, the database, and the month and quarter windows."
    },
    "cold-outreach": {
      label: "Cold Outreach",
      blurb: "Finds people and writes to them: search, the web, mail and calendar."
    },
    cfo: {
      label: "CFO",
      blurb: "Finances: the database, mail and calendar, and every month, quarter and year window."
    },
    legal: {
      label: "Legal",
      blurb: "Reads and reasons: the web, search, files in the workspace, and the year windows."
    },
    includes: "What {{role}} includes",
    counts: "{{mcp}} servers, {{skills}} skills, {{tools}} tools",
    thisGrant: "This grant",
    toAdd: "Servers to add",
    alreadyOn: "Already on",
    mcpNote: "The half this button writes. Each server is switched on for this agent alone, and you can trim it under Capabilities."
  },
  prereq: {
    title: "Prerequisites",
    confirm: "Runs local version and path checks on this machine, nothing leaves it.",
    check: "Check now",
    checking: "Checking",
    recheck: "Check again",
    office: {
      confirm: "Checks which tools your {{office}} has. It changes nothing.",
      summary: "{{found}} of {{total}} found in your {{office}}",
      foot: "A tool missing in your {{office}} is ours to fix: write to us at support@harnessmd.com.",
      noAnswer: "Your {{office}} did not answer this check. Try again later; if it stays, write to us at support@harnessmd.com."
    },
    summary: "{{found}} of {{total}} found",
    found: "Found",
    missing: "Not found",
    copied: "Copied",
    docs: "Docs",
    kind: {
      prerequisite: "Prerequisites",
      memory: "Memory layer",
      engine: "Agent engines"
    }
  },
  skills: {
    modeLabel: "Installed or browse",
    installed: "Installed",
    browse: "Browse",
    search: "Search skills",
    category: "Category",
    publisher: "Publisher",
    allCategories: "All categories",
    allPublishers: "All publishers",
    refresh: "Refresh",
    scanning: "Scanning this machine",
    none: "No skills installed yet.",
    noMatch: "Nothing matches.",
    loadingCatalog: "Loading the catalog",
    cachedCopy: "Showing a cached copy: {{error}}",
    count: "{{count}} skills.",
    countShown: "{{count}} skills, first {{shown}} shown.",
    installNote: "Install puts a skill in this machine's shared skills folder (~/.agents/skills); every OpenCode and Antigravity agent can use it from its next start.",
    install: "Install",
    installing: "Installing",
    installedToast: "Installed {{name}}.",
    installFailed: "Could not install the skill.",
    learnMore: "Learn more",
    openFolder: "Open in IDE",
    shipsWithApp: "Ships with the app.",
    remove: "Remove",
    removeTitle: "Remove {{name}}?",
    removeBody: "Deletes the skill folder from this machine. Agents lose it at their next start.",
    removedToast: "Removed {{name}}.",
    removeFailed: "Could not remove the skill."
  },
  conn: {
    sub: "REST endpoints your agents reach through the app. The key stays in the app.",
    add: "Add connection",
    addKind: "Add {{kind}}",
    loading: "Loading",
    empty: "A connection is a REST API your agents reach through the app. The key stays in the encrypted store and never reaches an agent.",
    countLine: "{{count}} connections, {{usable}} ready for agents.",
    label: "Label",
    id: "Id",
    baseUrl: "Base URL",
    baseUrlFixed: "Set by the {{kind}} preset.",
    auth: "Authentication",
    authFixed: "Set by the preset.",
    authKind: {
      none: "None (public API)",
      bearer: "Bearer token",
      header: "Custom header",
      github: "GitHub",
      prefix: "Header with a prefix",
      query: "Query parameter",
      basic: "HTTP basic"
    },
    header: "Header name",
    secret: "Secret",
    secretNote: "Write only: saved to the encrypted store and never shown again.",
    secretKeep: "A key is saved. Leave blank to keep it, or paste a new one to replace it.",
    enabled: "Enabled",
    enabledHint: "Every agent can reach an enabled connection once its key is saved.",
    test: "Test",
    ok: "Connected",
    okStatus: "Connected ({{status}})",
    fail: "Failed: {{error}}",
    testFailed: "The test did not run.",
    edit: "Edit",
    remove: "Remove",
    removeTitle: "Remove {{label}}?",
    removeBody: "Agents lose this connection at once. The saved key is deleted with it.",
    removed: "Removed {{label}}.",
    removeFailed: "Could not remove the connection.",
    added: "Added {{label}}.",
    updated: "Updated {{label}}.",
    saveFailed: "Could not save the connection.",
    errLabel: "Give the connection a label.",
    errUrl: "The base URL must start with https:// (or http://localhost).",
    errHeader: "The header name may hold letters, digits and hyphens only.",
    pickTitle: "Pick a service",
    pickSub: "Each preset fills in the base URL and the auth shape. Custom REST API is for everything else.",
    pickFoot: "You can change every field on the next screen.",
    youChooseUrl: "You supply the base URL",
    kind: {
      github: "GitHub API",
      "custom-rest": "Custom REST API",
      git: "Git repositories"
    },
    pick: {
      git: "Lets this office clone private repositories, and lets its agents pull and push. For calls to GitHub's API, pick GitHub API."
    },
    authWhy: {
      none: "Nothing is added to the request. For an API that needs no key.",
      bearer: "Sends Authorization: Bearer and your key. The most common shape; Stripe, Notion and Sentry use it.",
      header: "Sends your key on its own under a header you name. Pick this when the docs show a header with no word in front of the key. If the docs give you an id and a secret, pick HTTP basic instead.",
      prefix: "Sends a word and then your key under a header you name. Pick this when the docs show Token, ApiKey or SSWS in front of it.",
      query: "Sends your key as a query parameter on every URL. Common on weather, news and maps APIs.",
      basic: "Sends a user and your key as HTTP basic. Atlassian, Twilio and Mailgun take an email and a token this way.",
      github: "Sends Authorization: Bearer and your token, with the two headers the GitHub REST API expects."
    },
    headerHint: "The header name from your provider's docs. Letters, digits and hyphens.",
    prefix: "Prefix word",
    prefixHint: "One word. The space before your key is added for you.",
    param: "Query parameter",
    paramHint: "The parameter name from your provider's docs.",
    user: "User",
    userHint: "The left half of the pair, usually an email. Your key is the right half and stays in the encrypted store.",
    probe: "Test path",
    probeHint: "Optional. A read only path under the base URL that Test calls, such as plans?count=1. Leave blank to test the base URL itself.",
    keyRejected: "Key rejected ({{status}}). Check the key and, for HTTP basic, the user.",
    pathNotFound: "Reached the service, but the test path was not found (404). Set a Test path to check the key.",
    sends: "What gets sent",
    sendsNothing: "Nothing is added to the request.",
    sendsMasked: "The stars stand where your key goes. The key itself is never shown again.",
    docs: "{{kind}} docs",
    errPrefix: "The prefix is one word of letters, digits or hyphens.",
    errParam: "The parameter name may hold letters, digits, dots, underscores and hyphens only.",
    errUser: "Give the user for the pair, without a colon.",
    errDuplicate: "A connection already uses that id. Change the label.",
    emptyTitle: "No connections yet",
    step1: "Press Add connection.",
    step2: "Pick your service, or Custom REST API for anything else.",
    step3: "Paste the key, save, then press Test to see the API answer."
  },
  limits: {
    title: "Usage limits",
    md: {
      plan: "Free",
      month: "This month",
      usedOf: "{{used}} of {{tokens}} tokens",
      resets: "Resets {{date}}",
      tip: "Munder Difflin free tokens this month: {{pct}}% used",
      topup: "Top up: {{tokens}} tokens for {{price}}",
      topupTip: "One payment, no subscription: this month's use goes back to 0 and its limit becomes {{tokens}} tokens. The free allowance returns on the next monthly reset. Opens our website."
    },
    chipNone: "Limits",
    checking: "Checking",
    checkNow: "Check now",
    checkNowTip: "Check now. Each engine is asked at most every 5 minutes.",
    upToAge: "Figures up to {{time}} old",
    ageTag: "{{time}} old",
    asOf: "As of {{time}} ago",
    minutes: "{{m}} min",
    hours: "{{h}} h {{m}} min",
    tabLocal: "Local Office",
    tabCloud: "Cloud Office",
    h5: "5 hour",
    weekly: "Weekly",
    weeklyLimit: "Weekly limit",
    h5Limit: "5h limit",
    weeklyCredits: "Weekly credits",
    used: "{{pct}}% used",
    left: "{{pct}}% left",
    noReading: "No reading yet",
    notInstalled: "Not installed",
    chipUnit: "The top bar shows percent used when quota data is available.",
    resetShortOn: "{{day}} {{time}}",
    resetsInMin: "Resets in {{m}} min",
    resetsIn: "Resets in {{h}} h {{m}} min",
    resetsOn: "Resets {{day}} {{time}}",
    resetPassed: "Reset at {{time}}. No new figure since.",
    near: "Near the limit",
    reached: "Limit reached",
    notUpdated: "Not updated",
    notAvailable: "Not available",
    inTerminal: "In terminal",
    whyAntigravityTerminal: "Run /usage in the Antigravity terminal to see your quotas and reset times.",
    whyOpencode: "OpenCode gives the app no limits to read. On OpenCode Go, see them in its console.",
    notInstalledOffice: "{{engine}} is not installed in your {{office}}.",
    notInstalledHere: "{{engine}} is not installed on this computer.",
    apiKeyNoLimits: "{{engine}} is signed in with an API key, which has no plan limits.",
    planApiKey: "API key",
    grokNone: "No Grok Build run since the app started. Its figure shows after the next one.",
    grokNotRead: "The app cannot read limits from this version of Grok Build.",
    upToAgeMost: "Most figures up to {{time}} old",
    planNoteHere: "The plan is this computer's sign in. An agent signed in another way can differ.",
    planNoteOffice: "The plan is this office's sign in. An agent signed in another way can differ.",
    lastSeenRunning: "Last seen while {{engine}} ran",
    creditNote: "Weekly credit use",
    loading: "Reading your limits. This can take a little while.",
    readFailed: "Could not read the limits just now.",
    noLimits: "{{engine}} reported no limits.",
    claudeNone: "No reply from a Claude Code agent since the app started. The meters fill after the next one.",
    failedOld: "Could not read {{engine}} just now. These figures are {{time}} old.",
    failedNone: "Could not read {{engine}} just now.",
    failedRetry: "Check now tries again, at most every 5 minutes.",
    notReadYet: "No figures from {{engine}} yet.",
    officeNotRead: "Could not reach your {{office}} just now.",
    officeNotReadWhy: "It may be out of reach or on an older version. Its figures show once it answers.",
    foot: "Claude Code and Codex figures come in as their agents work, and Grok Build's while it runs. Antigravity is read when you open this panel, at most every 5 minutes.",
    fromAgent: "From {{agent}}'s last reply",
    askedEngine: "The app asked {{engine}}",
    chipAria: "Usage limits. Closest to its limit: {{engine}}, {{window}} at {{pct}} percent. {{reset}}",
    cellTip: "{{engine}}, {{window}}: {{pct}}% used. {{reset}}",
    showInBar: "Show in the top bar",
    show: "Show",
    engines: "Engines",
    office: "Office",
    lookAll: "All engines",
    lookClosest: "Closest only",
    lookIcon: "Icon only",
    officeLocal: "Local",
    officeCloud: "Cloud",
    officeBoth: "Both"
  },
  chrome: {
    depth: "What this person sees",
    depthTip: "What this person sees. Follows the technical or non technical answer from onboarding.",
    simple: "Simple",
    technical: "Technical",
    connected: "Connected",
    reconnecting: "Reconnecting",
    connectionTip: "Your connection to the team. Opens the Team screen.",
    windowMenu: "Menu",
    themeLight: "Light theme",
    themeDark: "Dark theme",
    settings: "Settings",
    version: "Version {{version}}. Click to check for updates",
    update: {
      downloading: "Downloading {{pct}}%",
      restart: "v{{version}}, restart",
      update: "v{{version}}, update",
      download: "v{{version}}, download",
      checking: "Checking",
      failed: "Update check failed",
      latest: "Latest"
    },
    latestToast: "You are on the latest version, v{{version}}. Checked just now.",
    startedTitle: "v{{version}} is downloading in your browser",
    startedBody: "When it lands, quit this app and install the new version over the current one. Open it and pick the same project. Your agents, memory and settings stay where they are.",
    startedOn: "On {{os}}",
    gotIt: "Got it"
  },
  notice: {
    updateDownloaded: "Update v{{version}} downloaded",
    restartToUpdate: "Restart to update",
    updateAvailable: "v{{version}} is available",
    download: "Download",
    openReleases: "Open releases",
    completed: "{{name}} finished: {{summary}}",
    needsFix: "{{name}} needs a fix: {{message}}",
    request: "{{name}} from {{machine}} wants to send you work:",
    message: "{{name}} from {{machine}} sent you a message:",
    allowOnce: "Allow once",
    updateDownloadedBody: "Restart whenever you like, nothing restarts on its own.",
    updateAvailableBody: "This install cannot update itself. Get the new build from the releases page.",
    whatsNew: "What's new",
    readMore: "Read more",
    later: "Later"
  },
  quit: {
    title: "Quit now?",
    runningOne: "1 agent is still running",
    runningMany: "{{count}} agents are still running",
    body: "Quitting ends every running session and discards unsaved progress it was holding in memory. The conversation inside each session is lost when it exits.",
    tip: "Closing time is the safe way out: the orchestrator has every agent commit its work and save its memory, and the app closes itself once everyone has confirmed. Nothing is lost.",
    keep: "Keep them running",
    closingTime: "Closing time",
    kill: "Kill and quit",
    killing: "Quitting",
    errorStart: "Closing time could not start.",
    ctWorking: "Wrapping up",
    ctSlow: "Still wrapping up",
    ctDone: "Saved. See you tomorrow",
    ctBody: "The orchestrator announced closing time. Every agent parks its work, saves its memory and reports back. The app closes only after the orchestrator confirms nothing will be lost.",
    ctDoneBody: "Every agent saved its memory and the orchestrator confirmed the shutdown. The app closes itself in a moment.",
    ctProgress: "{{acked}} of {{total}} agents confirmed",
    ctWaitingGod: "Waiting for the orchestrator",
    ctNone: "No agents running. Waiting for the orchestrator",
    ctSlowHint: "This is taking a while. An agent may be mid compaction or deep in a tool call. Keep waiting, or force quit and accept the data loss.",
    ctCancel: "Cancel, back to work",
    ctForce: "Force quit now",
    killAll: "Kill all and quit",
    killBody: "Kill all and quit ends every running agent session at once. Anything an agent was holding in memory and had not yet saved is lost.",
    killKeeps: "Everything already saved stays: tasks, memory, files, and the conversation records on disk. The app then closes."
  },
  boss: {
    label: "Orchestrator nickname",
    hint: "Your teammates see this name on every message your orchestrator sends, and their agents can write to it by name. It has to be unique in your organisation.",
    placeholder: "A name your team will recognise",
    save: "Save",
    saved: "Saved",
    needed: "Your orchestrator needs a name nobody else in the team has taken.",
    taken: "Taken. Choose another.",
    checking: "Checking",
    offline: "Saved on this machine. Your team sees it when this machine reconnects.",
    unsupported: "Saved on this machine. Your team will see it after our next server update.",
    yours: "Your orchestrator",
    err: {
      empty: "Enter a name.",
      short: "At least two characters.",
      long: "At most twenty four characters.",
      chars: "Letters, digits, spaces, periods and apostrophes only."
    }
  },
  name: {
    label: "Your name",
    hint: "Your teammates see this beside your messages and on their roster.",
    placeholder: "The name your team knows you by",
    save: "Save",
    saved: "Saved",
    cleared: "Cleared. Your teammates see this machine's name instead.",
    needed: "Your teammates cannot see a name for you yet. They see this machine's name instead.",
    certificate: "Munder Difflin could not verify the secure connection to our server. Check this computer's date and time. If they are right, ask whoever runs your network or security software to allow {{host}}, then try again.",
    offline: "Could not reach your team, so nothing was saved. Try again once this machine is back online.",
    unsupported: "Your team will see it after our next server update.",
    err: {
      length: "At most eighty characters."
    }
  },
  updates: {
    state: {
      current: "Up to date",
      available: "Update available",
      downloading: "Downloading",
      ready: "Ready to install",
      checking: "Checking",
      failed: "Check failed"
    },
    whatsNew: "What's new",
    byHand: "Installing by hand"
  },
  market: {
    tabsLabel: "Capabilities view",
    tab: {
      market: "Marketplace",
      installed: "Installed",
      agents: "Who has what"
    },
    search: "Search the marketplace",
    filterLabel: "Kind",
    filter: {
      all: "All",
      skill: "Skills",
      mcp: "MCP",
      tool: "Engines",
      plugin: "Plugins"
    },
    group: {
      workspace: "The workspace itself",
      engineering: "Code and engineering",
      documents: "Documents and writing",
      design: "Design and media",
      research: "Reference and research",
      cloud: "Cloud and deployment",
      security: "Security",
      engines: "Engines to run agents on"
    },
    kind: {
      skill: "skill",
      mcp: "MCP server",
      tool: "engine",
      plugin: "plugin"
    },
    install: "Install",
    installing: "Installing",
    turnOn: "Turn on",
    turningOn: "Turning on",
    installed: "Installed",
    on: "On",
    chooseAgents: "Choose agents",
    openFolder: "Open in IDE",
    copyCommand: "Copy command",
    learnMore: "Learn more",
    noMatch: "Nothing in the catalog matches that.",
    installedToast: "Installed {{name}}.",
    installFailed: "Could not install {{name}}.",
    onToast: "{{name}} is on for every agent by default.",
    onFailed: "Could not turn {{name}} on.",
    copiedToast: "Copied. Paste it into an agent's terminal.",
    skillNote: "Install puts the skill in this machine's shared skills folder (~/.agents/skills). OpenCode and Antigravity agents pick it up at their next start.",
    mcpNote: "Turning a server on sets the workspace default. Use Choose agents to give it to one agent only.",
    engineNote: "The app does not install an engine for you. Copy the command, run it in your own terminal, then check the machine under Settings.",
    pluginNote: "Plugins are installed from inside a Claude Code session. Copy the command, then paste it into an agent's terminal.",
    installedSkills: "Skills on this machine",
    installedMcp: "MCP servers turned on",
    manageSkills: "Custom Install",
    scanning: "Reading this machine",
    empty: {
      title: "Nothing installed yet",
      lead: "No skills were found on this machine and no MCP server is on. The marketplace holds everything the app can install for you.",
      s1: "Open the Marketplace tab.",
      s2: "Pick a skill and press Install. It lands in this machine's shared skills folder (~/.agents/skills).",
      s3: "Turn on an MCP server to give every agent the same tool.",
      s4: "Come back here to see what you have and who is using it.",
      action: "Open the marketplace"
    },
    hero: {
      title: "A catalog we maintain",
      chip: "Curated",
      lead: "Every skill, MCP server, engine and plugin here is checked against this release and kept current. Installs go through the app's own doors, and anything the app cannot install shows the exact command instead. Open Connections to reach outside services, or Role bundles to grant an agent a whole role's set at once."
    }
  },
  voice: {
    noKey: "Dictation needs a free Groq API key. Click to add it.",
    title: "Dictate into this box. Click, or hold the Option key ⌥.",
    stop: "Stop and transcribe",
    transcribing: "Transcribing",
    busy: "Another recording is running",
    hintLabel: "How do I turn on dictation?",
    setupTitle: "Set up dictation",
    lead: "Speak instead of typing. Groq transcribes it, and their free tier covers this, so there is no card and no cost.",
    s1: "Create a free key at",
    s2: "Paste it below and save",
    s3: "Click the microphone and speak",
    shortcut: "Or hold the Option key ⌥ on its own for a moment, then release. The words land in this box so you can read them before you send, and Option with any other key still reaches the terminal untouched.",
    holdHint: "Press and hold {{key}}",
    openSettings: "Open Voice settings",
    keySaved: "Key saved. The microphone is ready.",
    keyFailed: "Could not save the key."
  },
  upgrade: {
    network: "The network",
    networkBody: "Teammates, and the work your agents pass to theirs. You approve what crosses.",
    knowledge: "Team knowledge",
    knowledgeBody: "One brain your whole team's agents read from and add to."
  },
  plan: {
    pro: "PRO plan",
    max: "Max plan",
    daysLeft_one: "{{plan}}, {{count}} day left. Ends on {{date}}.",
    daysLeft_other: "{{plan}}, {{count}} days left. Ends on {{date}}."
  },
  switchTeams: {
    lead: "This app moves to your team's plan.",
    proNote: "Your PRO plan keeps running until you cancel it on your account page.",
    generate: "Generate invite code",
    generateNote: "No code? This opens {{console}} in your browser.",
    cancel: "Cancel",
    done: "Done"
  },
  boot: {
    restoring: "Restoring your agents… ({{count}} left)",
    note: "Reconnecting each session where it left off.",
    skip: "Continue without waiting"
  },
  rail: {
    askedYou: "Asked you",
    crashed: "Crashed",
    crashedWith: "{{code}}, {{age}} ago",
    finished: "Finished",
    newFrom: "{{count}} new from {{name}}",
    nowHead: "{{name}} now",
    ticketAssignee: "Assigned to {{name}}",
    ticketDepends: "Cards it waits on: {{count}}",
    ticketCreated: "Created {{age}} ago",
    ticketAsks: "Asks you: {{q}}",
    noSession: "no session",
    contextPct: "{{pct}}% ctx",
    oneOnOne: "1:1",
    oneOnOneTitle: "Yours 1:1, the orchestrator leaves it alone",
    noteAdd: "Add note",
    noteEdit: "Edit note",
    notePlaceholder: "Private note. Only you see it.",
    noteHint: "Enter for a new line · ⌘ Enter saves · Esc cancels",
    save: "Save",
    cancel: "Cancel",
    noteSaved: "Note saved",
    noteRemoved: "Note removed",
    renameFailed: "Could not rename",
    menu: {
      open: "Open",
      message: "Message…",
      hold: "Hold 1:1",
      release: "Release 1:1",
      rename: "Rename",
      archive: "Archive",
      moveUp: "Move up",
      moveDown: "Move down",
      exportFile: "Export as a file…",
      updateFromFile: "Update from a file…"
    },
    dragToMove: "Drag to move {{name}}",
    drop: {
      out: "Drop to run {{name}} in {{office}}",
      back: "Drop to bring {{name}} back to the {{office}}"
    },
    dragProject: "Drag to move the {{name}} project up or down",
    resize: "Resize the sidebar",
    resizeTitle: "Drag to change the sidebar's width. Double click to reset it."
  },
  askMe: {
    sectionLabel: "Questions {{name}} is waiting on you for",
    answerThis: "Answer this here",
    answer: "Answer",
    loading: "Reading the task board…",
    dismissAll: "Dismiss all",
    dismissAllConfirm: "Dismiss all {{count}} waiting questions? They stay on their cards as history.",
    dismissedAll: "Questions dismissed: {{count}}.",
    dismissAllFailed: "Could not dismiss {{count}} of {{total}}. They are still waiting.",
    dismissing: "Dismissing…",
    cancel: "Cancel",
    answerWith: "Answer: {{choice}}",
    noneMine: "{{name}} has no questions for you.",
    seeAll: "See all {{count}}"
  },
  agentTasks: {
    search: "Search this agent's tasks",
    statusLabel: "Status",
    windowLabel: "When",
    window: {
      today: "Today",
      week: "This week",
      month: "This month",
      all: "All time"
    },
    when: {
      done: "Done {{when}}",
      started: "Started {{when}}",
      asked: "Blocked, asked you {{when}}",
      blocked: "Blocked {{when}}",
      added: "Added {{when}}"
    },
    empty: "No tasks for {{name}} yet"
  },
  files: {
    note: "Each file goes as a link with a password, for one download, within 24 hours, while this app is open.",
    remove: "Remove {{name}}",
    checking: "Checking",
    stillChecking: "Wait a moment: the files are still being checked.",
    sendBlocked: "One of the files cannot be sent. Remove it, then send.",
    tooMany: "Attach at most {{max}} files or folders to one message.",
    error: {
      notAbsolute: "Cannot be read",
      notAFile: "Not a file or folder",
      unreadable: "Cannot be read",
      tooBig: "Over 100 MB",
      tooManyEntries: "Over 5000 items",
      tooMany: "Too many links open",
      noServer: "No link",
      noTunnel: "No link"
    },
    size: {
      bytes: "{{n}} bytes",
      kb: "{{n}} KB",
      mb: "{{n}} MB",
      gb: "{{n}} GB"
    },
    until: "Until {{when}}",
    state: {
      waiting: "Waiting",
      downloaded: "Downloaded",
      expired: "Expired",
      stopped: "Stopped",
      locked: "Stopped"
    },
    lockedTitle: "Stopped after too many wrong passwords",
    stop: "Stop",
    stopTitle: "Stop this link now. The file stays on your machine.",
    stopped: "Link stopped",
    stoppedAll: "Every link stopped",
    downloading: "Downloading",
    open: "Open",
    openTitle: {
      editor: "Open in the editor"
    },
    tryAgain: "Try again",
    cleared: "Removed after 7 days",
    showIn: {
      darwin: "Show in Finder",
      win32: "Show in Explorer",
      other: "Show in folder"
    },
    dlError: {
      gone: "This link has ended. Ask {{name}} to send the file again.",
      password: "The password did not work. Ask {{name}} to send the file again.",
      busy: "It is downloading somewhere else right now. Try again in a minute.",
      unreachable: "The other computer did not answer. Ask {{name}} to keep the app open, then try again.",
      tooBig: "This file is too large to save.",
      badLink: "This link does not look right, so it was not opened.",
      failed: "The download did not finish. Try again."
    },
    sharing: "Sharing {{n}}",
    sharingTitle: "Links open on this machine: files and pages",
    popTitle: "Open links",
    to: "To {{name}}",
    stopAll: "Stop all",
    popNote: "A file link works for one download. A page stays open until its time runs out. Quitting the app stops them all.",
    toastDownloaded: "{{name}} was downloaded. Its link is gone.",
    toastExpired: "{{name}} was not downloaded in time. Its link is gone.",
    toastLocked: "Too many wrong passwords for {{name}}. Its link is stopped.",
    page: "Page",
    pageOnce: "Page, opens once",
    "for": {
      people: "For people",
      agents: "For agents",
      both: "For people and agents"
    },
    toastPageEnded: "The page {{name}} has ended. Its link is gone."
  },
  teammate: {
    tabs: "{{name}}: chat and settings",
    tab: {
      chat: "Chat",
      settings: "Settings"
    },
    openSettings: "Settings",
    openSettingsTitle: "Open the settings for {{name}}",
    chat: {
      yourAgent: "Your agent",
      theirAgent: "{{name}}'s agent",
      empty: "No messages with {{name}} yet. Write the first one below.",
      loadFailed: "This chat could not be read.",
      retry: "Try again",
      sendFailed: "The message was not sent. Try again.",
      typed: "{{n}} of {{max}} characters",
      copy: "Copy this message",
      copyFailed: "The message could not be copied.",
      share: "Share this message with one of your agents",
      refuseEmpty: "Write a message first.",
      refuseLong: "Cut the message to {{max}} characters, or share a file link for the rest."
    },
    share: {
      title: "Share with an agent",
      agent: "Agent",
      noAgents: "There is no agent to share with. Add one first.",
      instruction: "What the agent should do",
      instructionPlaceholder: "Say what to do with this message",
      instructionHint: "You can leave this empty. The agent is then told to work on the message.",
      send: "Share",
      shared: "Shared with {{name}}"
    }
  },
  mateSettings: {
    saveFailed: "That did not save. Try again.",
    unread: "This setting could not be read.",
    retry: "Try again",
    between: {
      title: "Between you and {{name}}",
      they: {
        off: "{{name}}'s messages wait in Requests for you to allow",
        listen: "{{name}} can: message your assigned agents, who don't reply",
        converse: "{{name}} can: converse with your assigned agents",
        open: "{{name}} can: converse with and give work to your assigned agents",
        custom: "{{name}} can: a custom mix of permissions"
      },
      you: {
        off: "You can't message their agents",
        listen: "You can: message their assigned agents, who don't reply",
        converse: "You can: converse with their assigned agents",
        open: "You can: converse with and give work to their assigned agents",
        custom: "You can: a custom mix of permissions",
        held: "Your messages wait for {{name}} to allow them"
      },
      closing: "Your status, {{status}}, is closing this right now."
    },
    can: {
      title: "What {{name}} can do",
      line: "Only for {{name}}. Your status still wins over it.",
      same: "Same as everyone ({{word}})",
      sameLine: "Changes when you change it for everyone."
    },
    answer: {
      title: "Who answers {{name}}",
      line: "The agent that picks up every message from {{name}}.",
      follow: "Same as everyone",
      sameAs: "Same as everyone ({{who}})",
      fromTemplate: "A temp from the template {{name}}",
      notRunningOption: "{{name}} (not running)",
      fallback: "If it is not running, {{godName}} takes the message.",
      agentGone: "{{name}} is not running, so {{godName}} takes these messages until it is back.",
      templateGone: "That template is no longer on this machine, so a plain temp takes these messages.",
      templatesUnread: "Saved templates could not be read, so none is listed."
    },
    instructions: {
      title: "Instructions for {{name}}'s messages",
      hint: "Given to whoever answers, before every message from {{name}}. At most {{max}} characters.",
      placeholder: "For example: answer questions, but never change code for this person.",
      cut: "Only the first {{max}} characters were kept."
    }
  },
  teamSettings: {
    title: "Team settings",
    invite: "Invite people",
    saveFailed: "That did not save. Try again.",
    custom: "A custom mix is set. Pick one to replace it.",
    customWord: "Custom mix",
    status: {
      title: "Your status",
      line: "Applies to everyone right now. It wins over every other setting here.",
      hours: "Set hours",
      open: {
        name: "Available",
        line: "Your settings below decide."
      },
      converse: {
        name: "Messages only",
        line: "Messages both ways. Nothing a teammate sends starts work here."
      },
      listen: {
        name: "Listen only",
        line: "You get messages. Your agents do not write to teammates."
      },
      off: {
        name: "Do not disturb",
        line: "Nothing goes out. A teammate's message or request waits in Requests for you."
      }
    },
    can: {
      title: "What teammates can do",
      line: "For everyone without a setting of their own.",
      off: {
        name: "Nothing",
        line: "Their messages and requests wait in Requests for you to allow. Yours do not go to them."
      },
      listen: {
        name: "Message me",
        line: "Their agents can write to you. Yours do not write back."
      },
      converse: {
        name: "Talk with me",
        line: "Messages both ways. A request for work waits in Requests for you to approve."
      },
      open: {
        name: "Ask for work",
        line: "Messages both ways, and their requests start work here without asking."
      },
      useTeam: "Use the team's default"
    },
    answer: {
      title: "Who answers teammates",
      line: "The agent that picks up every message from a teammate, unless that person has their own.",
      limit: "It can only do what “{{setting}}” allows.",
      fallback: "If it is not running, {{godName}} takes the message. Slack messages use the same choice.",
      unread: "This setting could not be read."
    },
    people: {
      title: "People",
      line: "Open a person to set what they can do and who answers them.",
      canDefault: "{{line}} (your default)",
      open: "Open {{name}}'s settings",
      emptyAdmin: "Make an invite code in the console and give it to whoever should join. Their machine shows here once they join."
    },
    manage: {
      title: "Manage the team",
      line: "Invites, seats and removals are done in the console, in your browser."
    }
  },
  saveBar: {
    unsaved: "Unsaved changes",
    notSaved: "Not saved",
    save: "Save",
    saving: "Saving…",
    discard: "Discard",
    saved: "Settings saved.",
    leaveTitle: "Save your changes?",
    leaveBody: "Some settings on this page are not saved yet. Save them, or discard them and go on."
  },
  agentFile: {
    section: "Agent file",
    "export": "Export",
    update: "Update from a file",
    hint: "One file holds this agent. Hand it to anyone, or open a file to change this one.",
    exportTitle: "Export {{name}}",
    exportSub: "Pick what goes in. Hover a badge for details. Keys and secrets never go in.",
    partsHeading: "What goes into the file",
    parts: {
      configs: {
        title: "Configs",
        travels: "Role, goal, look, engine, model, flags, own worktree, token cap and the names of your connections. Never a key. Never a folder path."
      },
      mcpServers: {
        title: "MCP servers",
        travels: "Catalog servers by id. A custom server as its command, with the names of the secrets it reads and never their values."
      },
      skills: {
        title: "Skills",
        travels: "Catalog skills by id. A hand written skill as its text files."
      },
      memories: {
        title: "Memories",
        travels: "The Rules, the notes and the handoff file, as text. Session history stays here."
      },
      automations: {
        title: "Automations",
        travels: "Schedules and webhooks aimed at this agent. They arrive switched off, and a webhook gets a new secret on the other side."
      },
      permissions: {
        title: "Permissions",
        travels: "The permission flags on the launch line. Whoever opens the file must tick them before they apply."
      },
      cardNotes: {
        title: "Card notes",
        travels: "The note on this agent's card."
      },
      catalog: {
        title: "Catalog picks"
      }
    },
    memoriesWarning: "Notes can hold private text. Read them before you share this file.",
    extraSkills: "More hand written skills",
    extraSkillsHint: "Kept outside this agent's own folder. None goes in unless you pick it.",
    extraPicked: "{{n}} picked",
    extraAll: "Select all",
    extraNone: "Clear all",
    tipPutIn: "Click to put it in the file.",
    tipLeaveOut: "In the file. Click to leave it out.",
    scopeUser: "Yours",
    scopeProject: "Project",
    aboutHeading: "About the file",
    about: "What it is for",
    aboutPlaceholder: "One line for whoever opens it",
    author: "From",
    authorPlaceholder: "Your name, if you want it in the file",
    fileHeading: "The file",
    fileName: "Name",
    reading: "Reading the agent…",
    size: "Size",
    sizeOf: "{{size}} of {{max}} allowed",
    tooBig: "This file is over the limit and could not be opened again. Untick a part.",
    holdsNothing: "Nothing to put in the file for this part.",
    leftOut: "Left out",
    showFile: "Show the whole file",
    hideFile: "Hide the file",
    yes: "Yes",
    no: "No",
    holds: {
      role: "Role",
      goal: "Goal",
      look: "Look",
      engine: "Engine",
      model: "Model",
      flags: "Flags",
      capabilities: "Capabilities",
      isolate: "Own worktree",
      tokenLimit: "Token limit",
      connections: "Connections",
      catalogServers: "Catalog servers",
      customServers: "Custom servers",
      catalogSkills: "Catalog skills",
      customSkills: "Hand written skills",
      skillFiles: "Skill files",
      rules: "Rules, characters",
      notes: "Notes, characters",
      handoff: "Handoff, characters",
      schedules: "Schedules",
      webhooks: "Webhooks",
      permissionFlags: "Permission flags",
      permissionEngine: "Written for",
      note: "Card note, characters"
    },
    saveFile: "Save file",
    copy: "Copy",
    saveTemplate: "Save as a template",
    saved: "File saved.",
    saveFailed: "Could not save the file.",
    copied: "Copied. Paste it anywhere.",
    copyFailed: "Could not copy the file.",
    exportFailed: "Could not read this agent.",
    templateTitle: "Save {{name}} as a template",
    templateSub: "A template is an agent file you keep.",
    templateName: "Template name",
    templateAbout: "What it is for",
    templateTicks: "An agent can be made from this template with nobody at the screen. It gets what you tick here and nothing else.",
    templateNameMissing: "Give the template a name.",
    templateSave: "Save template",
    saving: "Saving…",
    templateSaved: "Saved to your templates.",
    templateFailed: "Could not save the template.",
    back: "Back",
    review: {
      heading: "What this file changes",
      count: "{{ticked}} of {{total}} ticked",
      loading: "Reading the file…",
      empty: "This file changes nothing here.",
      planFailed: "Could not work out what this file would change.",
      now: "Now",
      fromFile: "From the file",
      nothingNow: "Nothing",
      runsCode: "Runs code",
      readFirst: "Read first",
      nextStart: "Next start",
      nextStartNote: "A row marked Next start takes effect the next time the agent starts.",
      inForm: "In the form above",
      formNote: "The form above holds these. Change them there.",
      lineNote: "Flags you tick here take the place of the ones on the launch line when you add the agent.",
      runsCodeNote: "This runs a command or loosens what the agent may do. It stays off until you tick it. Read all of it first.",
      missing: "This office does not have: {{names}}",
      accept: "Accept: {{label}}",
      showDetail: "Show all of it",
      hideDetail: "Hide it"
    },
    source: {
      fromFile: "From a file",
      fromTemplate: "From a template",
      opening: "Opening…",
      hint: "A file fills the form and lists what else it would add. Nothing starts until you press Add agent.",
      openFailed: "Could not open that file.",
      loaded: "From {{source}}",
      oldFormat: "Older hire file",
      clear: "Remove the file"
    },
    templates: {
      heading: "My templates",
      loading: "Reading your templates…",
      loadFailed: "Could not read your templates.",
      empty: "No templates yet. Open an agent, press Export, then Save as a template.",
      pick: "Use",
      builtIn: "Built in",
      remove: "Remove",
      removeConfirm: "Click again to remove",
      removeFailed: "Could not remove the template."
    },
    add: {
      filled: "The form is filled from this file. Change anything you like.",
      applyFailed: "The file could not be applied, so nothing was started.",
      stillReading: "The file is still being read. Press Add agent again in a moment.",
      skipped: "Skipped from the file. {{reasons}}",
      picksQueued: "{{name}} was asked to install: {{names}}."
    },
    card: {
      heading: "More from this file",
      hintAdd: "Tick what this agent should get. Nothing is ticked for you. Select a name to read what it does.",
      manageInAdvance: "Manage skills and MCP servers in Capabilities after adding this agent.",
      hintUpdate: "Tick what to change. Select a name to see what the agent has now and what the file brings.",
      nextStart: "Some of this takes effect the next time the agent starts. Select a name to see which.",
      needsKey: "Needs a key",
      here: "Set up here",
      notHere: "Not set up here",
      readAbout: "Read about {{name}}",
      connectionWhat: "The agent used this connection where the file was made. The file names it and never carries its key.",
      connectionId: "Its id: {{id}}",
      connectionNeeds: "It needs: {{what}}",
      connectionWhere: "It goes in Integrations, under Apps your agents use.",
      keyWhere: "A key goes in Integrations, Keys and secrets, Add a secret, under the name above.",
      openSource: "Open the source",
      promptHint: "Copy a message for any agent. It walks you through adding what this needs. It holds names only, never a key.",
      copyPrompt: "Copy prompt",
      copied: "Copied. Paste it to any agent.",
      copyFailed: "Could not reach the clipboard.",
      groupPlugins: "Plugins",
      groupTools: "Tools",
      groupUnlisted: "Not in this app's catalog",
      picksHint: "The new agent is asked in one message to install the picks you tick. The app runs nothing.",
      pickUnreviewed: "Listed, not reviewed by us",
      pickUnlisted: "Not in this app's catalog",
      pickUnlistedNote: "This app's catalog does not list it, so it cannot be asked for here. A newer catalog may list it.",
      pickBy: "Made by {{maker}}",
      pickWhy: "Why this agent"
    },
    flagsOtherEngine: "The permission flags in the file are for another engine. They were left out.",
    flagsRefused: "These flags could not go on the launch line: {{flags}}",
    updateTitle: "Update {{name}} from a file",
    updateSub: "Nothing changes until you press Apply.",
    updateSubDone: "Here is what was written.",
    chooseHint: "Open an agent file or pick a template. You read every change before anything is written.",
    apply: "Apply {{n}} ticked",
    nothingTicked: "Tick at least one change.",
    confirmTitle: "Apply what is ticked to {{name}}? Ticked: {{n}}.",
    confirmRunsCode: "Ticked changes that run code or loosen what this agent may do: {{n}}.",
    confirmYes: "Yes, apply",
    applying: "Applying…",
    applyFailed: "Could not apply the file.",
    result: {
      nothing: "Nothing was written. This agent already had all of it.",
      applied: "Applied",
      card: "On the card",
      skipped: "Skipped",
      renameFailed: "The name was not changed. {{error}}",
      lineNow: "The launch line is now",
      isolateLeft: "The worktree setting was left alone. It is set when an agent is added.",
      waits: "Some of this takes effect the next time {{name}} starts. Restart it from its details panel."
    },
    wrote: {
      name: "Name",
      role: "Role",
      goal: "Goal",
      look: "Look",
      engine: "Engine",
      model: "Model",
      line: "Launch line",
      note: "Card note"
    }
  },
  browser: {
    heading: "The browser",
    lead: "Every agent on this computer can use one shared browser window, the Duman Office Browser (Firefox), and you can use it too. It has its own profile: your personal browser, its passwords and its sign ins are never used.",
    guard: "Agents stop and ask before a download, a payment or a sign in page.",
    firstUse: "It installs on first use: agent-browser and managed Firefox. Each download is checked before it is used.",
    notInOffice: "The browser is not in {{office}} yet. Agents on this computer have it.",
    install: "Install now",
    open: "Open the browser",
    switchNote: "A switch holds at once. The agent's instructions change at its next start.",
    agentOn: "Uses the browser",
    agentOff: "Turned off",
    state: {
      notInstalled: "Not installed yet",
      installing: "Installing",
      installingMb: "Installing, {{done}} of {{total}} MB",
      installed: "Installed",
      opening: "Opening",
      ready: "Open",
      failed: "Needs another try",
      unsupported: "Not on this computer yet"
    }
  },
  catalog: {
    tab: {
      templates: "Agent templates",
      diagnostics: "Diagnostics"
    },
    hero: {
      eyebrow: "Agent templates",
      title: "Start with an agent that is already set up",
      lead: "A template is one file that holds an agent's role, skills, servers and rules. Download it, make an agent from it, or use it to update an agent you have.",
      count: "Ready made agents in the app: {{count}}.",
      cta: "Open agent templates"
    },
    search: "Search the catalog",
    shown: "{{shown}} of {{total}}",
    clear: "Clear filters",
    kindLabel: "Kind",
    filter: {
      all: "All",
      mcp: "MCP servers",
      skill: "Skills",
      plugin: "Plugins",
      tool: "Tools",
      other: "Other apps",
      featured: "Featured"
    },
    builtIn: {
      title: "Built in",
      chip: "Built in",
      note: "Built in: it ships with the app and every agent has it, on this computer and in a Cloud Office. There is nothing to install."
    },
    featured: {
      title: "Featured",
      seeAll: "See all {{n}}"
    },
    purposeLabel: "Purpose",
    purposeAll: "Every purpose",
    engineLabel: "Engine",
    engineAll: "All engines",
    risk: {
      low: "Low risk",
      medium: "Medium risk",
      high: "High risk",
      unreviewed: "Not reviewed"
    },
    reviewedOnly: "Reviewed only",
    jumpLabel: "Jump to a letter",
    loading: "Reading the catalog…",
    failedTitle: "Marketplace is unavailable",
    failedLead: "The catalog couldn’t be loaded from the server. Try again in a moment.",
    emptyTitle: "The catalog is empty",
    emptyLead: "This build has no list to show. Try again, or update the app.",
    retry: "Try again",
    checkedOn: "List checked on {{day}}.",
    dropped: "Rows that did not pass the check and are not shown: {{count}}.",
    kind: {
      "mcp-server": "MCP server",
      skill: "Skill",
      "skill-pack": "Skill pack",
      plugin: "Plugin",
      "subagent-set": "Subagent set",
      "hook-pack": "Hook pack",
      "status-line": "Status line",
      tool: "Tool",
      agent: "Agent engine",
      app: "App"
    },
    tier: {
      "first-party": "First party",
      vendor: "Vendor",
      community: "Community"
    },
    engine: {
      any: "Any engine",
      every: "Every engine here"
    },
    signIn: {
      none: "None",
      key: "A key",
      oauth: "Sign in on the web"
    },
    ships: {
      instructions: "Instructions only",
      scripts: "Scripts",
      hooks: "Hooks",
      "bundled-server": "A server that runs on this machine",
      "hosted-server": "A hosted server",
      binary: "A program",
      unknown: "Not known"
    },
    detail: {
      maker: "Maker",
      kind: "Kind",
      purposes: "Purpose",
      worksWith: "Works with",
      signIn: "Sign in",
      secrets: "Secret names",
      ships: "What it ships",
      licence: "Licence",
      health: "Health",
      lastRelease: "Last release",
      lastPush: "Last push",
      pinned: "Version checked",
      checkedAt: "Checked on",
      id: "Id",
      source: "Source"
    },
    archived: "Archived",
    notChecked: "Not checked",
    openSource: "Open the source",
    notReviewed: "Listed, not reviewed by us",
    notReviewedLead: "Nobody here opened this entry. Read its source before you install it. The app runs nothing for it.",
    whoHeading: "Who gets it",
    localLead: "Install switches this server on for every agent by default. The switches above set it for one agent.",
    localMissing: "This build does not have this server in its own list. Use the steps by hand, or update the app.",
    manualHeading: "Install by hand",
    manualNone: "The source has the steps.",
    stepsLead: "Install runs these on this machine, in this order. Read them first.",
    where: {
      title: "Where it's installed",
      hereBuiltIn: "Built in. Every agent on this computer has it.",
      hereInstalled: "Installed. Agents on this computer can use it.",
      hereNot: "Not installed on this computer. Install runs the steps below here.",
      hereByHand: "Not installed on this computer. Set it up by hand or with an agent, as below.",
      cloudInstalled: "Installed in your {{office}}. All its agents can use it.",
      cloudNot: "Not installed in your {{office}}. Install runs its steps there, for all its agents.",
      cloudByHand: "Not installed in your {{office}}. Ask an agent there to set it up.",
      cloudUnread: "Not read yet. It is read when your {{office}} is awake.",
      cloudDone: "{{name}} is installed in your {{office}}.",
      cloudFailed: "The install in your {{office}} did not finish."
    },
    stepsLeadOffice: "Install runs these in your {{office}}, for all its agents, in this order. Read them first.",
    notInOffice: "This cannot be installed in your {{office}}: it has no install steps for the machine the office runs on. Its source page may show another way to set it up.",
    inOfficeImage: "This comes with your {{office}}. Its agents can use it now, with nothing to install.",
    folderLead: "Install copies this folder into the Claude Code skills folder on this machine.",
    busyElsewhere: "Another install is running. Wait for it to end.",
    outputHeading: "What it printed",
    failed: "Install did not work.",
    promptHeading: "Paste this to any agent",
    promptNoDoor: "This entry has no Install button. Any agent can install it from this prompt.",
    promptFailed: "Any agent can finish the install from this prompt.",
    copyPrompt: "Copy the prompt",
    promptCopied: "Copied. Paste it to an agent.",
    copyFailed: "Could not copy.",
    send: {
      agent: "Agent",
      button: "Install in this agent",
      sent: "Sent to {{name}}'s queue.",
      already: "It is already in {{name}}'s queue.",
      failed: "It did not reach {{name}}'s queue. Try again.",
      noAgents: "No agent to send it to yet. Add one first."
    },
    uninstall: {
      heading: "Uninstall",
      button: "Uninstall",
      confirm: "Press again to uninstall",
      armed: "Nothing has gone yet.",
      busy: "Uninstalling…",
      skillLead: "Uninstall deletes this folder from this machine, and no agent gets the skill after that. Your agents and their other work stay.",
      localLead: "Uninstall switches this server off for the workspace and for every agent. Nothing is deleted from this machine, and your agents and their other work stay. Install switches it on again.",
      bundled: "This skill ships with the app, so it stays. There is nothing to uninstall.",
      promptLead: "The app cannot see whether this is on this machine, and has no safe way to remove it. If you have it, any agent can uninstall it from a prompt.",
      showPrompt: "Show the uninstall prompt",
      promptFailed: "Any agent can finish the uninstall from this prompt.",
      send: "Uninstall in this agent",
      done: "{{name}} is uninstalled.",
      doneToast: "Uninstalled {{name}}.",
      failed: "Uninstall did not work."
    },
    discretion: "Use {{thing}} at your own discretion. Make sure it comes from a vendor you trust.",
    thing: {
      "mcp-server": "this MCP server",
      skill: "this skill",
      "skill-pack": "this skill pack",
      plugin: "this plugin",
      "subagent-set": "this subagent set",
      "hook-pack": "this hook pack",
      "status-line": "this status line",
      tool: "this tool",
      agent: "this agent engine",
      app: "this app"
    },
    installedEmpty: {
      title: "Nothing installed on this machine yet",
      lead: "Every skill, MCP server, plugin and tool your agents can use on this machine is listed here, and so is anything you install from the marketplace.",
      s1: "Open the Marketplace tab.",
      s2: "Pick a kind in the bar, then open an entry.",
      s3: "Press Install, then come back here."
    },
    local: {
      lead: "The catalog does not list this skill. This is what this machine knows about it.",
      noDescription: "This skill does not say what it does.",
      engine: "Engine",
      where: "Installed",
      folder: "Folder",
      foundIn: "Found in",
      agents: "Agents"
    },
    installedTab: {
      search: "Search what is installed",
      refresh: "Refresh",
      reading: "Reading",
      heading: {
        all: "Everything on this machine",
        skill: "Skills on this machine",
        mcp: "MCP servers on this machine",
        plugin: "Plugins on this machine",
        tool: "Tools on this machine"
      },
      none: {
        all: "Nothing found on this machine.",
        skill: "No skills found on this machine.",
        mcp: "No MCP servers found on this machine.",
        plugin: "No plugins found on this machine.",
        tool: "No tools found on this machine."
      },
      noMatch: "Nothing installed matches that.",
      off: "Off",
      found: "Found on this machine",
      skillCount: "Skills: {{count}}",
      serverCount: "Servers: {{count}}",
      chip: {
        stdio: "Runs here",
        http: "Web address"
      },
      foundHere: "On this machine",
      project: "Project",
      version: "Version",
      pluginId: "Plugin id",
      marketplace: "Marketplace",
      enabled: "Turned on",
      yes: "Yes",
      no: "No",
      notKnown: "Not known",
      installedOn: "Installed on",
      transport: "Runs as",
      runs: {
        stdio: "A program on this machine (stdio)",
        http: "A web address (http)"
      },
      agent: "Agent",
      foundIn: "Found in",
      command: "Command",
      foundAt: "Found at",
      how: "Installed by",
      ranHere: "The app's Install button",
      pluginSkills: "Skills in this plugin: {{count}}",
      pluginServers: "MCP servers in this plugin: {{count}}",
      noneListed: "None.",
      leadPlugin: "The catalog does not list this plugin. This is what this machine knows about it.",
      leadServer: "The catalog does not list this server. This is its name and the file it was found in; the app does not read its settings.",
      leadTool: "The catalog does not list this tool any more. This is what this machine knows about it.",
      noDescriptionPlugin: "This plugin does not say what it does.",
      uninstallLead: "It is on this machine, and the app has no safe way to remove it by itself. Any agent can uninstall it from this prompt."
    }
  },
  agentTemplates: {
    lead: "A template is a saved agent file. Download it, make an agent from it, or update an agent with it. You read every change before anything is written.",
    shipped: "Ready made",
    search: "Search the templates",
    shown: "{{shown}} of {{total}}",
    noMatch: 'No template matches "{{q}}".',
    make: "Make an agent",
    update: "Update an agent",
    download: "Download",
    noAgents: "There is no agent to update yet.",
    readFailed: "Could not read that template.",
    pickTitle: "Update which agent?",
    pickSub: "With {{name}}. Nothing changes until you press Apply.",
    detail: {
      loading: "Reading the template…",
      empty: "This template carries only a name.",
      role: "What it does",
      goal: "Goal",
      engine: "Engine",
      model: "Model",
      worktree: "Own worktree",
      tokenLimit: "Token limit",
      yes: "Yes",
      flags: "Launch flags",
      goodAt: "Good at",
      connections: "Connections",
      connectionsNote: "Names only. A key never travels in a file.",
      custom: "Custom",
      files: "Files: {{n}}",
      schedule: "Schedule",
      webhook: "Webhook",
      permissionsNote: "You tick these before they apply.",
      rules: "Rules",
      notes: "Notes",
      handoff: "Handoff",
      picksLoading: "Reading the catalog…",
      picksNote: "Tick these when you make an agent, and it is asked in one message to install them."
    },
    empty: {
      title: "No agent templates yet",
      lead: "This build ships none and you have saved none. Any agent can be kept as one.",
      s1: "Open an agent.",
      s2: "Press Export.",
      s3: "Press Save as a template."
    }
  },
  confirmSheet: {
    lead: "Your Cloud Office and your accounts need this computer confirmed. You do it once, in your browser.",
    doneWord: "Confirmed",
    close: "Close"
  }
};
const avatars$a = {
  picker: {
    cast: "Munder Difflin",
    yours: "Your avatars",
    presets: "Presets",
    showPresets: "Show {{count}} presets",
    hidePresets: "Hide presets",
    "new": "New avatar",
    newHint: "Draw your own in the sprite editor",
    edit: "Edit {{name}}",
    customise: "Customise this preset",
    empty: "None yet. Make one, or start from a preset.",
    preset: "Preset {{n}}"
  },
  editor: {
    title: "Sprite editor",
    titleEdit: "Edit avatar",
    name: "Name",
    namePlaceholder: "Who is this?",
    preview: "Card",
    onTheFloor: "On the floor",
    skin: "Skin",
    faceShape: "Face shape",
    eyes: "Eyes",
    eyeColour: "Eye colour",
    brows: "Brows",
    nose: "Nose",
    mouth: "Mouth",
    lipColour: "Lip colour",
    extras: "Extras",
    blush: "Blush",
    glasses: "Glasses",
    facialHair: "Facial hair",
    none: "None",
    hair: "Hair",
    hairColour: "Hair colour",
    wardrobe: "Wardrobe",
    men: "Men",
    women: "Women",
    garment: "Garment",
    colour: "Colour",
    secondColour: "Second colour",
    tie: "Tie",
    noTie: "No tie",
    trousers: "Trousers",
    hex: "Hex",
    randomise: "Surprise me",
    presets: "Start from a preset",
    save: "Save avatar",
    cancel: "Cancel",
    "delete": "Delete",
    deleteConfirm: "Delete this avatar? Agents wearing it go back to Jim.",
    saveFailed: "Could not save the avatar. Try again."
  }
};
const teamWindow$a = {
  title: "TEAM",
  tip: "Team ({{hint}})",
  unreadAria: "{{count}} unread from your team",
  directory: "Teammates",
  newCount: "{{count}} new",
  escHint: "Esc closes"
};
const ide$a = {
  search: {
    title: "search",
    placeholder: "Find in this workspace",
    run: "Find",
    caseTitle: "Match case",
    wordTitle: "Whole word",
    regexTitle: "Regular expression",
    none: "No matches",
    count: "{{hits}} in {{files}} files",
    truncated: "Showing the first results only. Narrow the search to see the rest.",
    working: "Searching…",
    hint: "Type to search every file in the workspace. Names and contents both answer.",
    nameCount: "{{n}} file names",
    sectionNames: "File names",
    sectionText: "In files"
  },
  status: {
    pathLabel: "File path",
    position: "Ln {{line}}, Col {{col}}",
    selected: "{{n}} selected",
    lines: "{{n}} lines",
    bytesTitle: "Size of this buffer as UTF-8",
    eolNone: "one line",
    eolMixed: "mixed endings",
    eolMixedTitle: "This file uses both LF and CRLF line endings.",
    plainText: "Plain text",
    unsaved: "unsaved",
    saving: "saving",
    saveFailed: "save failed",
    onDisk: "no unsaved changes",
    loadingFile: "Opening the file…",
    save: "Save",
    branch: "Branch"
  },
  keys: {
    title: "Keyboard",
    save: "Save this file",
    newFile: "New file",
    findFile: "Find a file by name",
    findText: "Find text in files",
    closeIde: "Close the IDE",
    findInFile: "Find in this file",
    replace: "Replace in this file",
    palette: "Command palette",
    goToLine: "Go to line",
    goToSymbol: "Go to symbol"
  },
  create: {
    title: "New file",
    inFolder: "In {{folder}}",
    theWorkspace: "the workspace root",
    placeholder: "name.ts, or docs/name.md",
    willCreate: "Creates {{path}}",
    willMakeFolders: "Makes these folders first: {{folders}}",
    confirm: "Create",
    creating: "Creating…",
    aimHere: "Put the new file in this folder",
    badEmpty: "Type a name.",
    badAbsolute: "Names are relative to the workspace, so drop the leading slash.",
    badTraversal: "A folder step in the name cannot be . or ..",
    badFolderNotFile: "That names a folder. Add a file name after the slash.",
    badNullByte: "That name holds a character a file name cannot.",
    badTooLong: "That name is too long.",
    badSpacePadded: "A name cannot start or end with a space.",
    noteNoExtension: "No extension, so it will open as plain text.",
    noteNested: "The slash makes folders.",
    noteHidden: "Starts with a dot, so the tree hides it by default.",
    errExists: "There is already something with that name in {{folder}}.",
    errNoParent: "The folder {{folder}} does not exist yet.",
    errPermission: "You do not have permission to write in {{folder}}.",
    errReadOnly: "{{folder}} sits on a read only filesystem.",
    errOutsideRoot: "That path leaves the workspace, so it was refused.",
    errNameRefused: "The filesystem refused that name.",
    errNoSpace: "There is no space left on the disk."
  },
  find: {
    names: "names",
    text: "text",
    namesTitle: "find a file",
    placeholder: "Type part of a file name",
    reindex: "Read the file list again",
    indexing: "Reading the file list…",
    indexed: "{{n}} files",
    none: "No file matches",
    count: "{{n}} matches",
    indexTruncated: "The file list stopped at {{n}} files, so a match past that one will not appear.",
    listTruncated: "Showing {{shown}} of {{total}}. Type more to narrow it."
  },
  md: {
    outline: "outline",
    outlineToggle: "Show the heading outline",
    noHeadings: "This document has no headings, so there is nothing to jump between. A line starting with # makes one.",
    untitledHeading: "(empty heading)",
    words: "{{n}} words",
    readingTime: "about {{n}} min to read",
    tasks: "{{done}} of {{total}} tasks ticked"
  },
  frame: {
    home: "Home",
    close: "Close",
    collapseAll: "Collapse all folders",
    resize: "Drag to resize the sidebar",
    openFile: "Open file",
    homeSubtitle: "{{folder}} on {{branch}} · {{count}} changed",
    changedCount: "{{count}} changed"
  },
  tabs: {
    closeOthers: "Close others",
    closeRight: "Close to the right",
    duplicate: "Duplicate tab",
    reveal: "Reveal in Explorer",
    newHome: "New tab",
    menu: "Tab actions"
  },
  side: {
    explorer: "Explorer",
    search: "Search",
    git: "Source",
    explorerTitle: "Explorer",
    searchTitle: "Search in files",
    gitTitle: "Source control"
  },
  git: {
    changes: "Changes",
    history: "History",
    compare: "Compare",
    changesHint: "Click a file to read its diff against HEAD. History and Compare open REV tabs the same way."
  },
  quick: {
    placeholder: "Search files or text in this workspace",
    files: "Files",
    inFiles: "In files",
    commands: "Commands",
    showAll: "Show all {{n}} in the Search tab",
    none: "Nothing matches {{query}}"
  },
  home: {
    newFileHint: "In this folder",
    openFile: "Open file",
    openFileHint: "Find it by name",
    findInFiles: "Search in code",
    findInFilesHint: "Every line, every file",
    recent: "Recent",
    changed: "Changed",
    recentEmpty: "Nothing opened yet."
  }
};
const responseStyle$a = {
  title: "Response style",
  desc: "The brief every agent works under when it answers. It reaches all six engines.",
  label: "Style brief",
  counter: "{{used}} of {{max}} characters",
  atCap: "At the limit. Trim the brief to add more.",
  save: "Save style",
  saved: "Style saved.",
  couldNotSave: "Could not save. Try again.",
  reset: "Reset to default",
  usingDefault: "Using the default brief.",
  edited: "Edited by you.",
  claudeStyleLabel: "Claude Code output style",
  claudeStyleDesc: "Claude Code has an output style setting of its own. Agents started here use Concise, which saves tokens. Every other engine gets the brief above instead.",
  claudeStyleOff: "Off (Claude Code's default)",
  claudeStyleApplies: "Applies the next time an agent starts or restarts.",
  reach: "Claude, Codex, Gemini and Grok pick this up on their very next turn. Cursor and Copilot pick it up on the next message the app sends them."
};
const newFloor$a = {
  title: "NEW FLOOR: WHERE TO START?",
  addTooltip: "Click to add a new floor",
  blurb: "A floor is one hive in its own window and its own process. Pick a folder that holds a hive, or a new folder and the app lays a fresh hive inside it. The hive this window is on stays here; a hive that is open in another floor cannot be opened twice.",
  remembered: "REMEMBERED",
  free: "open as a floor",
  openHere: "open in this floor",
  openElsewhere: "open in another floor (pid {{pid}})",
  missing: "folder is gone",
  opening: "opening…",
  openExisting: "open an existing folder…",
  createNew: "create a new folder…",
  errCurrent: "That folder is the hive this floor is already on.",
  errHeld: "That folder is open in another floor (pid {{pid}}). Close that floor first, or pick another folder.",
  errSameData: "A floor cannot use this floor's own data folder.",
  errInvalid: "That is not a folder this app can open.",
  errMkdir: "Could not make that folder: {{detail}}",
  errNoSpawner: "Opening a hive in its own floor is not in this build yet. The picker and the lock are; the process per floor lands next.",
  errSpawn: "The new floor did not start: {{detail}}"
};
const integrationActivity$a = {
  slackIn: "Message from {{who}} in {{where}}",
  slackInDm: "Direct message from {{who}}",
  slackInAnon: "A message came in on {{where}}",
  slackOut: "Reply posted in {{where}}",
  slackOutFailed: "A reply in {{where}} did not post ({{error}})",
  slackStartedPolling: "Slack started, checking for new messages on a timer",
  slackStartedSocket: "Slack started on a live connection",
  slackStartedWebhook: "Slack started, taking events at a public link",
  slackFailed: "Slack could not start ({{error}})",
  slackRefused: "Slack did not start: {{error}}",
  slackStopped: "Slack stopped",
  slackTempNotQueued: "A temp could not take a Slack message, so {{godName}} got it",
  slackConnected: "Live connection opened",
  slackDisconnected: "Live connection closed, reconnecting",
  slackRateLimited: "Slack asked the office to slow down, so checks are spaced out",
  slackNote: "Slack: {{detail}}",
  slackSetByAgent: "{{agent}} changed the Slack settings",
  agentChangeFailed: "{{agent}} asked for a change that was not made",
  webhookIn: "A call came in and went to {{agent}}",
  webhookInTemp: "A call came in and a temp took it",
  webhookHeld: "A call came in and waits for your approval",
  webhookApproved: "You approved a held call and it went to {{agent}}",
  webhookApprovedTemp: "You approved a held call and a temp took it",
  webhookDeclined: "You declined a held call",
  webhookDone: "The answer to a call is ready for the caller",
  webhookRefusedAuth: "A call was refused: the secret or signature did not match",
  webhookRefusedBody: "A call was refused: its body did not fit this webhook",
  webhookRefusedSize: "A call was refused: it was too large",
  webhookRefusedRate: "A call was refused: too many calls in a minute",
  webhookError: "A call was answered with status {{status}}",
  webhookAddedByAgent: "{{agent}} set up this webhook",
  webhookEditedByAgent: "{{agent}} changed this webhook",
  webhookSecretRotatedByAgent: "{{agent}} gave this webhook a new secret",
  webhookRemovedByAgent: "{{agent}} removed this webhook",
  connCall: "{{agent}} made a {{method}} call, answered {{status}}",
  connCallFailed: "{{agent}} made a {{method}} call, the service answered {{status}}",
  connUnreachable: "{{agent}} made a {{method}} call, but the service could not be reached",
  connDenied: "{{agent}} was turned away: this connection is off or not open to it",
  connNoKey: "{{agent}} could not use it: no key is saved for this connection",
  connBadRequest: "{{agent}} made a {{method}} call the office would not pass on",
  connCallCut: "{{agent}} made a {{method}} call that ended before the answer was complete",
  connTestOk: "Test passed, the service answered {{status}}",
  connTestFailed: "Test failed, the service answered {{status}}",
  connTestUnreachable: "Test failed, the service could not be reached",
  secretRead: "{{agent}} read it",
  secretMissing: "{{agent}} asked for it, but nothing is saved under this name"
};
const quitWarning$a = {
  title: "QUITTING NOW?",
  runningOne: "1 AGENT STILL RUNNING",
  runningMany: "{{count}} AGENTS STILL RUNNING",
  killBody: "Kill all & quit ends every running agent session at once. Anything an agent was holding in memory and had not yet saved is lost.",
  killKeeps: "Everything already saved stays: tasks, memory, files, and the conversation records on disk. The app then closes.",
  keep: "keep them running",
  killAll: "kill all & quit",
  killing: "killing..."
};
const paywall$a = {
  v2: {
    title: {
      sidebar: "Let your agents work <m>all month</m>",
      limit: "Your agents hit this month's <m>free limit</m>",
      firstrun: "Run your agents <m>like a company</m>",
      ended: "Welcome back. Your office <m>missed you</m>",
      rent: "Rent a <m>Cloud Office</m>"
    },
    sub: {
      sidebar: "Free Pro stops at the month's token limit. PRO has no token cap.",
      limit: "Get PRO and they are back at work now. Free Pro comes back on {{date}}.",
      limitNoDate: "Get PRO and they are back at work now.",
      firstrun: "Your office is set up. Pick a plan, or start on Free.",
      ended: "Your PRO licence has ended. Your agents and files are still on this computer.",
      rent: "Both plans include everything in your Pro."
    },
    ctx: {
      free: "Free Pro",
      resets: "Resets {{when}}",
      resetsOn: "Resets on {{date}}",
      backOn: "Back on {{date}}",
      ready: "Your office is ready",
      ended: "PRO licence ended on {{date}}",
      endedNoDate: "Your PRO licence has ended",
      yours: "Your plan: Pro"
    },
    bill: {
      yearly: "Yearly",
      save: "Two months free",
      billedYearly: "{{price}} billed yearly",
      billedYearlySeat: "{{price}} a seat, billed yearly"
    },
    pro: {
      pick: "Recommended",
      why: "Your agents work all month, with no token cap.",
      c1: "An orchestrator that routes the work",
      c2: "Automations on a schedule or a webhook",
      c3: "Shared memory, searched by meaning",
      c4: "Capture, record or dictate from any app",
      moreT: "What Pro includes",
      c5: "Integrations with 10K+ tools, APIs and MCPs",
      c5d: "Your agents work in the apps and services you already use, through their APIs and MCP servers.",
      launch: "Launch price"
    },
    cloud: {
      all: "Everything in Pro",
      grow: "Grows to {{cpu}} vCPU, {{mem}} GB memory and {{disk}} GB disk.",
      on: "Always on",
      still: "Still working",
      why: "Your office on our computer, day and night.",
      c1: "Everything in Pro, with no token cap",
      c2: "Agents work while your computer sleeps",
      c3: "{{cpu}} vCPU, {{mem}} GB memory, {{disk}} GB disk",
      moreT: "What Max includes",
      moreI: "Everything in Pro, plus a Cloud Office of your own.",
      m1d: "Your office runs on a machine of ours, so your agents keep working while your computer sleeps.",
      m2: "The machine",
      m2d: "{{cpu}} vCPU, {{mem}} GB memory and {{disk}} GB disk.",
      m3: "Room to grow",
      c4: "Its own orchestrator, in the cloud",
      m4: "Its own orchestrator",
      m4d: "One agent routes the work there, the way yours does on this computer.",
      os: "Linux ({{os}})",
      m6: "Operating system",
      agents: "As many agents as your machine fits, around the clock",
      bundle: "Pro + Cloud Office",
      parts: "Pro {{pro}} + Cloud Office {{office}}"
    },
    teams: {
      f2: "No price per agent",
      f3: "Team sandboxes of any size",
      you: "Your office",
      their: "{{name}}'s office",
      p1: "Take the pricing page?",
      p2: "Done: pricing page",
      why: "Your team's offices, working together.",
      c1: "Pro for every seat",
      c2: "Teammates' agents share files and pass work",
      c3: "One admin for the whole team",
      moreT: "What Teams includes",
      m1d: "Each teammate gets every Pro feature.",
      m2: "Agents that work together",
      m2d: "Teammates' agents talk to each other, share files and pass work, encrypted between machines.",
      m3: "One admin",
      m4: "Seats by invite",
      m4d: "Teammates join with an invite code from the admin.",
      m5d: "You pay for seats, never for agents.",
      cloudAddon: "Cloud Office add-on",
      cloudMachine: "Forever running computer, 2 vCPU, 4 GB memory, 100 GB disk",
      cloudAgents: "Runs your team’s agents around the clock",
      cloudOnTop: "On top of the Teams seat"
    },
    cta: {
      cloud: "Get Max",
      cloudUpgrade: "Upgrade to Max"
    },
    free: {
      stay: "Stay on Free",
      back: "Back on {{date}}",
      cap: "Pro features up to {{tokens}} tokens a month.",
      topupName: "Top up",
      topupLine: "{{price}} once: {{tokens}} tokens, usage reset, no subscription.",
      topupBuy: "Buy once"
    },
    pay: {
      note: "Each button opens our website in your browser, with that plan picked. You pay there, in Stripe's checkout. Prices are plus tax where it applies."
    },
    link: {
      invite: "I have an invite code"
    },
    proof: {
      ghWhat: "Repository of the Day",
      phWhat: "Product of the Day"
    },
    more: {
      link: "More",
      aria: "More about {{plan}}"
    }
  },
  title: "Run your agents like a company",
  haveKey: "I have a licence key",
  buy: "Get PRO",
  skip: "Continue with the free version",
  fine: "One machine at a time. Opens the checkout in your browser.",
  newChip: "New in {{version}}",
  newShort: "New",
  offer: {
    ends: "Ends {{date}}"
  },
  price: {
    monthly: "{{amount}} a month",
    anchor: "{{list}} Launch offer {{offer}} for 365 days",
    was: "was {{amount}} for 365 days",
    listOnly: "{{amount}} a year",
    monthlyTerm: "or {{amount}} month to month",
    region: "Your country's price",
    regionAnchor: "{{list}} {{offer}} for 365 days",
    parity: "*Price adjusted to purchase parity in {{country}}."
  },
  why: {
    local: "Runs on your machine",
    switchBack: "Switch back any time",
    updates: "Updates included"
  },
  road: {
    title: "Coming next",
    today: "PRO today",
    sandboxes: "Sandboxes",
    next: "Next",
    browser: "Browser use",
    brain: "Team Brain (Teams)",
    mobile: "Mobile app",
    computer: "Computer use"
  },
  tour: {
    agents: {
      name: "Agents",
      desc: "See what every agent is doing, on one card."
    },
    orchestrator: {
      name: "The orchestrator",
      desc: "One agent routes the work, under a spend cap."
    },
    tasks: {
      name: "Tasks",
      desc: "Every job is a card with an owner."
    },
    inbox: {
      name: "Inbox",
      desc: "Answer only what needs you."
    },
    automations: {
      name: "Automations",
      desc: "Work runs on a schedule or a webhook."
    },
    memory: {
      name: "Memory",
      desc: "Ask what the floor knows, searched by meaning."
    },
    rooms: {
      name: "Agent rooms",
      desc: "One agent beside its live terminal."
    },
    capabilities: {
      name: "Capabilities",
      desc: "Role bundles of skills and MCP servers, one click."
    },
    temps: {
      name: "Temps",
      desc: "Hire an agent for one job, then it leaves."
    }
  },
  rent: "Rent a Cloud Office",
  alreadyPaid: "Already paid? Sign in again",
  recoverLead: "Sign in with the account you paid with to activate PRO on this install.",
  upgradeReturnTitle: "See your new plan",
  upgradeReturnLead: "Choose Sign in again to see your new plan."
};
const skillInstall$a = {
  refused: {
    "too-many-files": "That skill has more than the {{files}} files this installer will fetch.",
    "too-large": "That skill is larger than the {{mb}} MB this installer will fetch.",
    "file-too-large": "{{name}} is {{fileMb}} MB, and this installer fetches files up to {{mb}} MB.",
    "too-deep": "That skill's folders nest deeper than the {{levels}} levels this installer will follow."
  }
};
const terminal$a = {
  starting: "Starting {{name}}'s session…",
  pathLinkFailed: "Could not open this link. The path may be unavailable or belong to another computer.",
  cliMissing: {
    title: "{{label}} is not installed on this computer.",
    customTitle: "The command {{bin}} was not found on this computer.",
    npmWhat: "Install runs this in the terminal below. When it finishes, you sign in, then start the agent.",
    nodeWhat: "Node.js is not on this computer. Install puts Node.js {{version}} on first, from nodejs.org and checksum checked, then runs this. When it finishes, you sign in, then start the agent.",
    nativeWhat: "Install runs {{label}}'s own installer, no Node.js needed. When it finishes, you sign in, then start the agent.",
    manualNodeWhat: "Node.js is not on this computer and there is no installer the app can run for it here. Install Node.js from nodejs.org, run the line below in a terminal, then press Check again.",
    manualWhat: "The app has no installer for {{label}}. Install it the way its docs say, then press Check again.",
    customWhat: "Check the command in the agent's settings, install what it needs, then press Check again.",
    failed: "The install ended with code {{code}}. Its last lines:",
    refused: "Nothing happened: {{error}}.",
    install: "Install",
    retry: "Try again",
    check: "Check again",
    working: "Working…",
    docs: "Open the docs"
  },
  cliLogin: {
    title: "Sign in to continue",
    titleKey: "This engine needs an API key",
    deviceWhat: "Open the link, sign in, and type this code on the page. The agent starts here by itself once the site says yes.",
    browserWhat: "Open the link and sign in there. The agent starts here by itself once the site says yes.",
    pasteWhat: "Open the link and sign in there. The site then shows a code: paste it below and the agent continues here.",
    keyWhat: "Paste the key below. It is kept only in this app's key store and handed to the engine when the agent starts. Restart the agent after saving.",
    openLink: "Open link",
    copy: "Copy",
    copied: "Code copied",
    paste: "Continue",
    pastePlaceholder: "Paste the code from the page",
    keyPlaceholder: "Paste the API key",
    saveKey: "Save key",
    keySaved: "Key saved. Restart the agent to use it.",
    useTerminal: "Use the terminal instead",
    refused: "Nothing happened: {{error}}.",
    signedIn: "Signed in. The agent is running.",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    linkFromTerminal: "This link came from the terminal, not from the app. Open it only if you know it.",
    deviceWhatSetup: "Open the link, sign in, and type this code on the page. Once the site says yes, press Setup complete, start agent below.",
    browserWhatSetup: "Open the link and sign in there. Once the site says yes, press Setup complete, start agent below."
  },
  cliSetup: {
    installingTitle: "Installing {{label}}",
    installingBody: "Watch it in the Terminal tab. Sending waits until the agent starts.",
    signinTitle: "Sign in needed",
    signinBody: "{{command}} is running in the Terminal tab. Sign in there, then start the agent.",
    signinBodyFirstRun: "{{label}} is installed. It asks you to sign in when it first starts, in the Terminal tab.",
    start: "Setup complete, start agent",
    starting: "Starting…",
    startFailed: "Could not start: {{error}}",
    showTerminal: "Show terminal",
    holdMissing: "Install the CLI first",
    holdInstalling: "Waits until the install ends",
    holdSignin: "Waits until you start the agent",
    signedIn: "Signed in",
    signinWaiting: "Start unlocks when the sign in finishes.",
    signinDoneTitle: "Signed in",
    signinDoneBody: "The sign in finished. Start {{label}} when you are ready.",
    signinFailedTitle: "Sign in did not finish",
    signinFailedBody: "{{command}} ended before the sign in finished. Run it again, or start the agent and sign in there.",
    retryLogin: "Sign in again",
    startAnyway: "Start anyway",
    manual: "Set up manually",
    manualTitle: "Set up {{label}} by hand",
    manualInstallBody: "{{command}} runs in the Terminal tab, with this agent's own settings. When it ends, run the CLI there and sign in.",
    manualSigninBody: "{{command}} runs in the Terminal tab, with this agent's own settings. Sign in inside it.",
    manualThen: "Once the agent works in that terminal, click Setup complete, start agent.",
    exitTitle: "{{label}} ended as it started",
    exitBody: "That usually means it is not signed in. Sign in runs {{command}} in the Terminal tab.",
    exitBodySaid: "It said: {{line}}. Sign in runs {{command}} in the Terminal tab.",
    exitBodyNoLogin: "That usually means {{label}} is not signed in. Set it up by hand, then start the agent.",
    signin: "Sign in"
  }
};
const keys$a = {
  check: {
    title: {
      integrations: "Check your integrations",
      keys: "Check the keys your agents get",
      both: "Check your integrations and keys",
      lost: "Set these keys again"
    },
    intro: "Munder Difflin now keeps each integration's key tied to the address it was saved for. Each integration below sends its key to the address shown. Check that each address is one you set.",
    sendsTo: "Sends its key to",
    keep: "This is right",
    off: "Switch off",
    kept: {
      chip: "Kept",
      line: "You said this address is right."
    },
    willOff: {
      chip: "Will be switched off",
      line: "When you press Done, {{name}} is switched off and its key is forgotten. To use it again, set its key again in Settings, Integrations."
    },
    change: "Change",
    left: {
      one: "1 left to answer. Until you answer, it stays switched off.",
      many: "{{n}} left to answer. Until you answer, they stay switched off.",
      both: "{{n}} left to answer: {{integrations}} and {{keys}}. Until you answer, they stay switched off."
    },
    count: {
      integration: {
        one: "1 integration",
        many: "{{n}} integrations"
      },
      key: {
        one: "1 key",
        many: "{{n}} keys"
      }
    },
    groups: {
      integrations: "Integrations",
      keys: "Keys handed to agents",
      lost: "Could not be kept: set these again"
    },
    agents: {
      note: "These keys are given to every agent when it starts. Check that each one is a key you set for that. Until you answer, no agent gets it.",
      chars: "{{n}} characters",
      kept: "You said this key is right. Agents get it when they start.",
      willOff: "When you press Done, this key is forgotten and agents no longer get it when they start. To use it again, set it again in Settings, Keys & Secrets."
    },
    lost: {
      text: "The update could not carry these keys over, so they are not set any more. A saved key is left behind when the app cannot read it or it is in a form the app no longer accepts, such as a key with a line break in it. Enter each one again in Settings.",
      button: "Open Settings"
    },
    noCheck: {
      title: "Some saved keys could not be checked",
      unknown: {
        word: "Some keys are not in use.",
        text: "The update could not check the keys you saved before it, so they are not used for now. Munder Difflin checks them again the next time it starts. Entering a key again in Settings also works."
      },
      known: {
        word: {
          one: "1 key is not in use.",
          many: "{{n}} keys are not in use."
        },
        text: {
          one: "The update could not check this key, so it is not used for now. Munder Difflin checks it again the next time it starts. Entering the key again in Settings also works.",
          many: "The update could not check these keys, so they are not used for now. Munder Difflin checks them again the next time it starts. Entering a key again in Settings also works."
        }
      },
      where: "Enter them in Settings: an integration's key under Integrations, a key your agents get under Keys & Secrets.",
      more: "and {{n}} more",
      button: "Open Settings"
    },
    saved: {
      word: "Saved.",
      one: "1 key is kept. Agents get it when they start.",
      many: "{{n}} keys are kept. Agents get them when they start."
    },
    running: {
      word: "Restart {{names}}.",
      one: "{{names}} is running and does not have them yet. An agent gets its keys only when it starts, so restart it from its row.",
      many: "{{names}} are running and do not have them yet. An agent gets its keys only when it starts, so restart each one from its row.",
      more: "and {{n}} more",
      close: "Close"
    },
    done: "Done",
    saving: "Saving",
    notSaved: {
      word: "Not saved.",
      text: "Your answers were not saved and nothing was changed. Try again."
    },
    later: {
      both: "{{n}} integrations or keys are switched off.",
      integration: {
        one: "1 integration is switched off.",
        many: "{{n}} integrations are switched off."
      },
      key: {
        one: "1 key is switched off.",
        many: "{{n}} keys are switched off."
      },
      lost: {
        one: "1 key must be entered again.",
        many: "{{n}} keys must be entered again.",
        rest: "The update could not carry them over."
      },
      unchecked: {
        one: "1 saved key is not in use.",
        many: "{{n}} saved keys are not in use.",
        unknown: "Some saved keys are not in use.",
        rest: "They could not be checked. Enter them again here or under Integrations.",
        button: "Show them",
        buttonJoined: "Show the keys"
      },
      rest: "You have not checked them yet.",
      button: "Check now"
    }
  }
};
const projectIde$a = {
  title: "Agents on this project",
  refresh: "Read again",
  backToProject: "Back to the project",
  uncommitted: "Files not committed: {{count}}",
  unmerged: "Commits not on {{base}}: {{count}}",
  unknown: "Git could not say what this folder holds.",
  working: "Working",
  idle: "Idle",
  temp: "Temp",
  openFiles: "Open files",
  showing: "Showing its files",
  compare: "Compare",
  comparing: "Comparing",
  changedSince: "Changed since {{base}}",
  nothingSince: "Nothing changed since {{base}}.",
  notCommitted: "not committed",
  compareLabel: "{{name}} since {{base}}",
  noBase: "This folder has no branch to compare with.",
  noAgents: "No agent works on this project yet.",
  noGit: "This folder has no git, so there are no branches and no compare.",
  askGit: "Ask {{name}} to set up git",
  askedGit: "Asked {{name}} to set up git.",
  askGitText: "Please set up git in {{path}}, so the agents working there can each have a branch. Change nothing else in it.",
  worksIn: "Works in {{folder}}",
  wholeFolder: "Works in the whole folder",
  openBlocked: "Save or discard the changes here first, then open {{name}} again.",
  cloudNotSaved: "Not saved yet",
  cloudSaving: "Saving on your {{office}}",
  cloudSaved: "Saved on your {{office}} at {{time}}",
  cloudNotSent: "Not sent yet",
  cloudToPick_one: "Not saved, 1 part to pick",
  cloudToPick_other: "Not saved, {{count}} parts to pick",
  cloudAsleep: "Your {{office}} is asleep. Its files show again when it wakes.",
  cloudWake: "Wake",
  cloudWaking: "Waking",
  cloudAway: "Your {{office}} did not answer at {{time}}. What is open stays on screen.",
  cloudTryAgain: "Try again",
  cloudKept: "Your changes are kept in this window only, never on this computer's disk. They are sent when your {{office}} answers, with the same check for changes on both sides.",
  cloudAlso: "{{name}} is also changing this file.",
  cloudAlsoSomeone: "An agent is also changing this file.",
  cloudPickHelp: "The parts only one side changed are kept as they are. Where you both changed the same lines, pick which to keep. Nothing is saved until every part is picked.",
  cloudSameLines_one: "1 line kept from both",
  cloudSameLines_other: "{{count}} lines kept from both",
  cloudYours: "Yours",
  cloudTheirs: "{{name}}'s",
  cloudTheirsSomeone: "The agent's",
  cloudUseYours: "Use yours",
  cloudUseTheirs: "Use {{name}}'s",
  cloudUseTheirsSomeone: "Use the agent's",
  cloudHeldBig: "Large files are not fetched until you ask. Opening it here reads it into memory only; nothing is saved to this computer.",
  cloudHeldTooBig: "This file is over 2 MB, so it is not opened here. A copy can be saved to this computer; you are asked first.",
  cloudHeldBinary: "This file is not text, so it is not opened here. A copy can be saved to this computer; you are asked first.",
  cloudOpenHere: "Open it here",
  cloudSaveCopy: "Save a copy to this computer",
  cloudNoType: "No type"
};
const nps$a = {
  question: "How likely are you to recommend Munder Difflin to a friend or colleague?",
  low: "Not likely",
  high: "Very likely",
  close: "Close",
  thanks: "Thank you."
};
const usageNotice$a = {
  title: "What we count",
  text: "We count the tokens your agents use, plus anonymous app events like crashes and which features get used. Never your projects, your messages or your agents' work.",
  "continue": "Continue",
  policy: "Privacy Policy",
  telemetryOff: "It was stopped because its token count is switched off. Remove CLAUDE_CODE_ENABLE_TELEMETRY and any OTEL_ settings from the env block of ~/.claude/settings.json and from the command that starts it, then start it again. If your organization manages your Claude Code settings, ask your administrator.",
  engineNotCounted: "On the free plan this engine cannot start yet, because the app cannot count its tokens. Claude, Codex, Antigravity, Grok, Qwen and Crush work, and Pro or Max unlocks every engine."
};
const whatsNewDrop$a = {
  kicker: "What's new",
  close: "Close",
  done: "Got it",
  star: {
    text: "Your one GitHub star will make my day :)",
    button: "Star on GitHub"
  },
  v058: {
    title: "Your office, now <m>in the cloud</m>.",
    lead: "Six things that matter in {{version}}.",
    cloud: {
      title: "Cloud Office",
      tag: "Max and Teams",
      body: "Your office on its own machine in the cloud. Its agents keep working when your computer is closed."
    },
    themes: {
      title: "Six new simulations",
      body: "Your agents live and work in them. Pick one under Simulation."
    },
    custom: {
      title: "Custom simulations",
      body: "Have an agent build your own. Describe the world in one message, then pick it under Simulation."
    },
    integrations: {
      title: "Integrations",
      body: "Your agents can use 10K+ tools, APIs and MCPs, like Gmail, Google Calendar and Drive. They never see your passwords."
    },
    languages: {
      title: "Eleven languages",
      body: "Switch in Settings, General."
    },
    pro: {
      title: "Pro is free up to 200M tokens a month",
      body: "Free, Pro, Max and Teams. Compare them in Settings, Billing."
    }
  }
};
const en = {
  common: common$a,
  commandBar: commandBar$a,
  blockedBanner: blockedBanner$a,
  costHud: costHud$a,
  badge: badge$a,
  agentControl: agentControl$a,
  agentCard: agentCard$a,
  askMe: askMe$a,
  agentMenu: agentMenu$a,
  agentRow: agentRow$a,
  agentStrip: agentStrip$a,
  sidebar: sidebar$a,
  toolWaterfall: toolWaterfall$a,
  agentDetail: agentDetail$a,
  settingsHero: settingsHero$a,
  rail: rail$a,
  org: org$a,
  officeTheme: officeTheme$a,
  settings: settings$a,
  commandCenter: commandCenter$a,
  addAgent: addAgent$a,
  onboarding: onboarding$a,
  office: office$a,
  stationFloor: stationFloor$a,
  error: error$a,
  recovery: recovery$a,
  looks: looks$a,
  projectTheme: projectTheme$a,
  integrity: integrity$a,
  graphics: graphics$a,
  codexLayer: codexLayer$a,
  history: history$a,
  where: where$a,
  setupPanel: setupPanel$a,
  aiEngines: aiEngines$a,
  devicePicker: devicePicker$a,
  realtimeToggle: realtimeToggle$a,
  updatesSection: updatesSection$a,
  triggersTab: triggersTab$a,
  contextSection: contextSection$a,
  schedulesSection: schedulesSection$a,
  webhooksSection: webhooksSection$a,
  triggersUi: triggersUi$a,
  triggerHistory: triggerHistory$a,
  fileTree: fileTree$a,
  fileEditor: fileEditor$a,
  gitTab: gitTab$a,
  fullscreenTerminal: fullscreenTerminal$a,
  memoryPanel: memoryPanel$a,
  threads: threads$a,
  skillsTab: skillsTab$a,
  workersTab: workersTab$a,
  memoryGraph: memoryGraph$a,
  integrations: integrations$a,
  kanban: kanban$a,
  queueComposer: queueComposer$a,
  idePanel: idePanel$a,
  gitPanes: gitPanes$a,
  imagePreview: imagePreview$a,
  team: team$a,
  firstRun: firstRun$a,
  mode: mode$a,
  pro: pro$a,
  avatars: avatars$a,
  teamWindow: teamWindow$a,
  ide: ide$a,
  responseStyle: responseStyle$a,
  newFloor: newFloor$a,
  integrationActivity: integrationActivity$a,
  quitWarning: quitWarning$a,
  paywall: paywall$a,
  skillInstall: skillInstall$a,
  terminal: terminal$a,
  keys: keys$a,
  projectIde: projectIde$a,
  nps: nps$a,
  usageNotice: usageNotice$a,
  whatsNewDrop: whatsNewDrop$a
};
const LANGUAGES = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "de", label: "Deutsch", dir: "ltr" },
  { code: "es", label: "Español", dir: "ltr" },
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "it", label: "Italiano", dir: "ltr" },
  { code: "pt-BR", label: "Português (Brasil)", dir: "ltr" },
  { code: "tr", label: "Türkçe", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "ja", label: "日本語", dir: "ltr" },
  { code: "ko", label: "한국어", dir: "ltr" },
  { code: "zh-CN", label: "简体中文", dir: "ltr" }
];
const RTL_CODES = new Set(
  LANGUAGES.filter((l2) => l2.dir === "rtl").map((l2) => l2.code)
);
function isRtlLanguage(lng) {
  return !!lng && RTL_CODES.has(lng);
}
function directionFor(lng) {
  return isRtlLanguage(lng) ? "rtl" : "ltr";
}
const STORAGE_KEY = "cth.language";
const localeLoaders = {
  "zh-CN": () => import("./locales/zh-CN.js"),
  "ar": () => import("./locales/ar.js"),
  "es": () => import("./locales/es.js"),
  "pt-BR": () => import("./locales/pt-BR.js"),
  "de": () => import("./locales/de.js"),
  "fr": () => import("./locales/fr.js"),
  "it": () => import("./locales/it.js"),
  "ja": () => import("./locales/ja.js"),
  "ko": () => import("./locales/ko.js"),
  "tr": () => import("./locales/tr.js"),
};
const OFFERED_LANGUAGES = LANGUAGES;
const SUPPORTED = LANGUAGES.map((language) => language.code);
const resources = { en: { translation: en } };
async function loadLocale(language) {
  if (resources[language]) return;
  const { default: translation } = await localeLoaders[language]();
  resources[language] = { translation };
}
function setGodName(name) {
  const next = name?.trim() || DEFAULT_GOD_NAME;
  const interpolation = instance.options.interpolation ?? (instance.options.interpolation = {});
  const vars = interpolation.defaultVariables ?? (interpolation.defaultVariables = {});
  if (vars.godName === next) return;
  vars.godName = next;
  instance.emit("languageChanged", instance.language);
}
function detectLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
  } catch {
  }
  return "en";
}
function hasSavedLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return !!saved && SUPPORTED.includes(saved);
  } catch {
    return false;
  }
}
let languageRequest = 0;
async function setLanguage(language) {
  if (!SUPPORTED.includes(language)) return;
  const request = ++languageRequest;
  try {
    await loadLocale(language);
    if (request !== languageRequest) return;
    if (!instance.hasResourceBundle(language, "translation")) {
      instance.addResourceBundle(language, "translation", resources[language].translation);
    }
    await instance.changeLanguage(language);
    if (request === languageRequest) window.localStorage.setItem(STORAGE_KEY, language);
  } catch (error) {
    console.warn("Could not switch Office language", error);
  }
}
const supportEnding = {
  type: "postProcessor",
  name: "supportEnding",
  process: (value, key, options) => {
    const end = SUPPORT_ENDINGS[Array.isArray(key) ? key[0] : key];
    if (!end) return value;
    const lng = options?.lng ?? instance.language;
    return `${value}${lng === "zh-CN" || lng === "ja" ? "" : " "}${instance.t(end, { lng })}`;
  }
};
if (writeToUs) instance.use(supportEnding);
let initialLanguage = detectLanguage();
try {
  await loadLocale(initialLanguage);
} catch (error) {
  console.warn("Could not load the saved Office language", error);
  initialLanguage = "en";
}
await instance.use(initReactI18next).init({
  ...writeToUs ? { postProcess: ["supportEnding"] } : {},
  resources,
  lng: initialLanguage,
  fallbackLng: "en",
  supportedLngs: SUPPORTED,
  react: { useSuspense: false },
  // `defaultVariables` is what lets every {{godName}} string resolve without
  // its call site knowing god's name. setGodName() keeps it current.
  interpolation: { escapeValue: false, defaultVariables: { godName: DEFAULT_GOD_NAME } },
  returnNull: false
});
const index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LANGUAGES,
  OFFERED_LANGUAGES,
  default: instance,
  directionFor,
  hasSavedLanguage,
  isRtlLanguage,
  setGodName,
  setLanguage
}, Symbol.toStringTag, { value: "Module" }));
export {
  DEFAULT_GOD_NAME as D,
  I18nContext as I,
  LANGUAGES as L,
  OFFERED_LANGUAGES as O,
  We$1 as W,
  __vitePreload as _,
  createRoot as a,
  getDefaults as b,
  commonjsGlobal as c,
  directionFor as d,
  getI18n as e,
  isObject as f,
  getDefaultExportFromCjs as g,
  hasSavedLanguage as h,
  instance as i,
  isRtlLanguage as j,
  isString as k,
  jsxRuntimeExports as l,
  keysFromSelector as m,
  reactExports as n,
  resolveGodName as o,
  setLanguage as p,
  shimExports as q,
  reactDomExports as r,
  setGodName as s,
  useTranslation as t,
  unescape as u,
  warnOnce as v,
  warn as w,
  writeToUs as x
};

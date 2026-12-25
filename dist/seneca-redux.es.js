import nr, { createContext as e, useContext as ar } from "react";
// node_modules/redux/dist/redux.mjs
function X(e) {
	return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var i = typeof Symbol == "function" && Symbol.observable || "@@observable", a = () => Math.random().toString(36).substring(7).split("").join("."), o = {
	INIT: `@@redux/INIT${/* @__PURE__ */ a()}`,
	REPLACE: `@@redux/REPLACE${/* @__PURE__ */ a()}`,
	PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${a()}`
};
function s(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function c(e) {
	let t = typeof e;
	return process.env.NODE_ENV !== "production" && (t = function(e) {
		if (e === void 0) return "undefined";
		if (e === null) return "null";
		let t = typeof e;
		switch (t) {
			case "boolean":
			case "string":
			case "number":
			case "symbol":
			case "function": return t;
		}
		if (Array.isArray(e)) return "array";
		if (e instanceof Date || typeof e.toDateString == "function" && typeof e.getDate == "function" && typeof e.setDate == "function") return "date";
		if (e instanceof Error || typeof e.message == "string" && e.constructor && typeof e.constructor.stackTraceLimit == "number") return "error";
		let n = typeof e.constructor == "function" ? e.constructor.name : null;
		switch (n) {
			case "Symbol":
			case "Promise":
			case "WeakMap":
			case "WeakSet":
			case "Map":
			case "Set": return n;
		}
		return Object.prototype.toString.call(e).slice(8, -1).toLowerCase().replace(/\s/g, "");
	}(e)), t;
}
function l(e, t, n) {
	if (typeof e != "function") throw Error(process.env.NODE_ENV === "production" ? X(2) : `Expected the root reducer to be a function. Instead, received: '${c(e)}'`);
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(process.env.NODE_ENV === "production" ? X(0) : "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.");
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(process.env.NODE_ENV === "production" ? X(1) : `Expected the enhancer to be a function. Instead, received: '${c(n)}'`);
		return n(l)(e, t);
	}
	let r = e, a = t, u = /* @__PURE__ */ new Map(), d = u, f = 0, p = !1;
	function m() {
		d === u && (d = /* @__PURE__ */ new Map(), u.forEach((e, t) => {
			d.set(t, e);
		}));
	}
	function h() {
		if (p) throw Error(process.env.NODE_ENV === "production" ? X(3) : "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.");
		return a;
	}
	function g(e) {
		if (typeof e != "function") throw Error(process.env.NODE_ENV === "production" ? X(4) : `Expected the listener to be a function. Instead, received: '${c(e)}'`);
		if (p) throw Error(process.env.NODE_ENV === "production" ? X(5) : "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.");
		let t = !0;
		m();
		let n = f++;
		return d.set(n, e), function() {
			if (t) {
				if (p) throw Error(process.env.NODE_ENV === "production" ? X(6) : "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.");
				t = !1, m(), d.delete(n), u = null;
			}
		};
	}
	function _(e) {
		if (!s(e)) throw Error(process.env.NODE_ENV === "production" ? X(7) : `Actions must be plain objects. Instead, the actual type was: '${c(e)}'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.`);
		if (e.type === void 0) throw Error(process.env.NODE_ENV === "production" ? X(8) : "Actions may not have an undefined \"type\" property. You may have misspelled an action type string constant.");
		if (typeof e.type != "string") throw Error(process.env.NODE_ENV === "production" ? X(17) : `Action "type" property must be a string. Instead, the actual type was: '${c(e.type)}'. Value was: '${e.type}' (stringified)`);
		if (p) throw Error(process.env.NODE_ENV === "production" ? X(9) : "Reducers may not dispatch actions.");
		try {
			p = !0, a = r(a, e);
		} finally {
			p = !1;
		}
		return (u = d).forEach((e) => {
			e();
		}), e;
	}
	return _({ type: o.INIT }), {
		dispatch: _,
		subscribe: g,
		getState: h,
		replaceReducer: function(e) {
			if (typeof e != "function") throw Error(process.env.NODE_ENV === "production" ? X(10) : `Expected the nextReducer to be a function. Instead, received: '${c(e)}`);
			r = e, _({ type: o.REPLACE });
		},
		[i]: function() {
			let e = g;
			return {
				subscribe(t) {
					if (typeof t != "object" || !t) throw Error(process.env.NODE_ENV === "production" ? X(11) : `Expected the observer to be an object. Instead, received: '${c(t)}'`);
					function n() {
						let e = t;
						e.next && e.next(h());
					}
					return n(), { unsubscribe: e(n) };
				},
				[i]() {
					return this;
				}
			};
		}
	};
}
function u(e) {
	typeof console < "u" && typeof console.error == "function" && console.error(e);
	try {
		throw Error(e);
	} catch {}
}
function d(e) {
	Object.keys(e).forEach((t) => {
		let n = e[t];
		if (n(void 0, { type: o.INIT }) === void 0) throw Error(process.env.NODE_ENV === "production" ? X(12) : `The slice reducer for key "${t}" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`);
		if (n(void 0, { type: o.PROBE_UNKNOWN_ACTION() }) === void 0) throw Error(process.env.NODE_ENV === "production" ? X(13) : `The slice reducer for key "${t}" returned undefined when probed with a random type. Don't try to handle '${o.INIT}' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.`);
	});
}
function f(...e) {
	return e.length === 0 ? (e) => e : e.length === 1 ? e[0] : e.reduce((e, t) => (...n) => e(t(...n)));
}
function p(...e) {
	return (t) => (n, r) => {
		let i = t(n, r), a = () => {
			throw Error(process.env.NODE_ENV === "production" ? X(15) : "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.");
		}, o = {
			getState: i.getState,
			dispatch: (e, ...t) => a(e, ...t)
		};
		return a = f(...e.map((e) => e(o)))(i.dispatch), {
			...i,
			dispatch: a
		};
	};
}
function m(e) {
	return s(e) && "type" in e && typeof e.type == "string";
}
// node_modules/immer/dist/immer.mjs
var h = Symbol.for("immer-nothing"), g = Symbol.for("immer-draftable"), _ = Symbol.for("immer-state"), v = process.env.NODE_ENV === "production" ? [] : [
	function(e) {
		return `The plugin for '${e}' has not been loaded into Immer. To enable the plugin, import and call \`enable${e}()\` when initializing your application.`;
	},
	function(e) {
		return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${e}'`;
	},
	"This object has been frozen and should not be mutated",
	function(e) {
		return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + e;
	},
	"An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
	"Immer forbids circular references",
	"The first or second argument to `produce` must be a function",
	"The third argument to `produce` must be a function or undefined",
	"First argument to `createDraft` must be a plain object, an array, or an immerable object",
	"First argument to `finishDraft` must be a draft returned by `createDraft`",
	function(e) {
		return `'current' expects a draft, got: ${e}`;
	},
	"Object.defineProperty() cannot be used on an Immer draft",
	"Object.setPrototypeOf() cannot be used on an Immer draft",
	"Immer only supports deleting array indices",
	"Immer only supports setting array indices and the 'length' property",
	function(e) {
		return `'original' expects a draft, got: ${e}`;
	}
];
function y(e, ...t) {
	if (process.env.NODE_ENV !== "production") {
		let n = v[e], r = I(n) ? n.apply(null, t) : n;
		throw Error(`[Immer] ${r}`);
	}
	throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`);
}
var b = Object, x = b.getPrototypeOf, S = "constructor", C = "prototype", w = "configurable", T = "enumerable", E = "writable", D = "value", O = (e) => !!e && !!e[_];
function k(e) {
	var t;
	return !e || typeof e != "object" && typeof e != "function" ? !1 : N(e) || ne(e) || !!e[g] || !!((t = e[S]) != null && t[g]) || P(e) || F(e);
}
var ee = b[C][S].toString(), te = /* @__PURE__ */ new WeakMap();
function ne(e) {
	if (!e || !ae(e)) return !1;
	let t = x(e);
	if (t === null || t === b[C]) return !0;
	let n = b.hasOwnProperty.call(t, S) && t[S];
	if (n === Object) return !0;
	if (!I(n)) return !1;
	let r = te.get(n);
	return r === void 0 && (r = Function.toString.call(n), te.set(n, r)), r === ee;
}
function re(e, t, n = !0) {
	let r = A(e);
	if (r === 0) {
		let r = n ? Reflect.ownKeys(e) : b.keys(e);
		for (let n = 0; n < r.length; n++) {
			let i = r[n];
			t(i, e[i], e);
		}
	} else if (r === 1) for (let n = 0; n < e.length; n++) t(n, e[n], e);
	else e.forEach((n, r) => t(r, n, e));
}
function A(e) {
	let t = e[_];
	return t ? t.type_ : N(e) ? 1 : P(e) ? 2 : F(e) ? 3 : 0;
}
var ie = (e, t, n = A(e)) => n === 2 ? e.has(t) : b[C].hasOwnProperty.call(e, t), j = (e, t, n = A(e)) => n === 2 ? e.get(t) : e[t], M = (e, t, n, r = A(e)) => {
	r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : e[t] = n;
}, N = Array.isArray, P = (e) => e instanceof Map, F = (e) => e instanceof Set, ae = (e) => typeof e == "object", I = (e) => typeof e == "function", oe = (e) => typeof e == "boolean";
function se(e) {
	let t = +e;
	return t >>> 0 === t && "" + t == "" + e;
}
var L = (e) => e.copy_ || e.base_, R = (e) => e.modified_ ? e.copy_ : e.base_, ce = Array[C][Symbol.iterator], le = (e) => typeof e == "string" && e.charCodeAt(0) - 48 < 10 && se(e);
function z(e, t, n) {
	if (P(e)) return new Map(e);
	if (F(e)) return new Set(e);
	if (N(e)) return b.isFrozen(e) && b.getPrototypeOf(e) === Array[C] && e[Symbol.iterator] === ce && (t !== !0 || !e.includes(void 0)) ? [...e] : Array[C].slice.call(e);
	let r = ne(e);
	if (t === !0 || t === "class_only" && !r) {
		let t = x(e), n = t === b[C] || t === null, r = Reflect.ownKeys(e), i = t === b[C] ? {} : b.create(t);
		for (let t = 0; t < r.length; t++) {
			let a = r[t];
			if (a === _) continue;
			let o = b.getOwnPropertyDescriptor(e, a);
			o.get || o.set ? b.defineProperty(i, a, {
				[w]: !0,
				[E]: !0,
				[T]: o[T],
				[D]: e[a]
			}) : n && o[T] && (o[w] || o[E] === !1) && a !== "__proto__" ? i[a] = o[D] : (o[E] === !1 && (o[E] = !0, o[w] = !0), b.defineProperty(i, a, o));
		}
		return i;
	}
	{
		let t = x(e);
		if (t !== null && r) return n && !b[C].hasOwnProperty.call(e, "__proto__") ? b.assign({}, e) : { ...e };
		let i = b.create(t);
		return b.assign(i, e);
	}
}
function B(e, t = !1) {
	if (!ue(e) || !t) return e;
	let n = [e];
	function r(e) {
		ue(e) && n.push(e);
	}
	for (; n.length;) {
		let e = n.pop(), t = A(e);
		if (t < 2) {
			let n = t === 0 ? b.keys(e) : void 0, i = n ? n.length : e.length;
			for (let t = 0; t < i; t++) r(e[n ? n[t] : t]);
		} else e.forEach(r);
	}
	return e;
}
function ue(e) {
	return H(e) || O(e) || !k(e) ? !1 : (A(e) > 1 && (b.defineProperties(e, {
		set: V,
		add: V,
		clear: V,
		delete: V
	}), P(e) && b.defineProperties(e, {
		getOrInsert: V,
		getOrInsertComputed: V
	})), b.freeze(e), !0);
}
var V = { [D]: function() {
	y(2);
} };
function H(e) {
	return e === null || !ae(e) || b.isFrozen(e);
}
var de = "MapSet", U = "Patches", et = "ArrayMethods", tt = {};
function W(e) {
	let t = tt[e];
	return t || y(0, e), t;
}
function nt(e) {
	return tt[e];
}
var G, rt = () => G;
function it(e, t) {
	t && (e.patchPlugin_ = W(U), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function at(e) {
	ot(e), e.drafts_.forEach(ct), e.drafts_ = null;
}
function ot(e) {
	e === G && (G = e.parent_);
}
var st = (e) => G = ((e, t) => ({
	drafts_: [],
	parent_: e,
	immer_: t,
	unfinalizedDrafts_: 0,
	handledSet_: void 0,
	processedForPatches_: void 0,
	mapSetPlugin_: nt(de),
	arrayMethodsPlugin_: nt(et)
}))(G, e);
function ct(e) {
	e.type_ === 0 || e.type_ === 1 ? e.revoke_() : e.revoked_ = !0;
}
function lt(e, t) {
	t.unfinalizedDrafts_ = t.drafts_.length;
	let n = t.drafts_[0].draft_;
	if (e !== void 0 && e !== n) {
		n[_].modified_ && (at(t), y(4)), k(e) && (e = ut(t, e));
		let { patchPlugin_: r } = t;
		r && r.generateReplacementPatches_(n[_].base_, e, t);
	} else e = ut(t, n);
	return dt(t) && (function(e) {
		let t = e.drafts_;
		for (let e = t.length - 1; e >= 0; e--) {
			let n = t[e], { copy_: r } = n;
			if (!n.modified_ || !r || H(r)) continue;
			if (!H(n.base_) || n.type_ === 3) {
				B(r, !0);
				continue;
			}
			let { assigned_: i } = n;
			if (n.type_ === 1 && n.allIndicesReassigned_) {
				if (en(i)) {
					B(r, !0);
					continue;
				}
			} else i && i.forEach((e, t) => {
				e && tn(n, r, t) && B(j(r, t, n.type_), !0);
			});
			B(r);
		}
	}(t), B(e, !0)), at(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e === h ? void 0 : e;
}
function ut(e, t) {
	if (H(t)) return t;
	let n = t[_];
	return n ? K(n, e) ? n.modified_ ? (n.finalized_ || (function(e, t) {
		let n = e.drafts_, r = e.mapSetPlugin_;
		for (let e = n.length - 1; e >= 0; e--) {
			let t = n[e];
			r == null || r.fixSetContents(t);
			let i = t.parent_;
			i != null && i.copy_ && t.key_ !== void 0 && on(i, t.draft_, R(t), t.key_);
		}
		for (; t.length > 0;) t.pop()(e);
		let { patchPlugin_: i } = e;
		for (let t = n.length - 1; t >= 0; t--) {
			let r = n[t];
			r.parent_ && r.key_ !== void 0 ? sn(r, e) : r.modified_ && i && i.generatePatches_(r, [], e);
		}
	}(e, n.callbacks_), sn(n, e)), n.copy_) : n.base_ : t : cn(t, e);
}
var dt = (e) => !e.parent_ && e.immer_.autoFreeze_;
function en(e) {
	for (let [t, n] of e) if (n && t !== "length") return !0;
	return !1;
}
function tn(e, t, n) {
	switch (e.type_) {
		case 2: return !0;
		case 1: return se(n);
		default: return typeof n == "string" && Object.prototype.propertyIsEnumerable.call(t, n);
	}
}
function nn(e) {
	e.finalized_ = !0, e.scope_.unfinalizedDrafts_--;
}
function rn(e, t) {
	!e.finalized_ && !(e.modified_ && t.patches_) && nn(e);
}
var K = (e, t) => e.scope_ === t, an = [];
function on(e, t, n, r) {
	let i = L(e), a = e.type_;
	if (r !== void 0 && j(i, r, a) === t) {
		M(i, r, n, a);
		return;
	}
	if (a === 1 && !e.draftLocations_ && e.scope_.drafts_.length <= 16 && (e.draftLocations_ = {
		values_: i,
		remaining_: 4
	}), e.draftLocations_ || a !== 0 || e.scope_.immer_.useStrictShallowCopy_ || Object.getOwnPropertySymbols(i).length || (e.draftLocations_ = {
		values_: Object.values(i),
		remaining_: 16
	}), e.draftLocations_ && !(e.draftLocations_ instanceof Map)) {
		let r = e.draftLocations_;
		if (r.absent_ === t) return;
		if (r.remaining_ > 0) {
			if (r.remaining_--, a === 1) {
				let e = 0;
				for (; (e = Array.prototype.indexOf.call(i, t, e)) !== -1;) i[e++] = n;
				return;
			}
			if (!r.values_.includes(t)) {
				r.absent_ = t;
				return;
			}
		} else if (a === 0 && !r.values_.some(O)) {
			e.draftLocations_ = /* @__PURE__ */ new Map();
			return;
		}
		e.draftLocations_ = void 0;
	}
	if (!e.draftLocations_) {
		let t = e.draftLocations_ = /* @__PURE__ */ new Map();
		re(i, (e, n) => {
			if (O(n)) {
				let r = t.get(n) || [];
				r.push(e), t.set(n, r);
			}
		});
	}
	let o = e.draftLocations_.get(t) ?? an;
	for (let e of o) M(i, e, n, a);
}
function sn(e, t) {
	var n;
	if (e.modified_ && !e.finalized_ && (e.type_ === 3 || e.type_ === 1 && e.allIndicesReassigned_ || (((n = e.assigned_) == null ? void 0 : n.size) ?? 0) > 0)) {
		let { patchPlugin_: n } = t;
		if (n) {
			let r = n.getPath(e);
			r && n.generatePatches_(e, r, t);
		}
		nn(e);
	}
}
function cn(e, t, n = !0) {
	if (!t.immer_.autoFreeze_ && t.unfinalizedDrafts_ < 1) return e;
	if (!O(e) && k(e)) {
		let r = t.immer_.shouldUseStrictIteration(), i = n && !r && dt(t);
		{
			let n = t, a = i ? void 0 : t.handledSet_ ??= /* @__PURE__ */ new Set(), o = i, s = [e];
			for (; s.length;) {
				let e = s.pop();
				if (H(e) || a != null && a.has(e)) continue;
				if (!r) {
					if (N(e)) {
						let t = e.length, r = !1;
						for (let i = 0; i < t; i++) {
							let t = e[i];
							if (typeof t != "object" || !t) continue;
							r = !0;
							let a = t[_];
							if (a) {
								if (K(a, n)) {
									let t = R(a);
									e[i] = t, rn(a, n), o && !a.modified_ && s.push(t);
								}
							} else s.push(t);
						}
						a && (r || t > 8) && a.add(e), o && Object.freeze(e);
						continue;
					}
					if (x(e) === Object.prototype) {
						let t = !1, r = 0;
						for (let i in e) {
							r++;
							let a = e[i];
							if (typeof a != "object" || !a) continue;
							t = !0;
							let c = a[_];
							if (c) {
								if (K(c, n)) {
									let t = R(c);
									e[i] = t, rn(c, n), o && !c.modified_ && s.push(t);
								}
							} else s.push(a);
						}
						a && (t || r > 8) && a.add(e), o && Object.freeze(e);
						continue;
					}
					if (!k(e)) continue;
				}
				let t = A(e);
				a == null || a.add(e);
				let i = t === 3 ? new Set(e) : e;
				t === 3 && e.clear(), re(i, (r, i) => {
					if (i === null || typeof i != "object" && typeof i != "function") t === 3 && e.add(i);
					else if (O(i)) {
						let a = i[_];
						if (K(a, n)) {
							let i = R(a);
							M(e, r, i, t), rn(a, n), o && !a.modified_ && s.push(i);
						} else t === 3 && e.add(i);
					} else k(i) && s.push(i), t === 3 && e.add(i);
				}, r), o && B(e);
			}
		}
	}
	return e;
}
var ln = Object.prototype.hasOwnProperty, q = {
	get(e, t) {
		if (t === _) return e;
		let n = L(e);
		if (!ln.call(n, t)) {
			if (e.type_ === 1 && typeof t == "string") {
				let n = e.scope_.arrayMethodsPlugin_;
				if (n != null && n.isArrayOperationMethod(t)) return n.createMethodInterceptor(e, t);
			}
			return function(e, t, n) {
				var r;
				let i = er(t, n);
				return i ? D in i ? i[D] : (r = i.get) == null ? void 0 : r.call(e.draft_) : void 0;
			}(e, n, t);
		}
		let r = n[t];
		if (e.finalized_ || r === null || typeof r != "object" && typeof r != "function") return r;
		if (r === (e.baseIsDraft_ ? dn(e.base_, t) : e.base_[t]) || function(e, t, n) {
			return e.type_ !== 1 || !e.allIndicesReassigned_ || !k(n) || n[_] ? !1 : (e.baseRefs_ ??= new Set(e.base_)).has(n);
		}(e, t, r)) {
			if (!k(r) || e.type_ === 1 && e.operationMethod && typeof t == "string" && se(t)) return r;
			let n = e.type_ === 1 ? +t : t;
			if (!e.copy_) {
				if (e.childDraft_ === void 0) return e.childKey_ = n, e.childDraft_ = rr(e.scope_, r, e, n);
				if (e.childKey_ === n) return e.childDraft_;
			}
			Y(e, t);
			let i = rr(e.scope_, r, e, n);
			return e.copy_[n] = i;
		}
		return r;
	},
	has(e, t) {
		return t in L(e);
	},
	ownKeys(e) {
		return Reflect.ownKeys(L(e));
	},
	set(e, t, n) {
		let r = L(e), i = ln.call(r, t) ? void 0 : er(r, t);
		if (i != null && i.set) return i.set.call(e.draft_, n), !0;
		if (!e.modified_) {
			let r = un(e, t) ?? dn(L(e), t), i = r == null ? void 0 : r[_];
			if (i && i.base_ === n) return Y(e, t), e.copy_[t] = n, e.assigned_.delete(t), !0;
			if (function(e, t) {
				return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
			}(n, r) && (n !== void 0 || ie(e.base_, t, e.type_))) return !0;
			Y(e, t), tr(e);
		}
		return e.copy_[t] === n && (n !== void 0 || ie(e.copy_, t, e.type_)) || Number.isNaN(n) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = n, e.assigned_.set(t, !0), function(e, t, n) {
			let { scope_: r } = e;
			if (O(n)) {
				let i = n[_];
				K(i, r) && i.callbacks_.push(function() {
					Y(e, t), on(e, n, R(i), t);
				});
			} else k(n) && e.callbacks_.push(function() {
				let i = L(e);
				if (e.type_ === 3) i.has(n) && cn(n, r);
				else {
					if (r.drafts_.length < 2 || !e.copy_) return;
					let { assigned_: a, allIndicesReassigned_: o } = e;
					(j(i, t, e.type_) === n ? a.get(t) === !0 : o && i.includes(n)) && cn(n, r, tn(e, e.copy_, t));
				}
			});
		}(e, t, n)), !0;
	},
	deleteProperty(e, t) {
		return Y(e, t), dn(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_.set(t, !1), tr(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = L(e), r = Reflect.getOwnPropertyDescriptor(n, t);
		return r && {
			[E]: !0,
			[w]: e.type_ !== 1 || t !== "length",
			[T]: r[T],
			[D]: un(e, t) ?? n[t]
		};
	},
	defineProperty() {
		y(11);
	},
	getPrototypeOf(e) {
		return x(e.base_);
	},
	setPrototypeOf() {
		y(12);
	}
}, J = {
	get(e, t, n) {
		return q.get(e[0], t, n);
	},
	has(e, t) {
		return t in L(e[0]);
	},
	ownKeys(e) {
		return Reflect.ownKeys(L(e[0]));
	},
	getOwnPropertyDescriptor(e, t) {
		return q.getOwnPropertyDescriptor(e[0], t);
	},
	defineProperty() {
		y(11);
	},
	getPrototypeOf(e) {
		return x(e[0].base_);
	},
	setPrototypeOf() {
		y(12);
	}
};
J.deleteProperty = function(e, t) {
	return process.env.NODE_ENV !== "production" && isNaN(parseInt(t)) && y(13), J.set.call(this, e, t, void 0);
}, J.set = function(e, t, n) {
	process.env.NODE_ENV !== "production" && t !== "length" && isNaN(parseInt(t)) && y(14);
	let r = e[0];
	if (t !== "length" || !nt(U)) return q.set.call(this, r, t, n, r);
	let i = L(r).length, a = q.set.call(this, r, t, n, r), o = Math.min(i, r.base_.length);
	for (let e = +n; e < o; e++) r.assigned_.set("" + e, !0);
	return a;
};
function un(e, t) {
	if (e.copy_ || e.childDraft_ === void 0) return;
	let n = e.type_ === 1 ? +t : t;
	return e.childKey_ === n ? e.childDraft_ : void 0;
}
function dn(e, t) {
	let n = e[_];
	return n ? un(n, t) ?? L(n)[t] : e[t];
}
function er(e, t) {
	if (!(t in e)) return;
	let n = x(e);
	for (; n;) {
		let e = Object.getOwnPropertyDescriptor(n, t);
		if (e) return e;
		n = x(n);
	}
}
function tr(e) {
	let t = e;
	for (; t && !t.modified_;) {
		t.modified_ = !0;
		let e = t.parent_;
		e && !e.copy_ && e.type_ < 2 && Y(e, t.key_), t = e;
	}
}
function Y(e, t) {
	if (!e.copy_) {
		e.assigned_ = /* @__PURE__ */ new Map(), e.copy_ = z(e.base_, e.scope_.immer_.useStrictShallowCopy_, e.type_ === 0 && le(t));
		let n = e.childDraft_;
		n !== void 0 && (e.copy_[e.childKey_] = n, e.childKey_ = e.childDraft_ = void 0);
	}
}
var t = class {
	constructor(e) {
		this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (e, t, n) => {
			if (I(e) && !I(t)) {
				let n = t;
				t = e;
				let r = this;
				return function(e = n, ...i) {
					return r.produce(e, (e) => t.call(this, e, ...i));
				};
			}
			I(t) || y(6), n !== void 0 && !I(n) && y(7);
			let r;
			if (k(e)) {
				let i = st(this), a = rr(i, e, void 0), o = !0;
				try {
					r = t(a), o = !1;
				} finally {
					o ? at(i) : ot(i);
				}
				return it(i, n), lt(r, i);
			}
			if (!e || !ae(e)) {
				if ((r = t(e)) === void 0 && (r = e), r === h && (r = void 0), this.autoFreeze_ && B(r, !0), n) {
					let t = [], i = [];
					W(U).generateReplacementPatches_(e, r, {
						patches_: t,
						inversePatches_: i
					}), n(t, i);
				}
				return r;
			}
			y(1, e);
		}, this.produceWithPatches = (e, t) => {
			if (I(e)) {
				let n = t, r = this;
				return function(t = n, ...i) {
					return r.produceWithPatches(t, (t) => e.call(this, t, ...i));
				};
			}
			let n, r;
			return [
				this.produce(e, t, (e, t) => {
					n = e, r = t;
				}),
				n,
				r
			];
		}, oe(e == null ? void 0 : e.autoFreeze) && this.setAutoFreeze(e.autoFreeze);
		let t = e == null ? void 0 : e.useStrictShallowCopy;
		(oe(t) || t === "class_only") && this.setUseStrictShallowCopy(t), oe(e == null ? void 0 : e.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration);
	}
	createDraft(e) {
		var t;
		k(e) || y(8), O(e) && (e = (t = e, O(t) || y(10, t), ir(t)));
		let n = st(this), r = rr(n, e, void 0);
		return r[_].isManual_ = !0, ot(n), r;
	}
	finishDraft(e, t) {
		let n = e && e[_];
		n && n.isManual_ || y(9);
		let { scope_: r } = n;
		return it(r, t), lt(void 0, r);
	}
	setAutoFreeze(e) {
		this.autoFreeze_ = e;
	}
	setUseStrictShallowCopy(e) {
		this.useStrictShallowCopy_ = e;
	}
	setUseStrictIteration(e) {
		this.useStrictIteration_ = e;
	}
	shouldUseStrictIteration() {
		return this.useStrictIteration_;
	}
	applyPatches(e, t) {
		let n;
		for (n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.path.length === 0 && r.op === "replace") {
				e = r.value;
				break;
			}
		}
		n > -1 && (t = t.slice(n + 1));
		let r = W(U).applyPatches_;
		return O(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
	}
};
function rr(e, t, n, r) {
	let [i, a] = P(t) ? W(de).proxyMap_(t, n) : F(t) ? W(de).proxySet_(t, n) : function(e, t) {
		let n = N(e), r = {
			type_: +!!n,
			scope_: t ? t.scope_ : rt(),
			modified_: !1,
			finalized_: !1,
			assigned_: void 0,
			parent_: t,
			base_: e,
			draft_: null,
			copy_: null,
			revoke_: null,
			isManual_: !1,
			callbacks_: void 0,
			childKey_: void 0,
			childDraft_: void 0,
			baseIsDraft_: !!e[_]
		}, i = r, a = q;
		n && (i = [r], a = J);
		let { revoke: o, proxy: s } = Proxy.revocable(i, a);
		return r.draft_ = s, r.revoke_ = o, [s, r];
	}(t, n);
	return ((n == null ? void 0 : n.scope_) ?? rt()).drafts_.push(a), a.callbacks_ = (n == null ? void 0 : n.callbacks_) ?? [], a.key_ = r, i;
}
function ir(e) {
	if (!k(e) || H(e)) return e;
	let t = e[_], n = t && O(t.base_), r, i = !0, a;
	if (t) {
		if (!t.modified_) return n ? ir(t.base_) : t.base_;
		i = t.scope_.immer_.shouldUseStrictIteration();
		let { copy_: o } = t;
		t.type_ === 0 ? (a = i ? Reflect.ownKeys(o) : Object.keys(o), r = z(o, t.scope_.immer_.useStrictShallowCopy_, le(a[0]))) : r = z(t.type_ === 3 ? e : o, t.scope_.immer_.useStrictShallowCopy_);
	} else r = z(e, !0);
	let o = r, s = F(r);
	s && (r = /* @__PURE__ */ new Set());
	let c = t && !s && !n ? t.base_ : void 0, l = (e, n) => {
		if (c !== void 0 && n === j(c, e, t.type_)) return;
		let i = ir(n);
		(s || i !== n) && M(r, e, i);
	};
	if (a) for (let e = 0; e < a.length; e++) l(a[e], o[a[e]]);
	else re(o, l, i);
	return r;
}
var n = globalThis.Iterator;
n == null || n.from;
var or = new t().produce;
// node_modules/redux-thunk/dist/redux-thunk.mjs
function r(e) {
	return ({ dispatch: t, getState: n }) => (r) => (i) => typeof i == "function" ? i(t, n, e) : r(i);
}
var sr = r(), cr = r, 
// node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs
lr = typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
	if (arguments.length !== 0) return typeof arguments[0] == "object" ? f : f.apply(null, arguments);
};
typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__;
var ur = (e) => e && typeof e.match == "function";
function dr(e, t) {
	function n(...n) {
		if (t) {
			let r = t(...n);
			if (!r) throw Error(process.env.NODE_ENV === "production" ? Z(0) : "prepareAction did not return an object");
			return {
				type: e,
				payload: r.payload,
				..."meta" in r && { meta: r.meta },
				..."error" in r && { error: r.error }
			};
		}
		return {
			type: e,
			payload: n[0]
		};
	}
	return n.toString = () => `${e}`, n.type = e, n.match = (t) => t != null && t.type === e && m(t), n;
}
function ei(e) {
	return typeof e == "function" && "type" in e && ur(e);
}
function ti(e = {}) {
	if (process.env.NODE_ENV === "production") return () => (e) => (t) => e(t);
	let { isActionCreator: t = ei } = e;
	return () => (e) => (n) => (t(n) && console.warn(function(e) {
		let t = e ? `${e}`.split("/") : [], n = t[t.length - 1] || "actionCreator";
		return `Detected an action creator with type "${e || "unknown"}" being dispatched.
Make sure you're calling the action creator before dispatching, i.e. \`dispatch(${n}())\` instead of \`dispatch(${n})\`. This is necessary even if the action has no payload.`;
	}(n.type)), e(n));
}
function ni(e, t) {
	let n = 0;
	return {
		measureTime(e) {
			let t = Date.now();
			try {
				return e();
			} finally {
				n += Date.now() - t;
			}
		},
		warnIfExceeded() {
			n > e && console.warn(`${t} took ${n}ms, which is more than the warning threshold of ${e}ms. 
If your state or actions are very large, you may want to disable the middleware as it might cause too much of a slowdown in development mode. See https://redux-toolkit.js.org/api/getDefaultMiddleware for instructions.
It is disabled in production builds, so you don't need to worry about that.`);
		}
	};
}
var ri = class e extends Array {
	constructor(...t) {
		super(...t), Object.setPrototypeOf(this, e.prototype);
	}
	static get [Symbol.species]() {
		return e;
	}
	concat(...e) {
		return super.concat.apply(this, e);
	}
	prepend(...t) {
		return t.length === 1 && Array.isArray(t[0]) ? new e(...t[0].concat(this)) : new e(...t.concat(this));
	}
};
function ii(e) {
	return k(e) ? or(e, () => {}) : e;
}
function ai(e, t, n) {
	return e.has(t) ? e.get(t) : e.set(t, n(t)).get(t);
}
function oi(e) {
	return typeof e != "object" || !e || Object.isFrozen(e);
}
function si(e, t, n) {
	let r = ci(e, t, n);
	return { detectMutations() {
		return li(e, t, r, n);
	} };
}
function ci(e, t = [], n, r = "", i = /* @__PURE__ */ new Map()) {
	let a = { value: n };
	if (!e(n)) {
		let o = i.get(n);
		if (o) return o;
		a.children = {}, i.set(n, a);
		let s = t.length > 0;
		for (let o in n) {
			let c = r ? r + "." + o : o;
			s && t.some((e) => e instanceof RegExp ? e.test(c) : c === e) || (a.children[o] = ci(e, t, n[o], c, i));
		}
		i.delete(n);
	}
	return a;
}
function li(e, t = [], n, r, i = !1, a = "", o = /* @__PURE__ */ new Map()) {
	let s = n ? n.value : void 0, c = s === r;
	if (i && !c && !Number.isNaN(r)) return {
		wasMutated: !0,
		path: a
	};
	if (e(s) || e(r)) return { wasMutated: !1 };
	let l = o.get(n);
	if (!l) l = /* @__PURE__ */ new Set(), o.set(n, l);
	else if (l.has(r)) return { wasMutated: !1 };
	l.add(r);
	let u = {};
	for (let e in n.children) u[e] = !0;
	for (let e in r) u[e] = !0;
	let d = t.length > 0;
	for (let i in u) {
		let s = a ? a + "." + i : i;
		if (d && t.some((e) => e instanceof RegExp ? e.test(s) : s === e)) continue;
		let l = li(e, t, n.children[i], r[i], c, s, o);
		if (l.wasMutated) return l;
	}
	return { wasMutated: !1 };
}
function ui(e = {}) {
	if (process.env.NODE_ENV === "production") return () => (e) => (t) => e(t);
	{
		let { isImmutable: t = oi, ignoredPaths: n, warnAfter: r = 32 } = e, i = si.bind(null, t, n);
		return ({ getState: e }) => {
			let t = e(), n = i(t), a;
			return (o) => (s) => {
				let c = ni(r, "ImmutableStateInvariantMiddleware");
				c.measureTime(() => {
					if (t = e(), a = n.detectMutations(), n = i(t), a.wasMutated) throw Error(process.env.NODE_ENV === "production" ? Z(19) : `A state mutation was detected between dispatches, in the path '${a.path || ""}'.  This may cause incorrect behavior. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
				});
				let l = o(s);
				return c.measureTime(() => {
					if (t = e(), a = n.detectMutations(), n = i(t), a.wasMutated) throw Error(process.env.NODE_ENV === "production" ? Z(20) : `A state mutation was detected inside a dispatch, in the path: ${a.path || ""}. Take a look at the reducer(s) handling the action ${function(e, t, n, r) {
						return JSON.stringify(e, function(e, t) {
							let n = [], r = [];
							return t ||= function(e, t) {
								return n[0] === t ? "[Circular ~]" : "[Circular ~." + r.slice(0, n.indexOf(t)).join(".") + "]";
							}, function(e, i) {
								if (n.length > 0) {
									var a = n.indexOf(this);
									~a ? (n.splice(a + 1), r.splice(a, 1e400, e)) : (n.push(this), r.push(e)), ~n.indexOf(i) && (i = t.call(this, e, i));
								} else n.push(i);
								return i;
							};
						}(t, r), n);
					}(s)}. (https://redux.js.org/style-guide/style-guide#do-not-mutate-state)`);
				}), c.warnIfExceeded(), l;
			};
		};
	}
}
function di(e) {
	let t = typeof e;
	return e == null || t === "string" || t === "boolean" || t === "number" || Array.isArray(e) || s(e);
}
function ea(e, t = "", n = di, r, i = [], a) {
	return ta(e, t, n, r, i, a, /* @__PURE__ */ new Set());
}
function ta(e, t, n, r, i, a, o) {
	let s;
	if (!n(e)) return {
		keyPath: t || "<root>",
		value: e
	};
	if (typeof e != "object" || !e || a != null && a.has(e)) return !1;
	if (o.has(e)) return {
		keyPath: t || "<root>",
		value: e
	};
	o.add(e);
	let c = r == null ? Object.entries(e) : r(e), l = i.length > 0;
	for (let [e, u] of c) {
		let c = t ? t + "." + e : e;
		if (!(l && i.some((e) => e instanceof RegExp ? e.test(c) : c === e))) {
			if (!n(u)) return {
				keyPath: c,
				value: u
			};
			if (typeof u == "object" && (s = ta(u, c, n, r, i, a, o))) return s;
		}
	}
	return o.delete(e), a && na(e, /* @__PURE__ */ new Set(), a) && a.add(e), !1;
}
function na(e, t, n) {
	if (!Object.isFrozen(e)) return !1;
	if (t.has(e)) return !0;
	t.add(e);
	for (let r of Object.values(e)) if (typeof r == "object" && r && !(n != null && n.has(r)) && !na(r, t, n)) return !1;
	return !0;
}
function ra(e = {}) {
	if (process.env.NODE_ENV === "production") return () => (e) => (t) => e(t);
	{
		let { isSerializable: t = di, getEntries: n, ignoredActions: r = [], ignoredActionPaths: i = [
			"meta.arg",
			"meta.baseQueryMeta",
			"payload.options.pollingInterval"
		], ignoredPaths: a = [], warnAfter: o = 32, ignoreState: s = !1, ignoreActions: c = !1, disableCache: l = !1 } = e, u = !l && WeakSet ? /* @__PURE__ */ new WeakSet() : void 0;
		return (e) => (l) => (d) => {
			if (!m(d)) return l(d);
			let f = l(d), p = ni(o, "SerializableStateInvariantMiddleware");
			return !c && !(r.length && r.indexOf(d.type) !== -1) && p.measureTime(() => {
				let e = ea(d, "", t, n, i, u);
				if (e) {
					let { keyPath: t, value: n } = e;
					console.error(`A non-serializable value was detected in an action, in the path: \`${t}\`. Value:`, n, "\nTake a look at the logic that dispatched this action: ", d, "\n(See https://redux.js.org/faq/actions#why-should-type-be-a-string-why-should-my-action-types-be-constants)", "\n(To allow non-serializable values see: https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data)");
				}
			}), s || (p.measureTime(() => {
				let r = ea(e.getState(), "", t, n, a, u);
				if (r) {
					let { keyPath: e, value: t } = r;
					console.error(`A non-serializable value was detected in the state, in the path: \`${e}\`. Value:`, t, `
Take a look at the reducer(s) handling this action type: ${d.type}.
(See https://redux.js.org/faq/organizing-state#can-i-put-functions-promises-or-other-non-serializable-items-in-my-store-state)`);
				}
			}), p.warnIfExceeded()), f;
		};
	}
}
function ia(e) {
	return typeof e == "boolean";
}
var aa = () => function(e) {
	let { thunk: t = !0, immutableCheck: n = !0, serializableCheck: r = !0, actionCreatorCheck: i = !0 } = e ?? {}, a = new ri();
	if (t && (ia(t) ? a.push(sr) : a.push(cr(t.extraArgument))), process.env.NODE_ENV !== "production") {
		if (n) {
			let e = {};
			ia(n) || (e = n), a.unshift(ui(e));
		}
		if (r) {
			let e = {};
			ia(r) || (e = r), a.push(ra(e));
		}
		if (i) {
			let e = {};
			ia(i) || (e = i), a.unshift(ti(e));
		}
	}
	return a;
}, oa = "RTK_autoBatch", sa = (e) => (t) => {
	setTimeout(t, e);
}, ca = (e = { type: "raf" }) => (t) => (...n) => {
	let r = t(...n), i = !0, a = !1, o = !1, s = /* @__PURE__ */ new Map(), c, l = e.type === "tick" ? queueMicrotask : e.type === "raf" ? typeof window < "u" && window.requestAnimationFrame ? ((e, t, n) => (r) => {
		let i = !1, a, o, s = () => {
			i || (i = !0, t == null || t(a), clearTimeout(o), r());
		};
		a = e(s), o = setTimeout(s, n);
	})(window.requestAnimationFrame, window.cancelAnimationFrame, 100) : sa(10) : e.type === "callback" ? e.queueNotification : sa(e.timeout), u = () => {
		o = !1, a && (a = !1, (c ??= Array.from(s.values())).forEach((e) => e()));
	};
	return Object.assign({}, r, {
		subscribe(e) {
			let t = () => i && e(), n = r.subscribe(t);
			return s.set(t, e), c = void 0, () => {
				n(), s.delete(t), c = void 0;
			};
		},
		dispatch(e) {
			try {
				var t;
				return i = !(e != null && (t = e.meta) != null && t[oa]), (a = !i) && (o || (o = !0, l(u))), r.dispatch(e);
			} finally {
				i = !0;
			}
		}
	});
}, la = (e) => function(t) {
	let { autoBatch: n = !0 } = t ?? {}, r = new ri(e);
	return n && r.push(ca(typeof n == "object" ? n : void 0)), r;
};
function ua(e) {
	let t = {}, n = [], r, i = {
		addCase(e, a) {
			if (process.env.NODE_ENV !== "production") {
				if (n.length > 0) throw Error(process.env.NODE_ENV === "production" ? Z(26) : "`builder.addCase` should only be called before calling `builder.addMatcher`");
				if (r) throw Error(process.env.NODE_ENV === "production" ? Z(27) : "`builder.addCase` should only be called before calling `builder.addDefaultCase`");
			}
			let o = typeof e == "string" ? e : e.type;
			if (!o) throw Error(process.env.NODE_ENV === "production" ? Z(28) : "`builder.addCase` cannot be called with an empty action type");
			if (o in t) throw Error(process.env.NODE_ENV === "production" ? Z(29) : `\`builder.addCase\` cannot be called with two reducers for the same action type '${o}'`);
			return t[o] = a, i;
		},
		addAsyncThunk(e, a) {
			if (process.env.NODE_ENV !== "production" && r) throw Error(process.env.NODE_ENV === "production" ? Z(43) : "`builder.addAsyncThunk` should only be called before calling `builder.addDefaultCase`");
			return a.pending && (t[e.pending.type] = a.pending), a.rejected && (t[e.rejected.type] = a.rejected), a.fulfilled && (t[e.fulfilled.type] = a.fulfilled), a.settled && n.push({
				matcher: e.settled,
				reducer: a.settled
			}), i;
		},
		addMatcher(e, t) {
			if (process.env.NODE_ENV !== "production" && r) throw Error(process.env.NODE_ENV === "production" ? Z(30) : "`builder.addMatcher` should only be called before calling `builder.addDefaultCase`");
			return n.push({
				matcher: e,
				reducer: t
			}), i;
		},
		addDefaultCase(e) {
			if (process.env.NODE_ENV !== "production" && r) throw Error(process.env.NODE_ENV === "production" ? Z(31) : "`builder.addDefaultCase` can only be called once");
			return r = e, i;
		}
	};
	return e(i), [
		t,
		n,
		r
	];
}
var da = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
function eo(e, t, n, r) {
	function i(i, ...a) {
		let o = t(i);
		if (o === void 0) {
			if (r) o = n();
			else if (process.env.NODE_ENV !== "production") throw Error(process.env.NODE_ENV === "production" ? Z(16) : "selectState returned undefined for an uninjected slice reducer");
		}
		return e(o, ...a);
	}
	return i.unwrapped = e, i;
}
var to = /* @__PURE__ */ function({ creators: e } = {}) {
	var t;
	let n = e == null || (t = e.asyncThunk) == null ? void 0 : t[da];
	return function(e) {
		let { name: t, reducerPath: r = t } = e;
		if (!t) throw Error(process.env.NODE_ENV === "production" ? Z(11) : "`name` is a required option for createSlice");
		typeof process < "u" && process.env.NODE_ENV === "development" && e.initialState === void 0 && console.error("You must provide an `initialState` value that is not `undefined`. You may have misspelled `initialState`");
		let i = (typeof e.reducers == "function" ? e.reducers(function() {
			function e(e, t) {
				return {
					_reducerDefinitionType: "asyncThunk",
					payloadCreator: e,
					...t
				};
			}
			return e.withTypes = () => e, {
				reducer(e) {
					return Object.assign({ [e.name](...t) {
						return e(...t);
					} }[e.name], { _reducerDefinitionType: "reducer" });
				},
				preparedReducer(e, t) {
					return {
						_reducerDefinitionType: "reducerWithPrepare",
						prepare: e,
						reducer: t
					};
				},
				asyncThunk: e
			};
		}()) : e.reducers) || {}, a = Object.keys(i), o = {
			sliceCaseReducersByName: {},
			sliceCaseReducersByType: {},
			actionCreators: {},
			sliceMatchers: []
		}, s = {
			addCase(e, t) {
				let n = typeof e == "string" ? e : e.type;
				if (!n) throw Error(process.env.NODE_ENV === "production" ? Z(12) : "`context.addCase` cannot be called with an empty action type");
				if (n in o.sliceCaseReducersByType) throw Error(process.env.NODE_ENV === "production" ? Z(13) : "`context.addCase` cannot be called with two reducers for the same action type: " + n);
				return o.sliceCaseReducersByType[n] = t, s;
			},
			addMatcher(e, t) {
				return o.sliceMatchers.push({
					matcher: e,
					reducer: t
				}), s;
			},
			exposeAction(e, t) {
				return o.actionCreators[e] = t, s;
			},
			exposeCaseReducer(e, t) {
				return o.sliceCaseReducersByName[e] = t, s;
			}
		};
		a.forEach((r) => {
			let a = i[r], o = {
				reducerName: r,
				type: function(e, t) {
					return `${e}/${t}`;
				}(t, r),
				createNotation: typeof e.reducers == "function"
			};
			a._reducerDefinitionType === "asyncThunk" ? ro(o, a, s, n) : no(o, a, s);
		});
		function c() {
			if (process.env.NODE_ENV !== "production" && typeof e.extraReducers == "object") throw Error(process.env.NODE_ENV === "production" ? Z(14) : "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice");
			let [t = {}, n = [], r = void 0] = typeof e.extraReducers == "function" ? ua(e.extraReducers) : [e.extraReducers], i = {
				...t,
				...o.sliceCaseReducersByType
			};
			return function(e, t) {
				if (process.env.NODE_ENV !== "production" && typeof t == "object") throw Error(process.env.NODE_ENV === "production" ? Z(8) : "The object notation for `createReducer` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createReducer");
				let [n, r, i] = ua(t), a;
				if (function(e) {
					return typeof e == "function";
				}(e)) a = () => ii(e());
				else {
					let t = ii(e);
					a = () => t;
				}
				function o(e, t, n) {
					if (O(e)) {
						let r = t(e, n);
						return r === void 0 ? e : r;
					}
					if (k(e)) return or(e, (e) => t(e, n));
					{
						let r = t(e, n);
						if (r === void 0) {
							if (e === null) return e;
							throw Error(process.env.NODE_ENV === "production" ? Z(9) : "A case reducer on a non-draftable value must not return undefined");
						}
						return r;
					}
				}
				function s(e = a(), t) {
					let s = n[t.type], c;
					for (let { matcher: e, reducer: n } of r) e(t) && n && (c ??= []).push(n);
					if (!s && !c) return i ? o(e, i, t) : e;
					if (s && (e = o(e, s, t)), c) for (let n of c) e = o(e, n, t);
					return e;
				}
				return s.getInitialState = a, s;
			}(e.initialState, (e) => {
				for (let t in i) e.addCase(t, i[t]);
				for (let t of o.sliceMatchers) e.addMatcher(t.matcher, t.reducer);
				for (let t of n) e.addMatcher(t.matcher, t.reducer);
				r && e.addDefaultCase(r);
			});
		}
		let l = (e) => e, u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new WeakMap(), f;
		function p(e, t) {
			return f ||= c(), f(e, t);
		}
		function m() {
			return (f ||= c()).getInitialState();
		}
		function h(t, n = !1) {
			function r(e) {
				let i = e[t];
				if (i === void 0) {
					if (n) i = ai(d, r, m);
					else if (process.env.NODE_ENV !== "production") throw Error(process.env.NODE_ENV === "production" ? Z(15) : "selectSlice returned undefined for an uninjected slice reducer");
				}
				return i;
			}
			function i(t = l) {
				return ai(ai(u, n, () => /* @__PURE__ */ new WeakMap()), t, () => {
					let r = {};
					for (let [i, a] of Object.entries(e.selectors ?? {})) r[i] = eo(a, t, () => ai(d, t, m), n);
					return r;
				});
			}
			return {
				reducerPath: t,
				getSelectors: i,
				get selectors() {
					return i(r);
				},
				selectSlice: r
			};
		}
		let g = {
			name: t,
			reducer: p,
			actions: o.actionCreators,
			caseReducers: o.sliceCaseReducersByName,
			getInitialState: m,
			...h(r),
			injectInto(e, { reducerPath: t, ...n } = {}) {
				let i = t ?? r;
				return e.inject({
					reducerPath: i,
					reducer: p
				}, n), {
					...g,
					...h(i, !0)
				};
			}
		};
		return g;
	};
}();
function no({ type: e, reducerName: t, createNotation: n }, r, i) {
	let a, o;
	if ("reducer" in r) {
		if (n && r._reducerDefinitionType !== "reducerWithPrepare") throw Error(process.env.NODE_ENV === "production" ? Z(17) : "Please use the `create.preparedReducer` notation for prepared action creators with the `create` notation.");
		a = r.reducer, o = r.prepare;
	} else a = r;
	i.addCase(e, a).exposeCaseReducer(t, a).exposeAction(t, o ? dr(e, o) : dr(e));
}
function ro({ type: e, reducerName: t }, n, r, i) {
	if (!i) throw Error(process.env.NODE_ENV === "production" ? Z(18) : "Cannot use `create.asyncThunk` in the built-in `createSlice`. Use `buildCreateSlice({ creators: { asyncThunk: asyncThunkCreator } })` to create a customised version of `createSlice`.");
	let { payloadCreator: a, fulfilled: o, pending: s, rejected: c, settled: l, options: u } = n, d = i(e, a, u);
	r.exposeAction(t, d), o && r.addCase(d.fulfilled, o), s && r.addCase(d.pending, s), c && r.addCase(d.rejected, c), l && r.addMatcher(d.settled, l), r.exposeCaseReducer(t, {
		fulfilled: o || io,
		pending: s || io,
		rejected: c || io,
		settled: l || io
	});
}
function io() {}
var { assign: ao } = Object;
function Z(e) {
	return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
// src/seneca-redux.ts
var oo = ({ valid: e }) => ({
	name: "seneca",
	debug: !1,
	log: {
		err: !0,
		msg: !1
	},
	state: e.Default({}, e.Open({})),
	store: {},
	slot: {}
}), so = "@seneca/redux";
function Q(e) {
	let t = this, n = t.util.deep, { Skip: r, Required: i } = t.valid;
	e.debug && console.warn(so, "0.1.0", e);
	let a = e.name, m = e.store, h = [], g = [];
	function _(t, n, r) {
		e.log.err && uo(r) && (r.when$ = Date.now(), r.kind$ = t, h.push(r)), e.log.msg && g.push({
			msg: n,
			res: r,
			when$: Date.now(),
			kind$: t
		});
	}
	let v = n({}, e.state);
	for (let t in e.slot) co(v, t);
	let y = to({
		name: a,
		initialState: v,
		reducers: {
			response: (e, n) => {
				let r = n.payload, i = r.msg, a = r.res;
				_("response", i, a);
				let o = {
					...i,
					aim: "res"
				};
				t.find(o) && (o.direct$ = !0, o.res = () => ({
					state: e,
					res: a,
					req: i
				}), t.act(o));
			},
			entityResponse: (t, n) => {
				var r, i;
				let a = n.payload, o = a.msg, s = a.res, c = o.cmd, l = c === "list" ? "list" : "item";
				_("entity", o, s);
				let u = o.slot$ || ((r = o.q) == null ? void 0 : r.slot$) || ((i = o.ent) == null ? void 0 : i.slot$);
				if (u == null || !1 === u) return;
				!0 === u && (u = "");
				let { space: d, slot: f } = lo(u), p = $(t, d, !0);
				if (p == null) throw Error("Entity space not prepared: " + d.join("."));
				let m = p.meta && p.meta[f];
				if (m == null) throw Error("Entity slot not prepared: " + u);
				let h = m[l];
				if (h.error = null, h.when = Date.now(), uo(s)) e.debug && console.warn(so, "entity-error", o, s), h.state = "error", h.error = { ...s };
				else if (c === "remove") {
					var g;
					let e = [(g = o.q) == null ? void 0 : g.id];
					p.list[f] = p.list[f].filter((t) => !e.includes(t.id)), p.item[f] && e.includes(p.item[f].id) && (p.item[f] = null, p.meta[f].item.state = "removed");
				} else if (s != null) {
					if (c === "load" || c === "save") {
						var v;
						let e = p.item[f] = { ...s.data$() };
						if (!0 !== ((v = o.q) == null ? void 0 : v.add$)) {
							let t = p.list[f], n = !1;
							p.list[f] = t.map((t) => t.id === e.id ? (n = !0, {
								...t,
								...e
							}) : t), n || (p.list[f] = t.concat({ ...e }));
						}
						h.state = c === "load" ? "loaded" : "saved";
					} else c === "list" && (p.list[f] = s.map((e) => ({ ...e.data$() })), h.state = "listed");
				} else h.state = "done";
			},
			update: (e, t) => {
				let n = t.payload.msg;
				_("update", n);
				let r = n.update || (n.section ? [{
					section: n.section,
					content: n.content
				}] : []);
				for (let t of r) {
					let n = t.section, r = t.content;
					if (n) {
						let t = n.split("."), i = t[t.length - 1];
						--t.length;
						let a = e;
						for (let e = 0; e < t.length; e++) a = a[t[e]] = a[t[e]] || {};
						i != null && (a[i] = r);
					}
				}
			},
			modifier: (e, t) => {
				(0, t.payload.modifier)(e);
			}
		}
	}), { response: b, entityResponse: x, update: S, modifier: C } = y.actions, w = function(e) {
		let t = aa(), { reducer: n = void 0, middleware: r, devTools: i = !0, duplicateMiddlewareCheck: a = !0, preloadedState: m = void 0, enhancers: h = void 0 } = e || {}, g, _;
		if (typeof n == "function") g = n;
		else if (s(n)) g = function(e) {
			let t = Object.keys(e), n = {};
			for (let r = 0; r < t.length; r++) {
				let i = t[r];
				process.env.NODE_ENV !== "production" && e[i] === void 0 && u(`No reducer provided for key "${i}"`), typeof e[i] == "function" && (n[i] = e[i]);
			}
			let r = Object.keys(n), i;
			process.env.NODE_ENV !== "production" && (i = {});
			let a;
			try {
				d(n);
			} catch (e) {
				a = e;
			}
			return function(e = {}, t) {
				if (a) throw a;
				if (process.env.NODE_ENV !== "production") {
					let r = function(e, t, n, r) {
						let i = Object.keys(t), a = n && n.type === o.INIT ? "preloadedState argument passed to createStore" : "previous state received by the reducer";
						if (i.length === 0) return "Store does not have a valid reducer. Make sure the argument passed to combineReducers is an object whose values are reducers.";
						if (!s(e)) return `The ${a} has unexpected type of "${c(e)}". Expected argument to be an object with the following keys: "${i.join("\", \"")}"`;
						let l = Object.keys(e).filter((e) => !t.hasOwnProperty(e) && !r[e]);
						if (l.forEach((e) => {
							r[e] = !0;
						}), !(n && n.type === o.REPLACE) && l.length > 0) return `Unexpected ${l.length > 1 ? "keys" : "key"} "${l.join("\", \"")}" found in ${a}. Expected to find one of the known reducer keys instead: "${i.join("\", \"")}". Unexpected keys will be ignored.`;
					}(e, n, t, i);
					r && u(r);
				}
				let l = !1, d = {};
				for (let i = 0; i < r.length; i++) {
					let a = r[i], o = n[a], s = e[a], c = o(s, t);
					if (c === void 0) {
						let e = t && t.type;
						throw Error(process.env.NODE_ENV === "production" ? X(14) : `When called with an action of type ${e ? `"${String(e)}"` : "(unknown type)"}, the slice reducer for key "${a}" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.`);
					}
					d[a] = c, l ||= c !== s;
				}
				return (l ||= r.length !== Object.keys(e).length) ? d : e;
			};
		}(n);
		else throw Error(process.env.NODE_ENV === "production" ? Z(1) : "`reducer` is a required argument, and must be a function or an object of functions that can be passed to combineReducers");
		if (process.env.NODE_ENV !== "production" && r && typeof r != "function") throw Error(process.env.NODE_ENV === "production" ? Z(2) : "`middleware` field must be a callback");
		if (typeof r == "function") {
			if (_ = r(t), process.env.NODE_ENV !== "production" && !Array.isArray(_)) throw Error(process.env.NODE_ENV === "production" ? Z(3) : "when using a middleware builder function, an array of middleware must be returned");
		} else _ = t();
		if (process.env.NODE_ENV !== "production" && _.some((e) => typeof e != "function")) throw Error(process.env.NODE_ENV === "production" ? Z(4) : "each middleware provided to configureStore must be a function");
		if (process.env.NODE_ENV !== "production" && a) {
			let e = /* @__PURE__ */ new Set();
			_.forEach((t) => {
				if (e.has(t)) throw Error(process.env.NODE_ENV === "production" ? Z(42) : "Duplicate middleware references found when creating the store. Ensure that each middleware is only included once.");
				e.add(t);
			});
		}
		let v = f;
		i && (v = lr({
			trace: process.env.NODE_ENV !== "production",
			...typeof i == "object" && i
		}));
		let y = p(..._), b = la(y);
		if (process.env.NODE_ENV !== "production" && h && typeof h != "function") throw Error(process.env.NODE_ENV === "production" ? Z(5) : "`enhancers` field must be a callback");
		let x = typeof h == "function" ? h(b) : b();
		if (process.env.NODE_ENV !== "production" && !Array.isArray(x)) throw Error(process.env.NODE_ENV === "production" ? Z(6) : "`enhancers` callback must return an array");
		if (process.env.NODE_ENV !== "production" && x.some((e) => typeof e != "function")) throw Error(process.env.NODE_ENV === "production" ? Z(7) : "each enhancer provided to configureStore must be a function");
		process.env.NODE_ENV !== "production" && _.length && !x.includes(y) && console.error("middlewares were provided, but middleware enhancer was not included in final enhancers - make sure to call `getDefaultEnhancers`");
		let S = v(...x);
		return l(g, m, S);
	}(n(m, {
		reducer: { [a]: y.reducer },
		middleware: (e) => e({ serializableCheck: { ignoredActions: [
			a + "/response",
			a + "/entityResponse",
			a + "/update",
			a + "/modifier"
		] } })
	}));
	return t.sub("aim:req,out$:true", function(e, t, n) {
		w.dispatch(b({
			msg: e,
			res: t,
			meta: n
		}));
	}).sub("sys:entity,out$:true", function(e, t, n) {
		w.dispatch(x({
			msg: e,
			res: t,
			meta: n
		}));
	}).add("aim:store,set:state", {
		section: r(String),
		content: r(),
		update: r([{
			section: String,
			content: i()
		}])
	}, function(e, t, n) {
		w.dispatch(S({
			msg: e,
			meta: n
		})), t(e);
	}), t.order.add.add({
		name: "redux_modifier",
		before: "prepare",
		exec: function(e) {
			let t = e.ctx.args, n = t.pattern, r = t.action;
			if (!0 === n.redux$ && r != null) {
				let e = r;
				t.action = function(t, n, r) {
					w.dispatch(C({ modifier: (i) => {
						r.custom.state = () => i, e.call(this, t, n, r);
					} }));
				}, Object.defineProperty(t.action, "name", { value: e.name + "_redux" });
			}
		}
	}), {
		name: "Redux",
		exports: {
			slice: y,
			store: w,
			slotSelectors: (e) => {
				let { space: t, slot: n } = lo(e);
				return {
					space: t,
					slot: n,
					selectItem: (e) => $(e[a], t).item[n],
					selectList: (e) => $(e[a], t).list[n],
					selectMeta: (e, r) => $(e[a], t).meta[n][r]
				};
			},
			errlog: h,
			msglog: g,
			entityPrepare: co
		}
	};
}
function co(e, t) {
	let { space: n, slot: r } = lo(t), i = $(e, n, !0);
	i.meta ?? (i.meta = {}, i.item = {}, i.list = {}), i.meta[r] ?? (i.meta[r] = {
		item: {
			state: "initial",
			when: 0,
			error: null
		},
		list: {
			state: "initial",
			when: 0,
			error: null
		}
	}, i.list[r] = [], i.item[r] = null);
}
function lo(e) {
	let [t, n] = typeof e == "string" ? e.split("/") : "", r = n != null && n != "", i = t != null && t != "";
	return n = r ? n : i ? t : "main", (t = r && i ? t : ".entity").endsWith(".entity") || (t += ".entity"), {
		space: t.split(".").filter((e) => e != null && e != ""),
		slot: n
	};
}
function $(e, t, n = !1) {
	let r = e;
	for (let e = 0; e < t.length; e++) {
		let i = t[e];
		i != null && i != "" && (r = r[i] == null && n ? r[i] = {} : r[i]);
	}
	return r;
}
function uo(e) {
	return Object.prototype.toString.call(e) === "[object Error]";
}
var es = e(null), ts = (e) => nr.createElement(es.Provider, { value: e.seneca }, e.children), ns = () => ar(es);
Q.defaults = oo, Q.SenecaProvider = ts, Q.useSeneca = ns, Object.defineProperty(Q, "name", { value: "Redux" });
export { Q as Redux, Q as default, ts as SenecaProvider, ns as useSeneca };

//# sourceMappingURL=seneca-redux.es.js.map
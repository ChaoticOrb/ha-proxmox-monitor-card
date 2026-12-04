// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: ee, getOwnPropertySymbols: te, getPrototypeOf: ne } = Object, f = globalThis, p = f.trustedTypes, re = p ? p.emptyScript : "", ie = f.reactiveElementPolyfillSupport, m = (e, t) => e, h = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? re : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, g = (e, t) => !l(e, t), _ = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: g
};
Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var v = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = _) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? _;
	}
	static _$Ei() {
		if (this.hasOwnProperty(m("elementProperties"))) return;
		let e = ne(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(m("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(m("properties"))) {
			let e = this.properties, t = [...ee(e), ...te(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? h : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? h : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? g)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
v.elementStyles = [], v.shadowRootOptions = { mode: "open" }, v[m("elementProperties")] = /* @__PURE__ */ new Map(), v[m("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: v }), (f.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var y = globalThis, b = (e) => e, x = y.trustedTypes, ae = x ? x.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, oe = "$lit$", S = `lit$${Math.random().toFixed(9).slice(2)}$`, C = "?" + S, se = `<${C}>`, w = document, T = () => w.createComment(""), E = (e) => e === null || typeof e != "object" && typeof e != "function", D = Array.isArray, ce = (e) => D(e) || typeof e?.[Symbol.iterator] == "function", O = "[ 	\n\f\r]", k = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, le = /-->/g, ue = />/g, A = RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), de = /'/g, fe = /"/g, j = /^(?:script|style|textarea|title)$/i, M = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), N = Symbol.for("lit-noChange"), P = Symbol.for("lit-nothing"), pe = /* @__PURE__ */ new WeakMap(), F = w.createTreeWalker(w, 129);
function I(e, t) {
	if (!D(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ae === void 0 ? t : ae.createHTML(t);
}
var me = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = k;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === k ? c[1] === "!--" ? o = le : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = A) : (j.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = A) : o = ue : o === A ? c[0] === ">" ? (o = i ?? k, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? A : c[3] === "\"" ? fe : de) : o === fe || o === de ? o = A : o === le || o === ue ? o = k : (o = A, i = void 0);
		let d = o === A && e[t + 1].startsWith("/>") ? " " : "";
		a += o === k ? n + se : l >= 0 ? (r.push(s), n.slice(0, l) + oe + n.slice(l) + S + d) : n + S + (l === -2 ? t : d);
	}
	return [I(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, L = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = me(t, n);
		if (this.el = e.createElement(l, r), F.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = F.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(oe)) {
					let t = u[o++], n = i.getAttribute(e).split(S), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ge : r[1] === "?" ? _e : r[1] === "@" ? ve : B
					}), i.removeAttribute(e);
				} else e.startsWith(S) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (j.test(i.tagName)) {
					let e = i.textContent.split(S), t = e.length - 1;
					if (t > 0) {
						i.textContent = x ? x.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], T()), F.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], T());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === C) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(S, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += S.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = w.createElement("template");
		return n.innerHTML = e, n;
	}
};
function R(e, t, n = e, r) {
	if (t === N) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = E(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = R(e, i._$AS(e, t.values), i, r)), t;
}
var he = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? w).importNode(t, !0);
		F.currentNode = r;
		let i = F.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new z(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ye(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = F.nextNode(), a++);
		}
		return F.currentNode = w, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, z = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = P, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = R(this, e, t), E(e) ? e === P || e == null || e === "" ? (this._$AH !== P && this._$AR(), this._$AH = P) : e !== this._$AH && e !== N && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ce(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== P && E(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = L.createElement(I(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new he(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = pe.get(e.strings);
		return t === void 0 && pe.set(e.strings, t = new L(e)), t;
	}
	k(t) {
		D(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(T()), this.O(T()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = b(e).nextSibling;
			b(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, B = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = P, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = P;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = R(this, e, t, 0), a = !E(e) || e !== this._$AH && e !== N, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = R(this, r[n + o], t, o), s === N && (s = this._$AH[o]), a ||= !E(s) || s !== this._$AH[o], s === P ? e = P : e !== P && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === P ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ge = class extends B {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === P ? void 0 : e;
	}
}, _e = class extends B {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== P);
	}
}, ve = class extends B {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = R(this, e, t, 0) ?? P) === N) return;
		let n = this._$AH, r = e === P && n !== P || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== P && (n === P || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ye = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		R(this, e);
	}
};
(0, y.litHtmlPolyfillSupport)?.(L, z), (y.litHtmlVersions ??= []).push("3.3.3");
var be = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new z(t.insertBefore(T(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, V = globalThis, H = class extends v {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = be(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return N;
	}
};
H._$litElement$ = !0, H.finalized = !0, V.litElementHydrateSupport?.({ LitElement: H }), (0, V.litElementPolyfillSupport)?.({ LitElement: H }), (V.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var U = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, xe = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	hasChanged: g
}, Se = (e = xe, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function W(e) {
	return (t, n) => typeof n == "object" ? Se(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function G(e) {
	return W({
		...e,
		state: !0,
		attribute: !1
	});
}
// src/styles.ts
var Ce = o`
  :host {
    --pmc-ok: var(--success-color, #3f9d55);
    --pmc-warn: var(--warning-color, #d08a1f);
    --pmc-bad: var(--error-color, #c8453b);
    --pmc-off: var(--disabled-text-color, #9a9a9a);
    --pmc-track: var(--divider-color, #e0e0e0);
  }
  ha-card { padding: 14px 16px 16px; }
  .mono { font-variant-numeric: tabular-nums; }
  .dim { color: var(--secondary-text-color); }

  .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--pmc-off); flex: none; box-sizing: border-box; }
  .dot.running { background: var(--pmc-ok); }
  .dot.paused { background: var(--pmc-warn); }
  .dot.stopped, .dot.unknown { background: transparent; border: 1.5px solid var(--pmc-off); }

  .bar { height: 4px; background: var(--pmc-track); border-radius: 2px; overflow: hidden; }
  .bar > i { display: block; height: 100%; background: var(--primary-color); }
  .bar > i.warn { background: var(--pmc-warn); }
  .bar > i.bad { background: var(--pmc-bad); }

  .node {
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    border-radius: 10px; padding: 12px; margin-bottom: 14px;
  }
  .node-head { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
  .node-head .t { font-weight: 500; font-size: 15px; }
  .node-head .sub { margin-left: auto; font-size: 12px; color: var(--secondary-text-color); }

  /* Thin dividers between stats. The wrapper clips the leading divider of each row. */
  .stats-wrap { overflow: hidden; margin: 0 0 8px -10px; }
  .stats { display: flex; flex-wrap: wrap; gap: 8px 0; margin-left: -1px; }
  .stats > div {
    flex: 1 1 80px; box-sizing: border-box; min-width: 0; padding: 2px 10px;
    border-left: 1px solid color-mix(in srgb, var(--primary-text-color) 18%, transparent);
  }
  .stats .k { font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .stats .v { font-size: 16px; }
  .stats .s { font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; }
  .stats .v.warn { color: var(--pmc-warn); }
  .stats .v.bad { color: var(--pmc-bad); }
  .backup { font-size: 12px; color: var(--secondary-text-color); margin: 4px 0 0; }
  .backup.bad { color: var(--pmc-bad); }

  .chips { display: flex; gap: 6px; margin: 4px 0 2px; flex-wrap: wrap; }
  .chip {
    font: inherit; font-size: 12px; padding: 2px 9px; border-radius: 10px; cursor: pointer;
    border: 1px solid var(--divider-color); background: none; color: var(--secondary-text-color);
  }
  .chip.on { color: var(--primary-text-color); border-color: var(--primary-text-color); }

  .group-h { font-size: 12px; color: var(--secondary-text-color); margin: 14px 0 8px; display: flex; gap: 8px; }
  .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--pmc-tile, 180px), 1fr)); gap: 8px; }
  .tile { border: 1px solid var(--divider-color); border-radius: 8px; padding: 9px 10px; position: relative; min-width: 0; }
  .tile.off { opacity: 0.55; }
  .tile .n { display: flex; align-items: center; gap: 7px; margin-bottom: 7px; }
  .tile .n .name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; }
  .tile .l { display: flex; justify-content: space-between; font-size: 11px; color: var(--secondary-text-color); }
  .tile .bar { margin: 3px 0 6px; }
  .tile .line { font-size: 11px; color: var(--secondary-text-color); display: flex; justify-content: space-between; gap: 6px; white-space: nowrap; }
  .menu-btn {
    font: inherit; background: none; border: 0; color: var(--secondary-text-color); cursor: pointer;
    padding: 0 2px; line-height: 1; letter-spacing: 1px;
  }
  .menu {
    position: absolute; right: 6px; top: 28px; z-index: 2; min-width: 110px;
    background: var(--card-background-color, #fff); border: 1px solid var(--divider-color);
    border-radius: 6px; padding: 4px 0; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
  }
  .menu button {
    display: block; width: 100%; text-align: left; font: inherit; font-size: 13px; padding: 5px 12px;
    background: none; border: 0; color: var(--primary-text-color); cursor: pointer;
  }
  .menu button:hover { background: var(--secondary-background-color, rgba(127, 127, 127, 0.12)); }
  .confirm { font-size: 12px; }
  .confirm .q { margin-bottom: 8px; }
  .confirm .btns { display: flex; gap: 6px; }
  .confirm button {
    font: inherit; font-size: 12px; padding: 3px 10px; border-radius: 4px; cursor: pointer;
    border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color);
  }
  .confirm button.go { border-color: var(--pmc-bad); color: var(--pmc-bad); }
  .empty, .error { color: var(--secondary-text-color); padding: 12px 0; font-size: 13px; }
`, we = (e) => e.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
function Te(e, t, n) {
	let [r, i] = e.split("."), a = i.replace(/_\d+$/, ""), o = we(n) + "_";
	a.startsWith(o) && (a = a.slice(o.length));
	let s = (e) => RegExp(`(^|_)${e}$`).test(a);
	if (r === "button") return s("start") ? "start" : s("stop") ? "stop" : s("restart") ? "restart" : s("shutdown") ? "shutdown" : void 0;
	if (r === "binary_sensor") return t?.attributes.device_class === "running" ? "status_bin" : s("backup_status") ? "backup_problem" : void 0;
	if (r === "sensor" && !s("max_cpu")) {
		if (s("cpu_usage")) return "cpu";
		if (s("max_memory_usage")) return "memory_max";
		if (s("memory_usage_percentage")) return "memory_pct";
		if (s("memory_usage")) return "memory_used";
		if (s("max_disk_usage")) return "disk_max";
		if (s("disk_usage")) return "disk_used";
		if (s("network_input")) return "net_in";
		if (s("network_output")) return "net_out";
		if (s("last_backup")) return "last_backup";
		if (t?.attributes.device_class === "uptime" || s("uptime")) return "uptime";
		if (s("status") && t?.attributes.device_class === "enum") return "status_enum";
	}
}
function Ee(e) {
	switch ((e ?? "").toLowerCase()) {
		case "running":
		case "online": return "running";
		case "stopped":
		case "offline": return "stopped";
		case "paused":
		case "suspended": return "paused";
		default: return "unknown";
	}
}
function De(e, t) {
	let n = /* @__PURE__ */ new Map(), r = Object.keys(e.entities).sort();
	for (let t of r) {
		let r = e.entities[t];
		if (r.platform !== "proxmoxve" || !r.device_id) continue;
		let i = e.devices[r.device_id];
		if (!i) continue;
		let a = i.name_by_user || i.name || r.device_id, o = n.get(r.device_id);
		o || (o = {
			id: r.device_id,
			name: a,
			roles: {},
			model: (i.model ?? "").toLowerCase()
		}, n.set(r.device_id, o));
		let s = Te(t, e.states[t], a);
		s && !o.roles[s] && (o.roles[s] = t);
	}
	let i = [], a = [];
	for (let t of n.values()) if (t.model === "node") i.push(t);
	else if (t.model === "vm" || t.model === "container") {
		let n = t.roles.status_enum ? e.states[t.roles.status_enum]?.state : e.states[t.roles.status_bin ?? ""]?.state === "on" ? "running" : "stopped";
		a.push({
			...t,
			kind: t.model === "vm" ? "vm" : "lxc",
			status: Ee(n)
		});
	}
	return {
		nodes: i,
		node: t ? i.find((e) => e.name === t) : i[0],
		guests: a
	};
}
// src/format.ts
var Oe = {
	B: 1,
	kB: 1e3,
	MB: 1e6,
	GB: 1e9,
	TB: 1e12,
	KiB: 1024,
	MiB: 1024 ** 2,
	GiB: 1024 ** 3,
	TiB: 1024 ** 4
};
function K(e) {
	if (!e) return;
	let t = parseFloat(e.state);
	return Number.isFinite(t) ? t : void 0;
}
function q(e) {
	let t = K(e);
	if (t !== void 0) return t * (Oe[e.attributes.unit_of_measurement] ?? 1);
}
function J(e, t = 1) {
	let n = [
		"B",
		"KB",
		"MB",
		"GB",
		"TB"
	], r = 0;
	for (; e >= 1024 && r < n.length - 1;) e /= 1024, r++;
	return `${r === 0 ? Math.round(e) : e.toFixed(t)} ${n[r]}`;
}
function Y(e) {
	return e === void 0 ? "-" : `${Math.round(e)}%`;
}
function ke(e, t = Date.now()) {
	if (!e) return "-";
	let n = Date.parse(e);
	if (Number.isNaN(n)) return "-";
	let r = Math.max(0, Math.floor((t - n) / 1e3)), i = Math.floor(r / 86400), a = Math.floor(r % 86400 / 3600), o = Math.floor(r % 3600 / 60);
	return i > 0 ? `${i}d ${a}h` : a > 0 ? `${a}h ${o}m` : `${o}m`;
}
function Ae(e, t, n = Date.now()) {
	if (!e) return "-";
	let r = Date.parse(e);
	if (Number.isNaN(r)) return "-";
	let i = (r - n) / 1e3, a = new Intl.RelativeTimeFormat(t, { numeric: "auto" }), o = Math.abs(i);
	return o < 3600 ? a.format(Math.round(i / 60), "minute") : o < 86400 ? a.format(Math.round(i / 3600), "hour") : a.format(Math.round(i / 86400), "day");
}
function je(e, t, n = 0) {
	let r = J(e, n).split(" "), i = J(t, n).split(" ");
	return r[1] === i[1] ? `${r[0]} / ${i[0]} ${i[1]}` : `${r.join(" ")} / ${i.join(" ")}`;
}
// src/types.ts
var X = {
	show_node_cpu: !0,
	show_node_memory: !0,
	show_node_disk: !0,
	show_node_uptime: !0,
	show_node_backup: !0,
	show_filters: !0,
	initial_filter: "all",
	show_vms: !0,
	show_lxcs: !0,
	hidden_guests: [],
	sort: "name",
	show_guest_cpu: !0,
	show_guest_memory: !0,
	show_guest_network: !0,
	show_guest_disk: !1,
	show_guest_uptime: !1,
	network_display: "rate",
	controls: !1,
	confirm_actions: !0,
	memory_alerts: !0,
	memory_alert_exclude: [],
	temp_warn_threshold: 70,
	temp_critical_threshold: 85,
	warn_threshold: 75,
	critical_threshold: 90,
	tile_min_width: 180
};
// \0@oxc-project+runtime@0.160.0/helpers/esm/decorate.js
function Z(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/card.ts
var Q = class extends H {
	constructor(...e) {
		super(...e), this._filter = "all", this._net = /* @__PURE__ */ new Map(), this._closeMenu = () => {};
	}
	static {
		this.styles = Ce;
	}
	static getConfigElement() {
		return document.createElement("proxmox-monitor-card-editor");
	}
	static getStubConfig() {
		return { type: "custom:proxmox-monitor-card" };
	}
	setConfig(e) {
		this._config = {
			...X,
			...e
		}, this._filter = this._config.initial_filter;
	}
	getCardSize() {
		return 8;
	}
	getGridOptions() {
		return {
			columns: 12,
			min_columns: 6,
			rows: "auto"
		};
	}
	willUpdate(e) {
		e.has("hass") && this.hass && this._config && (this._disc = De(this.hass, this._config.node), this._sampleNetwork());
	}
	_sampleNetwork() {
		let e = this.hass;
		for (let t of this._disc.guests) {
			let n = e.states[t.roles.net_in ?? ""], r = e.states[t.roles.net_out ?? ""], i = q(n), a = q(r);
			if (!n || i === void 0 || a === void 0) continue;
			let o = Date.parse(n.last_updated), s = this._net.get(t.id);
			if (!s) this._net.set(t.id, {
				t: o,
				inB: i,
				outB: a
			});
			else if (o > s.t) {
				let e = (o - s.t) / 1e3;
				this._net.set(t.id, {
					t: o,
					inB: i,
					outB: a,
					rateIn: i >= s.inB ? (i - s.inB) / e : void 0,
					rateOut: a >= s.outB ? (a - s.outB) / e : void 0
				});
			}
		}
	}
	_st(e) {
		return e ? this.hass?.states[e] : void 0;
	}
	_level(e, t = !1) {
		if (e === void 0 || t) return "";
		let n = this._config;
		return e >= n.critical_threshold ? "bad" : e >= n.warn_threshold ? "warn" : "";
	}
	_bar(e, t = !1) {
		let n = e === void 0 ? 0 : Math.min(100, Math.max(0, e));
		return M`<div class="bar"><i class="${this._level(e, t)}" style="width:${n}%"></i></div>`;
	}
	_lang() {
		return this.hass?.locale?.language ?? this.hass?.language ?? "en";
	}
	render() {
		let e = this._config;
		if (!e || !this.hass) return P;
		let t = this._disc;
		return !t || !t.node && t.guests.length === 0 ? M`<ha-card><div class="error">No Proxmox VE devices found. Check that the Proxmox VE integration is set up.</div></ha-card>` : M`<ha-card style=${`--pmc-tile:${e.tile_min_width}px`}>
      ${t.node ? this._renderNode(t.node) : P}
      ${e.show_filters ? this._renderChips(t.guests) : P}
      ${this._renderGroup("Virtual machines", "vm")}
      ${this._renderGroup("Containers", "lxc")}
    </ha-card>`;
	}
	_renderNode(e) {
		let t = this._config, n = e.roles, r = this._st(n.status_enum)?.state ?? this._st(n.status_bin)?.state, i = r === "online" || r === "on" ? "running" : r ? "stopped" : "unknown", a = [];
		if (t.show_node_cpu && n.cpu) {
			let e = K(this._st(n.cpu));
			a.push(M`<div><div class="k">CPU</div><div class="v mono ${this._level(e)}">${Y(e)}</div></div>`);
		}
		if (t.show_node_memory && (n.memory_pct || n.memory_used)) {
			let e = q(this._st(n.memory_used)), r = q(this._st(n.memory_max)), i = K(this._st(n.memory_pct)) ?? (e !== void 0 && r ? e / r * 100 : void 0);
			a.push(M`<div><div class="k">Memory</div><div class="v mono ${this._level(i, !t.memory_alerts)}">${Y(i)}</div>
        ${e !== void 0 && r ? M`<div class="s mono">${je(e, r)}</div>` : P}</div>`);
		}
		if (t.show_node_disk && n.disk_used) {
			let e = q(this._st(n.disk_used)), t = q(this._st(n.disk_max)), r = e !== void 0 && t ? e / t * 100 : void 0;
			a.push(M`<div><div class="k">Disk</div><div class="v mono ${this._level(r)}">${Y(r)}</div>
        ${e !== void 0 && t ? M`<div class="s mono">${je(e, t)}</div>` : P}</div>`);
		}
		if (t.temperature_entity) {
			let e = this._st(t.temperature_entity), n = K(e), r = e?.attributes.unit_of_measurement ?? "", i = n === void 0 ? void 0 : r === "°F" ? (n - 32) * 5 / 9 : n, o = i === void 0 ? "" : i >= t.temp_critical_threshold ? "bad" : i >= t.temp_warn_threshold ? "warn" : "";
			a.push(M`<div><div class="k">Temp</div><div class="v mono ${o}">${n === void 0 ? "-" : `${Math.round(n)}${r}`}</div></div>`);
		}
		for (let e of t.extra_entities ?? []) {
			let t = this._st(e.entity), n = K(t), r = e.name ?? t?.attributes.friendly_name ?? e.entity;
			a.push(M`<div><div class="k" title=${r}>${r}</div><div class="v mono">${n === void 0 ? t?.state ?? "-" : `${Math.round(n)}${t.attributes.unit_of_measurement ?? ""}`}</div></div>`);
		}
		let o = this._st(n.last_backup)?.state, s = this._st(n.backup_problem)?.state === "on";
		return M`<div class="node">
      <div class="node-head">
        <span class="dot ${i}"></span><span class="t">${t.title ?? e.name}</span>
        ${t.show_node_uptime && n.uptime ? M`<span class="sub">up ${ke(this._st(n.uptime)?.state)}</span>` : P}
      </div>
      ${a.length ? M`<div class="stats-wrap"><div class="stats">${a}</div></div>` : P}
      ${t.show_node_backup && n.last_backup ? M`<div class="backup ${s ? "bad" : ""}">${s ? "Last backup had a problem, " : "Last backup "}${Ae(o, this._lang())}</div>` : P}
    </div>`;
	}
	_renderChips(e) {
		let t = this._config, n = e.filter((e) => this._kindShown(e) && !t.hidden_guests.includes(e.name)), r = (e) => n.filter((t) => this._matches(t, e)).length, i = (e, t) => M`<button class="chip ${this._filter === e ? "on" : ""}" @click=${() => this._filter = e}>${t} ${r(e)}</button>`;
		return M`<div class="chips">${i("all", "All")}${i("running", "Running")}${i("stopped", "Stopped")}</div>`;
	}
	_kindShown(e) {
		return e.kind === "vm" ? this._config.show_vms : this._config.show_lxcs;
	}
	_matches(e, t) {
		return t === "all" ? !0 : t === "running" ? e.status === "running" || e.status === "paused" : e.status === "stopped" || e.status === "unknown";
	}
	_guestPct(e, t) {
		if (t === "cpu") return K(this._st(e.roles.cpu));
		let n = K(this._st(e.roles.memory_pct));
		if (n !== void 0) return n;
		let r = q(this._st(e.roles.memory_used)), i = q(this._st(e.roles.memory_max));
		return r !== void 0 && i ? r / i * 100 : void 0;
	}
	_renderGroup(e, t) {
		let n = this._config;
		if (t === "vm" ? !n.show_vms : !n.show_lxcs) return P;
		let r = {
			running: 0,
			paused: 1,
			stopped: 2,
			unknown: 3
		}, i = this._disc.guests.filter((e) => e.kind === t && !n.hidden_guests.includes(e.name) && this._matches(e, this._filter)).sort((e, t) => n.sort === "status" && r[e.status] !== r[t.status] ? r[e.status] - r[t.status] : n.sort === "cpu" ? (this._guestPct(t, "cpu") ?? -1) - (this._guestPct(e, "cpu") ?? -1) : n.sort === "memory" ? (this._guestPct(t, "mem") ?? -1) - (this._guestPct(e, "mem") ?? -1) : e.name.localeCompare(t.name, void 0, { numeric: !0 }));
		return i.length === 0 ? P : M`<div class="group-h">${e} <span class="mono">${i.length}</span></div>
      <div class="tiles">${i.map((e) => this._renderTile(e))}</div>`;
	}
	_actions(e) {
		let t = [];
		if (e.status === "running" || e.status === "paused") for (let n of [
			"restart",
			"shutdown",
			"stop"
		]) e.roles[n] && t.push(n);
		else e.roles.start && t.push("start");
		return t;
	}
	_renderTile(e) {
		let t = this._config, n = e.status === "stopped" || e.status === "unknown", r = t.controls ? this._actions(e) : [];
		if (this._confirm?.guest === e.id) {
			let t = this._confirm.action;
			return M`<div class="tile"><div class="confirm">
        <div class="q">${t[0].toUpperCase() + t.slice(1)} ${e.name}?</div>
        <div class="btns">
          <button @click=${() => this._confirm = void 0}>Cancel</button>
          <button class="go" @click=${() => this._run(e, t)}>Confirm</button>
        </div></div></div>`;
		}
		let i = n ? M`<div class="l"><span>${e.status === "unknown" ? "Unavailable" : "Stopped"}</span></div>` : M`${t.show_guest_cpu && e.roles.cpu ? this._metric("CPU", this._guestPct(e, "cpu")) : P}
        ${t.show_guest_memory ? this._metric("Mem", this._guestPct(e, "mem"), this._memTitle(e), !t.memory_alerts || t.memory_alert_exclude.includes(e.name)) : P}
        ${t.show_guest_disk && e.roles.disk_used ? this._diskLine(e) : P}
        ${t.show_guest_network && e.roles.net_in ? this._netLine(e) : P}
        ${t.show_guest_uptime && e.roles.uptime ? M`<div class="line"><span>Up</span><span class="mono">${ke(this._st(e.roles.uptime)?.state)}</span></div>` : P}`;
		return M`<div class="tile ${n ? "off" : ""}">
      <div class="n"><span class="dot ${e.status}"></span><span class="name" title=${e.name}>${e.name}</span>
        ${r.length ? M`<button class="menu-btn" aria-label="Actions for ${e.name}" @click=${(t) => {
			t.stopPropagation(), this._menu = this._menu === e.id ? void 0 : e.id;
		}}>&#8942;</button>` : P}
      </div>
      ${this._menu === e.id ? M`<div class="menu">${r.map((t) => M`<button @click=${() => this._pick(e, t)}>${t[0].toUpperCase() + t.slice(1)}</button>`)}</div>` : P}
      ${i}
    </div>`;
	}
	_metric(e, t, n, r = !1) {
		return M`<div class="l" title=${n ?? ""}><span>${e}</span><span class="mono">${Y(t)}</span></div>${this._bar(t, r)}`;
	}
	_memTitle(e) {
		let t = q(this._st(e.roles.memory_used)), n = q(this._st(e.roles.memory_max));
		return t !== void 0 && n ? `${J(t)} / ${J(n)}` : "";
	}
	_diskLine(e) {
		let t = q(this._st(e.roles.disk_used)), n = q(this._st(e.roles.disk_max));
		return M`<div class="line"><span>Disk</span><span class="mono">${t === void 0 ? "-" : J(t, 1)}${n ? ` / ${J(n, 0)}` : ""}</span></div>`;
	}
	_netLine(e) {
		if (this._config.network_display === "total") {
			let t = q(this._st(e.roles.net_in)), n = q(this._st(e.roles.net_out));
			return M`<div class="line mono"><span>&darr; ${t === void 0 ? "-" : J(t)}</span><span>&uarr; ${n === void 0 ? "-" : J(n)}</span></div>`;
		}
		let t = this._net.get(e.id), n = (e) => e === void 0 ? "-" : `${J(e)}/s`;
		return M`<div class="line mono"><span>&darr; ${n(t?.rateIn)}</span><span>&uarr; ${n(t?.rateOut)}</span></div>`;
	}
	_pick(e, t) {
		this._menu = void 0, this._config.confirm_actions ? this._confirm = {
			guest: e.id,
			action: t
		} : this._run(e, t);
	}
	_run(e, t) {
		this._confirm = void 0;
		let n = e.roles[t];
		n && this.hass?.callService("button", "press", { entity_id: n });
	}
	connectedCallback() {
		super.connectedCallback(), this._closeMenu = () => {
			this._menu = void 0;
		}, document.addEventListener("click", this._closeMenu);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("click", this._closeMenu);
	}
};
Z([W({ attribute: !1 })], Q.prototype, "hass", void 0), Z([G()], Q.prototype, "_config", void 0), Z([G()], Q.prototype, "_filter", void 0), Z([G()], Q.prototype, "_menu", void 0), Z([G()], Q.prototype, "_confirm", void 0), Q = Z([U("proxmox-monitor-card")], Q);
// src/editor.ts
var Me = {
	title: "Title (defaults to node name)",
	node: "Node",
	temperature_entity: "Temperature sensor",
	show_node_cpu: "CPU",
	show_node_memory: "Memory",
	show_node_disk: "Disk",
	show_node_uptime: "Uptime",
	show_node_backup: "Last backup",
	show_filters: "Show status filter chips",
	initial_filter: "Status filter",
	show_vms: "Show virtual machines",
	show_lxcs: "Show containers",
	hidden_guests: "Hidden guests",
	sort: "Sort by",
	show_guest_cpu: "CPU",
	show_guest_memory: "Memory",
	show_guest_network: "Network",
	show_guest_disk: "Disk",
	show_guest_uptime: "Uptime",
	network_display: "Network display",
	controls: "Enable start, stop and restart",
	confirm_actions: "Ask for confirmation",
	memory_alerts: "Color memory warnings",
	memory_alert_exclude: "No memory warnings for",
	temp_warn_threshold: "Temperature warning at (°C)",
	temp_critical_threshold: "Temperature critical at (°C)",
	warn_threshold: "Warning at (%)",
	critical_threshold: "Critical at (%)",
	tile_min_width: "Minimum tile width (px)"
}, $ = class extends H {
	setConfig(e) {
		this._config = e;
	}
	_schema() {
		let e = this.hass ? De(this.hass) : void 0, t = (e) => ({
			name: e,
			selector: { boolean: {} }
		}), n = (e?.guests ?? []).map((e) => ({
			value: e.name,
			label: e.name
		})).sort((e, t) => e.label.localeCompare(t.label, void 0, { numeric: !0 }));
		for (let e of this._config?.hidden_guests ?? []) n.some((t) => t.value === e) || n.push({
			value: e,
			label: e
		});
		return [
			{
				name: "title",
				selector: { text: {} }
			},
			...e && e.nodes.length > 1 ? [{
				name: "node",
				selector: { select: { options: e.nodes.map((e) => ({
					value: e.name,
					label: e.name
				})) } }
			}] : [],
			{
				type: "expandable",
				title: "Node",
				icon: "mdi:server",
				schema: [
					{
						type: "grid",
						name: "",
						schema: [
							"show_node_cpu",
							"show_node_memory",
							"show_node_disk",
							"show_node_uptime",
							"show_node_backup"
						].map(t)
					},
					{
						name: "temperature_entity",
						selector: { entity: {
							domain: "sensor",
							device_class: "temperature"
						} }
					},
					{
						type: "grid",
						name: "",
						schema: [{
							name: "temp_warn_threshold",
							selector: { number: {
								min: 1,
								max: 150,
								mode: "box"
							} }
						}, {
							name: "temp_critical_threshold",
							selector: { number: {
								min: 1,
								max: 150,
								mode: "box"
							} }
						}]
					}
				]
			},
			{
				type: "expandable",
				title: "Guests",
				icon: "mdi:view-grid-outline",
				schema: [
					{
						type: "grid",
						name: "",
						schema: [
							"show_vms",
							"show_lxcs",
							"show_filters"
						].map(t)
					},
					{
						name: "initial_filter",
						selector: { select: {
							mode: "box",
							options: [
								{
									value: "all",
									label: "All"
								},
								{
									value: "running",
									label: "Running"
								},
								{
									value: "stopped",
									label: "Stopped"
								}
							]
						} }
					},
					{
						name: "hidden_guests",
						selector: { select: {
							multiple: !0,
							options: n
						} }
					},
					{
						name: "sort",
						selector: { select: { options: [
							{
								value: "name",
								label: "Name"
							},
							{
								value: "status",
								label: "Status"
							},
							{
								value: "cpu",
								label: "CPU"
							},
							{
								value: "memory",
								label: "Memory"
							}
						] } }
					}
				]
			},
			{
				type: "expandable",
				title: "Guest metrics",
				icon: "mdi:chart-bar",
				schema: [{
					type: "grid",
					name: "",
					schema: [
						"show_guest_cpu",
						"show_guest_memory",
						"show_guest_network",
						"show_guest_disk",
						"show_guest_uptime"
					].map(t)
				}, {
					name: "network_display",
					selector: { select: { options: [{
						value: "rate",
						label: "Current rate"
					}, {
						value: "total",
						label: "Total transferred"
					}] } }
				}]
			},
			{
				type: "expandable",
				title: "Controls",
				icon: "mdi:play-pause",
				schema: [{
					type: "grid",
					name: "",
					schema: ["controls", "confirm_actions"].map(t)
				}]
			},
			{
				type: "expandable",
				title: "Memory warnings",
				icon: "mdi:memory",
				schema: [t("memory_alerts"), {
					name: "memory_alert_exclude",
					selector: { select: {
						multiple: !0,
						options: n
					} }
				}]
			},
			{
				type: "expandable",
				title: "Appearance",
				icon: "mdi:palette-outline",
				schema: [{
					type: "grid",
					name: "",
					schema: [
						{
							name: "warn_threshold",
							selector: { number: {
								min: 1,
								max: 100,
								mode: "box"
							} }
						},
						{
							name: "critical_threshold",
							selector: { number: {
								min: 1,
								max: 100,
								mode: "box"
							} }
						},
						{
							name: "tile_min_width",
							selector: { number: {
								min: 100,
								max: 400,
								step: 10,
								mode: "box"
							} }
						}
					]
				}]
			}
		];
	}
	render() {
		return !this.hass || !this._config ? P : M`<ha-form
      .hass=${this.hass}
      .data=${{
			...X,
			...this._config
		}}
      .schema=${this._schema()}
      .computeLabel=${(e) => Me[e.name] ?? e.name}
      @value-changed=${this._changed}
    ></ha-form>`;
	}
	_changed(e) {
		e.stopPropagation();
		let t = e.detail.value, n = { type: this._config.type };
		for (let [e, r] of Object.entries(t)) {
			if (e === "type") continue;
			let t = X[e], i = Array.isArray(r) ? r.length === 0 && Array.isArray(t) : r === t;
			r !== void 0 && r !== "" && !i && (n[e] = r);
		}
		this._config.extra_entities && (n.extra_entities = this._config.extra_entities), this._config = n, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: this._config },
			bubbles: !0,
			composed: !0
		}));
	}
};
Z([W({ attribute: !1 })], $.prototype, "hass", void 0), Z([G()], $.prototype, "_config", void 0), $ = Z([U("proxmox-monitor-card-editor")], $), window.customCards = window.customCards || [], window.customCards.push({
	type: "proxmox-monitor-card",
	name: "Proxmox Monitor Card",
	description: "Status of a Proxmox VE node with its VMs and LXC containers.",
	preview: !1
});

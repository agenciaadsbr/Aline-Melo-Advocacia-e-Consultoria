/* Runtime mínimo para os blocos exportados do design:
 * preenche {{valores}} em textos e atributos, liga data-on-click
 * e mostra/esconde <sc-if>, a partir de renderVals(). */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(p) {
      Object.assign(this.state, typeof p === 'function' ? p(this.state) : p);
      if (this.__render) this.__render();
    }
    forceUpdate() { if (this.__render) this.__render(); }
  }
  window.DCLogic = DCLogic;

  const RX = /\{\{\s*([\w$.]+)\s*\}\}/g;
  const look = (v, p) => p.split('.').reduce((o, k) => (o == null ? o : o[k]), v);

  window.mountDC = function (root, Comp) {
    const inst = new Comp({});
    inst.__root = root;
    const binds = [];
    let vals = {};

    const walk = (node) => {
      if (node.nodeType === 3) {
        if (node.nodeValue.indexOf('{{') > -1) binds.push({ t: 'text', node, tpl: node.nodeValue });
        return;
      }
      if (node.nodeType !== 1) return;
      if (node.tagName === 'SC-IF') {
        const m = /\{\{\s*([\w$.]+)\s*\}\}/.exec(node.getAttribute('value') || '');
        if (m) binds.push({ t: 'if', node, path: m[1] });
        node.removeAttribute('value');
        node.removeAttribute('hint-placeholder-val');
      }
      for (const a of Array.from(node.attributes)) {
        if (a.name.indexOf('data-on-') === 0) {
          const ev = a.name.slice(8), path = a.value;
          node.addEventListener(ev, (e) => { const f = look(vals, path); if (typeof f === 'function') f(e); });
        } else if (a.value.indexOf('{{') > -1) {
          binds.push({ t: 'attr', node, name: a.name, tpl: a.value });
        }
      }
      for (const c of Array.from(node.childNodes)) walk(c);
    };
    walk(root);

    const fill = (tpl) => tpl.replace(RX, (m, p) => { const x = look(vals, p); return x == null ? '' : String(x); });
    const render = () => {
      vals = inst.renderVals() || {};
      for (const b of binds) {
        if (b.t === 'text') b.node.nodeValue = fill(b.tpl);
        else if (b.t === 'attr') b.node.setAttribute(b.name, fill(b.tpl));
        else b.node.style.display = look(vals, b.path) ? 'contents' : 'none';
      }
    };
    inst.__render = render;
    render();
    if (inst.componentDidMount) inst.componentDidMount();
    return inst;
  };
})();

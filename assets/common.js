// 여러 페이지에서 함께 쓰는 도구
window.h = function (tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === "svg") el.innerHTML = v;               // data.js에 직접 쓴 그림만 넣습니다
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (v !== null && v !== undefined && v !== false) el.setAttribute(k, v);
  }
  el.append(...kids.flat(Infinity).filter(k => k !== null && k !== undefined));
  return el;
};
window.testCard = function (t, root, heading) {
  return h("li", {}, h("a", { class: "card", href: `${root}tests/${t.id}/index.html`, style: `--c:${t.color}` },
    h("div", { class: "pic" }, h("img", { src: `${root}tests/${t.id}/cover.svg`, alt: "", width: 400, height: 300 })),
    h("div", {}, h(heading, {}, t.title), h("p", {}, t.desc), h("p", { class: "meta" }, `${t.kind}, ${t.length}`))));
};

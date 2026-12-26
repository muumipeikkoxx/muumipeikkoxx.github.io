// 테스트 진행 화면. 내용은 각 테스트 폴더의 data.js에 있습니다.
(function () {
  const T = window.TEST;
  const info = window.TESTS.find(t => t.id === T.id);
  const stage = document.getElementById("stage");
  const total = T.questions.length;
  let answers = [];
  let locked = false;
  document.documentElement.style.setProperty("--c", info.color);

  function score() {
    const picks = T.questions.map((q, i) => q.options[answers[i]].to);
    // 한 답이 여러 성향에 걸치면 "PL"처럼 글자를 이어 씁니다. 동점이면 나중에 고른 쪽
    if (T.axes) return T.axes.map(([a, b]) => {
      const mine = picks.join("").split("").filter(p => p === a || p === b);
      const diff = mine.filter(p => p === a).length * 2 - mine.length;
      return diff > 0 ? a : diff < 0 ? b : mine.at(-1);
    }).join("");
    const count = {};
    picks.forEach(p => count[p] = (count[p] || 0) + 1);
    const max = Math.max(...Object.values(count));
    // 동점이면 나중에 고른 쪽
    return picks.slice().reverse().find(p => count[p] === max);
  }

  function url(code) {
    const u = new URL(location.href);
    if (u.protocol !== "file:") u.pathname = u.pathname.replace(/index\.html$/, "");
    u.hash = ""; u.search = code ? "?r=" + code : "";
    return u.href;
  }
  function go(state, replace) {
    history[replace ? "replaceState" : "pushState"](state, "", url(state.view === "result" ? state.code : ""));
    render(state);
  }
  function show(...nodes) {
    stage.replaceChildren(...nodes);
    window.scrollTo(0, 0);
  }

  // 다른 테스트 중 두 개를 무작위로
  function others() {
    const list = window.TESTS.filter(t => t.id !== T.id);
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list.slice(0, 2);
  }

  function intro() {
    answers = [];
    document.body.dataset.view = "intro";
    show(h("section", { class: "intro" },
      h("div", { class: "pic-lg" }, h("img", { src: "cover.svg", alt: "", width: 400, height: 300 })),
      h("h1", {}, info.title),
      h("p", { class: "desc" }, info.desc),
      h("p", { class: "meta" }, info.length),
      h("button", { class: "btn main", type: "button", onclick: () => go({ view: "q", i: 0 }) }, "시작하기")));
  }

  function question(i) {
    locked = false;
    document.body.dataset.view = "q";
    const q = T.questions[i];
    const title = h("h2", { tabindex: -1 }, q.text);
    const buttons = q.options.map((o, n) => h("button", {
      class: "opt", type: "button", "aria-pressed": String(answers[i] === n),
      onclick: e => {
        if (locked) return;                          // 빠르게 두 번 눌러도 한 번만
        locked = true;
        answers[i] = n;
        buttons.forEach(b => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
        setTimeout(() => go(i + 1 < total ? { view: "q", i: i + 1 } : { view: "result", code: score(), mine: true }), 180);
      }
    }, o.art ? h("div", { svg: o.art, "aria-hidden": "true" }) : null, h("span", {}, o.text)));
    show(h("section", { class: "q" },
      h("div", { class: "bar" },
        h("button", { class: "back", type: "button", onclick: () => { if (!locked) history.back(); } }, "이전"),
        h("div", { class: "track", "aria-hidden": "true" }, h("i", { style: `width:${(i + 1) / total * 100}%;--half:${50 / (i + 1)}%` })),
        h("span", { class: "num", "aria-label": `${total}문항 중 ${i + 1}번` }, `${i + 1}/${total}`)),
      title,
      h("div", { class: "opts" + (q.options[0].art ? " pics" : "") }, buttons)));
    title.focus({ preventScroll: true });
  }

  function result(code, mine) {
    const r = T.results[code];
    document.body.dataset.view = "result";
    document.body.style.setProperty("--tc", r.color || info.color);
    const pair = r.pair && T.results[r.pair];
    const title = h("h1", { tabindex: -1 }, r.name);
    const said = h("p", { class: "said", role: "status" });
    // 앱 안에서 열린 브라우저처럼 새 방식이 막힌 곳에서는 예전 방식으로 복사합니다
    function oldCopy(text) {
      const box = h("textarea", { readonly: "", style: "position:fixed;top:0;opacity:0" });
      box.value = text;
      document.body.append(box);
      box.select();
      const ok = document.execCommand("copy");
      box.remove();
      return ok;
    }
    async function copy() {
      let ok = true;
      try { await navigator.clipboard.writeText(url(code)); }
      catch { ok = oldCopy(url(code)); }
      said.textContent = ok ? "링크를 복사했어요. 친구에게 붙여넣어 보세요."
        : "복사하지 못했어요. 주소창의 링크를 복사해 주세요.";
    }
    async function share() {
      try { await navigator.share({ title: info.title, text: `${T.resultLabel}: ${r.name}`, url: url(code) }); }
      catch (e) { if (e.name !== "AbortError") copy(); }
    }
    const restart = () => go({ view: "intro" });
    show(h("section", { class: "result" },
      T.hero ? T.hero(r, title) : [
        h("div", { class: "pic-lg", svg: r.art, "aria-hidden": "true" }),
        h("p", { class: "kicker" }, T.resultLabel), title,
        h("p", { class: "one" }, r.one)],
      h("div", { class: "body" }, r.body.map(p => h("p", {}, p))),
      T.extra ? T.extra(r, code) : null,
      r.tip ? h("div", { class: "tip" }, h("h2", {}, T.tipLabel), h("p", {}, r.tip)) : null,
      pair ? h("div", { class: "pair" }, h("h2", {}, T.pairLabel), h("p", {}, `${pair.name}. ${pair.one}`)) : null,
      h("div", { class: "acts" }, mine
        ? [h("div", { class: "send" },
             h("button", { class: "btn main copy", type: "button", onclick: copy }, "링크 복사"),
             navigator.share ? h("button", { class: "btn share", type: "button", onclick: share }, "앱으로 공유") : null),
           said,
           h("button", { class: "btn again", type: "button", onclick: restart }, "다시 하기")]
        : [h("button", { class: "btn main", type: "button", onclick: restart }, "나도 해보기")]),
      h("div", { class: "more" }, h("h2", {}, "다른 테스트"),
        h("ul", { class: "list" }, others().map(t => testCard(t, "../../", "h3"))))));
    title.focus({ preventScroll: true });
  }

  function render(s) {
    if (s.view === "result" && Object.hasOwn(T.results, s.code)) return result(s.code, s.mine);
    // 앞 문항의 답이 없으면(새로고침 등) 처음부터
    if (s.view === "q" && answers.filter(a => a !== undefined).length >= s.i) return question(s.i);
    if (s.view !== "intro") history.replaceState({ view: "intro" }, "", url(""));
    intro();
  }

  addEventListener("popstate", e => render(e.state || { view: "intro" }));
  const shared = new URLSearchParams(location.search).get("r");
  go(history.state || (shared ? { view: "result", code: shared } : { view: "intro" }), true);
})();

// 홈 화면: 추천 배너, 검색, 카테고리 탭, 목록
(function () {
  const MAX = 9;                                     // 이보다 많으면 '더 보기'를 보여줍니다
  const FIRST = 8;                                   // 그때 처음에 보여줄 개수 (2열과 4열에 모두 맞는 수)
  const ALL = "전체";
  const $ = id => document.getElementById(id);
  const clean = s => s.normalize("NFC").toLowerCase().replace(/\s+/g, "");
  const cats = [ALL, ...new Set(["성격", "심리", ...TESTS.map(t => t.cat)])]
    .filter(c => c === ALL || TESTS.some(t => t.cat === c));
  const params = new URLSearchParams(location.search);
  let cat = cats.includes(params.get("c")) ? params.get("c") : ALL;
  let open = false;
  const input = $("search");
  input.value = params.get("q") || "";

  const top = TESTS[0];
  $("featured").append(h("a", { class: "banner", href: `tests/${top.id}/index.html`, style: `--c:${top.color}` },
    h("div", { class: "pic" }, h("img", { src: `tests/${top.id}/cover.svg`, alt: "", width: 400, height: 300 })),
    h("div", { class: "txt" }, h("p", { class: "pick" }, "추천 테스트"), h("h2", {}, top.title), h("p", { class: "desc" }, top.desc))));

  const tabs = cats.map(c => h("button", { class: "tab", type: "button", onclick: () => { cat = c; open = false; draw(); } }, c));
  $("tabs").append(...tabs);

  function draw() {
    const words = input.value.trim().split(/\s+/).map(clean).filter(Boolean);
    const found = TESTS.filter(t => {
      const text = clean([t.title, t.desc, t.kind, t.cat, t.tags || ""].join(" "));
      return (cat === ALL || t.cat === cat) && words.every(w => text.includes(w));
    });
    const shown = open || found.length <= MAX ? found : found.slice(0, FIRST);
    tabs.forEach((b, i) => b.setAttribute("aria-pressed", String(cats[i] === cat)));
    $("list").replaceChildren(...shown.map(t => testCard(t, "", "h3")));
    $("status").textContent = `테스트 ${found.length}개`;
    $("after").replaceChildren(...(
      !found.length ? [h("div", { class: "empty" }, h("p", {}, "찾는 테스트가 아직 없어요."),
        h("button", { class: "btn", type: "button", onclick: () => { input.value = ""; cat = ALL; draw(); input.focus(); } }, "전체 테스트 보기"))]
      : shown.length < found.length ? [h("button", { class: "btn", type: "button", onclick: () => {
          open = true; draw();
          $("list").children[FIRST].querySelector("a").focus({ preventScroll: true });
        } }, `더 보기 (${found.length - shown.length}개)`)]
      : []));
    // 테스트를 보고 돌아와도 고른 탭과 검색어가 남도록 주소에 적어둡니다
    const u = new URL(location.href);
    u.search = new URLSearchParams({ ...(cat !== ALL && { c: cat }), ...(words.length && { q: input.value.trim() }) });
    history.replaceState(null, "", u);
  }
  // 검색을 시작하면 전체에서 찾습니다
  input.addEventListener("input", () => { cat = ALL; open = false; draw(); });
  draw();
})();

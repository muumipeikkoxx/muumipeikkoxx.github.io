(function () {
  const wood = inner => `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#a9dcc0"/><path d="M0 300V120l40-70 40 70v180zM320 300V130l40-80 40 80v170z" fill="#6fbd93"/><rect y="256" width="400" height="44" fill="#2f6b50"/>${inner}</svg>`;
  const doors = {
    light: wood(`<path d="M150 256V112a50 50 0 0 1 100 0v144z" fill="#fff3b8"/><path d="M158 256V112a42 42 0 0 1 84 0v144z" fill="#a8623a"/><circle cx="200" cy="118" r="18" fill="#ffd95a"/><circle cx="230" cy="190" r="5" fill="#ffd95a"/><path d="M150 256h100l44 44H106z" fill="#ffd95a"/>`),
    ivy: wood(`<path d="M146 256V84h108v172z" fill="#7a8580"/><path d="M158 256V96h84v160z" fill="#56635d"/><path d="M146 84c30 24 6 60 34 84s-4 50 10 88M254 84c-20 30-4 50-26 76" fill="none" stroke="#1f4d39" stroke-width="7"/><g fill="#2f6b50"><circle cx="160" cy="112" r="14"/><circle cx="182" cy="150" r="13"/><circle cx="178" cy="196" r="15"/><circle cx="192" cy="236" r="12"/><circle cx="244" cy="108" r="14"/><circle cx="232" cy="146" r="12"/><circle cx="200" cy="86" r="15"/></g>`),
    open: wood(`<path d="M146 256V76h108v180z" fill="#dff0ff"/><path d="M146 256v-46q54-34 108-6v52z" fill="#ffd95a"/><circle cx="226" cy="116" r="14" fill="#fff"/><path d="M146 76L92 96v184l54-24z" fill="#3b7de0"/><circle cx="104" cy="186" r="5" fill="#fff"/>`),
    tiny: wood(`<path d="M120 256q-6-150 80-150t80 150z" fill="#8a5a3c"/><path d="M180 256v-44a20 20 0 0 1 40 0v44z" fill="#ff5f4a"/><circle cx="211" cy="230" r="3.5" fill="#fff"/><path d="M168 150q32-22 64 0" fill="none" stroke="#a8745a" stroke-width="6"/>`)
  };
  const o = (text, to) => ({ text, to, art: doors[to] });
  window.TEST = {
    id: "door",
    resultLabel: "지금 나에게 필요한 것", tipLabel: "오늘 해볼 만한 일",
    questions: [{
      text: "숲길 끝에서 문 네 개를 만났다. 가장 먼저 열어보고 싶은 문은?",
      options: [o("불빛이 새어 나오는 나무문", "light"), o("덩굴에 덮인 오래된 문", "ivy"), o("활짝 열려 있는 파란 문", "open"), o("나무 밑동의 아주 작은 문", "tiny")]
    }],
    results: {
      light: { name: "기댈 수 있는 온기", one: "요즘 혼자서도 꽤 잘 버텨왔네요.", art: doors.light,
        body: ["불빛이 새어 나오는 문에 끌렸다면, 누군가 안에서 기다려주는 느낌이 그리웠을지도 몰라요.", "괜찮다는 말을 습관처럼 해오지 않았나요? 지금은 도움을 주는 쪽보다 받는 쪽에 서도 좋은 때예요."],
        tip: "편한 사람에게 ‘나 요즘 좀 지쳤어’라고 솔직하게 말해보세요." },
      ivy: { name: "혼자 정리할 시간", one: "마음속에 미뤄둔 이야기가 있나 봐요.", art: doors.ivy,
        body: ["오래된 문을 고른 당신은 새로운 것보다 이미 있던 것을 들여다보고 싶은 상태예요.", "바쁘다는 이유로 덮어둔 감정이나 결정이 있을 수 있어요. 급하게 답을 낼 필요는 없고, 잠시 꺼내보는 것으로 충분해요."],
        tip: "요즘 자꾸 떠오르는 생각을 종이에 세 줄만 적어보세요." },
      open: { name: "새로운 바람", one: "이미 마음은 다음 장면으로 가 있어요.", art: doors.open,
        body: ["활짝 열린 문을 골랐다면 변화가 필요하다는 신호일 수 있어요. 지금의 생활이 나쁘지 않아도 조금 지루해진 거예요.", "준비가 다 끝나야 시작할 수 있는 건 아니에요. 문은 열려 있고, 한 걸음이면 풍경이 달라져요."],
        tip: "미뤄둔 일 하나를 골라 예약이나 신청 버튼까지만 눌러보세요." },
      tiny: { name: "쓸모없는 즐거움", one: "너무 오래 어른스럽게 지냈어요.", art: doors.tiny,
        body: ["들어갈 수나 있을까 싶은 작은 문에 눈이 갔다면, 호기심과 장난기가 놀고 싶다고 말하는 중이에요.", "도움이 되는 일만 고르느라 재미있는 일을 뒤로 미뤘을지도 몰라요. 이유 없이 좋은 것도 하루에 하나쯤 필요해요."],
        tip: "어릴 때 좋아했던 간식이나 게임을 오늘 하나만 즐겨보세요." }
    }
  };
})();

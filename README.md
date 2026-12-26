# 요즘의 나

성격 테스트와 심리 테스트를 모아둔 정적 사이트입니다. 빌드 과정이 없어서 `index.html`을 브라우저로 열면 바로 볼 수 있습니다.

**사이트 보기:** https://muumipeikkoxx.github.io

![홈, 시작, 문항, 결과 화면](docs/img/readme-screens.png)

왼쪽부터 홈, 시작, 문항, 결과 화면입니다.

## 들어 있는 테스트

| 테스트 | 종류 | 문항 | 결과 |
|---|---|---|---|
| [나의 여행 메이트 유형](https://muumipeikkoxx.github.io/tests/mate/) | 성격 | 7개 | 8가지 |
| [나의 충전 방식 테스트](https://muumipeikkoxx.github.io/tests/recharge/) | 성격 | 9개 | 8가지 |
| [숲에서 만난 네 개의 문](https://muumipeikkoxx.github.io/tests/door/) | 심리 | 1개 | 4가지 |
| [나의 답장 스타일 테스트](https://muumipeikkoxx.github.io/tests/reply/) | 성격 | 7개 | 4가지 |

## 화면 이름표

화면과 각 부분의 이름은 `docs/screen-names.html`에 정리되어 있습니다. 저장소를 내려받아 브라우저로 열면 캡처와 함께 볼 수 있습니다.

## 새 테스트 추가하기

1. `tests/reply` 폴더를 복사해서 새 이름(영문 소문자)으로 바꿉니다.
2. `data.js`의 `id`를 폴더 이름과 같게 바꾸고 질문과 결과를 고칩니다.
3. `index.html`의 제목, 설명, 주소를 바꿉니다. 카카오톡 등에 공유할 때 보이는 내용입니다.
4. `cover.svg`(목록 그림, 400x300)와 `og.png`(공유 그림, 1200x630)를 바꿉니다.
5. `tests/list.js`에 항목을 하나 추가합니다. `cat`은 홈의 카테고리 탭, `tags`는 검색에 걸릴 단어입니다. 맨 위에 적은 테스트가 추천 배너에 나옵니다.

## 결과 계산 방식

- `axes`가 있으면 두 성향씩 비교한 글자를 이어 붙여 결과를 정합니다. 성향마다 질문을 홀수로 두면 좋고, 동점이면 나중에 고른 쪽입니다. 한 답에 `PL`처럼 글자를 이어 쓰면 여러 성향에 한 번에 반영됩니다. 예: `tests/recharge`, `tests/mate`
- `axes`가 없으면 가장 많이 고른 유형이 결과입니다. 동점이면 나중에 고른 쪽입니다. 예: `tests/reply`, `tests/door`

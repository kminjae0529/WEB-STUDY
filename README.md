# 🌐 WEB-STUDY

프론트엔드 웹 개발 기초(**HTML · CSS · JavaScript · React**) 학습 기록 및 핵심 코드 회상용 정리 저장소입니다.

---

## 📁 폴더 구조

```text
WEB-STUDY/
├── html/          # HTML5 기본 태그, 테이블, 폼 실습 + 학습정리 노트
├── css/           # CSS3 선택자, 박스 모델, Flex, 레이아웃, 미니 Todo UI
├── js/            # JavaScript 문법, 객체/배열, DOM 조작, 이벤트 실습
└── react/         # Vite + React (ch01 ~ ch10, state, pt01 ~ pt05)
```

---

## 1. 🧱 HTML (`html/`)

> 상세 정리: [`html/HTML_학습정리.md`](./html/HTML_학습정리.md)

| 파일 | 핵심 내용 |
| :--- | :--- |
| `ch01` ~ `ch02` | 제목(`h1~h6`), 문단(`p`), `div`(블록) vs `span`(인라인), 목록(`ul`, `ol`, `li`) |
| `ch03`, `table` | 표(`table`, `tr`, `th`, `td`)와 셀 병합(`colspan`, `rowspan`) |
| `ch04` | 이미지(`img`)와 하이퍼링크(`a`) |
| `ch05` ~ `ch07` | 폼(`form`), `label` 연결, `checkbox` / `radio`, 드롭다운(`select`, `datalist`) |

```html
<!-- 핵심 회상: label + input / radio(같은 name으로 그룹) / select -->
<label><input type="radio" name="lang" value="Java" /> Java</label>
<select name="age">
  <option value="" disabled>선택하세요</option>
  <option value="20">20대</option>
</select>
```

---

## 2. 🎨 CSS (`css/`)

- `ch01.html` ~ `ch19.html`: 선택자, 박스 모델(`box-sizing: border-box`), 포지션, Flexbox, 중첩(Nesting)
- `pr/`: 레이아웃 추가 연습 / `todo/`: 순수 HTML+CSS Todo UI

```css
/* 핵심 회상: 중앙 정렬 + 남은 공간 채우기(flex-grow) + CSS Nesting */
.container {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;

  & > main {
    flex-grow: 1;     /* 남는 공간 모두 차지 */
    overflow-y: auto; /* 넘치면 스크롤 */
  }
}
```

---

## 3. ⚡ JavaScript (`js/`)

- `ch01` ~ `ch04`: 변수(`let`/`const`), 자료형, 연산자, 조건문, 반복문, 함수
- `ch05` ~ `ch06`: 객체, 배열, 동적 테이블 생성 (`ch06-1` ~ `ch06-3`)
- `ch07` ~ `ch10`: DOM 선택(`querySelector`), 요소 생성(`createElement`), 이벤트(`addEventListener`)

```js
// 핵심 회상: DOM 선택 & 동적 요소 추가
const rootNode = document.querySelector("#root");
const input = document.createElement("input");
rootNode.appendChild(input);
```

---

## 4. ⚛️ React (`react/ch01` ~ `ch10`, `state`, `pt01` ~ `pt05`)

### `ch01` — JSX 기본 문법
- 단일 태그는 반드시 `/`로 닫기 (`<input />`)
- 2개 이상 반환 시 하나의 부모 태그로 감싸기 (`<div>` 또는 `<>...</>`)
- JS 변수·표현식은 `{ }` 중괄호 안에 작성

```jsx
function App() {
  const name = '강민재';
  return (
    <div>
      <h1>{name}</h1>
      <input type="text" />
    </div>
  );
}
```

### `ch02` — 컴포넌트 정의 & 렌더링
- **JSX를 반환하는 함수 = 컴포넌트**, 이름은 반드시 **대문자 시작(파스칼 표기)**
- Hook 사용을 위해 `render(<App />)` 태그 형태로 렌더링

```jsx
function App() {
  return <div>Hello React</div>;
}
createRoot(document.getElementById('root')).render(<App />);
```

### `ch03` — `props`, 구조 분해 할당 & `children`
- 부모 → 자식으로 데이터를 하나의 `props` 객체로 전달 (숫자·배열·변수는 `{}`)
- 태그 사이에 넣은 요소는 자동으로 **`children`** 으로 전달

```jsx
// 객체 구조 분해로 바로 받기
function ParentBox({ children }) {
  return <div><h3>부모박스</h3>{children}</div>;
}

// 사용
<ParentBox><ChildBox /></ParentBox>
```

### `ch04` — 모듈화(`export` / `import`), `Fragment`, 조건부 렌더링
- `export default`는 중괄호 없이 `import`, `export function`은 `{ 이름 }`으로 `import`
- `null`, `undefined`, `false`, `[]`는 화면에 그려지지 않음 → `&&` 조건부 렌더링에 활용

```jsx
{isShow ? <h1>보임</h1> : <></>}
{isShow && <h1>보임</h1>}
```

### `ch05` — `useState` & 다중 `<input>` 제어
- 일반 변수(`let`)는 바꿔도 화면이 안 바뀜 → **`useState`의 `set` 함수**를 호출해야 함수 재실행(리렌더링)
- 여러 입력창을 객체 1개로 묶을 때는 **`name` 속성 + `...` 스프레드 + `[e.target.name]`**

```jsx
const [inputValue, setInputValue] = useState({ username: "", password: "" });

const handleOnChange = (e) => {
  const { name, value } = e.target;
  setInputValue({ ...inputValue, [name]: value });
};
```

### `ch06` — `useRef` & 배열 항목 추가 (`CreateUser`)
- **`useRef` 2가지 용도:** ① HTML 태그 직접 제어(`fileInputRef.current.click()`), ② 재렌더링 없이 값 유지(`nextId.current += 1`)
- 배열 State는 `push` 금지 → **`[...users, newUser]`** 로 새 배열 전달

```jsx
const nextId = useRef(3);
const handleCreate = () => {
  setUsers([...users, { id: nextId.current, ...inputs }]);
  nextId.current += 1;
};
```

### `ch07` — 종합 설문 폼 (`text`, `select`, `radio`, 복수 `checkbox`, `Form3`)
- 텍스트/셀렉트/라디오는 **`e.target.value`**, 체크박스는 **`e.target.checked`**
- 복수 체크박스: 체크 시 `[...arr, id]` 추가, 해제 시 `arr.filter(item => item !== id)` 제거, 체크 여부는 `arr.includes(id)`

```jsx
if (["interestIds"].includes(name)) {
  const id = parseInt(value);
  setForm({
    ...form,
    [name]: checked ? [...form[name], id] : form[name].filter(item => item !== id),
  });
}
```

### `ch08` — Todo 리스트 앱 (`Layout` · `TodoHeader` · `TodoList`)
- 부모(`App`)가 `todoObject = { lastId, todos }` 관리 → 자식에게 `props`로 전달
- **`setTodoObj((prev) => ...)`** 로 이전 상태 기반 안전 업데이트
- 맥 한글 엔터 중복 방지: `if (e.nativeEvent.isComposing) return;`
- 개별 수정 모드: `modificationId !== todo.id` 조건으로 선택한 1줄만 입력창 전환

```jsx
// 완료 체크 & 수정 (map) / 삭제 (filter)
setTodoObj((prev) => ({
  ...prev,
  todos: prev.todos.filter((todo) => todo.id !== todoId),
}));
```

### `ch09` — 상품관리 ERP UI & 컴포넌트 분리
- `Layout` · `Toolbar` · `ProductForm` · `ProductTable`로 화면 구역을 컴포넌트와 CSS별로 분리

```jsx
<Layout>
  <Toolbar />
  <ProductForm />
  <ProductTable />
</Layout>
```

### `ch10` — 상품관리 ERP (`ProductForm` · `ProductTable` 분리 · 모드 전환 · 체크박스)
- `productObj = { lastId, products }`로 상품 목록 관리 및 **`ProductForm` / `ProductTable`** 컴포넌트 분리
- **화면 모드(`view` / `register` / `modify` / `delete`)**에 따른 입력창(`isFormEnabled`) 및 체크박스(`isCheckable`) 활성화 제어
- **다중 조건 검색 (`filter` + `includes`)**, **총 재고 금액 계산 (`reduce`)**, **개별/전체 체크박스(`checkedIds`)**, **상품 등록(`registerProduct`)** 구현

```jsx
// 코드/상품명/분류 중 하나라도 keyword를 포함하면 통과 → 가격*재고 누적 합계
const totalAmount = productObj.products
  .filter(
    (p) =>
      p.code.includes(keyword) ||
      p.name.includes(keyword) ||
      p.category.includes(keyword)
  )
  .reduce((acc, cur) => acc + cur.price * cur.stock, 0);

// 삭제 시 체크된 id 제외하고 남기기
setProductObj((prev) => ({
  ...prev,
  products: prev.products.filter((p) => !checkedIds.includes(p.id)),
}));
```

---

## 5. 🧩 State 원리 & 개인 실습 (`react/state`, `pt01` ~ `pt05`)

### `state` — 상태 끌어올리기(`ABox` ↔ `BBox`) & `useState` 내부 원리 (`test.html`)
- 형제 컴포넌트끼리 값을 공유할 때는 **공통 부모(`App`)**에 `useState`를 두고, 바꾸는 쪽엔 `set` 함수, 보여주는 쪽엔 값을 `props`로 전달
- `test.html`: `useState`가 바깥 `states` 배열에 `{ id, value }`로 상태를 저장하고, `typeof s === "function"` 체크로 **`prev` 콜백**을 처리하는 원리 직접 구현

```jsx
// 부모(App)에서 상태 관리 → 형제 컴포넌트에 역할별 props 전달
function App() {
  const [name, setName] = useState("");
  return (
    <>
      <ABox setName={setName} />  {/* 바꾸기만 함 → set 함수 */}
      <BBox name={name} />        {/* 보여주기만 함 → 값 */}
    </>
  );
}
```

### `pt01` — 헬스장 신규 회원 등록 폼 복습
- `text` + `select` + `radio` + 복수 `checkbox`(`likeHe` 배열) + 약관 동의(`isAgree` 불리언)를 하나의 `user` 객체 상태로 관리

```jsx
const handleCheckedOnClick = (e) => {
  const { value, checked } = e.target;
  setUser({
    ...user,
    likeHe: checked
      ? [...user.likeHe, value]
      : user.likeHe.filter((item) => item !== value),
  });
};
```

### `pt02` — 카테고리 탭 필터링 (`CategoryButtons` · `MenuList`)
- 버튼 클릭으로 `category`(`"전체"` / `"음료"` / `"디저트"`) 상태를 바꾸고, `MenuList`에서 조건부 필터링 후 `map` 출력

```jsx
const filteredMenus =
  category === "전체"
    ? menus
    : menus.filter((m) => m.category === category);

<ul>
  {filteredMenus.map((m) => (
    <li key={m.id}>{m.name}</li>
  ))}
</ul>
```

### `pt03` — 단일 파일 TODO 리스트 (`할 일` + `시간`, 추가/삭제)
- `lastId` 상태 + 객체 입력창(`{ content, time }`) + `id` 기반 1건 삭제 연습

```jsx
const handleCreateOnClick = () => {
  const newTodo = { id: lastId + 1, content: inputValue.content, time: inputValue.time };
  setTodos([...todos, newTodo]);
  setLastId(lastId + 1);
};

// 삭제 시 매개변수(todo.id)를 넘길 땐 반드시 () => 로 감싸기!
<button onClick={() => handleDeleteOnClick(todo.id)}>삭제하기</button>
```

### `pt04` — 상품관리 ERP (등록 버튼 · 조회 필터 · 재고 금액 합계)
- 6개 입력창(`code`, `name`, `category`, `price`, `stock`, `regDate`)을 하나의 `form` 객체 상태로 묶고 `[e.target.name]: e.target.value`로 동적 업데이트
- **등록 버튼 (`handleRegisterOnClick`)**: 빈 값 검증 → 숫자 변환(`Number`) → `[...products, newProduct]` 추가 → `lastId + 1` & `form` 초기화
- **조회 버튼 (`handleSearchOnClick`)**: `keyword` 확정 후 `filter` + `reduce`로 조회 건수 및 재고 금액 합계 실시간 계산

```jsx
const handleFormOnChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};

const handleRegisterOnClick = () => {
  if (!form.code.trim() || !form.name.trim()) {
    alert("상품코드와 상품명을 입력해주세요!");
    return;
  }
  const newProduct = {
    id: lastId + 1,
    ...form,
    price: Number(form.price),
    stock: Number(form.stock),
  };
  setProducts([...products, newProduct]);
  setLastId(lastId + 1);
  setForm(initForm);
};
```

### `pt05` — 카페 메뉴 관리 앱 (등록 · 수정 · 삭제 CRUD 실습)
- `CATEGORIES` 4개(`커피`, `논커피`, `디저트`, `에이드`)와 `form` 객체 상태로 메뉴 관리
- **`prev` 함수형 업데이트**로 등록(`[...prev, newform]`), 삭제(`prev.filter`), 수정(`prev.map`) 구현
- **`editId === null` 삼항 연산자**로 평소는 `등록` 버튼, 수정 시작 시 기존 값을 `form`에 채우고 `수정 완료` 버튼으로 전환

```jsx
// 수정 완료: editId와 일치하는 메뉴만 새 form 값으로 교체
const handleEditSave = () => {
  setMenus((prev) =>
    prev.map((m) =>
      m.id === editId
        ? { ...m, ...form, price: Number(form.price) }
        : m
    )
  );
  setEditId(null);
  setForm(INIT_FORM);
};
```

---

## 💡 React 핵심 패턴 치트시트 (회상용)

### 1. `map` · `filter` · `reduce` 한눈에 보기
```js
// map: 변신시키기 (배열 → 같은 길이의 배열)
todos.map((todo) => <li key={todo.id}>{todo.content}</li>);

// filter: 조건 맞는 것만 남기기 (삭제 / 검색)
todos.filter((todo) => todo.id !== deleteId);

// reduce: 배열을 값 1개로 합치기 (총합 계산, 초기값 0 필수!)
products.reduce((acc, p) => acc + p.price * p.stock, 0);
```

### 2. `prev` 함수형 업데이트
```jsx
// 리액트가 직전 최신 상태값을 prev에 자동으로 넣어줌
setCount((prev) => prev + 1);

// 객체를 바로 리턴할 때는 소괄호 ({ ... })로 감싸기
setTodoObj((prev) => ({
  lastId: prev.lastId + 1,
  todos: [...prev.todos, newTodo],
}));
```

### 3. `props` 내려주기 공식
| 자식 컴포넌트 역할 | 내려줄 `props` |
| :--- | :--- |
| 👀 보여주기(읽기)만 한다 | **값**만 (`menus`, `category`) |
| 🎛️ 바꾸기만 한다 | **`set` 함수**만 (`setCategory`) |
| 👀 읽고 + 🎛️ 바꾸기도 한다 | **둘 다** (`count`, `setCount`) |

### 4. 이벤트 핸들러 & 엔터키
```jsx
// 매개변수 없을 때 → 이름만 전달
<button onClick={handleAdd}>추가</button>

// 매개변수 넘길 때 → () => 로 감싸기 (안 감싸면 렌더링 즉시 실행됨!)
<button onClick={() => handleDelete(todo.id)}>삭제</button>

// 엔터키 등록 (맥 한글 2번 입력 방지 포함)
const handleKeyDown = (e) => {
  if (e.nativeEvent.isComposing) return;
  if (e.key === "Enter") handleAdd();
};
```

---

## 🚀 React 챕터 실행 방법

```bash
cd react/ch08   # 실행할 챕터 폴더로 이동
npm install     # 최초 1회 패키지 설치
npm run dev     # 개발 서버 실행 (http://localhost:5173)
```

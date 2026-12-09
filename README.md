# 🌐 WEB-STUDY

프론트엔드 웹 개발 기초(**HTML · CSS · JavaScript · React**) 학습 기록 및 핵심 코드 회상용 정리 저장소입니다.

---

## 📁 폴더 구조

```text
WEB-STUDY/
├── html/          # HTML5 기본 태그, 테이블, 폼 실습 + 학습정리 노트
├── css/           # CSS3 선택자, 박스 모델, Flex, 레이아웃, 미니 Todo UI
├── js/            # JavaScript 문법, 객체/배열, DOM 조작, 이벤트 실습
└── react/         # Vite + React (ch01 ~ ch09)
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

## 4. ⚛️ React (`react/ch01` ~ `ch09`)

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

### `ch09` — `useState` · `useRef` · `id` 기반 추가/삭제 복습
- 항목마다 고유 `id`를 부여(`useRef(1)`)해 `key={item.id}`와 `filter(item => item.id !== deleteId)`로 정확한 1건 삭제 연습

```jsx
const handleDeleteOnClick = () => {
  const deleteId = Number(inputValue);
  setInputList(inputList.filter((item) => item.id !== deleteId));
  setInputValue('');
};
```

---

## 🚀 React 챕터 실행 방법

```bash
cd react/ch08   # 실행할 챕터 폴더로 이동
npm install     # 최초 1회 패키지 설치
npm run dev     # 개발 서버 실행 (http://localhost:5173)
```

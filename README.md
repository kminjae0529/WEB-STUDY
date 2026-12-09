# 🌐 WEB-STUDY

프론트엔드 웹 개발 기초(**HTML · CSS · JavaScript · React**) 학습 기록 및 실습 코드 저장소입니다.

---

## 📁 폴더 구조

```text
WEB-STUDY/
├── html/          # HTML5 기초 태그, 시맨틱 마크업, 테이블, 폼 실습
├── css/           # CSS3 선택자, 박스 모델, Flex, 레이아웃 및 미니 Todo UI
├── js/            # JavaScript 기초 문법, DOM 조작, 이벤트, 배열/객체 실습
└── react/         # Vite + React 컴포넌트, Props, State, Ref, 설문 폼, Todo 앱
```

---

## 1. 🧱 HTML (`html/`)

HTML5 기본 문서 구조와 주요 태그를 실습한 폴더입니다.

- `ch01.html` ~ `ch07.html`: 텍스트, 목록, 링크, 이미지, 입력 폼, 시맨틱 태그 기초 실습
- `table.html`: 7×7 테이블 레이아웃 실습
- `HTML_학습정리.md`: HTML5 핵심 기초 및 실무 총정리 노트

---

## 2. 🎨 CSS (`css/`)

CSS3 스타일링과 레이아웃 기법을 단계별로 실습한 폴더입니다.

- `ch01.html` ~ `ch19.html`, `ch01.css`: 선택자, 박스 모델, 포지션, Flexbox, 스타일링 실습
- `pr/`: 레이아웃 및 스타일링 추가 연습 (`1.html` ~ `4.html`, `pr01.html`, `practice.html`, `practice01.html`)
- `todo/`: 순수 HTML + CSS 기반 Todo UI 레이아웃 (`todo/index.html`)

---

## 3. ⚡ JavaScript (`js/`)

웹 브라우저에서 동작하는 JavaScript 기초와 DOM/이벤트 처리를 실습한 폴더입니다.

- `ch01.html` ~ `ch05.html`: 변수, 자료형, 연산자, 조건문, 반복문, 함수 기초
- `ch06.html`, `ch06-1.html` ~ `ch06-3.html`: 객체·배열 활용 및 동적 테이블 생성 연습
- `ch07.html` ~ `ch10.html`: DOM 요소 제어, 이벤트 처리, 이미지 전환 및 동적 UI 실습

---

## 4. ⚛️ React (`react/`)

**Vite + React** 환경에서 컴포넌트 기반 UI 개발을 단계별로 학습한 폴더입니다.

| 챕터 | 주요 학습 내용 |
| :--- | :--- |
| **`ch01`** | Vite + React 프로젝트 생성 및 JSX 기본 문법 (태그 닫기, 단일 부모, `{}` 표현식) |
| **`ch02`** | 함수형 컴포넌트 정의, 파스칼 표기법, `createRoot().render(<App />)` |
| **`ch03`** | `props` 데이터 전달, 객체·배열 구조 분해 할당, `children`으로 컴포넌트 감싸기 |
| **`ch04`** | 컴포넌트 모듈화(`export` / `export default`), `Fragment`, 조건부 렌더링(`? :`, `&&`) |
| **`ch05`** | `useState` 상태 관리, 단일·다중 `<input>` 제어(`InputSample`, `MultiInputSample` 1~4), `map` 기반 폼 배열 관리 |
| **`ch06`** | `useRef` (DOM 참조 & `nextId` 관리), `CreateUser` 컴포넌트와 `props` 함수 전달 |
| **`ch07`** | 설문조사 폼 종합 실습 (`text`, `select`, `radio`, 복수 `checkbox`, 약관 동의, 객체 State 통합 관리 `Form3`, `CoffeeOrder`) |
| **`ch08`** | **Todo 리스트 앱 구현** (`Layout`, `TodoHeader`, `TodoList`, 추가·엔터 등록·완료 체크·개별 수정·삭제) |
| **`ch09`** | `useState` · `useRef` · `map` · `filter` 복습용 미니 Todo 리스트 (`id` 기반 추가/삭제) |

---

## 🚀 React 챕터 실행 방법

```bash
cd react/ch08   # 실행할 챕터 폴더로 이동
npm install     # 최초 1회 패키지 설치
npm run dev     # 개발 서버 실행 (http://localhost:5173)
```

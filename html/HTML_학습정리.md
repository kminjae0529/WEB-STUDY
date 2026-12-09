# 📚 HTML5 핵심 기초 & 실무 총정리 강의노트

> 본 강의노트는 현재 프로젝트 내의 실습 코드([ch01.html](file:///Users/kangminjae/Documents/gov/web/html/ch01.html) ~ [ch07.html](file:///Users/kangminjae/Documents/gov/web/html/ch07.html))를 기반으로, 시험과 실무에 바로 쓰이는 핵심 개념과 주의점을 한눈에 정리한 자료입니다.

---

## 📌 목차
1. [Chapter 01. 텍스트와 레이아웃 기본 태그](#chapter-01-텍스트와-레이아웃-기본-태그)
2. [Chapter 02. 목록(List) 태그](#chapter-02-목록list-태그)
3. [Chapter 03 & Table. 표(Table) 태그와 셀 병합 완벽 마스터](#chapter-03--table-표table-태그와-셀-병합-완벽-마스터)
4. [Chapter 04. 이미지와 하이퍼링크](#chapter-04-이미지와-하이퍼링크)
5. [Chapter 05. 폼(Form) 기초와 Label 연결법](#chapter-05-폼form-기초와-label-연결법)
6. [Chapter 06. 폼 컨트롤(체크박스, 라디오, 속성들)](#chapter-06-폼-컨트롤체크박스-라디오-속성들)
7. [Chapter 07. 드롭다운 목록 (select vs datalist)](#chapter-07-드롭다운-목록-select-vs-datalist)

---

## Chapter 01. 텍스트와 레이아웃 기본 태그
> 관련 실습 파일: [ch01.html](file:///Users/kangminjae/Documents/gov/web/html/ch01.html)

### 1. 주요 태그
* `<h1>` ~ `<h6>`: 제목(Heading) 태그. 숫자가 작을수록 크고 중요한 제목입니다. (검색엔진 최적화 SEO 핵심)
* `<p>`: 문단(Paragraph) 태그. 전후로 기본 마진(여백)이 생깁니다.
* `<div>`: 블록(Block) 요소. 한 줄 전체를 차지하며 줄바꿈이 일어납니다. (영역 분할용)
* `<span>`: 인라인(Inline) 요소. 글자 크기만큼만 공간을 차지하며 옆으로 나란히 배치됩니다.
* `<b>`: 글자를 굵게(Bold) 표시합니다.

### 💡 블록(Block) vs 인라인(Inline) 구분
| 구분 | 블록(Block) 요소 | 인라인(Inline) 요소 |
| :--- | :--- | :--- |
| **특징** | 너비가 100% (자동 줄바꿈 발생) | 콘텐츠 크기만큼만 차지 (옆으로 붙음) |
| **크기 지정** | `width`, `height`, 상하 여백 지정 가능 | `width`, `height` 지정 불가 |
| **대표 태그** | `h1`~`h6`, `p`, `div`, `ul`, `ol`, `table`, `form` | `span`, `b`, `a`, `img`, `label`, `input` |

---

## Chapter 02. 목록(List) 태그
> 관련 실습 파일: [ch02.html](file:///Users/kangminjae/Documents/gov/web/html/ch02.html)

### 1. 3가지 목록 형태
1. **순서 있는 목록 (`<ol>`, Ordered List)**
   * 숫자로 번호가 매겨집니다.
   ```html
   <ol>
       <li>사과</li>
       <li>바나나</li>
   </ol>
   ```
2. **순서 없는 목록 (`<ul>`, Unordered List)**
   * 불릿(점 기호)으로 표시됩니다. 네비게이션 바(메뉴) 만들 때 가장 많이 쓰입니다.
   ```html
   <ul>
       <li>메뉴 1</li>
       <li>메뉴 2</li>
   </ul>
   ```
3. **정의형 목록 (`<dl>`, Definition List)**
   * 용어 이름(`<dt>`)과 설명(`<dd>`)을 쌍으로 묶을 때 씁니다.
   ```html
   <dl>
       <dt>HTML</dt>
       <dd>웹페이지의 뼈대를 만드는 마크업 언어</dd>
   </dl>
   ```

> [!NOTE]
> `<ol>`과 `<ul>`의 직속 자식 태그로는 **반드시 `<li>`만** 들어올 수 있습니다. (다른 태그나 글씨를 바로 넣으면 안 됨)

---

## Chapter 03 & Table. 표(Table) 태그와 셀 병합 완벽 마스터
> 관련 실습 파일: [ch03.html](file:///Users/kangminjae/Documents/gov/web/html/ch03.html), [table.html](file:///Users/kangminjae/Documents/gov/web/html/table.html)

### 1. 표의 기본 시맨틱 구조
* `<table>`: 표 전체를 감싸는 틀
* `<thead>`: 표의 머리글(제목) 행들을 묶음
* `<tbody>`: 표의 본문 데이터 행들을 묶음
* `<tfoot>`: 표의 요약/합계 행들을 묶음
* `<tr>`: 가로 한 줄(Row, 행)
* `<th>`: 제목 칸(Header Cell) - 기본 굵은 글씨 + 가운데 정렬
* `<td>`: 일반 데이터 칸(Data Cell)

### 2. 셀 병합 규칙 (시험 & 실무 필수!)
* **`colspan="N"` (가로 합치기)**:
  * 가로로 N칸을 차지합니다.
  * **해당 줄 안에서 `(N - 1)`개의 `<td>`를 삭제**해야 줄이 길어지지 않습니다.
* **`rowspan="N"` (세로 합치기)**:
  * 세로로 N줄을 차지합니다.
  * **아래로 이어지는 `(N - 1)`개의 줄마다 `<td>`를 1개씩 삭제**해야 옆으로 삐져나오지 않습니다.

> [!CAUTION]
> `<table>`, `<thead>`, `<tbody>`, `<tfoot>` 바로 아래에는 `<div>` 태그를 절대 넣지 마세요! 브라우저 렌더링이 깨집니다. 행은 무조건 `<tr>`로만 감싸야 합니다.

---

## Chapter 04. 이미지와 하이퍼링크
> 관련 실습 파일: [ch04.html](file:///Users/kangminjae/Documents/gov/web/html/ch04.html)

### 1. 이미지 태그 (`<img>`)
```html
<img src="이미지주소.jpg" alt="이미지 대체 텍스트">
```
* **닫는 태그가 없는 빈 태그(Empty Tag)**입니다.
* `src`: 이미지 파일 경로 또는 URL (필수)
* `alt`: 이미지가 깨졌을 때 대신 출력될 설명글 & 시각장애인 스크린리더가 읽어주는 설명글 (접근성 필수 속성)

### 2. 하이퍼링크 태그 (`<a>`)
```html
<!-- 현재 창에서 이동 -->
<a href="https://www.naver.com">네이버</a>

<!-- 새 탭(새 창)에서 열기 -->
<a href="https://www.google.com" target="_blank">구글</a>
```
* `href`: 이동할 목적지 주소
* `target="_blank"`: 링크 클릭 시 새 탭에서 열림

---

## Chapter 05. 폼(Form) 기초와 Label 연결법
> 관련 실습 파일: [ch05.html](file:///Users/kangminjae/Documents/gov/web/html/ch05.html)

### 1. 입력 필드
* `<input type="text">`: 일반 텍스트 1줄 입력창
* `<input type="password">`: 입력 내용이 마스킹(●●●) 처리되는 비밀번호 창

### 2. `<label>`을 반드시 써야 하는 이유
* 텍스트를 클릭해도 연결된 체크박스/라디오가 켜지거나, 입력창에 바로 커서가 깜빡이므로 **모바일 터치 및 사용성 극대화**.
* 스크린 리더 지원(웹 접근성).

### 3. 연결 방식 비교
```html
<!-- 1. 명시적 연결 (for와 id 일치 - 가장 권장됨) -->
<label for="user-id">아이디</label>
<input type="text" id="user-id">

<!-- 2. 암시적 연결 (label 안에 input 포함하기) -->
<label>
    <span>비밀번호</span>
    <input type="password">
</label>
```

---

## Chapter 06. 폼 컨트롤(체크박스, 라디오, 속성들)
> 관련 실습 파일: [ch06.html](file:///Users/kangminjae/Documents/gov/web/html/ch06.html)

### 1. `checkbox` vs `radio`
```html
<!-- 다중 선택 체크박스 (네모) -->
<input type="checkbox" name="hobby" value="1" id="c1"> <label for="c1">운동</label>
<input type="checkbox" name="hobby" value="2" id="c2"> <label for="c2">독서</label>

<!-- 단일 선택 라디오 (동그라미) - name이 같아야 하나만 골라짐! -->
<input type="radio" name="gender" value="m" id="r1"> <label for="r1">남자</label>
<input type="radio" name="gender" value="w" id="r2"> <label for="r2">여자</label>
```

### 2. 파일 업로드 시 주의점 (`<input type="file">`)
* 파일을 서버로 전송할 때는 `<form>` 태그에 반드시 **`enctype="multipart/form-data"`** 속성을 추가해야 파일 데이터가 손실 없이 전송됩니다.
```html
<form action="/upload" method="post" enctype="multipart/form-data">
    <input type="file" name="attach">
</form>
```

### 3. 입력 제한 속성: `readonly` vs `disabled`
| 속성 | 화면 표시 | 수정 가능 여부 | **폼 전송 시 서버로 데이터 넘어가는가?** |
| :--- | :--- | :--- | :--- |
| **`readonly`** | 일반적인 모양 유지 | 수정 불가 (읽기 전용) | **전송 됨 (O)** |
| **`disabled`** | 회색으로 비활성화 | 클릭/수정 불가 | **전송 안 됨 (X)** |

---

## Chapter 07. 드롭다운 목록 (select vs datalist)
> 관련 실습 파일: [ch07.html](file:///Users/kangminjae/Documents/gov/web/html/ch07.html)

### 1. 고정 선택지 드롭다운 (`<select>`)
* 사용자가 정해진 옵션 중에서만 선택할 수 있습니다.
```html
<select name="grade">
    <option value="1">1학년</option>
    <option value="2">2학년</option>
    <option value="3">3학년</option>
</select>
```

### 2. 검색 & 직접 입력 가능한 콤보박스 (`<datalist>`)
* 사용자가 직접 타이핑할 수도 있고, 추천 목록에서 고를 수도 있습니다.
* **`<input list="아이디">`와 `<datalist id="아이디">`를 일치**시켜 연결합니다.
```html
<input type="text" list="menu-list" name="menu">

<datalist id="menu-list">
    <option value="아메리카노"></option>
    <option value="카페라떼"></option>
    <option value="바닐라라떼"></option>
</datalist>
```

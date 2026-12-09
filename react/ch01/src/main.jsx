import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

//render : 내부 호출에 값은 JSX를 랜더링 하는거임 
createRoot(document.getElementById('root')).render(App())

//JSX : 리액트에서만 사용, 생김새를 정의할 때 사용.
//1. 한줄짜리는 무조건 / 닫기.
//2. 꼭 감싸져야 하는 태그, 즉 하나의 객체이여야 한다. (2개이상 태그를 사용할 시에만.)
function App() {
    const a = <div>a</div>;
    const b = <input type="text" placeholder='JSX입니다'/>;
    const c =
     <div>
        <div>2개</div>
    </div>;

    const d = 
    <div>
        {c}
    </div>

    const name = '강민재';
    const age = 26;

    const e = 
    <div>
        {name}
        {age}
    </div>
    //{}를 통해 값을 넣을수있음 
    return <div>
        {a}
        {b}
        {c}
        {d}
        {e}
    </div>;
}
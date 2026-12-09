import { createRoot } from 'react-dom/client'

//변수 안에 div 가능 
const main = <div></div>;
const app = () => <div></div>

//커스텀 태그를 생성가능함, 함수의 이름으로. 이를 컴포넌트라고 부름 
//JSX를 리턴하는 함수는 무조건 컴포넌트이다. 
//컴포넌트는 함수로 정의하며 컴포넌트의 이름은 무조건 대문자로 시작한다(파스칼표기), 커스텀 태그 만드는것
function App() {
  return <div>안녕하세요</div>
}

// Render안에는 무조건 JSX가 들어감
createRoot(document.getElementById('root')).render(<App></App>)

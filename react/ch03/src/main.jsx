import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

//props는 하나의 객체로 묶여서 값이 전달되는거임, 매개변수르 2개받는게 아님
//JSX : 중괄호를 열어주면 표현식이 됨, 어더한 값을 넣어줄려면 중괄호{}
function App() {
  const ages = [26, 30];
  return <div>
    <Header n="10" n2={20} />
    <Main nums={[10, 20, 30, 40]} names={["강민재", "김준일"]} ages={ages}></Main>
    <Footer phone={"010-1234-1234"} url={"https://test.com"} />
    <ParentBox childBox={<ChildBox />}></ParentBox>
    <ParentBox2>
      <ChildBox></ChildBox>
    </ParentBox2>
  </div>
}

//컴포넌트는 무조건 1개만 매개변수 받음 
function Header(props) {
  console.log(props.n);
  console.log(props.n2);
  return <header>
  </header>
}

function Main(props) {
  console.log(props);
  return <main>
    <input type="text" />
  </main>
}

function Footer({ phone, url }) {
  const student = {
    name: "강민재",
    age: 26,
    address: "부산진구"
  }
  //구조분해 목적 : 
  //객체구조분해 : 객체가 대입이 되는거임
  //내가 받아올 거 미리 구조분해하는거임 
  const { name, address } = student;
  const age = student.age;

  console.log(name);
  console.log(age);
  console.log(address);

  //배열구조분해 : 순서 중요함, 인덱스로 가져오기때문에
  const [size, color] = [30, 'red', 'vip'];
  console.log(size, color);

  return <footer></footer>
}

//
function ParentBox({ childBox }) {

  return <div>
    <h3>부모박스</h3>
    {childBox}
  </div>
}


function ParentBox2({ children }) {
  console.log(children);
  return <div>
    <h3>부모박스 2</h3>
    {children}
  </div>
}

function ChildBox() {

  return <div>
    <h3>자식박스</h3>
  </div>
}
createRoot(document.getElementById('root')).render(App());

fx1({ name: "강민재", age: 26 }, [[10, 20, 30], "부산진구"]);

//매개변수를 받을 때 {}를 통해 받을수있음 
//매개변수를 받을 때 구조분해서 받을수있음 
function fx1({ name, age }, { n1, n2, n3 }, address) {
  console.log(name);
  console.log(age);
  console.log(n1);
  console.log(n2);
  console.log(n3);
  console.log(address);
}
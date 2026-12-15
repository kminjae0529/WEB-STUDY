
import { useEffect } from 'react';
import { useState } from 'react';
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(<App />)

function App() {
  const [a, setA] = useState(10);
  const [b, setB] = useState(30);
  const [c, setC] = useState(30);

  useEffect(() => { console.log("App 마운트"); });  
  useEffect(() => { console.log("App 마운트2"); }, [b]); 
  useEffect(() => { console.log("App 마운트3"); }, []); //최초 한 번만 실행

  //마운트 될 떄 콜백함수 1개, dependecy의존성. b의 상태가 바뀌었을때만 실행되는거임
  //반환타입없음. void임, 여기 내부에 콜백함수 하나 정의 됨 불변임. 
  //장착할 떄 실행해라, 예약 함수임. 
  //return 되기 전 / 후 로 나뉨, 상태에 따라 useEFFect를 호출할지 말지 정할 수 있음.
  //무조건 한 번 호출 일어남 
  console.log("App호출");

  return <>
    <button onClick={() => setA(prev => prev + 1)}>A</button>
    <button onClick={() => setB(prev => prev + 1)}>B</button>
    <button onClick={() => setC(prev => prev + 1)}>C</button>

    <Box1 />
    <Box2 />
  </>
}

function Box1() {
  console.log("BOX1호출");
  const [b, setB1] = useState(20);
  useEffect(() => { console.log("Box1 마운트"); });

  return <div>
    <button onClick={() => setB1(prev => prev + 1)}>Box1</button>
  </div>
}

function Box2() {
  console.log("BOX2호출");
  return <div>


  </div>
}

function Box3() {
  const [n1, setN1] = useState(10);
  const [n2, setN2] = useState(10);
  

  return <div>
    <button onClick={() => setB1(prev => prev + 1)}>증가</button>
  </div>
}
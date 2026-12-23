
import { useEffect } from 'react';
import { useState } from 'react';
import { createRoot } from 'react-dom/client'
import Pt01 from './Pt01';
import Pt02 from './Pt02';
import Pt03 from './Pt03';
import Pt04 from './Pt04';
import Pt06 from './Pt06';

createRoot(document.getElementById('root')).render(<Pt06 />)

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
    <Box3 />
    <Box4 />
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
  //n1상태가 바뀔 때 n2에 연쇄적으로 이벤트를 발생하고 싶을 때 
  const [n1, setN1] = useState(10);
  const [n2, setN2] = useState(10);
  const [isLoading, setLoading] = useState(true);

  const handleOnClick = () => {
    setN1(n1 + 1);
    setN2(n1 * 2);
  }

  useEffect(() => {
    if (isLoading) {
      setLoading(false)
      return;
    }
    setN2(n1 * 2)
  }, [n1]);

  return <div>
    <button onClick={handleOnClick}>증가</button>
    <h1>{n1}</h1>
    <h1>{n2}</h1>
  </div>
}

//
function Box4() {

  const [b4, setB4] = useState(0);

  const handleOnClick = () => {
    setB4(prev => prev + 1);
  }

  useEffect(() => {
    console.log("Box4 마운트", b4);

    //언마운트 : 리턴 안에 콜백함수 재정의
    return () => {
      console.log("Box4 언마운트", b4);
    }
  }, [b4])

  return <>
    <button onClick={handleOnClick}>B4버튼</button>
  </>

}

let mount = () => { }
let unmount = () => { }

function uF(callBack) {
  mount = callBack;
  unmount = mount();
}

uF(() => {
  console.log("마운트");
  return ()=> {
    console.log("언마운트");
  }
});


mount();
unmount;
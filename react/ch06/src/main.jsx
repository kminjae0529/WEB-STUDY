import { useRef } from 'react'
import { createRoot } from 'react-dom/client'
import CreateUser from './CreateUser';

createRoot(document.getElementById('root')).render(<App1/>)

function App1(){
  const users = [
    {
      id : 1,
      username : "minjae",
      email : 'test01@gmail.com',
      age : 10,
    },
    {
      id : 2,
      username : "test1",
      email : 'test10@gmail.com',
      age : 30,
    }
  ]

  const nextId = useRef(4);
  const handleCreateOnClick = () => {
    nextId.current = nextId.current + 1;
  }
  return<>
    <CreateUser />
    {users.map(u => (
      <div key={u.id}>
        {u.username} / {u.email} / {u.age}
      </div>
    ))}
  </>
}

function App(){
  const flieInputRef = useRef();

  const handleOnClick = () =>{
    //ref안에는 current가 안에있음 
    //ref는 가상돔을 참조함,쿼리셀렉터는 리얼 돔을 참조함
    //useRef 자체가 캡슐화가 되어있음 
    console.log(flieInputRef.current);
    flieInputRef.current.click();
  }
  return<>
  <input type="file" ref={flieInputRef}/>
  <button onClick={handleOnClick}>불러오기</button>
  
  </>
}
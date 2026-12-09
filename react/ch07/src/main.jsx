import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Teacher, Teacher1 } from './Teacher';

createRoot(document.getElementById('root')).render(<Users />)

function Users() {
  const initUser = {
    name : '',
    age : '',
    lang : '',
    hobby : [],
    agree : false,
  }
  const [user, setUser] = useState(initUser); // user 

  const handleOnChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleHobbyOnChange = (e) => {
  const { value, checked } = e.target;

  if (checked) {
    setUser({
      ...user,
      hobby: [...user.hobby, value],
    });
  } else {
    setUser({
      ...user,
      hobby: user.hobby.filter((item) => item !== value),
    });
  }
};

  const handleAgreeOnChange = (e) => {
    setUser({ ...user, agree: e.target.checked });
  };

  const handleSubmitOnClick = () => {
    alert(
      `제출되었습니다!\n` +
      `이름: ${user.name}\n` +
      `나이대: ${user.age}\n` +
      `주사용 언어: ${user.lang}\n` +
      `관심분야: ${user.hobby.join(', ')}\n` +
      `개인정보 동의: ${user.agree ? '동의함' : '미동의'}`
    );
    setUser(initUser);
  }

  return <>
    <h1>개발자 커뮤니티 가입 설문조사</h1>

    <div>
      <div>이름 : <input type="text" name='name' value={user.name} onChange={handleOnChange} placeholder='이름을 입력하세요' /></div>

      <div>나이대 :
        <select name="age" value={user.age} onChange={handleOnChange}>
          <option value="" disabled>나이를 입력하세요</option>
          <option value="10">10~19</option>
          <option value="20">20~29</option>
          <option value="30">30~39</option>
          <option value="40">40~49</option>
          <option value="50">50~59</option>
          <option value="60">60~69</option>
        </select>
      </div>

      <div>주사용 언어</div>
      <div>
        <label><input type="radio" name="lang" value='java' checked={user.lang === 'java'} onChange={handleOnChange} /> Java</label>
        <label><input type="radio" name="lang" value='JavaScript' checked={user.lang === 'JavaScript'} onChange={handleOnChange} /> JavaScript</label>
        <label><input type="radio" name="lang" value='Python' checked={user.lang === 'Python'} onChange={handleOnChange} /> Python</label>
      </div>

      <div>관심분야(복수선택)</div>
      <div>
        <label><input type="checkbox" value='프론트엔드' checked={user.hobby.includes('프론트엔드')} onChange={handleHobbyOnChange} /> 프론트엔드</label>
        <label><input type="checkbox" value='백엔드' checked={user.hobby.includes('백엔드')} onChange={handleHobbyOnChange} /> 백엔드</label>
        <label><input type="checkbox" value='데이터베이스' checked={user.hobby.includes('데이터베이스')} onChange={handleHobbyOnChange} /> 데이터베이스</label>
        <label><input type="checkbox" value='Ai' checked={user.hobby.includes('Ai')} onChange={handleHobbyOnChange} /> AI</label>
      </div>


      <label><input type="checkbox" checked={user.agree} onChange={handleAgreeOnChange} /> 개인정보 수집에 동의합니다.</label>

      <div>
        <button onClick={handleSubmitOnClick}>제출하기</button>
      </div>
    </div>
  </>
}

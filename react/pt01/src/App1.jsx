import { useState } from "react";

function App1() {
    const initUser = {
        name: '',
        runTime: '',
        time: '',
        likeHe: [],
        isAgree: false,
    }

    const [user, setUser] = useState(initUser)

    const handleOnChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    const handleCheckedOnClick = (e) => {
        const { value, checked } = e.target;
        const newLikeHe = [...user.likeHe, value];
        if (checked) {
            setUser({ ...user, likeHe: newLikeHe })
            isAgree = true;
        } else {
            setUser({ ...user, likeHe: user.likeHe.filter((item) => item !== value) })
        }
    }

    const handleAgreeOnChange = (e) => {
        setUser({ ...user, isAgree: e.target.checked });
    };

    const handleSubmitOnClick = (e) => {

        alert(`제출되었습니다.
이름 : ${user.name}
등록기간 : ${user.runTime}
이용 시간대 : ${user.time}
희망운동 : ${user.likeHe.join(', ')}
개인정보 동의 : ${user.isAgree}`);
        setUser(initUser);
    }

    return <>
        <h1>헬스장 신규 회원 등록</h1>
        <div>
            <label>이름 : </label>
            <input type="text" name="name" value={user.name} onChange={handleOnChange} />
        </div>

        <div>
            <label>등록기간</label>
            <select name="runTime" value={user.runTime} onChange={handleOnChange}  >
                <option value="" disabled>기간을 선택해주세요</option>
                <option value="1개월">1개월</option>
                <option value="2개월">2개월</option>
                <option value="3개월">3개월</option>
                <option value="4개월">4개월</option>
                <option value="5개월">5개월</option>
                <option value="6개월">6개월</option>
            </select>
        </div>

        <div>
            <div>이용 시간대</div>
            <label><input type="radio" name="time" value='오전' checked={user.time === "오전"} onChange={handleOnChange} />오전</label>
            <label><input type="radio" name="time" value='오후' checked={user.time === "오후"} onChange={handleOnChange} />오후</label>
            <label><input type="radio" name="time" value='종일' checked={user.time === "종일"} onChange={handleOnChange} />종일</label>
        </div>

        <div>
            <div>희망운동(복수선택가능)
            </div><label><input type="checkbox" value="웨이트" checked={user.likeHe.includes("웨이트")} onChange={handleCheckedOnClick} />웨이트</label>
            <label><input type="checkbox" value="러닝" checked={user.likeHe.includes("러닝")} onChange={handleCheckedOnClick} />러닝</label>
            <label><input type="checkbox" value="필라테스" checked={user.likeHe.includes("필라테스")} onChange={handleCheckedOnClick} />필라테스</label>
        </div>

        <div><input type="checkbox" value={user.isAgree} onChange={handleAgreeOnChange} />이용약관에 동의합니다</div>

        <div>
            <button onClick={handleSubmitOnClick}>등록하기</button>
        </div>
    </>
}


export default App1;
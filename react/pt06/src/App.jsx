import { useState } from "react";
import "./App.css";

function App() {
    //상태 초기값 
    const initUser = {
        id: "",
        name: "",
        innerdate: "",
        sex: "",
        grade: "",
        phone: "",
        smsIsAgree: false,
    }
    //select에서 선택할 거 
    const grade = ["전체", "일반", "실버", "골드", "VIP"];  
    const [keyword, setKeyword] = useState("");

    //입력할 떄 이벤트 생기는거 상태값 필요 
    const [inputValue, setInputvalue] = useState(initUser);

    //등록 누르면 등록되어야 하니 그 상태값 필요 
    const [userList, setUserList] = useState([
        { id: "hong01", name: "홍길동", sex: "남", grade: "VIP", phone: '010-1234-5678', innerdate: '2023-02-14', smsIsAgree: true, },
        { id: "kim_yj", name: "김유진", sex: "여", grade: "골드", phone: '010-2222-3333', innerdate: '2023-02-15', smsIsAgree: true, },
        { id: "lee77", name: "이도현", sex: "남", grade: "일반", phone: '010-7777-8888', innerdate: '2023-02-16', smsIsAgree: false, },
        { id: "park_sa", name: "박서아", sex: "여", grade: "실버", phone: '010-4545-1212', innerdate: '2025-11-30', smsIsAgree: true, },
        { id: "ch0i9", name: "최민준", sex: "남", grade: "골드", phone: '010-9090-1010', innerdate: '2023-03-08', smsIsAgree: false, },
    ]);


    //조회 
    const filteredUser = userList.filter(u => u.id.includes(keyword) || u.name.includes(keyword)||u.phone.includes(keyword));


    const handleOnChange = (e) => {
        const { name, value, type, checked } = e.target;
        setInputvalue(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    //등록버튼 
    const handleCreateOnClick = () => {
        setUserList(prev => [
            ...prev,
            inputValue
        ]);
        setInputvalue(initUser);
    }

    const handleDeleteOnClick = (id) => {
        setUserList(prev => prev.filter(u => u.id !== id));
    };

    return <>

        <div className="layout">
            <div className="container">
                <header>
                    <h1>회원관리</h1>
                    <div className="search-bar">
                        <label htmlFor="">이름</label>
                        <input type="text" placeholder="이름을 입력하세요" value={keyword}  onChange={(e) => setKeyword(e.target.value)} />


                        <label htmlFor="">등급</label>
                        <select name="" id="">
                            {grade.map((g) => (
                                <option key={g} value={g === "전체" ? "" : g}>{g}</option>
                            ))}
                        </select>
                        <button>조회</button>
                        <button>초기화</button>
                    </div>

                </header>


                <div className="count-bar">
                    조회 : {0}명 / 전체 : {0}명

                    <span>문자 수신동의 : {0}명</span>
                </div>

                <main className="main-content">
                    <table className="member-table">
                        <thead>
                            <tr>
                                <th><input type="checkbox" /></th>
                                <th>아이디</th>
                                <th>이름</th>
                                <th>성별</th>
                                <th>연락처</th>
                                <th>가입일</th>
                                <th>문자수신</th>
                            </tr>
                        </thead>

                        <tbody>
                            {
                                filteredUser.map(u => <tr key={u.id}>
                                    <td><input type="checkbox" /></td>
                                    <td>{u.id}</td>
                                    <td>{u.name}</td>
                                    <td>{u.sex ? "남" : "여"}</td>
                                    <td>{u.phone}</td>
                                    <td>{u.innerdate}</td>
                                    <td>{u.smsIsAgree ? "동의" : "미동의"}</td>
                                </tr>)
                            }
                        </tbody>
                    </table>

                    <section className="member-detail">
                        <div className="detail-header">
                            <h2>회원상세</h2>
                            <p>아래 버튼으로 작업을 시작하세요</p>
                        </div>

                        <div className="detail-form">
                            <div>
                                <label htmlFor="">아이디</label>
                                <input type="text" name="id" value={inputValue.id} onChange={handleOnChange} />
                            </div>

                            <div>
                                <label htmlFor="">이름</label>
                                <input type="text" name="name" value={inputValue.name} onChange={handleOnChange} />
                            </div>

                            <div>
                                <label htmlFor="">성별</label>
                                <select name="" id="">
                                    <option value="" disabled>성별을 선택하세요</option>
                                    <option value="">남자</option>
                                    <option value="">여자</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="">등급</label>
                                <select name="" id="">
                                    <option value="">일반</option>
                                    <option value="">실버</option>
                                    <option value="">골드</option>
                                    <option value="">VIP</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="">연락처</label>
                                <input type="text" name="phone" value={inputValue.phone} onChange={handleOnChange} />
                            </div>

                            <div>
                                <label htmlFor="">가입일</label>
                                <input type="date" name="innerdate" value={inputValue.innerdate} onChange={handleOnChange} />
                            </div>

                            <div>
                                <label htmlFor="">문자수신</label>
                                <input type="checkbox" name="smsIsAgree" checked={inputValue.smsIsAgree} onChange={handleOnChange} />
                            </div>
                        </div>

                        <div className="detail-buttons">
                            <button onClick={handleCreateOnClick}>등록</button>
                            <button>수정</button>
                            <button onClick={() => handleDeleteOnClick(id)}>삭제</button>

                            <div>
                                <button>확인</button>
                                <button>취소</button>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    </>
}
export default App;
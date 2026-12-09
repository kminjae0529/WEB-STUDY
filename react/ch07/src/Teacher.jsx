//useState를 따로 정의 
//input이 들어간 요소가 있다면 form 태그로 감싸주기 
//하드코딩 한 상태
import { useState } from "react";
import { AGE_GROUP, INTERESTS, MAIN_LANGUGE } from "./contants";

export function Teacher() {
    const [name, setName] = useState("");   //input하나 있으면 상태 하나 만들자 
    const [ageRange, setAgeRange] = useState("");
    const [lang, setLang] = useState("");
    const [interests, setInterests] = useState([]);

    console.log(name);
    console.log(ageRange);

    const handleInterestCheckBoxOnChange = (e) => {
        if (e.target.checked) {
            setInterests([...interests, e.target.value])
        } else {
            setInterests(interests.filter(interest => interest !== e.target.value));
        }

    }

    return <form>
        <div>
            <h2>개발자 커뮤니티</h2>
        </div>

        <div>
            <label>
                <span>이름 : </span>
                <input type="text" placeholder="홍길동" value={name} onChange={(e) => setName(e.target.value)} />
            </label>

        </div>

        <div>
            <label>
                <span>나이대 : </span>
                <select value={ageRange} onChange={(e) => setAgeRange(e.target.value)}>
                    <option value="10대">10대</option>
                    <option value="20대">20대</option>
                    <option value="30대">30대</option>
                    <option value="40대">40대</option>
                    <option value="50대">50대</option>
                    <option value="60대">60대</option>
                </select>
            </label>
        </div>

        <div>
            <span>주사용언어</span>
            <label><input type="checkbox" name="" value='Java' onChange={(e) => setLang(e.target.value)} />Java</label>
            <label><input type="checkbox" name="" value='JavaScript' onChange={(e) => setLang(e.target.value)} />JavaScript</label>
            <label><input type="checkbox" name="" value='Python' onChange={(e) => setLang(e.target.value)} />Python</label>
        </div>


        <div>
            <div>
                <div>관심분야</div>
                <label><input type="checkbox" checked={interests.includes('프론트엔드')} value='프론트엔드' onChange={(e) => e.target.value} />프론트엔드</label>
                <label><input type="checkbox" checked={interests.includes('백엔드')} value='백엔드' onChange={(e) => e.target.value} />백엔드</label>
                <label><input type="checkbox" checked={interests.includes('데이터베이스')} value='데이터베이스' onChange={(e) => e.target.value} />데이터베이스</label>
                <label><input type="checkbox" checked={interests.includes('Ai')} value='Ai' onChange={(e) => e.target.value} />Ai</label>
            </div>
        </div>

    </form>
}


export function Teacher1() {
    //배열로 된 상수 하나 만들기 
    const AGE_GROUP = [{
        id: 1,
        value: "10대",
    },
    {
        id: 2,
        value: "20대",
    },
    {
        id: 3,
        value: "30대",
    },
    {
        id: 4,
        value: "40대",
    },
    {
        id: 5,
        value: "50대",
    },
    {
        id: 6,
        value: "60대",
    },
    ];

    const MAIN_LANGUGE = [
        {
            id: 1,
            value: "Java",
        },
        {
            id: 2,
            value: "JavaScript",
        },
        {
            id: 3,
            value: "Python",
        },
    ];

    const INTERESTS = [
        {
            id: 1,
            value: '프론트엔드'
        },
        {
            id: 2,
            value: '백엔드'
        },
        {
            id: 3,
            value: '데이터베이스'
        },
        {
            id: 4,
            value: 'Ai'
        },
    ]
    const [name, setName] = useState("");   //input하나 있으면 상태 하나 만들자 
    const [ageRange, setAgeRange] = useState(0);
    const [mainLanguge, setMainLanguge] = useState(1);
    const [interests, setInterests] = useState([]);

    console.log(name);
    //age_GROUP라는 배열에서 조건에 맞는거만 출력 
    //매개변수로 ageGroup를 받고, 리턴값으로 ageGroup에 있는 id와 ageRange와 같은 0번째 인덱스, 즉 첫번째 배열요소를 출력 
    console.log(AGE_GROUP.filter(ageGroup => ageGroup.id === ageRange)[0] ?? { id: 0, value: '선택하세요' });
    console.log(MAIN_LANGUGE.find(ml => ml.id === mainLanguge) ?? "선택된 주 언어가 없음");
    console.log(INTERESTS.filter(itr => interests.includes(itr.id)));
    console.log(interests.map(itr => INTERESTS.find(ITR => ITR.id === ITR.id === itr)));

    const handleMainLangugeOnChange = (e, id) => {
        setMainLanguge(id);
    }

    const handleInterestsOnChange = (e, id) => {
        setInterests(e.target.checked ? [...interests, id] : interests.filter(itr => itr !== id));
    }

    return <form>
        <div>
            <h2>개발자 커뮤니티</h2>
        </div>

        <div>
            <label>
                <span>이름 : </span>
                <input type="text" placeholder="홍길동" value={name} onChange={(e) => setName(e.target.value)} />
            </label>

        </div>

        <div>
            <label>
                <span>나이대 : </span>
                <select value={ageRange} onChange={(e) => setAgeRange(parseInt(e.target.value))}>
                    <option value="0" disabled>선택하세요</option>
                    {
                        //paeseInt는 위에 id 자료형이 정수라 그런겅미 
                        AGE_GROUP.map(ageGroup => (<option key={ageGroup.id} value={ageGroup.id} > {ageGroup.value}</option>))
                    }
                </select>
            </label>
        </div>

        <div>
            <div>주사용 언어</div>
            {
                MAIN_LANGUGE.map(ml => (
                    <label key={ml.id}>
                        <input
                            type="radio"
                            name="mainLanguge"
                            value={ml.value}
                            checked={mainLanguge === ml.id}
                            onChange={(e) => handleMainLangugeOnChange(e, ml.id)}
                        />
                        <span>{ml.value}</span>
                    </label>
                ))
            }
        </div>

        <div>
            <div>관심분야 (복수선택)</div>
            {
                INTERESTS.map(itr => (
                    <label key={itr.id}>
                        <input
                            type="checkbox"
                            value={itr.value}
                            checked={interests.includes(itr.id)}
                            onChange={(e) => handleInterestsOnChange(e, itr.id)}
                        />
                        <span>{itr.value}</span>
                    </label>
                ))
            }
        </div>


    </form>
}

//객체로 한 번에 묶어서 다루는 법 
export function Form3() {
    const emptyForm = {
        name: "",
        ageGroupId: 0,
        mainLanguageId: 1,
        interestIds: [],
        isAgreed: false,
    }

    const [form, setForm] = useState(emptyForm);

    //객체를 다룰때는 무조건 name있어야 함, 그래야 e.target.name으로 구분 가능
    const handleFormOnChange = (e) => {
        const { type, name, value, checked } = e.target;

        if (["ageGroupId", "mainLanguageId"].includes(name)) {
            setForm({
                ...form,
                [name]: parseInt(value),
            });
            return;
        }

        if (["interestIds"].includes(name)) {
            setForm({
                ...form,
                [name]: checked ? [...form[name], parseInt(value)] : form[name].filter(id => id !== parseInt(value)),
            });
            return;
        }

        if (["isAgreed"].includes(name)) {
            setForm({
                ...form,
                [name]: checked,
            });
            return;
        }

        setForm({
            ...form,
            [name]: value,
        });
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();

        const { isAgreed, ...user } = form;
        alert(
            `이름: ${user.name}\n` +
            `나이대: ${ageText}\n` +
            `주언어: ${langText}\n` +
            `관심분야: ${interestText}\n` +
            `가입동의: ${isAgreed ? "동의" : "미동의"}`
        );

        fetch("", {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(user),
        })
    }

    const handleResetOnClick = () => {
        setForm(emptyForm);
    }

    return <form onSubmit={handleOnSubmit}>
        <div>
            <h2>개발자 커뮤니티 가입 설문</h2>
        </div>
        <div>
            <label>
                <span>이름: </span>
                <input type="text" placeholder='홍길동' name='name' value={form.name} onChange={handleFormOnChange} />
            </label>
        </div>
        <div>
            <label>
                <span>나이대: </span>
                <select name='ageGroupId' value={form.ageGroupId} onChange={handleFormOnChange}>
                    <option value="0" disabled >선택하세요</option>
                    {
                        AGE_GROUP.map(ageGroup => (<option key={ageGroup.id} value={ageGroup.id}>{ageGroup.value}</option>))
                    }
                </select>
            </label>
        </div>
        <div>
            <div>주 사용 언어</div>
            {
                MAIN_LANGUGE.map(ml => (
                    <label key={ml.id}>
                        <input type="radio" name='mainLanguageId' checked={form.mainLanguageId === ml.id} value={ml.id} onChange={handleFormOnChange} />
                        <span>{ml.value}</span>
                    </label>
                ))
            }
        </div>
        <div>
            <div>관심 분야 (복수 선택)</div>
            {
                INTERESTS.map(itr => (
                    <label key={itr.id}>
                        <input type="checkbox" name='interestIds' checked={form.interestIds.includes(itr.id)} value={itr.id} onChange={handleFormOnChange} />
                        <span>{itr.value}</span>
                    </label>
                ))
            }
        </div>
        <div>
            <label>
                <input type='checkbox' name="isAgreed" checked={form.isAgreed} onChange={handleFormOnChange} />
                <span>개인정보 수집에 동의합니다.</span>
            </label>
        </div>

        <div>
            <button type="submit" disabled={!form.isAgreed}>제출</button>
            <button type="button" onClick={handleResetOnClick}>초기화</button>
        </div>
    </form>
}
export default Teacher1;

// const user = {
//     name:form.name,
//     ageGroup:form.ageGroupId,
//     mainLanguageId:form.mainLanguageId,
//     interestIds:form.interestIds,


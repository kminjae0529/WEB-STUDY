import { Fragment, useState } from "react";

function MultiInputSample4() {
    const [sumValue, setSumValue] = useState(0);
    //useState할때 처음부터 객체로 정의하기, 따로 빼서 써도 됨
    const [calcForms, setCalcForms] = useState([
        {
            name: "num1",
            checked: false,
            value: "",
        },
        {
            name: "num2",
            checked: false,
            value: "",
        },
        {
            name: "num3",
            checked: false,
            value: "",
        },
    ]);

    const handleCheckedOnChange = (e) => {
        //form: 위에 있는 객체 전부 가져와 그다음에 반복 돌리는 것임
        const newCalcForm = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    //체크 : 내가 누른 체크박스 체크
                    checked: e.target.checked,
                }
            }
            return form;
        });
        setCalcForms(newCalcForm);
    }

    const handleTextOnChange = (e) => {
        //form: 위에 있는 객체 전부 가져와 그다음에 반복 돌리는 것임
        //
        const newCalcForm = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    value: e.target.value,
                }
            }
            return form;
        });
        setCalcForms(newCalcForm);
    }

    const hanldeSumOnClick = () => {
        let result = 0;
        for (let i = 0; i < calcForms.length; i++) {
            if (calcForms[i].checked) {
                result += parseInt(calcForms[i].value);
            }
        }
        setSumValue(result);
    }

    return <>
        {
            calcForms.map(form => (
                <Fragment key={form.name}>
                    <input type="checkbox" name={form.name} checked={form.checked} onChange={handleCheckedOnChange} />
                    <input type="text" name={form.name} value={form.value} onChange={handleTextOnChange} />
                </Fragment>
            ))
        }
        <button onClick={hanldeSumOnClick}>클릭</button>
        <h1>합계 : {sumValue}</h1>
    </>
}

export default MultiInputSample4;
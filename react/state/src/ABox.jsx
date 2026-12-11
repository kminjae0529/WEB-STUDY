import { useEffect, useState } from "react";

function ABox({ setName }) {
    const [form, setForm] = useState("");

    const handleOnClick = () => {
        setName(form);
    }

    return <>
        <input type="text" value={form} onChange={(e) => setForm(e.target.value)} />
        <button onClick={handleOnClick}>조회</button>
    </>
}

export default ABox;
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(<App />)

import { useState } from "react";

const CATEGORIES = ["커피", "논커피", "디저트", "에이드"];

const INIT_FORM = {
  name: "",
  category: "커피",
  price: "",
};

function App() {
  //메뉴 상태창 
  const [menus, setMenus] = useState([
    { id: 1, name: "아메리카노", category: "커피", price: 4500 },
    { id: 2, name: "치즈케이크", category: "디저트", price: 6500 },
  ]);
  const [lastId, setLastId] = useState(2);
  const [form, setForm] = useState(INIT_FORM);  //입력 상태창 
  const [editId, setEditId] = useState(null);
  const [keyword, setKeyword] = useState("");

  // TODO 1: 입력창 변경 핸들러
  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  };

  // TODO 2: 메뉴 등록
  const handleAdd = () => {
    const nextId = lastId + 1;
    const newform = {
      id: nextId,
      ...form,
      category: form.category,
      price: parseInt(form.price),
    }

    setMenus((prev) => [...prev, newform])
    setLastId(nextId);
  };

  // TODO 3: 메뉴 삭제
  const handleDelete = (id) => {
    setMenus(prev => prev.filter(m => m.id !== id));
  };

  // TODO 4-1: 수정 시작 (입력창에 기존 값 채우기)
  const handleEditStart = (menu) => {
    setEditId(menu.id);
    setForm({
      name: menu.name,
      category: menu.category,
      price: menu.price,
    })
  };

  // TODO 4-2: 수정 완료
  const handleEditSave = () => {
    setMenus(prev => prev.map(m => (m.id === editId
      ? { ...m, ...form, price: Number(form.price) }
      : m)));
    setEditId(null);
    setForm(INIT_FORM);
  };

  // TODO 5: 검색 필터 (일단 menus 그대로 두고 마지막에 filter 적용해보기)
  const filteredMenus = menus;

  return (
    <div style={{ padding: 20 }}>
      <h2>☕ 카페 메뉴 관리</h2>

      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="메뉴명 또는 카테고리 검색"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        <input name="name" placeholder="메뉴명" value={form.name} onChange={handleChange} />

        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input name="price" type="number" placeholder="가격" value={form.price} onChange={handleChange} />

        {editId === null ? (
          <button onClick={handleAdd}>등록</button>
        ) : (
          <button onClick={handleEditSave}>수정 완료</button>
        )}
      </div>

      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>메뉴명</th>
            <th>카테고리</th>
            <th>가격</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {filteredMenus.map((m) => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.name}</td>
              <td>{m.category}</td>
              <td>{m.price.toLocaleString()}원</td>
              <td>
                <button onClick={() => handleEditStart(m)}>수정</button>
                <button onClick={() => handleDelete(m.id)}>삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
import { useState } from "react";
import "./app.css";

function App() {

    //조회기능에서 하드 코딩 말고, 배열로 만들어서 맵 돌리기 
    const initForm = {
        code: "",
        name: "",
        category: "전자기기",
        price: 0,
        stock: 0,
        regDate: "",
    };

    const CATEGORIES = [
        { id: 1, name: "전자기기" },
        { id: 2, name: "사무용품" },
        { id: 3, name: "식품" },
        { id: 4, name: "생활용품" },
    ];

    const [products, setProducts] = useState([
        { id: 1, code: "P-001", name: "무선 마우스", category: "전자기기", price: 25000, stock: 120, regDate: "2026-11-02" },
        { id: 2, code: "P-002", name: "기계식 키보드", category: "전자기기", price: 89000, stock: 45, regDate: "2026-11-05" },
        { id: 3, code: "P-003", name: "모니터 받침대", category: "사무용품", price: 32000, stock: 80, regDate: "2026-11-10" },
        { id: 4, code: "P-004", name: "USB-C 허브", category: "액세서리", price: 41000, stock: 60, regDate: "2026-11-15" },
    ]);
    
    const [lastId, setLastId] = useState(4);
    
    const [form, setForm] = useState(initForm);
    const [searchInput, setSearchInput] = useState('');
    const [keyword, setKeyword] = useState('');

    const handleFormOnChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegisterOnClick = () => {
        if (!form.code.trim() || !form.name.trim()) {
            alert("상품코드와 상품명을 입력해주세요!");
            return;
        }
        const newProduct = {
            id: lastId + 1,
            ...form,
            price: Number(form.price),
            stock: Number(form.stock),
        };
        setProducts([...products, newProduct]);
        setLastId(lastId + 1);
        setForm(initForm);
    };

    const handleSearchOnChange = (e) => {
        setSearchInput(e.target.value);
    };

    const handleSearchOnClick = () => {
        setKeyword(searchInput);
    };

    const filteredProducts = products.filter(
        (p) =>
            p.code.includes(keyword) ||
            p.name.includes(keyword) ||
            p.category.includes(keyword)
    );

    const totalAmount = filteredProducts.reduce(
        (acc, cur) => acc + cur.price * cur.stock,
        0
    );

    return <>
        <div className="layout">
            <div className="container">
                <header>
                    <div className="button-group">
                        <button onClick={handleRegisterOnClick}>등록</button>
                        <button>수정</button>
                        <button>삭제</button>
                        <button>확인</button>
                        <button>취소</button>
                    </div>

                    <div>
                        <input type="text" value={searchInput} onChange={handleSearchOnChange} />
                        <button onClick={handleSearchOnClick}>조회</button>
                    </div>
                </header>

                <div className="product-row">
                    <div className="product-value">
                        <div>
                            <label htmlFor="">상품코드</label>
                            <input type="text" name="code" value={form.code} onChange={handleFormOnChange} />
                        </div>

                        <div>
                            <label htmlFor="">상품명</label>
                            <input type="text" name="name" value={form.name} onChange={handleFormOnChange} />
                        </div>

                        <div>
                            <label htmlFor="">분류</label>
                            <select name="category" value={form.category} onChange={handleFormOnChange}>
                                {
                                    CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)
                                }
                            </select>
                        </div>
                    </div>

                    <div className="product-value-row2">
                        <div>
                            <label htmlFor="">단가(원)</label>
                            <input type="number" name="price" value={form.price} onChange={handleFormOnChange} min={0} step={100} />
                        </div>

                        <div>
                            <label htmlFor="">재고수량</label>
                            <input type="number" name="stock" value={form.stock} onChange={handleFormOnChange} min={0} />
                        </div>

                        <div>
                            <label htmlFor="">등록일</label>
                            <input type="date" name="regDate" value={form.regDate} onChange={handleFormOnChange} />
                        </div>
                    </div>

                </div>

                <div>
                    <div className="plus">
                        <div>조회 : {filteredProducts.length}건 / 전체 : {products.length}건</div>
                        <div>재고 금액 합계 : {totalAmount.toLocaleString()}원</div>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>
                                    <input type="checkbox" />
                                </th>
                                <th>상품코드</th>
                                <th>상품명</th>
                                <th>분류</th>
                                <th>단가(원)</th>
                                <th>재고 수량</th>
                                <th>등록일</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.map((p) => (
                                <tr key={p.id}>
                                    <td><input type="checkbox" /></td>
                                    <td>{p.code}</td>
                                    <td>{p.name}</td>
                                    <td>{p.category}</td>
                                    <td>{p.price.toLocaleString()}</td>
                                    <td>{p.stock}</td>
                                    <td>{p.regDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    </>
}

export default App;
function ProductForm({ form, setForm, disabled, categories, mode }) {



    //입력 창 
    const handleFormOnChange = (e) => {
        const { name, value } = e.target;


        //code 내부에 name에 포함되어 있어야 하고, code의 값의 길이가 1보다 커야 함 -> 
        if (["code"].includes(name) && value.length > 1 && value.startsWith("P-")) {
            setForm(prev => ({
                ...prev,
                [name]: value,
            }));
            return;
        }

        if (["name", "regDate"].includes(name)) {
            setForm(prev => ({
                ...prev,
                [name]: value,
            }));
            return;
        }

        if (["category"].includes(name)) {
            setForm(prev => ({
                ...prev,
                [name]: value,
            }));
            return;
        }

        if (["price", "stock"].includes(name)) {
            setForm(prev => ({
                ...prev,
                [name]: value === "" ? "" : parseInt(value),
            }));
            return;
        }

        //위 아래 둘다 가능함 
        // setForm((prev) => ({
        //     ...prev,
        //     [name]: value,
        // }));
    };

    return (
        <section>
            <div>
                <div>
                    <label htmlFor="code">상품코드</label>
                    <input
                        id="code"
                        name="code"
                        type="text"
                        value={form.code}
                        onChange={handleFormOnChange}
                        disabled={disabled}
                        placeholder="P-000"
                    />
                </div>
                <div>
                    <label htmlFor="name">상품명</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleFormOnChange}
                        disabled={disabled}
                    />
                </div>
                <div>
                    <label htmlFor="category">분류</label>
                    <select
                        id="category"
                        name="category"
                        value={form.category}
                        onChange={handleFormOnChange}
                        disabled={disabled}
                    >
                        <option disabled={true} value="선택">선택하세요</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.name}>
                                {c.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <div>
                    <label htmlFor="price">단가(원)</label>
                    <input
                        id="price"
                        name="price"
                        type="number"
                        min={0}
                        step={100}
                        value={form.price}
                        onChange={handleFormOnChange}
                        disabled={disabled}
                    />
                </div>
                <div>
                    <label htmlFor="stock">재고 수량</label>
                    <input
                        id="stock"
                        name="stock"
                        type="number"
                        min={0}
                        value={form.stock}
                        onChange={handleFormOnChange}
                        disabled={disabled}
                    />
                </div>
                <div>
                    <label htmlFor="regDate">등록일</label>
                    <input
                        id="regDate"
                        name="regDate"
                        type="date"
                        value={form.regDate}
                        onChange={handleFormOnChange}
                        disabled={disabled}
                    />
                </div>
            </div>
        </section>
    );
}

export default ProductForm;
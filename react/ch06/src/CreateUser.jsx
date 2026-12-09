function CreateUser({username, email, onChange, age, handleCreateOnClick}){

    return<>
        <div>
            <input type="text" name="username" placeholder="계정명" onChange={onChange} value={username} />
            <input type="text" name="email" placeholder="이메일" onChange={onChange} value={email} />
            <input type="text" name="age" placeholder="나이" onChange={onChange} value={age} />
            <button onClick={handleCreateOnClick}>등록</button>
        </div>
    </>
}

export default CreateUser;
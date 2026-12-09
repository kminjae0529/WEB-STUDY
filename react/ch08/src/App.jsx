import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import TodoHeader from "./components/TodoHeader";
import TodoList from "./components/TodoList";

function App() {
    // //전체 데이터를 다루는 상태값이 있어야 함 
    // const [todos, setTodos] = useState([]);
    // const [lastId, SetLastId] = useState(1);
    const [todoObject, setTodoObject] = useState({
        lastId: 0,
        todos: [],
    });

    console.log(todoObject);

    return <Layout>

        <TodoHeader setTodoObj={setTodoObject} />
        <TodoList todoObj={todoObject} setTodoObj={setTodoObject} />

    </Layout>
}

export default App;
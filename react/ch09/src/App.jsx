import "./app.css";
import Layout from "./components/Layout";
import Toolbar from "./components/Toolbar";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";

const EMPTY_FORM = {
    code: "",
    name: "",
    category: "",
    price: "",
    stock: "",
    regDate: "",
};

function App() {
    const productObj = {
        lastId: 4,
        products: [],
    };

    return (
        <Layout>
            <Toolbar />
            <ProductForm />
            <ProductTable />
        </Layout>
    );
}

export default App;

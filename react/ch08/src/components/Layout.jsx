import "./layout.css";

function Layout({ children }) {

    return <div className="layout">
        <div className="container">

            <header>
                <h1>TODO-List</h1>
            </header>

            <main>
                {children}
            </main>

        </div>
    </div>
}

export default Layout;
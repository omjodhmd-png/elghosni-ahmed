import Carts from "./components/Carts";
import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <h1>Welcome to My Store</h1>
          <Carts />
        </main>
      </div>
    </div>
  );
}

export default App;

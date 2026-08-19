import { Outlet } from "react-router";
import "./App.css";
import Navbar from "./components/Navbar";

console.log("Navigation type:", performance.getEntriesByType("navigation")[0]?.type);

function App() {
  return (
    <>
      <Navbar />
      <main>
        <div className="px-6 py-6">
          <Outlet />
        </div>
      </main>
    </>
  );
}

export default App;

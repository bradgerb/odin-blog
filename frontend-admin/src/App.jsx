import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="admin-layout">
      <Navbar/>

      <main>
        <Outlet/>
      </main>
    </div>
  )
}
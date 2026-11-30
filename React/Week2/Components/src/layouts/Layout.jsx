import { Outlet } from "react-router-dom";
import { NavBar } from "../components/NavBar";
export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}

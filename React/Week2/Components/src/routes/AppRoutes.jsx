import { Route, Routes } from "react-router-dom"
import { Layout } from "../layouts/Layout"
import { About } from "../pages/About"
import { Home } from "../pages/Home"
import { Login } from "../pages/Login"
import { MyContact } from "../pages/MyContact"
import { Register } from "../pages/Register"
export const AppRoutes = () => {
  return (
   <Routes>
        <Route element={<Layout/>}>
            <Route path="/" element={<Home />}/>
            <Route path="/about" element={<About />}/>
            <Route path="/contact" element={<MyContact />}/>
        </Route>

        <Route>
            <Route path="/login" element={<Login />}/>
            <Route path="/register" element={<Register />}/>
        </Route>
   </Routes>
  )
}
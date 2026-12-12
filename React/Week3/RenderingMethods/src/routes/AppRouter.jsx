import React from 'react'
import { SingleProducts } from '../pages/SingleProducts'
import { Products } from '../components/Products'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
export const AppRouter = () => {
  return (
    <Routes>
        <Route path="/" element = {<Products />}/>
        {/* FIX: Added ":" to make "id" a dynamic route parameter and matched lowercase path */}
        <Route path="/singleproduct/:id" element = {<SingleProducts />}/>
   </Routes>
  )
}

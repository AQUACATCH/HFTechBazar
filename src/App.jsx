import { useState } from 'react'
import './App.css'
import { uploadCateg } from './temp/uploadcateg'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { Login } from './pages/Login'


const myRouter = createBrowserRouter([{
  path: '/',
  element: <Layout />,
  children: [
    { index: true, element: <Home /> },
    { path: 'products', element: <Products /> },
    { path: 'login', element: <Login /> },
  ]
}])



function App() {
  return (
    <RouterProvider router={myRouter} />
  )
}

export default App

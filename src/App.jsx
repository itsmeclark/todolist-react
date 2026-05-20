import { useState } from 'react'
import { BrowserRouter, Route, Routes, Link, Outlet } from 'react-router-dom'

function Home(){
  return <h1>home page!</h1>
}
function About(){
  return <h1>About page!</h1>
}
function Contact(){
  return(
    <>
      <h1>Products</h1>
      <Link to='/contact/cars'>Cars</Link>
      <Outlet/>
    </>
  )
}
function Cars(){
  return <h1>asdasd</h1>
}
function App() {
  return (
    <BrowserRouter>
        <nav>
          <Link to="/">Home</Link> | {" "}
          <Link to="/about">About</Link> | {" "}
          <Link to="/contact">Contact</Link>
        </nav>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}>
                <Route path='cars' element={<Cars/>}/>
            </Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App

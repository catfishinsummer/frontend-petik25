import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home/Home'
import Blogs from './pages/Blogs/Blogs'
import DetailBlog from './pages/DetailBlog/DetailBlog'
import About from './pages/About/About'
import ErrorPage from './Components/ErrorPage/ErrorPage'

function App() {
  return (
    <>
  <Routes>
    <Route path="/" element={<Home />}/>
    <Route path="/posts" element={<Blogs />}/>
    <Route path="/posts/detail" element={<About />}/>
    <Route path="/about" element={<DetailBlog />}/>
    <Route path="/tes" element={<h1>Tes Route</h1>}/>
    <Route path="*" element={<ErrorPage/>}/>
  </Routes>
    </>
  )
}

export default App

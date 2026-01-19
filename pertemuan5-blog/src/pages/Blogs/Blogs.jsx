import React from 'react'
import Article from '../../Components/Article/Article'
import posts from "../../post.json";
import Navbar from '../../Components/Navbar/Navbar';


const Blogs = () => {
  return (
    <div>
      <Navbar/>
        <h1>Datfar Artikel</h1>
      <Article posts={posts} />
    </div>
  )
}

export default Blogs

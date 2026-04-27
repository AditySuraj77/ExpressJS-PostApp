import React from 'react'
import Navbar from './Components/Navbar'
import CreatePost from './Components/CreatePost'
import Posts from './Components/Posts'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';



function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/create-post" element={<CreatePost />} />
      </Routes>



    </>
  )
}

export default App


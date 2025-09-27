import React from 'react'
import Navbar from "../components/Navbar";

const Courses = () => {
  return (
    <>
      <Navbar />
      <div className="py-20 px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1>Our Courses</h1>
          <p>Explore our wide range of courses designed to help you succeed.</p>
        </div>
      </div>
    </>
  )
}

export default Courses
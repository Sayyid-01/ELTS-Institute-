import React from 'react'
import Navbar from "../components/Navbar";

const Contact = () => {
  return (
    <>
      <Navbar />
      <div className="py-20 px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1>Contact Us</h1>
          <p>If you have any questions, feel free to reach out!</p>
        </div>
      </div>
    </>
  )
}

export default Contact
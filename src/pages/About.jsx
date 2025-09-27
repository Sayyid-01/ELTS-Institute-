import React from 'react'
import Navbar from "../components/Navbar";

const About = () => {
  return (
    <>
      <Navbar />
      <div className="py-20 px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1>About Us</h1>
          <p>We are a leading educational institute.</p>
        </div>
      </div>
    </>
  )
}

export default About
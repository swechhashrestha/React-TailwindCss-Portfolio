import React from 'react'

function Contact() {
  return (
    <section className="py-20 bg-green-100 h-158 text-white">
      <div className="max-w-5xl mt-5 mx-auto px-6 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-5xl text-yellow-400 center font-bold mb-4">
            Let’s Talk For Your Next Project
          </h2>
          <p className="text-gray-500 text-xl">
            Fill the form and I’ll get back to you soon.
          </p>
        </div> 
        
        
        <form className="bg-white text-black p-8 rounded-4xl">
            <h1  className='text-3xl text-black font-bold mb-10'>Contact Me</h1>
          <input
            className="w-full mb-4 p-3 border rounded"
            placeholder="Name"
          />
          <input
            className="w-full mb-4 p-3 border rounded"
            placeholder="Email"
          />
          <textarea
            className="w-full mb-4 p-3 border rounded"
            placeholder="Message"
          />
          <button className="bg-green-900 text-white font-bold px-6 py-3 rounded-full w-full">
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}


export default Contact

import React from 'react'
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();
    return (
        <div>
            <section className="bg-white text-black mt-10">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 px-6 items-center">

                    <div>
                        <h1 className="inline-block md:text-5xl font-bold text-black ">
                            Hi, I'm
                        </h1>

                        <h1 className="text-4xl md:text-6xl font-bold  text-amber-400 mt-4">
                            <i>Swechha Shrestha</i>
                        </h1>

                        <p className="mt-5 text-gray-500 text-lg max-w-md">
                            A passionate web developer specializing in creating beautiful, functional websites and applications. Currently seeking internship opportunities to expand my skills and contribute to innovative projects.
                        </p>

                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={() => {
                                    navigate('/portfolio')
                                }}
                                className='bg-green-900 border-2 px-7 py-3 mt-7 text-white rounded-full'>
                                View Portfolio{""}
                            </button>
                            <button
                                onClick={() => {
                                    navigate('/contact')
                                }}
                                className='bg-white border-2 px-7 py-3 mt-7 text-black rounded-full'>
                                Contact Me{""}
                            </button>

                        </div>
                    </div>

                    <div className="center">
                        <div className="ms-auto w-103">
                            <img
            src="https://themewagon.github.io/proman/img/profile.png"
            alt="img"
          />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
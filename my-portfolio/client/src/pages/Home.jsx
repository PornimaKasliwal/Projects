import React from "react"
import { Link } from "react-router-dom"
import Img from "../assets/img.jpg"

const Home = () => {
    return (
        <div className="text-white  flex flex-col justify-center items-center py-10 px-4 animate-fadeIn">
            {/* image */}
            <div className="flex justify-center items-center mt-6 animate-slideUp">
                <img
                    src={Img}
                    alt="Abhijeet Ambhore"
                    className="w-64 h-64 md:w-80 md:h-80 rounded-full object-contain shadow-[0_0_25px_rgba(255,255,0,0.3)] hover:shadow-[0_0_35px_rgba(255,255,0,0.6)] transition-all duration-500 hover:scale-105 border-4 border-yellow-400"
                />
            </div>

            {/* text */}
            <div className="container mx-auto px-4 text-center my-6 animate-slideUp">
                <h2 className="text-4xl md:text-5xl font-bold mb-3">
                    Hi, I'm <span className="text-yellow-400">Pornima Kasliwal</span>
                </h2>

                <p className="text-lg md:text-xl mb-6 text-yellow-400 font-medium">
                    MERN Stack Developer
                </p>

                <div className="flex justify-center flex-wrap gap-4">
                    <Link
                        to="/contact"
                        className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-full hover:bg-yellow-300 hover:scale-105 transition duration-300"
                    >
                        Let's Connect
                    </Link>

                    <a
                        href="/Abhijeet_Ambhore_7756099153.pdf"
                        download="Abhijeet-Ambhore_7756099153.Pdf"
                        className="bg-transparent border-2 border-yellow-400 text-yellow-400 font-semibold px-6 py-3 rounded-full hover:bg-yellow-400 hover:text-black hover:scale-105 transition duration-300"
                    >
                        Download Resume
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Home

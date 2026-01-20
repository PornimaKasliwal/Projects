import React from 'react'
import { FaReact, FaNodeJs, FaGithub } from 'react-icons/fa'
import {
    SiJavascript,
    SiMongodb,
    SiExpress,
    SiTailwindcss,
    SiRedux,
    SiHtml5,
    SiRender,
    SiPostman
} from 'react-icons/si'

const skills = [
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-400 text-3xl" /> },
    { name: "React", icon: <FaReact className="text-blue-500 text-3xl" /> },
    { name: "Redux", icon: <SiRedux className="text-purple-600 text-3xl" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500 text-3xl" /> },
    { name: "HTML", icon: <SiHtml5 className="text-orange-600 text-3xl" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-600 text-3xl" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-400 text-3xl" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-700 text-3xl" /> },
    { name: "GitHub", icon: <FaGithub className="text-white text-3xl" /> },
    { name: "Render", icon: <SiRender className="text-blue-600 text-3xl" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-500 text-3xl" /> }
]

const Skills = () => {
    return (
        <div className="py-14 px-6 sm:px-12 text-white">
            <div className="max-w-6xl mx-auto text-center">
                <h3 className="text-3xl sm:text-4xl font-bold text-yellow-500 mb-12">
                    Skills
                </h3>
                <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
                    {skills.map((skill) => (
                        <div
                            className="flex items-center justify-center gap-3 bg-[#1f1f2f] sm:min-w-[180px] px-6 py-4 sm:px-8 sm:py-5 rounded-2xl text-base sm:text-lg font-medium hover:scale-110 hover:-translate-y-1 transition-transform duration-300 ease-in-out shadow-lg shadow-yellow-500/30"
                        >
                            {skill.icon}
                            <span>{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Skills

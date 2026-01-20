import React from 'react'

const Project = () => {
    const projects = [
        {
            title: 'Home-Experts (Service-Based Platform)',
            link: 'https://home-experts.onrender.com/',
            desc: 'A full-stack web app to book electricians, plumbers, etc., based on location. Includes secure login and role-based features.',
        },
        {
            title: 'e-Com (Shopping Platform)',
            link: 'https://ecom-hpeu.onrender.com/',
            desc: 'Flipkart-inspired e-commerce web application for customers, sellers, and admins. Includes full product and order management.',
        },
        {
            title: 'Solar-Website (Company Portfolio)',
            link: 'https://solar-website-r78v.onrender.com',
            desc: 'Built a full-stack MERN app with a solar energy calculator, chatbot, contact system, and admin dashboard to manage user interactions..',
        },
        {
            title: 'Todo (CRUD Application)',
            link: 'https://sample-project-svyk.onrender.com/',
            desc: 'A CRUD-based Todo application with task priority, live updates, and a clean full-stack architecture.',
        },

    ]

    return (
        <div className="py-14 px-4 sm:px-8 md:px-16 text-white">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-bold text-yellow-500 text-center mb-12">
                    Projects
                </h2>

                <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <a
                            href={project.link}
                            className="bg-[#1f1f2f] rounded-2xl p-6 h-full flex flex-col justify-between shadow-md hover:shadow-yellow-500/30 hover:-translate-y-1 transition-all duration-300 ease-in-out"
                        >
                            <h3 className="text-xl font-semibold text-indigo-400 mb-3">
                                {project.title}
                            </h3>
                            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                {project.desc}
                            </p>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Project

import React from "react";

function About() {
    return (
        <section className="py-20 bg-gray-50 mt-10">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
                <div className="w-150 mt-auto">
                    <img
                            src="https://d9hhrg4mnvzow.cloudfront.net/bootcamps.imperial.ac.uk/web-development/7f9e91c7-imperial-header_10830a307p08y00e000028.png"
                            alt="img"
                        />
                </div>

                <div>
                    <h2 className="text-5xl font-bold mb-4">About Me</h2>
                    <h3 className="text-3xl mb-4 font-bold text-amber-400">Developing Solutions With Precision</h3>
                    <p className="text-gray-600 mb-4">
                        Hello! I'm Swechha Shrestha, a
                        dedicated web developer with a passion for creating elegant
                        solutions to complex problems. I enjoy turning ideas into reality
                        through clean, efficient code. Currently, I'm expanding my skills in
                        modern web technologies and looking for internship opportunities
                        where I can contribute to meaningful projects while growing as a
                        developer.
                    </p>
                    <ul className="space-y-2 text-sm">
                        <li>✔ Web development</li>
                        <li>✔ UI Design</li>
                        <li>✔ Responsive design</li>
                    </ul>
                </div>
                {/* <div className="relative">
                    <div className="w-100">
                        <img
                            src="https://themewagon.github.io/proman/img/profile.png"
                            alt="img"
                        />
                    </div>
                </div> */}
            </div>
        </section>
    );
}

export default About;

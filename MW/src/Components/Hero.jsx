import React from "react";
import heroImg from "../assets/hero.webp"
import { FaCircleArrowRight } from "react-icons/fa6";


const Hero = () =>{
    return(
        <section id="home" className="bg-heroBg text-white flex items-center pt-28 md:h-screen">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-center p-8 overflow-y-hidden gap-12 h-full" >
                {/* left side */}
                <div className="md:w-1/2">
                <h1 className="text-3xl font-bold mb-4 md:w-3/5 leading-snug">Your Journey to Mental Clarity Begin here</h1>
                <p className="text-lg mb-12 md:pr-8">
                A holistic platform dedicated to enhancing your mental well-being.
                Discover a safe and supportive space designed to guide you on your path to mental clarity.
                From mood tracking to guided meditations and expert resources, we’re here to help you thrive.
                </p>
                <button className="bg-primary text-white py-3.5 px-8 font-medium rounded-md hover:bg-primary/90">
                    <a href="login" className="flex gap-1 items-center">
                        <span>Get Started</span>
                        <FaCircleArrowRight />
                    </a>
                    

                </button>

                </div>

                {/* right side */}
                <div className="md:w-1/2 h-full">
                <img src={heroImg} alt="hero" className="w-full object-cover"/>

                </div>
            </div>
        </section>
    
    )

}

export default Hero;
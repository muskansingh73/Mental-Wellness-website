import React, { useState } from "react";
import thumbnailImg from "../assets/video-thumbnail.webp";
import { IoPlay } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";
import { FaCircleArrowRight } from "react-icons/fa6";


const About = () => {
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);

    const handleVideoPlay = () => {
        setIsVideoPlaying(true)
    }

    const handleCloseVideo = () => {
        setIsVideoPlaying(false)
    }
    return (

        <div id="about" href="about" className="bg-[#f7f8fc] pb-16 pt-20">
            <div className="container mx-auto">
                <div className="py-12 px-4 md:w-4/5 mx-auto flex flex-col md:flex-row items-center gap-8">
                    {/* left side */}
                    <div className="md:w-1/2 w-full mb-8 md:mb-0">
                        {
                            !isVideoPlaying ? (
                                <div className="relative">
                                    <img src={thumbnailImg} alt="" className="w-full md:h-[446px] h-auto rounded-lg object-cover" />
                                    <button
                                        onClick={handleVideoPlay}
                                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary p-3 rounded-full shadow-lg cursor-pointer"><IoPlay className="size-12 text-white" /></button>
                                </div>
                            ) : (null)
                        }
                    </div>

                    {/* right side */}
                    <div className="md:w-1/2 w-full">
                        <h2 className="text-3xl font-bold mb-4  leading-snug">Seamless Audio and Video Therapy at Your Fingertips</h2>
                        <p className="text-lg mb-12 md:pr-8">
                        Experience therapy from the comfort of your home with our secure audio and video sessions. Connect with licensed therapists for personalized support, no matter where you are.
                        </p>
                        <button className="bg-primary text-white py-3.5 px-8 font-medium rounded-md hover:bg-primary/90">
                            <a href="login" className="flex gap-1 items-center">
                                <span>Explore</span>
                                <FaCircleArrowRight />
                            </a>


                        </button>

                    </div>
                </div>


                {
                    isVideoPlaying && (
                        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
                            <div className="relative w-full h-full flex items-center justify-center z-50">
                                <iframe width="560"
                                    height="315"
                                    src="https://www.youtube.com/embed/eE6Rt-bFkvw?si=oU0wLbJZeAj0ix3n"
                                    title="YouTube video player"
                                    frameborder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerpolicy="strict-origin-when-cross-origin"
                                    allowfullscreen>
                                </iframe>
                                <button
                                    onClick={handleCloseVideo}
                                    className="absolute top-4 right-4 text-white text-2xl cursor-pointer"
                                >

                                    <RxCross1 />
                                </button>
                            </div>
                        </div>
                    )
                }

            </div>

        </div>
    )
}

export default About;
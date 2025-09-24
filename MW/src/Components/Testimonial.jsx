
import React from "react";
import { BsChatQuoteFill } from "react-icons/bs";
import review1 from "../assets/review1.webp";
import review2 from "../assets/review2.webp";


const testimonial = [
    {
        name: 'Alice Bankoevr',
        location: "New York",
        review: "Great Therapist perfect website to find therapist accou",
        image: review1
    },
    {
        name: 'Sandy Brown',
        location: "US",
        review: "Great Therapist perfect website to find therapist accou",
        image: review2
    }
]
const Testimonial = () =>{
    return(
        <div id="testimonial" className="bg-[#f7f8fc] py-12">
            <div className="container mx-auto ">
            <div className="text-center mb-12 ">
                    <h2 className="text-4xl font-bold font-primary mb-3">What Our Clients Say</h2>
                    <p className="text-lg mb-12 md:w-1/2 mx-auto">Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                        Cupiditate quisquam fugiat quasi, quae placeat non labore 
                        laudantium dignissimos nulla minus provident cumque enim !</p>
                </div>
            <div className="flex flex-col md:w-4/5 mx-auto md:flex-row md:gap-12 gap-8">
                {
                    testimonial.map((testimonial, index) =>(
                        <div key={index} className="relative bg-white rounded-lg p-6 flex-1 ">
                            <div className="absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2">
                            <BsChatQuoteFill className="size-12 text-primary"/>
                            </div>
                            <div className="flex flex-col space-y-3 mb-4"> 
                                <p className="text-lg mb-2">{testimonial.review}</p>
                                <div className="flex gap-1 ">
                                    <img src={testimonial.image} alt="" className="size-16 rounded-full object-cover mr-4" />
                                    <div>
                                        <p className="font-semibold ">{testimonial.name}</p>
                                        <p className="text-gray-600">{testimonial.location}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
            </div>
        </div>

    )
}

export default Testimonial;
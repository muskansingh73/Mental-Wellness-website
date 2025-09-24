import React from "react";
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import serviceImg1 from '../assets/service1.webp'
import serviceImg2 from '../assets/service2.webp'
import serviceImg3 from '../assets/service3.webp'
import serviceImg4 from '../assets/service4.webp'


const Services = () => {
    return (
        <div id="services" className="bg-[#f7f8fc]">
            <div className="pt-28 px-4 container mx-auto">
                <div className="text-center space-y-5">
                    <h2 className="text-4xl font-bold font-primary text-heroBg">What Can We Do Together</h2>
                    <p className="md:w-1/2 mx-auto">Empower your mental well-being through seamless access to professional therapists. Together, we can book personalized therapy sessions, engage in secure audio/video consultations, and take meaningful steps toward a healthier mind.</p>
                </div>

                {/* services categories */}

                <div className="py-12 md:w-4/5 mx-auto">
                    <Tabs>
                        <TabList className="flex flex-wrap justify-between items-center md:gap-8 gap-4">
                            <Tab>Couple Counselling</Tab>
                            <Tab>Parenting Skills</Tab>
                            <Tab>Feeling Stuck</Tab>
                            <Tab>Self-Confidence</Tab>
                        </TabList>

                        <TabPanel className="flex flex-col md:flex-row gap-8 mt-8 ">
                            <div className="md:w-1/2 bg-white rounded-lg p-12 font-primary">
                                <h3 className="text-3xl font-semibold text-primary mb-4">Couple Counselling</h3>
                                <p className="mb-8">Lorem ipsum dolor sit
                                     amet consectetur adipisicing elit. Eaque, labore?</p>
                                <h4 className="text-xl font-medium text-black mb-4">Benefits</h4>
                                <ul className="list-disc list-inside space-y-3">
                                    <li>Lorem, ipsum dolor.</li>
                                    <li>Lorem, ipsum dolor.</li>
                                    <li>Lorem, ipsum dolor.</li>
                                </ul>
                            </div>
                            <div className="md:w-1/2">
                                <img src={serviceImg1} alt="serv" className="w-full h-auto rounded-2xl object-cover" />
                            </div>
                        </TabPanel>

                        
                        <TabPanel className="flex flex-col md:flex-row gap-8 mt-8 ">
                            <div className="md:w-1/2 bg-white rounded-lg p-12 font-primary">
                                <h3 className="text-3xl font-semibold text-primary mb-4">Parenting Skills</h3>
                                <p className="mb-8">Lorem ipsum dolor sit
                                     amet consectetur adipisicing elit. Eaque, labore?</p>
                                <h4 className="text-xl font-medium text-black mb-4">Benefits</h4>
                                <ul className="list-disc list-inside space-y-3">
                                    <li>Lorem, ipsum dolor.</li>
                                    <li>Lorem, ipsum dolor.</li>
                                    <li>Lorem, ipsum dolor.</li>
                                </ul>
                            </div>
                            <div className="md:w-1/2">
                                <img src={serviceImg2} alt="serv" className="w-full h-auto rounded-2xl object-cover" />
                            </div>
                        </TabPanel>

                        <TabPanel className="flex flex-col md:flex-row gap-8 mt-8 ">
                            <div className="md:w-1/2 bg-white rounded-lg p-12 font-primary">
                                <h3 className="text-3xl font-semibold text-primary mb-4">Feeling Stuck</h3>
                                <p className="mb-8">You don’t have to go through it alone.</p>
                                {/* <h4 className="text-xl font-medium text-black mb-4">Benefits</h4> */}
                                <ul className="list-disc list-inside space-y-3">
                                    <li>Struggling to manage stress, anxiety, or overwhelming emotions?</li>
                                    <li>Facing challenges in relationships or work-life balance?</li>
                                    <li>Unsure how to take the first step toward mental well-being?</li>
                                </ul>
                            </div>
                            <div className="md:w-1/2">
                                <img src={serviceImg3} alt="serv" className="w-full md:h-[446px] h-auto rounded-2xl object-cover" />
                            </div>
                        </TabPanel>


                        <TabPanel className="flex flex-col md:flex-row gap-8 mt-8 ">
                            <div className="md:w-1/2 bg-white rounded-lg p-12 font-primary">
                                <h3 className="text-3xl font-semibold text-primary mb-4">Self-Confidence</h3>
                                <p className="mb-8">Lorem ipsum dolor sit
                                     amet consectetur adipisicing elit. Eaque, labore?</p>
                                <h4 className="text-xl font-medium text-black mb-4">Benefits</h4>
                                <ul className="list-disc list-inside space-y-3">
                                    <li>Lorem, ipsum dolor.</li>
                                    <li>Lorem, ipsum dolor.</li>
                                    <li>Lorem, ipsum dolor.</li>
                                </ul>
                            </div>
                            <div className="md:w-1/2">
                                <img src={serviceImg4} alt="serv" className="w-full h-auto rounded-2xl object-cover" />
                            </div>
                        </TabPanel>

                        
                    </Tabs>
                </div>

            </div>

        </div>
    )
}

export default Services;
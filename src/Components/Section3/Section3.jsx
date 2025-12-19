import React, { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import JSON from './../../db.json';
import IMg from './../../assets/Frame 2608758.png';
import Google from './../../assets/flat-color-icons_google.png';

const Section3 = () => {

    const [showAll, setShowAll] = useState(false);

    return (
        <div className="w-full py-16">
            <div className="w-full flex items-center justify-between px-4 md:px-16">
                <div>
                    <h1 className="text-4xl font-semibold text-black">Reviews</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        What people says about Golobe facilities
                    </p>
                </div>

                <button
                    onClick={() => setShowAll(!showAll)}
                    className="border border-teal-400 text-black px-5 py-2 rounded-lg 
                    hover:bg-teal-50 transition font-medium"
                >
                    {showAll ? "Hide" : "See All"}
                </button>
            </div>

            {showAll ? (
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4 md:px-16">
                    {JSON.swiper.map((item) => (
                        <div key={item.id} className="bg-white rounded-3xl shadow-lg pb-6 hover:shadow-2xl transition">
                            
                            <h1 className="text-black font-semibold text-2xl pt-6 px-7">
                                {item.name}
                            </h1>

                            <p className="text-gray-600 mt-4 text-sm px-7">
                                {item.infa}
                            </p>

                            <div className="pt-7 px-7">
                                <img src={IMg} alt="" className="rounded-xl" />
                            </div>

                            <div className="pt-7 px-7">
                                <p className="text-black font-semibold text-lg">{item.categoriya}</p>
                                <p className="text-gray-500 text-sm">Weave Studios – Kai Tak</p>
                            </div>

                            <div className="pt-4 px-7 flex items-center gap-2">
                                <img src={Google} alt="" className="w-5" />
                                <p className="text-gray-600 text-sm">Google</p>
                            </div>

                            <img
                                className="px-7 pt-4 rounded-2xl object-cover w-full h-[180px]"
                                src={item.img}
                                alt={item.name}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="mt-14 px-4 md:px-16">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        freeMode={true}
                        loop={true}
                        navigation
                        pagination={{ clickable: true }}
                        speed={700}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            640: { slidesPerView: 1 },
                            1024: { slidesPerView: 2 },
                            1400: { slidesPerView: 3 },
                        }}
                        className="pb-16"
                    >
                        {JSON.swiper.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="bg-white rounded-3xl shadow-lg pb-6 w-100 ml-8 hover:shadow-2xl transition">

                                    <h1 className="text-black font-semibold text-2xl pt-6 px-7">
                                        {item.name}
                                    </h1>

                                    <p className="text-gray-600 mt-4 text-sm px-7 line-clamp-4">
                                        {item.infa}
                                    </p>

                                    <div className="pt-7 px-7">
                                        <img src={IMg} alt="" className="rounded-xl" />
                                    </div>

                                    <div className="pt-7 px-7">
                                        <p className="text-black font-semibold text-lg">{item.categoriya}</p>
                                        <p className="text-gray-500 text-sm">Weave Studios – Kai Tak</p>
                                    </div>

                                    <div className="pt-4 px-7 flex items-center gap-2">
                                        <img src={Google} alt="" className="w-5" />
                                        <p className="text-gray-600 text-sm">Google</p>
                                    </div>

                                    <img
                                        className="px-7 pt-4 rounded-2xl object-cover w-full h-[180px]"
                                        src={item.img}
                                        alt={item.name}
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            )}
        </div>
    )
}

export default Section3;

import React from 'react'
import FlightImg from './../../assets/Rectangle 40.png';
import HotelImg from './../../assets/Rectangle 41.png';


const Section2 = () => {
    return (
        <div>
            <div className="w-full px-4 md:px-16 py-10 flex flex-col md:flex-row items-center justify-center gap-10">
                <div className="w-full  bg-white rounded-3xl overflow-hidden   duration-300 hover:scale-110  ">
                    <div className="relative w-full h-[360px]">
                        <img
                            src={FlightImg}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50"></div>

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-5">
                            <h1 className="text-3xl font-bold mb-2">Flights</h1>
                            <p className="text-center opacity-90 text-sm">
                                Search Flights & Places Hire to our most popular destinations
                            </p>

                            <button className="mt-5 bg-teal-400 px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-teal-500 text-black font-medium">
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M2.5 19l19-7-19-7v5l14 2-14 2v5z"></path>
                                </svg>
                                Show Flights
                            </button>
                        </div>
                    </div>
                </div>

                <div className="w-full  bg-white rounded-3xl overflow-hidden duration-300 hover:scale-110 ">
                    <div className="relative w-full h-[360px]">
                        <img
                            src={HotelImg}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40"></div>

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-5">
                            <h1 className="text-3xl font-bold mb-2">Hotels</h1>
                            <p className="text-center opacity-90 text-sm">
                                Search hotels & Places Hire to our most popular destinations
                            </p>

                            <button className="mt-5 bg-teal-400 px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-teal-500 text-black font-medium">
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M2.5 19l19-7-19-7v5l14 2-14 2v5z"></path>
                                </svg>
                                Show Hotels
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Section2
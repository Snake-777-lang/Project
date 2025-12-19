import React, { useState } from 'react';
import JSON from './../../db.json';

const Section = () => {
    const [visibleCount, setVisibleCount] = useState(10);

    const loadMore = () => {
        setVisibleCount(prev => prev + 10);
    };

    const addTenCards = () => {
        setVisibleCount(prev => prev - 10);
    };

    return (
        <div className="w-full pt-[50px] px-6 md:px-20 pb-20">
            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Plan your perfect trip
                    </h1>
                    <p className="text-gray-500 mt-2 text-sm md:text-base">
                        Search Flights & Places Hire to our most popular destinations
                    </p>
                </div>

                <div className="flex gap-4 mt-4 md:mt-0">
                    <button
                        onClick={loadMore}
                        className="border border-green-300 text-green-600 px-5 py-2 rounded-lg hover:bg-green-50 transition-all"
                    >
                        See more places
                    </button>

                    <button
                        onClick={addTenCards}
                        className="border border-blue-300 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50 transition-all"
                    >
                        Minus 10 Cards
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10 ">
                {
                    JSON.fly.slice(0, visibleCount).map((place) => (
                        <div
                            key={place.id}
                            className="bg-white shadow-md rounded-2xl p-4 flex items-center gap-4 cursor-pointer 
                                   hover:shadow-lg transition-all hover:-translate-y-1"
                        >
                            <img
                                src={place.image}
                                alt={place.name}
                                className="w-20 h-20 rounded-xl object-cover"
                            />

                            <div>
                                <h3 className="text-lg font-semibold">{place.name}</h3>
                                <p className="text-sm text-gray-500">
                                    {place.plans} • {place.plans2} • {place.plans3}
                                </p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default Section;

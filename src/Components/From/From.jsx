import React from 'react'
import DB from './../../db.json';

const From = () => {
    return (
        <div className='bg-gray-100'>
            <div className="w-full px-16 py-10 grid ">
                <div className="flex gap-6">
                    {
                        DB.from.map((item, index) => (
                            <div
                                key={index}
                                className="group relative h-[360px] w-full overflow-hidden rounded-2xl shadow-xl"
                            >
                                <img
                                    src={item.bg_img}
                                    alt="{item.city}"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 from-black/80 via-black/30 to-transparent"></div>

                                <div className="absolute bottom-4 left-4 right-4 text-white">
                                    <div className='flex'>
                                        <div>
                                            <h3 className="text-lg font-semibold">{item.title}</h3>
                                            <p className="text-xs text-gray-200">{item.malumot}</p>
                                        </div>

                                        <div className='pt-5 pl-40'>
                                            <span className="text-lg font-bold text-white">{item.prise}</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between">
                                        <button className="rounded-lg bg-emerald-400 px-4 py-1.5 text-sm font-medium text-white w-full hover:bg-emerald-300 transition">
                                            Book Flight
                                        </button>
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

export default From
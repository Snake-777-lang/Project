import React from 'react'

const Flightsection = () => {
    return (
        <div>
            <div className="w-full bg-gray-100 px-16 py-12">
                <div className="mb-10 flex items-center justify-between">
                    <div className="max-w-xl">
                        <h2 className="text-3xl font-semibold text-gray-900">
                            Fall into travel
                        </h2>
                        <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                            Going somewhere to celebrate this season? Whether you're going home
                            or somewhere to roam, we’ve got the travel tools to get you to your
                            destination.
                        </p>
                    </div>

                    <button className="rounded-md border border-emerald-400 px-5 py-2 text-sm font-medium text-emerald-500 hover:bg-emerald-400 hover:text-white transition">
                        See All
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-6">
                    <div className="relative col-span-1 rounded-2xl bg-emerald-300 p-8 flex flex-col justify-between">
                        <div className="absolute right-6 top-6 rounded-lg bg-white px-4 py-2 text-sm font-semibold">
                            From <br /> $700
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold">
                                Backpacking <br /> Sri Lanka
                            </h3>

                            <p className="mt-4 text-sm leading-relaxed text-gray-700">
                                Traveling is a unique experience as it's the best way to unplug from the pushes and pulls of daily life. It helps us to forget about our problems, frustrations, and fears at home. During our journey, we experience life in different ways. We explore new places, cultures, cuisines, traditions, and ways of living.
                            </p>
                        </div>

                        <button className="mt-6 w-full rounded-lg bg-white py-3 text-sm font-medium hover:bg-gray-100 transition">
                            Book Flight
                        </button>
                    </div>

                    <div className="col-span-2 grid grid-cols-2 gap-6">
                        {[
                            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
                            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
                            "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
                            "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
                        ].map((img, i) => (
                            <div
                                key={i}
                                className="group overflow-hidden rounded-2xl"
                            >
                                <img
                                    src={img}
                                    alt=""
                                    className="h-[200px] w-full object-cover transition duration-500 ease-out group-hover:scale-110 group-hover:shadow-2xl"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Flightsection
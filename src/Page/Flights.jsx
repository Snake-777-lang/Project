import React from 'react'
import Img from './../assets/Frame 2608705.png';
import From from './../Components/From/From.jsx';
import Footer from './../Components/Footer/Footer.jsx';
import Flightsection from './../Components/Flightsection/Flightsection.jsx';

const Flights = () => {
  return (
    <>
      <div className="w-full px-16 py-10 bg-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-gray-900">
              Let's go places together
            </h2>
            <p className="mt-2 text-gray-500">
              Discover the latest offers and news and start planning your next
              trip with us.
            </p>
          </div>

          <button className="rounded-lg border border-emerald-500 px-4 py-2 text-emerald-600 hover:bg-emerald-500 hover:text-white transition">
            See All
          </button>
        </div>

        <div
          className="relative mt-10 w-full h-[420px] rounded-xl bg-center  bg-contain"
          style={{
            backgroundImage:
              `url(${Img})`
          }}
        >
          <div className="absolute left-28 top-24 flex w-52 items-center gap-3 rounded-xl bg-white p-3 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
              className="h-10 w-10 rounded-md object-cover"
            />
            <div>
              <p className="text-sm font-semibold">James Doe</p>
              <p className="text-xs text-gray-500">Booking from NYC</p>
            </div>
          </div>

          <div className="absolute bottom-20 left-56 flex w-52 items-center gap-3 rounded-xl bg-white p-3 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
              className="h-10 w-10 rounded-md object-cover"
            />
            <div>
              <p className="text-sm font-semibold">James Doe</p>
              <p className="text-xs text-gray-500">Booking from Brazil</p>
            </div>
          </div>

          <div className="absolute left-1/2 top-28 flex w-52 -translate-x-1/2 items-center gap-3 rounded-xl bg-white p-3 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b"
              className="h-10 w-10 rounded-md object-cover"
            />
            <div>
              <p className="text-sm font-semibold">James Doe</p>
              <p className="text-xs text-gray-500">Booking from Paris</p>
            </div>
          </div>


        </div>
      </div>
      <div>
        <div className="w-full bg-gray-100 px-16 py-12">
          <div className="flex items-center justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold text-gray-900">
                Fall into travel
              </h2>
              <p className="mt-2 text-gray-500 text-sm leading-relaxed">
                Going somewhere to celebrate this season? Whether you're going
                home or somewhere to roam, we’ve got the travel tools to get you
                to your destination.
              </p>
            </div>

            <button className="rounded-md border border-emerald-400 px-5 py-2 text-sm font-medium text-emerald-500 hover:bg-emerald-400 hover:text-white transition">
              See All
            </button>
          </div>
        </div>
        <From />
      </div>
      <div>
        <Flightsection />
      </div>
      <div>
        <Footer />
      </div>
    </>
  )
}

export default Flights
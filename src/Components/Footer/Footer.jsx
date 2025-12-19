import React from 'react'
import Logo from './../../assets/Frame 2608750.png';
import IMG from './../../assets/emojione-v1_open-mailbox-with-lowered-flag.png';

const Footer = () => {
    return (
        <div>
            <div className="w-full bg-[#A3D9C9] pt-10">
                <div className="max-w-5xl mx-auto mb-12 bg-[#C8E8DB] rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="flex-1">
                        <h1 className="text-[32px] font-semibold text-[#0A3D2B] leading-tight">
                            Subscribe <br /> Newsletter
                        </h1>

                        <p className="font-semibold mt-3 text-[#0A3D2B]">The Travel</p>
                        <p className="text-[#0A3D2B] text-sm max-w-sm">
                            Get inspired! Receive travel discounts, tips and behind the scenes
                            stories.
                        </p>

                        <div className="flex items-center gap-2 mt-5">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full px-4 py-3 rounded-md outline-none text-sm border"
                            />
                            <button className="px-5 py-3 bg-black text-white rounded-md text-sm">
                                Subscribe
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 h-full flex justify-center">
                        <img
                            src={IMG}
                            alt="mailbox"
                            className="w-64"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-10 ml-30 pb-10">

                    <div className="flex flex-col gap-4">
                        <img src={Logo} alt="logo" className="w-28 mb-4" />
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">Our Destinations</h3>
                        <ul className="space-y-2 text-sm text-black/80">
                            <li>Canada</li>
                            <li>Alaska</li>
                            <li>France</li>
                            <li>Iceland</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">Our Activities</h3>
                        <ul className="space-y-2 text-sm text-black/80">
                            <li>Northern Lights</li>
                            <li>Cruising & sailing</li>
                            <li>Multi-activities</li>
                            <li>Kayaking</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">Travel Blogs</h3>
                        <ul className="space-y-2 text-sm text-black/80">
                            <li>Bali Travel Guide</li>
                            <li>Sri Lanka Travel Guide</li>
                            <li>Peru Travel Guide</li>
                            <li>Bali Travel Guide</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">About Us</h3>
                        <ul className="space-y-2 text-sm text-black/80">
                            <li>Our Story</li>
                            <li>Work with us</li>
                        </ul>
                    </div>


                   
                </div>
            </div>
        </div>
    )
}

export default Footer
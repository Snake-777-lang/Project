import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { TabView, TabPanel } from "primereact/tabview";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

import Img1 from "./../../assets/Rectangle 31.png";
import Img2 from "./../../assets/Frame69.png";
import Img3 from "./../../assets/Frame67.png";

import Icon from "./../../assets/airplane.png";
import Icon2 from "./../../assets/airplane (1).png";
import Iconbed from "./../../assets/ion_bed.png";
import Iconbed2 from "./../../assets/ion_bed (1).png";
import Logo from "./../../assets/Group.png";

export default function Header() {
    const [fromTo, setFromTo] = useState("");
    const [sele, setSele] = useState("");
    const [date, setDate] = useState("");
    const [className, setClassName] = useState("");
    const [selectedMode, setSelectedMode] = useState("flights");

    const navigate = useNavigate();
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };

    const handleSearch = () => {
        console.log({ fromTo, sele, date, className });
    };

    const bgImages = [Img1, Img2, Img3];

    return (
        <div className="w-full bg-gray-100 p-4">
            <div className="w-full rounded-2xl overflow-hidden shadow-lg relative">

                <div className="w-full h-[500px] relative overflow-hidden">

                    <Swiper
                        modules={[Autoplay, EffectFade]}
                        effect="fade"
                        autoplay={{ delay: 3500, disableOnInteraction: false }}
                        loop
                        className="w-full h-full"
                    >
                        {bgImages.map((img, index) => (
                            <SwiperSlide key={index}>
                                <div
                                    className="w-full h-[600px] bg-cover bg-center"
                                    style={{ backgroundImage: `url(${img})` }}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div className="absolute inset-0 z-10 text-white">

                        <div className="flex justify-between items-center p-6">

                            <div className="flex gap-6 font-medium">
                                <Link
                                    to="/flights"
                                    className={`flex items-center gap-2 pb-1
                    ${location.pathname === "/flights"
                                            ? "border-b-3 border-green-600"
                                            : "hover:border-b-3 hover:border-green-600"
                                        }`}
                                >
                                    <img src={Icon} className="w-5 h-5" />
                                    Find Flight
                                </Link>

                                <Link
                                    to="/stays"
                                    className={`flex items-center gap-2 pb-1
                    ${location.pathname === "/stays"
                                            ? "border-b-3 border-green-600"
                                            : "hover:border-b-3 hover:border-green-600"
                                        }`}
                                >
                                    <img src={Iconbed2} className="w-5 h-5" />
                                    Find Stays
                                </Link>
                            </div>

                            <Link to="/" className="w-24">
                                <img src={Logo} />
                            </Link>

                            {!user ? (
                                <div className="flex gap-4">
                                    <Link to="/login" className="border px-4 py-2 rounded">
                                        Login
                                    </Link>
                                    <Link to="/register" className="border px-4 py-2 rounded">
                                        Sign up
                                    </Link>
                                </div>
                            ) : (
                                <div className="flex gap-4 items-center">
                                    <span>{user.email}</span>
                                    <button
                                        onClick={logout}
                                        className="bg-green-600 px-3 py-1 rounded"
                                    >
                                        Logo
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-6 mx-6 -mt-14 relative z-20">

                    <div className="flex gap-6 border-b pb-3 mb-6">
                        <button
                            onClick={() => setSelectedMode("flights")}
                            className={`flex gap-2 font-semibold pb-1
                ${selectedMode === "flights"
                                    ? "border-b-2 border-green-600"
                                    : "hover:border-b-2 hover:border-green-600"
                                }`}
                        >
                            <img src={Icon2} className="w-5 h-5" />
                            Flights
                        </button>

                        <button
                            onClick={() => setSelectedMode("stays")}
                            className={`flex gap-2 font-semibold pb-1
                ${selectedMode === "stays"
                                    ? "border-b-2 border-green-600"
                                    : "hover:border-b-2 hover:border-green-600"
                                }`}
                        >
                            <img src={Iconbed} className="w-5 h-5" />
                            Stays
                        </button>
                    </div>

                    <TabView>
                        {selectedMode === "flights" && (
                            <TabPanel>
                                <div className="grid md:grid-cols-4 gap-4">
                                    <input
                                        className="border p-3 rounded-lg"
                                        placeholder="From - To"
                                        value={fromTo}
                                        onChange={(e) => setFromTo(e.target.value)}
                                    />

                                    <select
                                        className="border p-3 rounded-lg"
                                        value={sele}
                                        onChange={(e) => setSele(e.target.value)}
                                    >
                                        <option>Return</option>
                                        <option>One Way</option>
                                    </select>

                                    <input
                                        type="date"
                                        className="border p-3 rounded-lg"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                    />

                                    <input
                                        className="border p-3 rounded-lg"
                                        placeholder="1 Passenger, Economy"
                                        value={className}
                                        onChange={(e) => setClassName(e.target.value)}
                                    />
                                </div>

                                <div className="flex justify-between mt-6">
                                    <button className="text-gray-500">+ Add Promo Code</button>
                                    <button
                                        onClick={handleSearch}
                                        className="bg-green-600 text-white px-5 py-2 rounded-lg"
                                    >
                                        Show Flights →
                                    </button>
                                </div>
                            </TabPanel>
                        )}

                        {selectedMode === "stays" && (
                            <TabPanel>
                                <p className="text-gray-500">Stays panel...</p>
                            </TabPanel>
                        )}
                    </TabView>
                </div>
            </div>
        </div>
    );
}

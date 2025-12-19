import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

import Img from "./../assets/659.jpg";
import Plane from "./../assets/a50d05dd4ca9116119320a244c438c19.jpg";
import THailand from "./../assets/photo-1506665531195-3566af2b4dfa.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Inputlarni to‘ldir!");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({ email, type: "normal" })
    );

    navigate("/");
  };

  const googleSuccess = (res) => {
    const decoded = jwtDecode(res.credential);

    const user = {
      email: decoded.email,
      name: decoded.name,
      picture: decoded.picture,
      type: "google",
    };

    localStorage.setItem("user", JSON.stringify(user));
    navigate("/");
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <div className="w-[1100px] grid grid-cols-2 gap-10 mt-[100px]">

        {/* LEFT */}
        <div className="p-10">
          <h1 className="text-3xl font-bold mb-2">Login</h1>
          <p className="text-gray-500 mb-6">
            Login to access your Golobe account
          </p>

          <input
            type="email"
            placeholder="john.doe@gmail.com"
            className="w-full border rounded px-3 py-2 mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="********"
            className="w-full border rounded px-3 py-2 mb-4"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="w-full bg-green-600 hover:bg-green-700 py-2 rounded font-semibold text-white"
          >
            Login
          </button>

          <div className="flex justify-center gap-2 mt-2">
            <p className="text-sm">Don’t have an account?</p>
            <Link
              to="/register"
              className="text-sm text-green-600 hover:text-green-700"
            >
              Sign up
            </Link>
          </div>

          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="px-3 text-gray-400 text-sm">
              Or login with
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={googleSuccess}
              onError={() => console.log("Google Login Error")}
            />
          </div>
        </div>

        <div className="">
          <Swiper pagination={{ dynamicBullets: true }} modules={[Pagination]} className="rounded-2xl overflow-hidden h-[500px]" >
            <SwiperSlide>
              <img src={Img} className="w-full h-full object-cover" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Plane} className="w-full h-full object-cover" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={THailand} className="w-full h-full object-cover" />
            </SwiperSlide>
          </Swiper>
        </div>

      </div>
    </div>
  );
};

export default Login;

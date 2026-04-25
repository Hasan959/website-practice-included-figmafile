import { useState } from "react";

import logo1 from "../src/assets/Arrow.svg";
import image1 from "../src/assets/ipad.png";
import image2 from "../src/assets/ipad2.png";
import rowLogo1 from "../src/assets/LogoRow1.png";
import rowLogo2 from "../src/assets/LogoRow2.png";
import rowLogo3 from "../src/assets/LogoRow3.png";
import rowLogo4 from "../src/assets/LogoRow4.png";
import rowLogo5 from "../src/assets/LogoRow5.png";
import rowLogo6 from "../src/assets/LogoRow6.png";

import icon1 from "../src/assets/Vector1.png";
import icon2 from "../src/assets/Vector2.png";
import icon3 from "../src/assets/Vector3.png";
import icon4 from "../src/assets/Vector4.png";
import union from "../src/assets/Union.png";

import heroimage from "../src/assets/HeroImage.png";
import heroimage1 from "../src/assets/hero image/HeroImage.png";
import images1 from "../src/assets/Image1.png";
import iphone from "../src/assets/iPhone.png";

import testimg from "../src/assets/testimonial img/image.png";

import { IoMdCheckmark } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { FiArrowUpRight } from "react-icons/fi";
import { IoMdMenu } from "react-icons/io";

import { Pagination, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="  px-4 md:px-8  xl:px-[3%] mx-auto  py-5 ">
        {/* navbar */}
        <div className="flex justify-between items-center relative ">
          {/* logo */}
          <div className=" text-2xl md:text-3xl xl:text-4xl cursor-pointer">
            Area
          </div>

          {/* mobile menu */}
          <div className="block md:hidden">
            <IoMdMenu
              className="text-3xl cursor-pointer"
              onClick={() => setOpen(!open)}
            />
          </div>
          {open && (
            <nav className="absolute top-full  left-0 w-full shadow-lg flex flex-col  py-2 md:hidden z-50 bg-white">
              {/* <a href="" onClick={() => setOpen(false)}>Benefit</a>
          <a href="" onClick={() => setOpen(false)}>Specifications</a>
          <a href="" onClick={() => setOpen(false)}>How to</a>
          <a href="" onClick={() => setOpen(false)}>Contact us</a> */}

              <div
                className="flex gap-2 flex-col "
                onClick={() => setOpen(false)}>
                <a href=""> Benefit </a>
                <a href=""> Specifications </a>
                <a href=""> How to </a>
                <a href="">Contact us</a>
              </div>
            </nav>
          )}

          {/* Desktop menu */}
          <nav className=" hidden   md:flex  md:items-center   gap-6  xl:text-xl   font-medium">
            <a href=""> Benefit </a>
            <a href=""> Specifications </a>
            <a href=""> How to </a>
            <a href=""> Contact us </a>
          </nav>

          <button className=" hidden md:items-center md:justify-center gap-0.5  py-5 px-9 rounded-full md:flex bg-[#485C11] text-white  ">
            <span> Learn more </span>
            <img src={logo1} alt="arrow icon" className="w-8 h-8" />
          </button>
        </div>

        <div className="flex  flex-col items-center justify-center relative  ">
          <h1 className="md:text-[160px] md:leading-[90%]  text-3xl  text-center md:mb-15 mb-20  ">
            Browse Everything
          </h1>
          <div className=" relative flex justify-center items-center  w-full   ">
            <div className="bg-[#8E9C78] bottom-0  h-[250px] bottom-0  w-full lg:rounded-[30px] md:rounded-[10px] sm:h-[180px] rounded sm:rounded-2xl absolute -z-10"></div>

            {/* Desktop view */}
            <img
              src={image1}
              alt="ipad img"
              className=" md:block hidden justify-items-center  "
            />
            {/* tab view */}
            {/* <img src={image2} alt="tab view" className=" hidden lg:hidden md:block "/> */}

            <img src="" alt="" />
            {/* mobile view */}
            <img src={iphone} alt="iphone img" className=" block md:hidden " />
          </div>
        </div>
      </header>

      <main className="px-4 md:px-8  xl:px-[3%]  py-[50px]  ">
        <div>
          <h1 className=" text-[15px] font-regular text-[#6F6F6F]  py-[30px]">
            {" "}
            Trusted by:{" "}
          </h1>
          <div className="grid grid-cols-2 md:flex md:flex-wrap md:items-center gap-10 md:justify-center xl:justify-around brightness-20">
            <img src={rowLogo1} alt="rowLogo1" className=" " />
            <img src={rowLogo2} alt="rowLogo2" />
            <img src={rowLogo3} alt="rowLogo3" />
            <img src={rowLogo4} alt="rowLogo4" />
            <img src={rowLogo5} alt="rowLogo5" />
            <img src={rowLogo6} alt="rowLogo6" />

            <img src={rowLogo4} alt="rowLogo4" />
            <img src={rowLogo5} alt="rowLogo5" />
            <img src={rowLogo6} alt="rowLogo6" />
          </div>
        </div>

        <div className="space-y-[50px] py-[150px] ">
          <h1 className="font-mono font-normal text-[12px] leading-[140%] ">
            Benefits
          </h1>
          <h1 className="font-crimson font-normal text-[60px] ">
            We’ve cracked the code.
          </h1>
          <h1 className="text-[#6F6F6F] text-[15px]">
            Area provides real insights without the data overload
          </h1>
        </div>

        {/* Benefits section */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:flex gap-4">
          <div className="p-5 border-t border-t-[#E9E9E9] hover:shadow-lg transition flex-1">
            <img src={icon1} alt="" />
            <div className="text-[18px] py-5">Amplify Insights</div>
            <div className="line-clamp-3 overflow-hidden">
              Unlock data-driven decisions with comprehensive analytics,
              revealing key opportunities for strategic regional growth.
            </div>
          </div>

          <div className="p-5 border-t border-t-[#E9E9E9] hover:shadow-lg transition flex-1">
            <img src={icon2} alt="" />
            <div className="text-[18px] py-5">Control Your Global Presence</div>
            <div className="line-clamp-3 overflow-hidden">
              Manage and track satellite offices, ensuring consistent
              performance and streamlined operations everywhere.
            </div>
          </div>

          <div className="p-5 border-t border-t-[#E9E9E9] hover:shadow-lg transition flex-1">
            <img src={icon3} alt="" />
            <div className="text-[18px] py-5">Remove Language Barriers</div>
            <div>
              Adapt to diverse markets with built-in localization for clear
              communication and enhanced user experience.
            </div>
          </div>

          <div className="p-5 border-t border-t-[#E9E9E9] hover:shadow-lg transition flex-1">
            <img src={icon4} alt="" />
            <div className="text-[18px] py-5">Visualize Growth</div>
            <div>
              Generate precise, visually compelling reports that illustrate your
              growth trajectories across all regions.
            </div>
          </div>
        </div>
        {/* Hero image */}
        <div className=" justify-items-center py-20 ">
          <img
            src={heroimage}
            alt="heroimage"
            className="w-full object-cover h-[700px] rounded-3xl "
          />
        </div>

        {/* Faeaturer carousel */}

        <div className=" py-[120px] flex items-center gap-10 ">
          <div className=" flex-1  ">
            <h1 className="text-[60px] py-[20px]  "> See The Big picture </h1>
            <h1 className="text-[15px] text-[#6F6F6F] py-[40px] ">
              Area turns your data into clear, vibrant visuals that show you
              exactly what's happening in each region.
            </h1>

            <div className="gap-[30px] flex  border-t border-t-[#E9E9E9] py-[20px] text-[15px] font-dm">
              <span className=" font-bold "> 01 </span>
              <span>
                Spot Trends in Seconds: No more digging through numbers.
              </span>
            </div>

            <div className="gap-[30px] flex  border-t border-t-[#E9E9E9] py-[20px] text-[15px] font-dm">
              <span className=" font-bold "> 02 </span>
              <span>
                Get Everyone on the Same Page: Share easy-to-understand reports
                with your team.
              </span>
            </div>

            <div className="gap-[30px] flex  border-t border-t-[#E9E9E9] py-[20px] text-[15px] font-dm">
              <span className=" font-bold "> 03 </span>
              <span>
                Make Presentations Pop: Interactive maps and dashboards keep
                your audience engaged.
              </span>
            </div>

            <div className="gap-[30px] flex  border-t border-t-[#E9E9E9] py-[20px] text-[15px] font-dm">
              <span className=" font-bold "> 04 </span>
              <span>
                Your Global Snapshot: Get a quick, clear overview of your entire
                operation.
              </span>
            </div>
          </div>
          <div>
            <img src={images1} alt="" className="  w-full h-full  " />
          </div>
        </div>

        <div className="space-y-6 py-5 items-center flex flex-col">
          <h3 className="text-[12px] ">Specs</h3>
          <h1 className="text-[60px] ">Why Choose Area?</h1>
          <h3 className="text-[#6F6F6F]  text-center ">
            You need a solution that keeps up. That’s why we developed Area. A
            developer-friendly approach to streamline your business.
          </h3>
          <button className=" rounded-full p-[17px] bg-[#DFECC6] ">
            Discover More
          </button>
        </div>

        {/* table section */}
        <div className="py-10">
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            // spaceBetween={20}
            breakpoints={{
              0: { slidesPerView: 1 }, // 📱 mobile
              768: { slidesPerView: 2 }, // 📱 tablet
              1280: { slidesPerView: 3 }, // 💻 desktop (3 column feel)
            }}
            className="  mySwiper pb-10 cursor-grab active:cursor-grabbing">
              
            {/* Area */}
            <SwiperSlide>
              <div className="  border border-[#E9E9E9] rounded-3xl">
                <h1 className="text-center font-dm text-2xl  p-6 ">Area</h1>

                <div className="flex gap-10 p-6 border-t  border-gray-200/70">
                  <IoMdCheckmark />
                  <h2> Ultra-fast browsing </h2>
                </div>

                <div className="flex gap-10 p-6 border-b  border-gray-200/70">
                  <IoMdCheckmark />
                  <h2> Advanced AI insights </h2>
                </div>

                <div className="flex gap-10 p-6 border-b  border-gray-200/70">
                  <IoMdCheckmark />
                  <h2> Advanced AI insights </h2>
                </div>

                <div className="flex gap-10 p-6 border-b  border-gray-200/70">
                  <IoMdCheckmark />
                  <h2> Advanced AI insights </h2>
                </div>

                <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                  <IoMdCheckmark />
                  <h2> Advanced AI insights </h2>
                </div>
                <div className="flex gap-10 p-6 ">
                  <IoMdCheckmark />
                  <h2> Advanced AI insights </h2>
                </div>
              </div>
            </SwiperSlide>

            {/* WebSurge */}
            <SwiperSlide>
              <div>
                <h1 className="text-center  p-6 border-b border-[#E9E9E9] font-rethink text-2xl ">
                  WebSurge
                </h1>
                <div className="border-r border-[#E9E9E9] ">
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <IoMdCheckmark />
                    <h2> Ultra-fast browsing </h2>
                  </div>
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <IoMdCheckmark />
                    <h2> Advanced AI insights </h2>
                  </div>
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <IoMdCheckmark />
                    <h2> Advanced AI insights </h2>
                  </div>
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <RxCross2 />
                    <h2> Advanced AI insights </h2>
                  </div>
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <IoMdCheckmark />
                    <h2> Advanced AI insights </h2>
                  </div>
                  <div className="flex gap-10 p-6 ">
                    <RxCross2 />
                    <h2> Advanced AI insights </h2>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* HyperView */}
            <SwiperSlide>
              <div>
                <h1 className="text-center  p-6 border-b border-[#E9E9E9] font-rethink text-2xl   ">
                  HyperView
                </h1>
                <div className=" ">
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <RxCross2 />
                    <h2> Ultra-fast browsing </h2>
                  </div>
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <RxCross2 />
                    <h2> Advanced AI insights </h2>
                  </div>
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <RxCross2 />
                    <h2> Advanced AI insights </h2>
                  </div>
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <RxCross2 />
                    <h2> Advanced AI insights </h2>
                  </div>
                  <div className="flex gap-10 p-6 border-b border-[#E9E9E9]">
                    <RxCross2 />
                    <h2> Advanced AI insights </h2>
                  </div>
                  <div className="flex gap-10 p-6 ">
                    <RxCross2 />
                    <h2> Advanced AI insights </h2>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        {/* Testimonial */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
          <img
            src={testimg}
            alt="testimonial image"
            className="w-full lg:w-1/2 object-cover "
          />
          <div>
            <p className=" text-[30px]  font-crimson ">
              “I was skeptical, but Area has completely transformed the way I
              manage my business. The data visualizations are so clear and
              intuitive, and the platform is so easy to use. I can't imagine
              running my company without it.”
            </p>
            <div className="py-5">
              <h1>John Smith</h1>
              <h2>Head of Data</h2>
            </div>
          </div>
        </div>

        {/* how it works section */}

        <div className="py-10 ">
          <hr className=" border-t border-[#E9E9E9] py-10 " />
          <div className="flex-col md:flex md:flex-row md:justify-between md:items-center pb-6    ">
            <h1 className="text-[60px] pb-20 ">Map Your Success</h1>
            <div>
              <button className="bg-[#DFECC6] rounded-2xl px-3 py-3  ">
                Discover More
              </button>
            </div>
          </div>
          
            <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={25}
            breakpoints={{
              0: { slidesPerView: 1 }, // 📱 mobile
              768: { slidesPerView: 3 }, // 📱 tablet
             
            }}
            className=" mySwiper cursor-grab active:cursor-grabbing">

              {/* <div className=" flex justify-between md:gap-20  "> */}
                <SwiperSlide>
                  <div>
              <span className="text-[#929292] text-6xl ">01</span>
              <hr className=" border-t border-[#E9E9E9] my-6 " />
              <h1 className="py-5">Get Started</h1>
              <h3 className="line-clamp-2 max-w-2xl ">
                With our intuitive setup, you’re up and running in minutes.With
                our. you’re up and With our intuitive setup.
              </h3>
            </div>
                </SwiperSlide>
            
             <SwiperSlide>
                     <div>
              <span className="text-[#929292] text-6xl ">02</span>
              <hr className=" border-t border-[#E9E9E9] my-6 " />
              <h1 className="py-5">Get Started</h1>
              <h3 className="line-clamp-2 max-w-2xl ">
                With our intuitive setup, you’re up and running in minutes.With
                our. you’re up and With our intuitive setup.
              </h3>
            </div>
             </SwiperSlide>
           

            <SwiperSlide>
              <div>
              <span className="text-[#929292] text-6xl ">03</span>
              <hr className=" border-t border-[#E9E9E9] my-6 " />
              <h1 className="py-5">Get Started</h1>
              <h3 className="line-clamp-2 max-w-2xl ">
                With our intuitive setup, you’re up and running in minutes.With
                our. you’re up and With our intuitive setup.
              </h3>
            </div>
            </SwiperSlide>
          {/* </div> */}
              

            </Swiper>
          
        </div>

        {/* HeroImage */}
        <div className="py-15">
          <img
            src={heroimage1}
            alt="hero image 1"
            className="w-full rounded-3xl "
          />
        </div>

        {/* centered cta */}
        <div className="pt-30 justify-items-center space-y-7 ">
          <h1 className="font-crimson text-[60px] ">Connect with us</h1>
          <h2 className="font-dm text-2xl ">
            {" "}
            Schedule a quick call to learn how Area can turn your regional data
            into a powerful advantage.{" "}
          </h2>

          <button className="bg-[#485C11] font-dm font-bold w-[300px] py-5 px-6 gap-2  rounded-full text-white flex items-center justify-center ">
            Learn More
            <FiArrowUpRight className="text-3xl  " />
          </button>
        </div>
      </main>

      {/* Footer section */}
      <div className="px-4 md:px-8  xl:px-[3%] py-[50px]">
        <div className="flex gap-5 font-medium text-xl ">
          <h1>000</h1>
          <h1>Specifications</h1>
          <h1>How-to</h1>
        </div>
        <div className="flex py-7 items-end gap-8 ">
          <div>
            <img src={union} alt="union image" />
          </div>
          <h1> &copy;.</h1>
          <h1>2026</h1>
        </div>
      </div>
    </>
  );
}

export default App;

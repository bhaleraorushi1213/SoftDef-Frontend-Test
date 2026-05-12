import Logo from "../assets/images/logo-plant.png";

const Footer = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-start  pb-16 lg:pb-[141px] gap-10 lg:gap-0">
      <div className="flex flex-col items-start w-auto lg:w-full">
        <div className="flex items-center gap-x-2 mb-6 lg:mb-[43px]">
          <img src={Logo} alt="Logo" className="size-14 sm:size-[94px] object-cover" />
          <h1 className="font-black opacity-75 text-base/loose sm:text-[45px]/loose">FloraVision</h1>
        </div>
        <div className="font-semibold text-xl lg:text-[28px]">
          "From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment."
        </div>
        <div className="mt-10 lg:mt-[119px] flex items-center w-full gap-x-6 lg:gap-x-[61px]">
          <div className="font-extrabold text-base sm:text-[28px]">FB</div>
          <div className="font-extrabold text-base sm:text-[28px]">TW</div>
          <div className="font-extrabold text-base sm:text-[28px]">LI</div>
        </div>
      </div>
      <div className="flex items-start lg:items-center justify-start lg:justify-center lg:w-full w-auto">
        <div>
          <div className="text-xl sm:text-[28px] font-extrabold mb-6 lg:mb-[46px]">Quick Links</div>
          <div className="text-base sm:text-2xl font-medium gap-y-4 lg:gap-y-[26px] flex flex-col underline">
            <a href="">Home</a>
            <a href="">Type's Of plants</a>
            <a href="">Contacts</a>
            <a href="">Privacy</a>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center items-start w-auto lg:w-full">
        <div className="text-xl sm:text-[28px] font-extrabold">For Every Update.</div>
        <div className="mt-6 lg:mt-[50px] flex relative w-full max-w-md">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border-2 bg-transparent py-3 pl-4 pr-28 sm:pr-32 text-base sm:text-2xl outline-none"
          />

          <button
            type="submit"
            className="absolute right-1.5 top-1.5 bottom-1.5 rounded-lg bg-white px-3 sm:px-5 text-sm sm:text-[22px] font-semibold text-black whitespace-nowrap"
          >
            SUBSCRIBE
          </button>
        </div>
        <div className="mt-12 lg:mt-[205px] text-base sm:text-2xl font-medium">
          FloraVision © all right reserve
        </div>

      </div>

    </div>
  )
}

export default Footer
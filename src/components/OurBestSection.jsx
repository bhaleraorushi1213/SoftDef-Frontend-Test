import AglaonemaPlant from "../assets/images/aglaonema-plant.png" //Aglaonema plant
import CheveronRight from "../assets/images/cheveron-right.png"

import { glassStyle } from "../utils/constants"

const OurBestSection = () => {

  return (
    <div className="relative mb-[260px]">
      <div className="flex flex-col items-center justify-center text-[55px] font-semibold mb-[242px]">
        Our Best o2
      </div>
      <div className="hidden lg:block" style={{ position: "absolute", top: "14px", left: "40%" }}>
        <svg width="74" height="74" viewBox="0 0 74 74" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2.5 2.5L2.5 48.5C2.5 61.2026 12.7975 71.5 25.5 71.5H71" stroke="url(#paint0_linear_11_186)" strokeWidth="5" strokeLinecap="round" />
          <defs>
            <linearGradient id="paint0_linear_11_186" x1="2" y1="0.499999" x2="71" y2="71.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#55B000" />
              <stop offset="0.500917" stopColor="white" stopOpacity="0.156606" />
              <stop offset="1" stopColor="#50790B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="hidden lg:block" style={{ position: "absolute", top: "-2px", right: "39.8%" }}>
        <svg width="74" height="74" viewBox="0 0 74 74" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M71 71.5L71 25.5C71 12.7974 60.7025 2.5 48 2.5L2.49999 2.50001" stroke="url(#paint0_linear_11_185)" strokeWidth="5" strokeLinecap="round" />
          <defs>
            <linearGradient id="paint0_linear_11_185" x1="71.5" y1="73.5" x2="2.5" y2="2.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#55B000" />
              <stop offset="0.500917" stopColor="white" stopOpacity="0.156606" />
              <stop offset="1" stopColor="#50790B" />
            </linearGradient>
          </defs>
        </svg>

      </div>

      <div style={glassStyle}
        className="flex flex-col lg:flex-row justify-between w-full items-center rounded-[50px] lg:rounded-[92px] bg-opacity-5 px-6 sm:px-10 lg:pe-[53px]  pb-8 lg:pb-0 gap-6 lg:gap-0"
      >
        <div className="w-full lg:w-auto flex justify-center">
          <img src={AglaonemaPlant}
            className="w-full max-w-[300px] sm:max-w-[420px] lg:size-[877px] object-cover lg:-mt-[132px] lg:-ms-[72px]"
          />
        </div>
        <div className="w-full lg:w-auto">
          <div className="flex flex-col gap-y-4 lg:gap-y-[42px] mb-2 opacity-75">
            <div className="text-xl sm:text-2xl lg:text-[38px] font-semibold">
              We Have Small And Best O2 Plants Collection’s
            </div>
            <div className="text-base sm:text-lg lg:text-[28px] font-semibold">
              Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.
            </div>
            <div className="text-base sm:text-lg lg:text-[28px] font-semibold">
              Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.
            </div>
          </div>

          <div className="flex justify-between items-center mt-4 lg:mt-0">
            <button className="py-2 px-8 sm:py-[15px] sm:px-[59px] text-base sm:text-[28px] rounded-xl border">
              Explore
            </button>
            <div className="flex justify-between items-center gap-x-4 lg:gap-x-[43px]">
              <button>
                <img src={CheveronRight} className="size-5 sm:size-6 rotate-180 opacity-75" />
              </button>
              <div className="text-sm sm:text-[15px] font-bold opacity-75">
                <span className="text-base sm:text-[20px]">01/</span>
                04
              </div>
              <button>
                <img src={CheveronRight} className="size-5 sm:size-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 lg:mt-[133px] flex justify-center gap-x-4">
        <div className="h-[11px] w-[31px] bg-white rounded-full "/>
        <div
          className="size-[11px] bg-white"
          style={{ borderRadius: "50%" }}
        />
        <div
          className="size-[11px] bg-white"
          style={{ borderRadius: "50%" }}
        />
      </div>
    </div>
  )
}

export default OurBestSection
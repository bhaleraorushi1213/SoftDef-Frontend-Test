import { glassStyle } from "../utils/constants";
import PlantainLilies from "../assets/images/plantain-lilies.png";
import DeskDecorationPlant2 from "../assets/images/desk-decoration-plant2.png";
import MarketLogo from "../assets/images/market-logo.png";

const TrendyPlants = () => {

  return (
    <div className="relative">
      <div className="relative text-center font-semibold text-3xl sm:text-4xl lg:text-[55px]">Our Trendy plants</div>
      <div className="hidden lg:block" style={{ position: "absolute", top: "-7px", left: "36.8%" }}>
        <svg width="64" height="66" viewBox="0 0 64 66" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.5" d="M2.5 0V43C2.5 54.0457 11.4543 63 22.5 63H64" stroke="url(#paint0_linear_11_51)" stroke-width="5" />
          <defs>
            <linearGradient id="paint0_linear_11_51" x1="63.5" y1="63" x2="-4.5" y2="-6" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FBD300" />
              <stop offset="1" stop-color="white" />
            </linearGradient>
          </defs>
        </svg>

      </div>
      <div className="hidden lg:block" style={{ position: "absolute", top: "-10px", right: "37%" }}>
        <svg width="64" height="66" viewBox="0 0 64 66" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.5" d="M61.5 65.5V22.5C61.5 11.4543 52.5457 2.50001 41.5 2.50001L1.09971e-05 2.50001" stroke="url(#paint0_linear_11_52)" stroke-width="5" />
          <defs>
            <linearGradient id="paint0_linear_11_52" x1="0.500012" y1="2.50001" x2="68.5" y2="71.5" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FBD300" />
              <stop offset="1" stop-color="white" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col lg:flex-row justify-between items-center rounded-[60px] lg:rounded-[151px] mt-28 lg:mt-[79px] lg:max-h-[526px] px-6 sm:px-10 lg:ps-[72px] lg:pe-[45px] py-8 lg:py-0 gap-6 lg:gap-0" style={glassStyle}>
        <div className="flex justify-center lg:block w-full lg:w-auto">
          <img src={PlantainLilies} alt="Desk Plant" className="w-[320px] sm:w-[320px] lg:w-[601px] lg:h-[732px] object-cover pt-0 -mt-28 lg:-mt-52 relative block" />
        </div>
        <div className="lg:ps-[169px] w-full lg:w-auto">
          <div className="font-semibold text-xl sm:text-2xl lg:text-[38px]">For Your Desks Decorations</div>
          <div className="font-semibold text-sm sm:text-base lg:text-xl pt-4 lg:pt-[34px]">I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!</div>
          <div className="font-semibold text-xl sm:text-2xl lg:text-[38px] pt-4 lg:pt-6">Rs. 599/-</div>
          <div className="pt-4 lg:pt-6 flex gap-x-4 lg:gap-x-[34px]">
            <button className="border-2 py-2 px-6 sm:py-[15px] sm:px-[58px] rounded-xl text-base sm:text-[28px] m-0">
              Explore
            </button>
            <button className="border-2 p-3 sm:p-[15px] rounded-xl text-base sm:text-[28px] m-0">
              <img src={MarketLogo} alt="Market Logo" className="size-6 sm:size-[34px]" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse lg:flex-row justify-between items-center rounded-[60px] lg:rounded-[151px] mt-28 lg:mt-[127px] lg:max-h-[526px] px-6 sm:px-10 lg:ps-[72px] lg:pe-[45px] py-8 lg:py-0 gap-6 lg:gap-0" style={glassStyle}>
        <div className="w-full lg:w-auto">
          <div className="font-semibold text-xl sm:text-2xl lg:text-[38px]">For Your Desks Decorations</div>
          <div className="font-semibold text-sm sm:text-base lg:text-xl pt-6 lg:pt-[34px]">The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming!</div>
          <div className="font-semibold text-xl sm:text-2xl lg:text-[38px] pt-4 lg:pt-6">Rs. 399/-</div>
          <div className="pt-4 lg:pt-6 flex gap-x-4 lg:gap-x-[34px]">
            <button className="border-2 py-2 px-6 sm:py-[15px] sm:px-[58px] rounded-xl text-base sm:text-[28px] m-0">
              Explore
            </button>
            <button className="border-2 p-3 sm:p-[15px] rounded-xl text-base sm:text-[28px] m-0">
              <img src={MarketLogo} alt="Market Logo" className="size-6 sm:size-[34px] object-cover" />
            </button>
          </div>
        </div>

        <div className="flex justify-center lg:block w-full lg:w-auto">
          <img src={DeskDecorationPlant2} alt="Desk Plant" className="w-[320px] sm:w-[320px] lg:size-[732px] lg:ps-[113px] object-cover pt-0 -mt-28 lg:-mt-32 relative block" />
        </div>
      </div>
    </div>
  )
}

export default TrendyPlants;
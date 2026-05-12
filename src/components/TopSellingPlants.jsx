import MarketLogo from "../assets/images/market-logo.png";
import { glassStyle, plantsInfo } from "../utils/constants.js"

const TopSellingPlants = () => {

  const renderPlantCard = () => {

    return plantsInfo.map((plant, index) => (
      <div key={index} style={glassStyle} className="h-auto lg:h-[644px] relative rounded-[50px] lg:rounded-[77px] mb-16 lg:mb-[191px] w-full sm:w-[calc(50%-12px)] lg:w-[512px] flex-shrink-0 pb-8 lg:pb-0">
        <div className="w-full h-auto mb-4">
          <img src={plant.image} className="w-full h-full px-4 lg:px-[26px] relative -mt-16 lg:-mt-[130px] object-cover" />
        </div>
        <div className="px-6 sm:ps-[40px] sm:pe-[40px] lg:ps-[66px] lg:pe-[74px] pb-6 lg:pb-8">
          <div className="text-xl sm:text-2xl lg:text-[38px] font-normal opacity-75">
            {plant.name}
          </div>
          <div className="text-sm sm:text-base lg:text-2xl opacity-75 mt-1 lg:mt-0">
            {plant.description}
          </div>
          <div className="flex justify-between items-center mt-3 lg:mt-0">
            <div className="text-xl sm:text-2xl lg:text-[38px] font-normal">
              {plant.price}
            </div>
            <button className="border rounded-xl p-2 lg:size-[55px] lg:p-[14px] border-box">
              <img src={MarketLogo} alt="Market Logo" className="size-5 lg:size-[27px] object-cover" />
            </button>
          </div>
        </div>
      </div>
    ));

  }

  return (
    <div className="pt-16 lg:pt-[176px] mb-6 lg:mb-[43px] relative">
      <div className="text-3xl sm:text-4xl lg:text-[55px] font-semibold text-center pb-10 lg:pb-[84px] ">
        Our Top Selling Plants
      </div>
      <div className="hidden lg:block" style={{ position: "absolute", top: "175px", left: "34%" }}>
        <svg width="64" height="66" viewBox="0 0 64 66" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.5" d="M2.5 0V43C2.5 54.0457 11.4543 63 22.5 63H64" stroke="url(#paint0_linear_11_55)" stroke-width="5" />
          <defs>
            <linearGradient id="paint0_linear_11_55" x1="63.5" y1="63" x2="-4.5" y2="-6" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FBD300" />
              <stop offset="1" stop-color="white" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="hidden lg:block" style={{position: "absolute", top: "165px", right: "34%"}}>
        <svg width="64" height="66" viewBox="0 0 64 66" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path opacity="0.5" d="M61.5 65.5V22.5C61.5 11.4543 52.5457 2.50001 41.5 2.50001L1.09971e-05 2.50001" stroke="url(#paint0_linear_11_56)" stroke-width="5" />
          <defs>
            <linearGradient id="paint0_linear_11_56" x1="0.500012" y1="2.50001" x2="68.5" y2="71.5" gradientUnits="userSpaceOnUse">
              <stop stop-color="#FBD300" />
              <stop offset="1" stop-color="white" />
            </linearGradient>
          </defs>
        </svg>

      </div>
      <div className="flex justify-center sm:justify-between flex-wrap gap-6 sm:gap-0 mt-16 lg:mt-[130px]" >
        {renderPlantCard()}
      </div>
    </div>
  )
}

export default TopSellingPlants
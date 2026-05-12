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
    <div className="pt-16 lg:pt-[176px] mb-6 lg:mb-[43px]">
      <div className="text-3xl sm:text-4xl lg:text-[55px] font-semibold text-center pb-10 lg:pb-[84px]">
        Our Top Selling Plants
      </div>
      <div className="flex justify-center sm:justify-between flex-wrap gap-6 sm:gap-0 mt-16 lg:mt-[130px]" >
        {renderPlantCard()}
      </div>
    </div>
  )
}

export default TopSellingPlants
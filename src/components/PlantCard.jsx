import AglaonemaPlant from "../assets/images/aglaonema-plant.png";
import ChevronRight from "../assets/images/cheveron-right.png";
import { glassStyle } from "../utils/constants";


const PlantCard = () => {

  const borderStyle = {
    ...glassStyle,
    border: `1px solid`,
    borderRadius: "77px",
  }

  return (
    <div
      style={borderStyle}
      className="relative flex flex-col items-center justify-center px-4 sm:ps-[34px] sm:pe-[19px] max-w-xs sm:max-w-sm lg:max-w-none mx-auto lg:mx-0 mt-10 lg:mt-0"
    >
      <img
        src={AglaonemaPlant}
        alt="Plant image"
        className="max-w-[280px] sm:max-w-[380px] lg:size-[459px] rounded-lg object-cover pt-0 -mt-20 sm:-mt-32 lg:-mt-44 relative block w-full"
      />
      <div className="mt-0.5 px-4 sm:ps-[47px] sm:pe-[5px] pb-8 sm:pb-[58px] w-full">
        <div className="font-normal text-base sm:text-[23px] sm:mb-[5px] mb-1 opacity-75">
          Indoor Plant
        </div>

        <div className="flex justify-between items-center font-normal text-2xl lg:text-[38px] opacity-75 p-0">
          <div>Aglaonema plant</div>
          <button className="p-0 top-0 flex items-center">
            <img src={ChevronRight} className="size-4 sm:size-5" />
          </button>
        </div>

        <button className="border-2 py-2 px-6 lg:pb-4 lg:pt-[14px] lg:px-[50px] border-white rounded-xl text-base sm:text-[28px] mt-3 lg:mt-[15px] opacity-75">
          Buy Now
        </button>
        {/* fix this */}
        <div className="flex pt-6 sm:pt-9 justify-center gap-x-[11px]">
          <div className="h-1.5 w-5 bg-white rounded-full " />
          <div
            className="h-1.5 w-1.5 bg-white ms-1.5"
            style={{ borderRadius: "50%" }}
          />
          <div
            className="h-1.5 w-1.5 bg-white"
            style={{ borderRadius: "50%" }}
          />
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
import { Play } from "lucide-react";
import HamillProfilePic from "../assets/images/hamill-profile.png";
import { glassStyle } from "../utils/constants";

const HeroSection = () => {

	const renderStartRating = (rating) => {
		const fullStars = Math.floor(rating);
		const halfStar = rating % 1 >= 0.5;
		const stars = [];

		Array.from({ length: fullStars }).forEach((_, index) => {
			stars.push(
				<div key={index}>
					<svg
						width="15"
						height="14"
						viewBox="0 0 15 14"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M7.13292 0L8.81677 5.18237H14.2658L9.85745 8.38525L11.5413 13.5676L7.13292 10.3647L2.72453 13.5676L4.40838 8.38525L-4.76837e-06 5.18237H5.44906L7.13292 0Z"
							fill="#FFF84E"
						/>
					</svg>
				</div>
			);
		});

		if (halfStar) {
			stars.push(
				<div>
					<svg
						width="8"
						height="14"
						viewBox="0 0 8 14"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M7.13292 0L7.13293 5.18237V7.5L7.13292 10.3647L2.72453 13.5676L4.40839 8.38525L0 5.18237H5.44907L7.13292 0Z"
							fill="#FFF84E"
						/>
					</svg>
				</div>,
			);
		}

		return stars;
	}

	return (
		<div className="w-full lg:w-auto">
			{/* Profile and Rating */}
			<div className="max-w-[800px] mb-12 sm:mb-16 lg:mb-44 opacity-75 ">
				<div className="font-semibold text-8xl sm:text-6xl lg:text-[118px] mb-4 pb-0 ">
					Earth’s Exhale
					<div className="m-0 p-0 font-medium text-xl sm:text-base lg:text-[23px] mt-2 lg:mt-0">
						"Earth Exhale" symbolizes the purity and vitality of the Earth's
						natural environment and its essential role in sustaining life.
					</div>
				</div>
				<div className="flex flex-wrap items-center gap-3 sm:gap-x-5">
					<button className="border-2 py-2 px-6 sm:pb-4 sm:pt-[14px] sm:px-12 rounded-xl text-base sm:text-[28px] m-0">
						Buy Now
					</button>
					<button className="border-2 p-3 sm:p-[18px] rounded-full text-[28px] ">
						<Play className="fill-white size-5 sm:size-[34px]" />
					</button>
					<div className="indie-flower-regular font-normal text-base sm:text-2xl ">
						Live Demo...
					</div>
				</div>
			</div>
			{/* Comment */}
			<div
				style={glassStyle}
				className="border border-base-100 ps-4 sm:ps-6 rounded-[45px] max-w-[409px]"
			>
				<div className="flex items-center gap-x-4 sm:gap-x-7 font-normal text-base sm:text-[23px] pt-8 sm:pt-[37px] mb-4 sm:mb-6">
					<img
						src={HamillProfilePic}
						alt="Hamill Profile image"
						className="size-12 sm:size-[64px] rounded-full object-cover flex-shrink-0"
					/>

					<div>
						<div className="font-normal text-base sm:text-[22px]">Ronnie Hamill</div>
						<div className="flex gap-[9px]">{renderStartRating(4.5)}</div>
					</div>
				</div>

				<div className="text-sm sm:text-[17px] font-normal opacity-75 w-auto pb-8 sm:pb-[49px] pe-4 sm:pe-[43px]">
					I can't express how thrilled I am with my new natural plants! They
					bring such a fresh and vibrant energy to my home.
				</div>
			</div>
		</div>
	);
};

export default HeroSection;

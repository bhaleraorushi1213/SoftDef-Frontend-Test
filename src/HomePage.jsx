import CustomerReview from "./components/CustomerReview.jsx";
import Footer from "./components/Footer.jsx";
import HeroSection from "./components/HeroSection.jsx";
import OurBestSection from "./components/OurBestSection.jsx";
import PlantCard from "./components/PlantCard.jsx";
import TopSellingPlants from "./components/TopSellingPlants.jsx";
import TrendyPlants from "./components/TrendyPlants.jsx";
import Navbar from "./components/Navbar.jsx";
import BackImg from "./assets/images/bg-img.jpg";

const HomePage = () => {
	const myStyle = {
		backgroundImage: `url(${BackImg})`,
		height: "100%",
		width: "100%",
		backgroundSize: "cover",
		backgroundRepeat: "no-repeat",
		backgroundPosition: "center",
	};

	return (
		<div>
			<div style={myStyle} className="lg:py-14 py-8 px-4 sm:px-8 lg:px-10">
				<Navbar />
				<div className="">
					<div className="flex flex-col lg:flex-row gap-10 lg:gap-0 justify-between w-full">
						<HeroSection />
						{/* <PlantCard/> */}
						<PlantCard />
					</div>

					<div className="w-full flex justify-center items-center mt-14 lg:mt-[83px]">
						<TrendyPlants />
					</div>
				</div>
			</div>
			<div className="bg-[#1B2316] lg:px-10 px-4 sm:px-8">
				<TopSellingPlants />
				<CustomerReview />
				<OurBestSection />
				<Footer />
			</div>

		</div>
	);
};

export default HomePage;

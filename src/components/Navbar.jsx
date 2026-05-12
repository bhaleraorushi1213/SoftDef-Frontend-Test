import Logo from "../assets/images/logo-plant.png";
import SearchLogo from "../assets/images/search-logo.png";
import MarketLogo from "../assets/images/market-logo.png";
import { useState } from "react";
import { glassStyle } from "../utils/constants";

const Navbar = () => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [dropdownOpen, setDropdownOpen] = useState(false);

	const renderDropdown = () => {
		return (
			<div className="relative inline-block w-max mt-0">
				<button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex justify-between items-center space-x-5 font-normal indie-flower-regular">
					<span className="selected-value">Plant Type</span>
					<span className="arrow border-x-[5px] border-x-transparent border-t-[6px] border-t-white" />
				</button>
				{dropdownOpen && (
					<ul style={glassStyle} className="select-dropdown absolute top-full left-28 lg:left-0 mt-1 rounded-lg z-50 min-w-[120px] indie-flower-regular">
						<button onClick={() => setDropdownOpen(!dropdownOpen)} className="text-start px-4 py-2 hover:bg-white/10 cursor-pointer w-full">
							<li>Plant 1</li>
						</button>
						<button onClick={() => setDropdownOpen(!dropdownOpen)} className="text-start px-4 py-2 hover:bg-white/10 cursor-pointer w-full">
							<li >Plant 2</li>
						</button>
						<button onClick={() => setDropdownOpen(!dropdownOpen)} className="text-start px-4 py-2 hover:bg-white/10 cursor-pointer w-full">
							<li>Plant 3</li>
						</button>
					</ul>
				)}

			</div>
		);
	};

	return (
		// Create a navbar with Tailwind CSS
		<header className="lg:mb-[95px] mb-16 w-full">
			{/* Desktop Navbar */}
			<div className="hidden lg:flex items-center justify-between h-full">
				<div className="flex items-center gap-x-2">
					<img src={Logo} alt="Logo" className="h-12 w-12" />
					<h1 className="font-black opacity-75 text-[28px]">FloraVision</h1>
				</div>

				<div className="flex justify-between items-center gap-4 w-max">
					<button className="font-normal indie-flower-regular">Home</button>
					{renderDropdown()}
					<button className=" font-normal indie-flower-regular">More</button>
					<button className=" font-normal indie-flower-regular">Contact</button>
				</div>

				<div className="flex justify-between items-center gap-[59px] me-10 w-max">
					<button className="btn btn-sm btn-primary">
						<img
							src={SearchLogo}
							alt="Search-logo"
							className="size-[26px] opacity-75"
						/>
					</button>
					<button className="btn btn-sm btn-primary">
						<img
							src={MarketLogo}
							alt="Market-logo"
							className="size-[26px] opacity-75"
						/>
					</button>
					<button className="flex flex-col justify-end items-end text-white ">
						<div className="w-[31px] border-4 mb-[13px] rounded-lg h-0 box-content" />
						<div className="w-[23px] border-4 rounded-lg h-0 box-content" />
					</button>
				</div>
			</div>
			{/* Mobile / Tablet Navbar */}
			<div className="lg:hidden flex items-center justify-between h-full">
				<div className="flex items-center gap-x-2">
					<img src={Logo} alt="Logo" className="h-9 w-9 sm:h-11 sm:w-11" />
					<h1 className="font-black opacity-75 text-lg sm:text-2xl">FloraVision</h1>
				</div>

				<div className="flex items-center gap-8">
					<button className="btn btn-sm btn-primary">
						<img src={SearchLogo} alt="Search" className="size-5 opacity-75" />
					</button>
					<button className="btn btn-sm btn-primary">
						<img src={MarketLogo} alt="Market" className="size-5 opacity-75" />
					</button>
					<button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="flex flex-col justify-end items-end text-white ">
						<div className="w-[31px] border-4 mb-[13px] rounded-lg h-0 box-content" />
						<div className="w-[23px] border-4 rounded-lg h-0 box-content" />
					</button>
				</div>
			</div>
			{/* Mobile Dropdown Menu */}
			{mobileMenuOpen && (
				<div style={glassStyle} className="lg:hidden mt-3 rounded-2xl border border-white/10 px-5 py-4 flex flex-col gap-3 text-white">
					<button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-left font-normal indie-flower-regular text-base py-1">Home</button>
					{renderDropdown()}
					<button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-left font-normal indie-flower-regular text-base py-1">More</button>
					<button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-left font-normal indie-flower-regular text-base py-1">Contact</button>
				</div>
			)}
		</header>
	);
};

export default Navbar;

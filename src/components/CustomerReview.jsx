import { customerReviews } from "../utils/constants"

const CustomerReview = () => {
  const reviewCardStyle = {
    boxSizing: "border-box",
    position: "relative",
    background: "rgba(255, 255, 255, 0.05)",
    boxShadow: "0px 9px 18.4px rgba(0, 0, 0, 0.25)",
    backdropFilter: "blur(12.5px)",
  }

  const renderStartRating = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const stars = [];

    Array.from({ length: fullStars }).forEach((_, index) => {
      stars.push(
        <div key={index}>
          <svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.03503 0L11.1679 6.56434H18.0701L12.4861 10.6213L14.619 17.1857L9.03503 13.1287L3.45107 17.1857L5.58396 10.6213L-2.86102e-06 6.56434H6.90215L9.03503 0Z" fill="#FFF84E" />
          </svg>
        </div>
      );
    });

    if (halfStar) {
      stars.push(
        <div key="half">
          <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.03504 0L9.03505 6.56434V9.5L9.03504 13.1287L3.45108 17.1857L5.58396 10.6213L0 6.56434H6.90215L9.03504 0Z" fill="#FFF84E" />
          </svg>
        </div>,
      );
    }

    return stars;
  }

  const renderReviewCard = () => {

    return customerReviews.map((review, index) => (
      <div key={index}
        style={reviewCardStyle}
        className="w-full sm:w-[calc(50%-12px)] lg:w-[512px] min-h-a lg:min-h-[480px] px-6 pt-10 pb-8 sm:ps-[58px] sm:pe-[51px] sm:pt-[98px] sm:pb-[66px] box-border flex-shrink-0 rounded-3xl lg:rounded-[77px]"
      >
        <div className="flex gap-x-4 sm:gap-x-[38px] items-center mb-8 lg:mb-[61px]">
          <div>
            <img
              src={review.image}
              alt={review.alt}
              className="size-14 sm:size-[88px] rounded-full object-cover"
            />
          </div>
          <div>
            <div className="text-xl sm:text-[38px] font-semibold">{review.name}</div>
            <div className="flex gap-[11.4px]">{renderStartRating(review.rating)}</div>
          </div>
        </div>
        <div className="text-sm sm:text-2xl font-normal opacity-75 box-border">
          {review.review}
        </div>
      </div>
    ));
  }

  return (
    <div className="relative">
      <div className="text-center text-3xl sm:text-4xl lg:text-[55px] font-semibold ">Customer Review</div>
      <div className="hidden lg:block" style={{ position: "absolute", top: "-2px", left: "36.5%" }} >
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
      <div className="hidden lg:block" style={{ position: "absolute", top: "-14px", right: "36.5%" }}>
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
      <div className="pt-10 lg:pt-[174px] flex flex-col sm:flex-row flex-wrap gap-8 lg:gap-0 justify-between items-center pb-16 lg:pb-[233px]">
        {renderReviewCard()}
      </div>
    </div>
  )
}

export default CustomerReview
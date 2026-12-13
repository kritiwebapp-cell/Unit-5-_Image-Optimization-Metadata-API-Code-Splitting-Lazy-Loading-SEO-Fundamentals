import Image from "next/image";
import ReviewsSection from "./reviewsection";

export const metadata = {
  title: "Running Shoes",
  description: "Buy running shoes online",
};

export default function Products() {
  let imageWidth=300;
  let imageheight=200;

  return (
    <div>
      <h1>Running Shoes</h1>

      <Image
        src="/shoes.jpg"
        alt="Running Shoes"
        width={imageWidth}
        height={imageheight}
      />

      <p>Price: ₹1999</p>

      <ReviewsSection />
    </div>
  );
}
// "use client";

// import dynamic from "next/dynamic";

// const ProductReviews = dynamic(
//   () => import("./productreviews")  //It tells Next.js to load the productreviews module through a dynamic import.
// );

// export default function ReviewsSection() {
//   return <ProductReviews/>;
// }






















"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const ProductReviews = dynamic(
  () => import("./productreviews"),
  {
    loading: () => <p>Loading reviews...</p>,
  }
);

export default function ReviewsSection() {
  const [show, setShow] = useState(false);//initially reviews are hidden

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Reviews" : "Show Reviews"}
      </button>

      {show && <ProductReviews />}
    </div>
  );
}

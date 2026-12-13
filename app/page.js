

// // image optimization

// import Image from "next/image";



// export const metadata = {
//   title: "Online Shopping Website",
//   description: "Buy shoes, clothes and accessories online",
// };




// export default function Home() {


//   const imageWidth = 300;
//   const imageheight=200;
//   return (
//     <main>
//       <h1>Online Shopping Website</h1>

//       <h2>Running Shoes</h2>

//       <Image
//         src="/shoes.jpg"
//         alt="Running Shoes"
//         width={imageWidth}
//         height={imageheight}
//       />

//       <p>Price: ₹1999</p>
//       <button>Add to Cart</button>
//     </main>
//   );
// }

// //The Image component supports automatic image resizing, format optimization, and lazy loading where appropriate.


import Link from "next/link";
export default function Home() {
  return (
    <div>
      <h1>Welcome to Online Shopping Website</h1>
      <p>Buy your favorite shoes online!</p>

       <Link href="/product">
        View Products
      </Link>
      <br/>
      <Link href='/shoppingdashboard'>Shopping Dashboard</Link>
      <br/>
<Link href="/login">LogIN</Link>

      <br/><br/>
       <Link href="/dashboard">
        Open Dashboard
      </Link>
    </div>
  );
}






























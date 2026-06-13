import { notFound } from 'next/navigation';
import productsData from '../../../data/products.json';

export default async function ProductPage({ params }) {
  const { slug } = await params;

  const product = productsData.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const { content, economics, meta } = product;

  // Mock data for contents and upsells based on reference image
  const contentsList = [
    "Aluminium Dry Mop",
    "Silicone Commode Brush",
    "Dust Cleaner Duster",
    "3 in 1 Cleaning Brush",
    "Corner Cleaning Brush",
    "Double Layer Dish Washer FREE 🎁"
  ];

  const upsellProducts = [
    { title: "M6 Premium Mop Combo (এক বছরের ওয়ারেন্টি)", original: 2150, sale: 1549 },
    { title: "Hand Gloves & Cooking Apron Combo Set", original: 799, sale: 549 },
    { title: "Mini Combo 2 in 1 Brush and Long Duster", original: 899, sale: 500 },
    { title: "Zepter Premium Knife Set Combo", original: 1800, sale: 1350 }
  ];

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 pb-12">
      <div className="w-full flex flex-col px-4 md:max-w-6xl md:mx-auto pt-6 md:pt-10">
        
        {/* Main Hero Section */}
        <div className="md:grid md:grid-cols-2 md:gap-8 md:items-start py-6 bg-white rounded-xl shadow-sm p-4 md:p-6 mb-6">
          
          {/* Left Column — High-Performance Media Container */}
          <div className="w-full">
            <div className="w-full aspect-square bg-neutral-100 rounded-lg flex flex-col items-center justify-center border border-neutral-200 relative mb-4">
              <span className="text-neutral-500 font-medium text-center px-4">
                [Product Image / Demo Video Display Panel]
              </span>
            </div>
            
            {/* Gallery Row */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-neutral-100 rounded-md border border-neutral-200 flex items-center justify-center">
                  <span className="text-xs text-neutral-400">View {i}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column — Pricing, Scarcity & Dual CTA Control Stack */}
          <div className="w-full mt-6 md:mt-0">
            <div className="flex items-center gap-1.5 mb-3">
              <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              <span className="text-sm font-medium text-emerald-600">100% Original Product</span>
            </div>
            
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-2">
              {content.title_bangla}
            </h1>
            
            <p className="text-neutral-600 text-sm leading-relaxed mb-4">
              {meta.description}
            </p>

            <div className="flex items-center gap-4 py-3 border-y border-neutral-100 my-4">
              <span className="text-4xl font-extrabold text-orange-600">{economics.sale_price}৳</span>
              <span className="text-xl text-neutral-400 line-through">{economics.original_price}৳</span>
            </div>

            <div className="inline-flex items-center bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-sm font-medium mb-6 border border-amber-200">
              🔥 33 Sold in the last 24 hours
            </div>

            {/* Interactive Order/Cart Button Suite */}
            <div className="flex flex-col">
              <button className="bg-neutral-800 text-white w-full py-3 rounded-md font-semibold mb-2 hover:bg-neutral-900 transition-colors">
                Add to Cart
              </button>
              <button className="bg-orange-500 text-white w-full py-4 rounded-md font-bold text-lg mb-2 shadow-md hover:bg-orange-600 transition-colors">
                Order Now
              </button>
              <button className="bg-blue-600 text-white w-full py-3 rounded-md font-semibold mb-2 flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                কল করে অর্ডার করুন
              </button>
              <button className="bg-emerald-700 text-white w-full py-3 rounded-md font-semibold flex items-center justify-center gap-2 hover:bg-emerald-800 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 0C5.385 0 0 5.388 0 12.038c0 2.124.553 4.195 1.603 6.01L.035 24l6.111-1.603c1.748.956 3.722 1.46 5.885 1.46 6.645 0 12.03-5.388 12.03-12.038S18.676 0 12.031 0zM12.031 21.8c-1.802 0-3.568-.484-5.114-1.4l-.367-.217-3.8.995.996-3.7-.238-.379C2.454 15.352 1.933 13.723 1.933 12.038c0-5.57 4.536-10.105 10.098-10.105 5.56 0 10.095 4.535 10.095 10.105s-4.535 10.105-10.095 10.105zm5.539-7.553c-.304-.152-1.798-.887-2.077-.988-.278-.101-.481-.152-.684.152-.202.304-.784.988-.96 1.19-.176.203-.354.228-.658.076-.304-.152-1.284-.473-2.446-1.511-.904-.808-1.514-1.808-1.691-2.112-.177-.304-.019-.468.133-.62.137-.137.304-.354.456-.532.152-.177.202-.304.304-.506.101-.202.05-.38-.026-.532-.075-.152-.683-1.644-.935-2.252-.246-.593-.496-.513-.684-.522-.176-.008-.379-.01-.582-.01-.202 0-.532.076-.81.38-.278.303-1.063 1.037-1.063 2.53 0 1.492 1.088 2.935 1.24 3.137.152.202 2.14 3.264 5.183 4.577 2.198.948 2.87.808 3.374.683.69-.174 1.798-.734 2.05-1.442.253-.708.253-1.316.177-1.442-.076-.126-.279-.202-.583-.354z"></path></svg>
                হোয়াটসঅ্যাপে অর্ডার করুন
              </button>
            </div>
          </div>
        </div>

        {/* Detailed Specifications & Feature Breakdown Section */}
        <div className="w-full bg-white rounded-xl shadow-sm p-6 md:p-8 mb-6 border border-neutral-100">
          <h2 className="text-xl md:text-2xl font-bold mb-6 text-neutral-800">
            {content.title_bangla} Price in Bangladesh
          </h2>

          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4 text-neutral-800">কেন এই Combo সেটটি সেরা?</h3>
            <ul className="space-y-3">
              {content.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <svg className="w-5 h-5 text-emerald-500 mr-3 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                  <span className="text-neutral-700 leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-8 p-5 border border-neutral-200 rounded-lg bg-neutral-50/50">
            <h3 className="text-lg font-semibold mb-4 text-neutral-800">এই সেটে যা যা থাকছে:</h3>
            <ul className="space-y-2">
              {contentsList.map((item, index) => (
                <li key={index} className="flex items-center text-neutral-700">
                  <svg className="w-4 h-4 text-blue-500 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Scarcity Special Offer Alert Banner */}
          <div className="bg-orange-50 border border-orange-100 rounded-lg p-5">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🚚</span>
              <div>
                <h4 className="font-bold text-orange-800 mb-1">Cash on Delivery Available</h4>
                <p className="text-orange-700 font-medium">
                  ৳{economics.delivery_dhaka} Delivery Inside Dhaka / ৳{economics.delivery_outside} Nationwide Cash on Delivery
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Upsell Recommendations Grid ("More Offers For You") */}
        <div className="w-full bg-white rounded-xl shadow-sm p-6 md:p-8 border border-neutral-100">
          <h2 className="text-xl font-bold mb-6 text-neutral-800">More Offers For You</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-neutral-200">
            {upsellProducts.map((upsell, index) => (
              <div key={index} className="flex flex-col bg-white border border-neutral-100 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="w-full aspect-square bg-neutral-100 border-b border-neutral-100"></div>
                <div className="p-3 flex flex-col grow">
                  <h3 className="text-sm font-semibold text-neutral-800 mb-2 line-clamp-2 min-h-10">{upsell.title}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs text-neutral-400 line-through">TK. {upsell.original}</span>
                    <span className="text-sm font-bold text-orange-600">TK. {upsell.sale}</span>
                  </div>
                  <div className="mt-auto grid grid-cols-2 gap-2">
                    <button className="bg-orange-100 text-orange-700 py-2 rounded text-xs font-semibold hover:bg-orange-200 transition-colors">
                      Add to Cart
                    </button>
                    <button className="bg-orange-500 text-white py-2 rounded text-xs font-bold hover:bg-orange-600 transition-colors">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}

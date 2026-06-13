import { notFound } from 'next/navigation';
import productsData from '../../../data/products.json';

export default async function ProductPage({ params }) {
  const { slug } = await params;

  const product = productsData.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const { content, economics } = product;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 py-12">
      <div className="w-full px-4 md:px-0 mx-auto max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="p-8 md:p-12">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
            {content.title_bangla}
          </h1>
          
          <div className="inline-block bg-slate-900 dark:bg-slate-100 text-slate-100 dark:text-slate-900 px-6 py-2 rounded-full font-bold mb-8 text-xl shadow-md">
            ৳{economics.sale_price}
          </div>

          <h2 className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 mb-8 leading-relaxed border-l-4 border-slate-900 dark:border-slate-100 pl-4">
            {content.headline_hook}
          </h2>

          <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-700 mb-10 overflow-hidden">
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              {content.video_placeholder_text}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-6 uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Features
            </h3>
            <ul className="space-y-4">
              {content.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-slate-900 dark:text-slate-100 mr-4 text-xl">•</span>
                  <span className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

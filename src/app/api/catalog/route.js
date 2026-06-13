import productsData from '../../../data/products.json';

export async function GET() {
  return Response.json(productsData, { status: 200 });
}

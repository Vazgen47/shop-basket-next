import Product from "@/components/product/Product";

export default async function Detail({ params }) {
  const { id } = await params;

  return (
    <Product id={id} />
  )
}

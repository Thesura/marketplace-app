import Image from "next/image";

export type Product = {
  id: string;
  title: string;
  price: string;
  image_url?: string | null;
  seller: string;
  location: string;
};

type ProductTileProps = {
  product: Product;
};

export default function ProductTile({ product }: ProductTileProps) {

  const handleClick = () => {
    const productUrl = `https://www.facebook.com/marketplace/item/${product.id}`;
    window.open(productUrl, "_blank");
  }

  return (
    <article
      aria-labelledby={`product-title-${product.id}`}
      className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      style={{ cursor: "pointer" }}
      onClick={handleClick}
    >
      <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-900">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm text-zinc-600 dark:text-zinc-300">
            Image unavailable
          </div>
        )}
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h2
            id={`product-title-${product.id}`}
            className="line-clamp-2 min-h-12 text-lg font-semibold leading-6 text-zinc-950 dark:text-zinc-50"
          >
            {product.title}
          </h2>
          <p className="mt-2 text-xl font-bold text-zinc-950 dark:text-zinc-50">
            {product.price}
          </p>
        </div>
        <dl className="space-y-2 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-600 dark:text-zinc-400">Seller</dt>
            <dd className="text-right font-medium text-zinc-900 dark:text-zinc-100">
              {product.seller}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-600 dark:text-zinc-400">Location</dt>
            <dd className="text-right font-medium text-zinc-900 dark:text-zinc-100">
              {product.location}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

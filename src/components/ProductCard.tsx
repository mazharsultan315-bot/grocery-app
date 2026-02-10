'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui';
import { Card, CardContent, CardFooter } from './ui/Card';
import { Badge } from './ui/Badge';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Product } from '@/lib/mockData';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image_url: product.image_url,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-all duration-300">
      {/* Image Container */}
      <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
        {product.is_featured && (
          <Badge className="absolute top-3 right-3 z-10" variant="success">
            Featured
          </Badge>
        )}
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <CardContent className="flex-1 pt-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-900 hover:text-green-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-600 line-clamp-2 mt-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={
                  i < Math.floor(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {product.rating} ({product.reviews_count})
          </span>
        </div>

        {/* Stock Status */}
        <div className="mt-3">
          {product.stock > 0 ? (
            <Badge variant="success" className="text-xs">
              In Stock ({product.stock})
            </Badge>
          ) : (
            <Badge variant="destructive" className="text-xs">
              Out of Stock
            </Badge>
          )}
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="flex items-center justify-between gap-2">
        <div className="text-2xl font-bold text-green-600">
          ${product.price.toFixed(2)}
        </div>
        <Button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`flex items-center gap-2 ${
            addedToCart ? 'bg-green-700' : ''
          }`}
          size="sm"
        >
          <ShoppingCart size={16} />
          {addedToCart ? 'Added!' : 'Add'}
        </Button>
      </CardFooter>
    </Card>
  );
}

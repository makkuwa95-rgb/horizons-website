import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/api/EcommerceApi';

const placeholderImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4K";

const ProductCard = ({ product, index = 0 }) => {
  const displayVariant = product.variants[0];
  const hasSale = displayVariant && displayVariant.sale_price_in_cents !== null;
  const displayPrice = hasSale ? displayVariant.sale_price_formatted : displayVariant.price_formatted;
  const originalPrice = hasSale ? displayVariant.price_formatted : null;

  const getCategoryFromCollections = () => {
    if (product.collections && product.collections.length > 0) {
      return product.collections[0].collection_id;
    }
    return 'Digital Product';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/product/${product.id}`}>
        <div className="group rounded-xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
          <div className="relative overflow-hidden aspect-[4/3]">
            <img
              src={product.image || placeholderImage}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {product.ribbon_text && (
              <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
                {product.ribbon_text}
              </Badge>
            )}
          </div>
          <div className="p-4 flex flex-col flex-grow">
            <Badge variant="outline" className="w-fit mb-2 text-xs">
              {getCategoryFromCollections()}
            </Badge>
            <h3 className="font-semibold text-lg mb-1 line-clamp-2 text-balance">
              {product.title}
            </h3>
            {product.subtitle && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {product.subtitle}
              </p>
            )}
            <div className="mt-auto flex items-baseline gap-2">
              {hasSale && (
                <span className="text-sm text-muted-foreground line-through">
                  {originalPrice}
                </span>
              )}
              <span className="text-xl font-bold text-primary">
                {displayPrice}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ProductCard from '@/components/ProductCard.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { getProducts } from '@/api/EcommerceApi';

const PRODUCT_IMAGE_OVERRIDES = {
  'Resume Template': 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f',
  'Business Card Design Pack': 'https://images.unsplash.com/photo-1704030459018-88ad4a4c7446',
  'Invoice Templates': 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f',
  'Digital Planner Bundle': 'https://images.unsplash.com/photo-1568150287487-fb091ea6b98a',
  'Social Media Templates': 'https://images.unsplash.com/photo-1696041752094-1be601b7053f',
  'Branding Kit': 'https://images.unsplash.com/photo-1701686794515-8e83954d609a'
};

const HomePage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await getProducts({ limit: '4' });
        
        // Override product images with the requested working URLs based on product name/title
        const updatedProducts = response.products.map(product => {
          const productName = product.name || product.title;
          if (productName && PRODUCT_IMAGE_OVERRIDES[productName]) {
            return {
              ...product,
              image: PRODUCT_IMAGE_OVERRIDES[productName]
            };
          }
          return product;
        });
        
        setFeaturedProducts(updatedProducts);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <>
      <Helmet>
        <title>Flowza Creations - Premium Digital Products for Creative Professionals</title>
        <meta name="description" content="Discover premium digital templates, resumes, cards, and branding materials designed for creative professionals. Elevate your brand with Flowza Creations." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header onCartOpen={() => setIsCartOpen(true)} />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />

        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1665065434466-8144dac4fc96"
              alt="Creative workspace with design materials"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-8 inline-block rounded-xl bg-white/95 p-3 backdrop-blur shadow-sm dark:bg-white/10 dark:p-2 border border-border/20">
                  <img
                    src="https://horizons-cdn.hostinger.com/056392b9-9fa6-45e8-bd7f-32dd7b8b5f47/0b481413824683e5143f7019d5e6df90.jpg"
                    alt="Flowza Creations Logo"
                    className="h-16 md:h-24 w-auto object-contain mix-blend-multiply dark:mix-blend-normal"
                    loading="eager"
                  />
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
                  Premium digital products for creative professionals
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
                  Professionally designed templates that help you stand out. From resumes to branding kits, we've got everything you need to elevate your creative work.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    <Link to="/shop">
                      Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/about">Learn More</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary mb-4">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
                <p className="text-muted-foreground">
                  Every template is crafted with attention to detail and professional standards
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-accent/10 text-accent mb-4">
                  <Zap className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Instant Download</h3>
                <p className="text-muted-foreground">
                  Get immediate access to your purchase and start using it right away
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary mb-4">
                  <Shield className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure Checkout</h3>
                <p className="text-muted-foreground">
                  Safe and secure payment processing for your peace of mind
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured Products</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover our most popular digital templates designed to help you succeed
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="rounded-xl bg-muted animate-pulse h-80" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}

            <div className="text-center mt-12">
              <Button asChild size="lg" variant="outline">
                <Link to="/shop">
                  View All Products <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
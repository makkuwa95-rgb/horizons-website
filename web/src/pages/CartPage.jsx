import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart as ShoppingCartIcon, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { useCart } from '@/hooks/useCart';
import { initializeCheckout } from '@/api/EcommerceApi';
import { useToast } from '@/hooks/use-toast';

const CartPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      toast({
        title: 'Your cart is empty',
        description: 'Add some products to your cart before checking out.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const items = cartItems.map(item => ({
        variant_id: item.variant.id,
        quantity: item.quantity,
      }));

      const successUrl = `${window.location.origin}/success`;
      const cancelUrl = window.location.href;

      const { url } = await initializeCheckout({ items, successUrl, cancelUrl });

      clearCart();
      window.location.href = url;
    } catch (error) {
      toast({
        title: 'Checkout Error',
        description: 'There was a problem initializing checkout. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Shopping Cart - Flowza Creations</title>
        <meta name="description" content="Review your cart and proceed to checkout for your premium digital products from Flowza Creations." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header onCartOpen={() => setIsCartOpen(true)} />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />

        <main className="flex-grow py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-balance" style={{ letterSpacing: '-0.02em' }}>
              Shopping Cart
            </h1>

            {cartItems.length === 0 ? (
              <div className="text-center py-20">
                <ShoppingCartIcon className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
                <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
                <p className="text-muted-foreground mb-8">
                  Looks like you haven't added any products yet.
                </p>
                <Button asChild size="lg">
                  <Link to="/shop">
                    Start Shopping <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {cartItems.map(item => (
                    <div key={item.variant.id} className="bg-card rounded-xl border border-border p-6 flex flex-col sm:flex-row gap-6">
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="w-full sm:w-32 h-32 object-cover rounded-lg"
                      />
                      <div className="flex-grow">
                        <h3 className="text-xl font-semibold mb-1">{item.product.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{item.variant.title}</p>
                        <p className="text-lg font-bold text-primary">
                          {item.variant.sale_price_formatted || item.variant.price_formatted}
                        </p>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4">
                        <div className="flex items-center border border-border rounded-lg">
                          <Button
                            onClick={() => updateQuantity(item.variant.id, Math.max(1, item.quantity - 1))}
                            size="sm"
                            variant="ghost"
                            className="px-3"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="px-4 font-medium">{item.quantity}</span>
                          <Button
                            onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                            size="sm"
                            variant="ghost"
                            className="px-3"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button
                          onClick={() => removeFromCart(item.variant.id)}
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive/90"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-1">
                  <div className="bg-card rounded-xl border border-border p-6 sticky top-20">
                    <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Subtotal</span>
                        <span>{getCartTotal()}</span>
                      </div>
                      <div className="border-t border-border pt-4">
                        <div className="flex justify-between text-xl font-bold">
                          <span>Total</span>
                          <span className="text-primary">{getCartTotal()}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={handleCheckout}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg"
                    >
                      Proceed to Checkout
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full mt-3"
                    >
                      <Link to="/shop">Continue Shopping</Link>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CartPage;
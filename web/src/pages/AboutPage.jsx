import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Heart, Award } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';

const AboutPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>About Us - Flowza Creations</title>
        <meta name="description" content="Learn about Flowza Creations, our mission to provide premium digital products, and why creative professionals choose us for their design needs." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header onCartOpen={() => setIsCartOpen(true)} />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />

        <main className="flex-grow">
          <section className="py-20 bg-gradient-to-b from-muted to-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl mx-auto text-center"
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance" style={{ letterSpacing: '-0.02em' }}>
                  About Flowza Creations
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  We're passionate about helping creative professionals shine with premium digital products that make a lasting impression.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Our Story</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Flowza Creations was born from a simple observation: creative professionals deserve tools that match their talent. We noticed too many talented individuals struggling with generic, uninspiring templates that didn't reflect their unique vision.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    That's why we set out to create a collection of premium digital products that combine professional design with practical functionality. Every template we offer is crafted with meticulous attention to detail, ensuring you always put your best foot forward.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="rounded-2xl overflow-hidden shadow-lg"
                >
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
                    alt="Creative team collaborating on design projects"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-card rounded-xl p-8 shadow-sm border border-border"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-4">
                    <Target className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower creative professionals with premium digital products that help them stand out, save time, and achieve their goals with confidence.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="bg-card rounded-xl p-8 shadow-sm border border-border"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 text-accent mb-4">
                    <Heart className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Our Values</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Quality over quantity, attention to detail, customer satisfaction, and continuous improvement drive everything we create and deliver.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-card rounded-xl p-8 shadow-sm border border-border"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-4">
                    <Award className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Why Choose Us</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Professional design standards, instant downloads, regular updates, and dedicated support ensure you get the best value for your investment.
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-12 text-center"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                  Join thousands of satisfied customers
                </h2>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Creative professionals worldwide trust Flowza Creations to help them make a lasting impression with premium digital products.
                </p>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
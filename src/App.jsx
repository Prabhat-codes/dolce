import { useEffect, useState } from 'react';
import Cart from './components/Cart.jsx';
import Gallery from './components/Gallery.jsx';
import Navbar from './components/Navbar.jsx';
import TodaySpecial from './components/TodaySpecial.jsx';
import { ALL_CAKES, BEST_SELLERS, HERO_PHOTO, THEMED_CAKES } from './lib/cakes.js';
import { addToCart, cartCount, readCart, setQuantity } from './lib/cart.js';

const STORAGE_KEY = 'dolce-cart';

function savedCart() {
  try {
    return readCart(window.localStorage.getItem(STORAGE_KEY), ALL_CAKES);
  } catch {
    return {};
  }
}

export default function App() {
  const [cart, setCart] = useState(savedCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // The cart still works for this visit if the browser blocks storage.
    }
  }, [cart]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 2500);
    return () => clearTimeout(timer);
  }, [notice]);

  const add = (cake) => {
    setCart((current) => addToCart(current, cake.id));
    setNotice(`${cake.name} added to your cart`);
  };

  return (
    <>
      <Navbar count={cartCount(cart)} onOpenCart={() => setCartOpen(true)} />
      <header className="hero" id="home" style={{ backgroundImage: `url("${HERO_PHOTO}")` }}>
        <div>
          <h1>Indulge in the Sweet Life</h1>
          <p>Experience our delectable cakes, made with the finest ingredients and crafted with care.</p>
          <a className="hero-button" href="#best-sellers">Order Now</a>
        </div>
      </header>

      <main>
        <Gallery id="best-sellers" title="Best Selling Cakes" cakes={BEST_SELLERS} onAdd={add} />
        <TodaySpecial onAdd={add} />
        <Gallery id="themed" title="Themed Cakes" cakes={THEMED_CAKES} onAdd={add} />

        <section className="about" id="about">
          <h2 className="section-title">About Us</h2>
          <p>
            Dolce is a sample cake shop: a ready-made website that a bakery can make its own.
            Browse the cakes, see today&apos;s special and fill a cart.
          </p>
          <p>
            The names, prices and orders here are for demonstration only. Nothing is sold and
            nothing is charged.
          </p>
        </section>
      </main>

      <footer id="contact">
        <h2>Want a site like this for your cake shop?</h2>
        <p className="footer-links">
          <a href="https://prabhat-portfolio-ruby.vercel.app">Contact the developer</a>
          <a href="https://github.com/Prabhat-codes/dolce">View the code</a>
        </p>
        <p className="small">Demo website. Photos from Unsplash.</p>
      </footer>

      <p className={notice ? 'toast show' : 'toast'} role="status">{notice}</p>
      <Cart
        open={cartOpen}
        cart={cart}
        cakes={ALL_CAKES}
        onChange={(id, quantity) => setCart((current) => setQuantity(current, id, quantity))}
        onClear={() => setCart({})}
        onClose={() => setCartOpen(false)}
      />
    </>
  );
}

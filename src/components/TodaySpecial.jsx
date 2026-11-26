import { todaysSpecial } from '../lib/cakes.js';
import { money } from '../lib/cart.js';

export default function TodaySpecial({ onAdd }) {
  const cake = todaysSpecial();

  return (
    <section className="special" id="special">
      <img src={cake.image} alt={cake.name} loading="lazy" />
      <div>
        <h2 className="section-title">Today&apos;s Special</h2>
        <h3>{cake.name}</h3>
        <p>{cake.description}</p>
        <p className="price">{money(cake.price)}</p>
        <button type="button" className="add" onClick={() => onAdd(cake)}>
          Add to Cart
        </button>
      </div>
    </section>
  );
}

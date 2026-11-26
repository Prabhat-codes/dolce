import { money } from '../lib/cart.js';

export default function Gallery({ id, title, cakes, onAdd }) {
  return (
    <section className="gallery" id={id}>
      <h2 className="section-title">{title}</h2>
      <ul className="cards">
        {cakes.map((cake) => (
          <li className="card" key={cake.id}>
            <img src={cake.image} alt={cake.name} loading="lazy" />
            <div className="card-body">
              <h3>{cake.name}</h3>
              <p>{cake.description}</p>
              <p className="price">{money(cake.price)}</p>
              <button type="button" className="add" onClick={() => onAdd(cake)}>
                Add to Cart
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PrimaryButton from "../components/PrimaryButton";
import { clearCart, decreaseQuantity, increaseQuantity, removeFromCart } from "../redux/actions";
import { selectCartCount, selectCartItems, selectCartTotal } from "../redux/selectors";
import { formatPrice } from "../utils/format";
import "./Cart.css";

function Cart() {
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <section className="cart cart--empty">
        <h1 className="cart__title">Shopping Cart</h1>
        <p className="cart__empty-text">Your cart is empty. Add some clips from the catalog.</p>
        <PrimaryButton to="/catalog" variant="filled">
          Open catalog
        </PrimaryButton>
      </section>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h1 className="cart__title">Shopping Cart</h1>

        <ul className="cart__list">
          {items.map((item) => (
            <li key={item.key} className="cart-item">
              <Link to={`/catalog/${item.id}`} className="cart-item__image-link">
                <img className="cart-item__image" src={item.image} alt={`${item.artist} - ${item.song}`} />
              </Link>

              <div className="cart-item__info">
                <Link to={`/catalog/${item.id}`} className="cart-item__song">
                  {item.song}
                </Link>
                <span className="cart-item__artist">
                  {item.artist} · {item.genre}
                </span>
                <span className="cart-item__quality">{item.quality}</span>
                <span className="cart-item__unit">{formatPrice(item.price)} each</span>
              </div>

              <div className="cart-item__counter">
                <button
                  type="button"
                  className="cart-item__counter-button"
                  aria-label={`Decrease ${item.song} ${item.quality}`}
                  disabled={item.quantity === 1}
                  onClick={() => dispatch(decreaseQuantity(item.key))}
                >
                  −
                </button>
                <span className="cart-item__quantity">{item.quantity}</span>
                <button
                  type="button"
                  className="cart-item__counter-button"
                  aria-label={`Increase ${item.song} ${item.quality}`}
                  onClick={() => dispatch(increaseQuantity(item.key))}
                >
                  +
                </button>
              </div>

              <span className="cart-item__price">{formatPrice(item.price * item.quantity)}</span>

              <button
                type="button"
                className="cart-item__remove"
                aria-label={`Remove ${item.song} ${item.quality}`}
                onClick={() => dispatch(removeFromCart(item.key))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        <div className="cart__summary">
          <PrimaryButton variant="text" onClick={() => dispatch(clearCart())}>
            Clear cart
          </PrimaryButton>
          <p className="cart__total">
            Total amount ({count} {count === 1 ? "item" : "items"}): <strong>{formatPrice(total)}</strong>
          </p>
        </div>

        <div className="cart__actions">
          <PrimaryButton to="/catalog">Back to catalog</PrimaryButton>
          <PrimaryButton to="/checkout" variant="filled">
            Continue
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export default Cart;

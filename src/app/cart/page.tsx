'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

export default function CartPage() {
  const router = useRouter();
  const {
    cartItems,
    removeBooking,
    subtotal,
    totalCount,
    currentUser,
    isAuthReady,
    setAuthMode,
    setAuthRedirectPath,
    setIsAuthSidebarOpen,
  } = useBooking();
  const containsProducts = cartItems.some((item) => item.itemType === 'product');

  const handleProceedToCheckout = () => {
    if (!isAuthReady) {
      return;
    }

    if (!currentUser) {
      setAuthRedirectPath('/checkout');
      setAuthMode('login');
      setIsAuthSidebarOpen(true);
      return;
    }

    router.push('/checkout');
  };

  return (
    <section className="ep-cart-page">
      <div className="ep-container">
        <Link href="/" className="ep-cart-back">
          <ArrowLeft size={16} />
          Continue shopping
        </Link>

        <header className="ep-cart-heading">
          <span>{containsProducts ? 'Shopping & Temple Poojas' : 'Temple Pooja Bookings'}</span>
          <h1>Shopping Cart</h1>
          <p>
            {containsProducts
              ? 'Review your selected products and temple poojas before proceeding to checkout.'
              : 'Review your selected temple poojas before proceeding to checkout.'}
          </p>
        </header>

        {cartItems.length === 0 ? (
          <div className="ep-empty-state ep-cart-empty">
            <div className="ep-empty-state-icon">
              <ShoppingBag size={28} />
            </div>
            <h2 className="ep-empty-state-title">Your cart is empty</h2>
            <p className="ep-empty-state-desc">
              Browse temple poojas and add a pooja booking to continue.
            </p>
            <Link href="/temples" className="ep-btn ep-btn-primary">
              Browse Temples
            </Link>
          </div>
        ) : (
          <div className="ep-cart-table-card">
            <div className="ep-cart-table-heading">
              <h2>Selected Poojas</h2>
              <span>{totalCount} {totalCount === 1 ? 'booking' : 'bookings'}</span>
            </div>

            <div className="ep-cart-table-wrap">
              <table className="ep-cart-table">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">{containsProducts ? 'Item / Temple' : 'Temple Name'}</th>
                    <th scope="col">{containsProducts ? 'Type / Date' : 'Pooja Date'}</th>
                    <th scope="col">Cost (₹)</th>
                    <th scope="col" aria-label="Remove item" />
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, index) => (
                    <tr key={item.entryKey}>
                      <td>{index + 1}.</td>
                      <td>
                        {item.itemType === 'product' ? (
                          <>
                            <strong>{item.title}</strong>
                            <span className="ep-cart-table-pooja">Solar Lamps</span>
                          </>
                        ) : (
                          <>
                            <strong>{item.temple}</strong>
                            <span className="ep-cart-table-pooja">{item.title}</span>
                          </>
                        )}
                        {item.qty > 1 && (
                          <span className="ep-cart-table-quantity">
                            Quantity: {item.qty}
                          </span>
                        )}
                      </td>
                      <td>{item.itemType === 'product' ? 'Product' : item.poojaDate}</td>
                      <td className="ep-cart-table-price">
                        ₹{(item.price * item.qty).toLocaleString('en-IN')}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="ep-cart-table-remove"
                          onClick={() => removeBooking(item.entryKey)}
                          aria-label={`Remove ${item.title} from cart`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="ep-cart-table-total">
              <span>Total Amount</span>
              <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
            </div>

            <div className="ep-cart-table-actions">
              <Link href="/temples" className="ep-btn ep-btn-outline">
                Browse More Temples
              </Link>
              <button
                type="button"
                className="ep-btn ep-btn-primary"
                onClick={handleProceedToCheckout}
                disabled={!isAuthReady}
              >
                Proceed to Checkout
              </button>
            </div>

            <p className="ep-cart-shipping-note">
              Shipping charges and delivery options will be provided during checkout.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Trash2, X } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

export default function BookingModals() {
  const router = useRouter();
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    activePoojaForModal,
    setActivePoojaForModal,
    addBooking,
    updateQty,
    removeBooking,
    subtotal,
    currentUser,
    isAuthSidebarOpen,
    setIsAuthSidebarOpen,
    authRedirectPath,
    setAuthRedirectPath,
    authMode,
    setAuthMode,
    registerUser,
    loginUser,
  } = useBooking();

  const [devoteeName, setDevoteeName] = useState<string>('');
  const [gothram, setGothram] = useState<string>('');
  const [nakshatram, setNakshatram] = useState<string>('Rohini');
  const [poojaDate, setPoojaDate] = useState<string>('2026-12-13');

  // Login form state
  const [loginEmail, setLoginEmail] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  // Register form state (all 14 requested fields)
  const [regEmail, setRegEmail] = useState<string>('');
  const [regPassword, setRegPassword] = useState<string>('');
  const [regRetypePassword, setRegRetypePassword] = useState<string>('');
  const [regPasswordQuestion, setRegPasswordQuestion] = useState<string>('');
  const [regPasswordAnswer, setRegPasswordAnswer] = useState<string>('');
  const [regFullname, setRegFullname] = useState<string>('');
  const [regAddress, setRegAddress] = useState<string>('');
  const [regCity, setRegCity] = useState<string>('');
  const [regZipcode, setRegZipcode] = useState<string>('');
  const [regState, setRegState] = useState<string>('');
  const [regCountry, setRegCountry] = useState<string>('India');
  const [regPhone, setRegPhone] = useState<string>('');
  const [regGender, setRegGender] = useState<string>('Male');
  const [regDateOfBirth, setRegDateOfBirth] = useState<string>('');

  const handleBookWithSankalpam = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activePoojaForModal) return;
    addBooking(activePoojaForModal, {
      devoteeName: devoteeName.trim() || 'Family Sankalpam',
      gothram: gothram.trim() || 'Kashyapa',
      nakshatram,
      poojaDate,
    });
    setActivePoojaForModal(null);
    setDevoteeName('');
    setGothram('');
    setIsCartOpen(false);
    router.push('/cart');
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    if (!currentUser) {
      setAuthRedirectPath('/checkout');
      setAuthMode('login');
      setIsAuthSidebarOpen(true);
      return;
    }
    router.push('/checkout');
  };

  const handleLoginSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = loginUser(loginEmail, loginPassword);
    if (!res.ok) {
      setAuthError(res.error || 'Login failed.');
      return;
    }
    setAuthError('');
    setLoginEmail('');
    setLoginPassword('');
    setIsAuthSidebarOpen(false);
    const redirectPath = authRedirectPath || '/my-account';
    setAuthRedirectPath(null);
    router.push(redirectPath);
  };

  const handleRegisterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (regPassword !== regRetypePassword) {
      setAuthError('Password and Retype your password do not match.');
      return;
    }
    const res = registerUser({
      email: regEmail,
      password: regPassword,
      passwordQuestion: regPasswordQuestion,
      passwordAnswer: regPasswordAnswer,
      fullName: regFullname,
      address: regAddress,
      city: regCity,
      zipcode: regZipcode,
      state: regState,
      country: regCountry,
      phone: regPhone,
      gender: regGender,
      dateOfBirth: regDateOfBirth,
    });
    if (!res.ok) {
      setAuthError(res.error || 'Registration failed.');
      return;
    }
    setAuthError('');
    setRegEmail('');
    setRegPassword('');
    setRegRetypePassword('');
    setRegPasswordQuestion('');
    setRegPasswordAnswer('');
    setRegFullname('');
    setRegAddress('');
    setRegCity('');
    setRegZipcode('');
    setRegState('');
    setRegCountry('India');
    setRegPhone('');
    setRegGender('Male');
    setRegDateOfBirth('');
    setIsAuthSidebarOpen(false);
    const redirectPath = authRedirectPath || '/my-account';
    setAuthRedirectPath(null);
    router.push(redirectPath);
  };

  return (
    <>
      {activePoojaForModal && (
        <div className="ep-overlay" role="dialog" aria-modal="true" aria-label="Book Pooja Sankalpam">
          <div className="ep-modal">
            <div className="ep-modal-header">
              <h2 className="ep-modal-title">{activePoojaForModal.title}</h2>
              <button
                type="button"
                className="ep-close-btn"
                onClick={() => setActivePoojaForModal(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form className="ep-modal-body" onSubmit={handleBookWithSankalpam}>
              <p className="ep-pooja-temple-tag">{activePoojaForModal.temple}</p>
              <p className="ep-pooja-desc">{activePoojaForModal.description}</p>

              <div>
                <h3 className="ep-label">Seva Inclusions:</h3>
                <ul className="ep-footer-links">
                  {activePoojaForModal.includes.map((inc) => (
                    <li key={inc} className="ep-temple-meta-row">
                      <CheckCircle2 size={15} className="ep-temple-meta-icon" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ep-form-grid">
                <div className="ep-form-field">
                  <label htmlFor="ep-devotee-name" className="ep-label">
                    Devotee Name (for Sankalpam)
                  </label>
                  <input
                    id="ep-devotee-name"
                    type="text"
                    className="ep-input"
                    placeholder="e.g. Karthik Subramanian"
                    value={devoteeName}
                    onChange={(e) => setDevoteeName(e.target.value)}
                    required
                  />
                </div>

                <div className="ep-form-field">
                  <label htmlFor="ep-gothram" className="ep-label">
                    Gothram
                  </label>
                  <input
                    id="ep-gothram"
                    type="text"
                    className="ep-input"
                    placeholder="e.g. Bharadwaja / Kashyapa"
                    value={gothram}
                    onChange={(e) => setGothram(e.target.value)}
                    required
                  />
                </div>

                <div className="ep-form-field">
                  <label htmlFor="ep-nakshatram" className="ep-label">
                    Janma Nakshatram
                  </label>
                  <select
                    id="ep-nakshatram"
                    className="ep-select"
                    value={nakshatram}
                    onChange={(e) => setNakshatram(e.target.value)}
                  >
                    <option value="Ashwini">Ashwini</option>
                    <option value="Bharani">Bharani</option>
                    <option value="Krittika">Krittika</option>
                    <option value="Rohini">Rohini</option>
                    <option value="Mrigashirsha">Mrigashirsha</option>
                    <option value="Punarvasu">Punarvasu</option>
                    <option value="Pushya">Pushya</option>
                    <option value="Hasta">Hasta</option>
                    <option value="Chitra">Chitra</option>
                    <option value="Swati">Swati</option>
                    <option value="Anuradha">Anuradha</option>
                    <option value="Shravana">Shravana</option>
                    <option value="Revati">Revati</option>
                  </select>
                </div>

                <div className="ep-form-field">
                  <label htmlFor="ep-pooja-date" className="ep-label">
                    Preferred Pooja Date
                  </label>
                  <input
                    id="ep-pooja-date"
                    type="date"
                    className="ep-input"
                    value={poojaDate}
                    onChange={(e) => setPoojaDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="ep-btn ep-btn-primary ep-btn-full">
                Add Sankalpam Booking • ₹{activePoojaForModal.price.toLocaleString('en-IN')}
              </button>
            </form>
          </div>
        </div>
      )}

      {isCartOpen && (
        <div className="ep-drawer-backdrop" role="dialog" aria-modal="true" aria-label="Pooja Booking Cart">
          <div className="ep-drawer">
            <div className="ep-drawer-header">
              <h2 className="ep-drawer-title">Your Pooja Bookings</h2>
              <button
                type="button"
                className="ep-close-btn"
                onClick={() => {
                  setIsCartOpen(false);
                }}
                aria-label="Close booking cart"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ep-drawer-body">
              {cartItems.length === 0 ? (
                <p className="ep-pooja-desc">
                  Your booking list is currently empty. Select a Pooja or Temple Seva to add your Sankalpam details.
                </p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.entryKey} className="ep-cart-item">
                    <div className="ep-cart-item-top">
                      <span className="ep-cart-item-title">{item.title}</span>
                      <button
                        type="button"
                        className="ep-cart-remove-btn"
                        onClick={() => removeBooking(item.entryKey)}
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    {item.itemType === 'product' ? (
                      <div className="ep-cart-item-meta">
                        <div>Category: Solar Lamps</div>
                      </div>
                    ) : (
                      <div className="ep-cart-item-meta">
                        <div>Temple: {item.temple}</div>
                        <div>
                          Devotee: {item.devoteeName} • Gothram: {item.gothram}
                        </div>
                        <div>
                          Star: {item.nakshatram} • Date: {item.poojaDate}
                        </div>
                      </div>
                    )}
                    <div className="ep-cart-item-bottom">
                      <div className="ep-qty-control">
                        <button
                          type="button"
                          className="ep-qty-btn"
                          onClick={() => updateQty(item.entryKey, -1)}
                        >
                          −
                        </button>
                        <span className="ep-qty-val">{item.qty}</span>
                        <button
                          type="button"
                          className="ep-qty-btn"
                          onClick={() => updateQty(item.entryKey, 1)}
                        >
                          +
                        </button>
                      </div>
                      <span className="ep-price-current">
                        ₹{(item.price * item.qty).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="ep-drawer-footer">
                <div className="ep-subtotal-row">
                  <span>Total Dakshina &amp; Samagri</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <button
                  type="button"
                  className="ep-btn ep-btn-primary ep-btn-full"
                  onClick={handleProceedToCheckout}
                >
                  Proceed to Checkout
                </button>
                <Link
                  href="/cart"
                  className="ep-btn ep-btn-outline ep-btn-full ep-drawer-secondary-btn"
                  onClick={() => setIsCartOpen(false)}
                >
                  View Full Shopping Cart
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {isAuthSidebarOpen && (
        <div
          className="ep-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Login or Register Sidebar"
        >
          <div className="ep-drawer">
            <div className="ep-drawer-header">
              <h2 className="ep-drawer-title">
                {authMode === 'login' ? 'Devotee Login' : 'Create My Account'}
              </h2>
              <button
                type="button"
                className="ep-close-btn"
                onClick={() => {
                  setIsAuthSidebarOpen(false);
                  setAuthError('');
                  setAuthRedirectPath(null);
                }}
                aria-label="Close account sidebar"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ep-drawer-body">
              <div className="ep-auth-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'login'}
                  className={`ep-auth-tab ${
                    authMode === 'login' ? 'ep-auth-tab-active' : ''
                  }`}
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                  }}
                >
                  Login
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'register'}
                  className={`ep-auth-tab ${
                    authMode === 'register' ? 'ep-auth-tab-active' : ''
                  }`}
                  onClick={() => {
                    setAuthMode('register');
                    setAuthError('');
                  }}
                >
                  Register
                </button>
              </div>

              {authError && <div className="ep-error-banner">{authError}</div>}

              {authMode === 'login' ? (
                <form className="ep-form-stack" onSubmit={handleLoginSubmit}>
                  <div className="ep-form-field">
                    <label htmlFor="auth-login-email" className="ep-label">
                      Your email address
                    </label>
                    <input
                      id="auth-login-email"
                      type="email"
                      className="ep-input"
                      placeholder="you@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ep-form-field">
                    <label htmlFor="auth-login-password" className="ep-label">
                      Password
                    </label>
                    <input
                      id="auth-login-password"
                      type="password"
                      className="ep-input"
                      placeholder="Enter your password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="ep-btn ep-btn-primary ep-btn-full">
                    Login to My Account
                  </button>
                </form>
              ) : (
                <form className="ep-form-stack" onSubmit={handleRegisterSubmit}>
                  <div className="ep-form-field">
                    <label htmlFor="reg-email" className="ep-label">
                      Your email address
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      className="ep-input"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ep-form-grid">
                    <div className="ep-form-field">
                      <label htmlFor="reg-password" className="ep-label">
                        Password
                      </label>
                      <input
                        id="reg-password"
                        type="password"
                        className="ep-input"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        required
                      />
                    </div>

                    <div className="ep-form-field">
                      <label htmlFor="reg-retype" className="ep-label">
                        Retype your password
                      </label>
                      <input
                        id="reg-retype"
                        type="password"
                        className="ep-input"
                        value={regRetypePassword}
                        onChange={(e) => setRegRetypePassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="ep-form-field">
                    <label htmlFor="reg-question" className="ep-label">
                      Password Question
                    </label>
                    <input
                      id="reg-question"
                      type="text"
                      className="ep-input"
                      placeholder="e.g. Favorite temple city?"
                      value={regPasswordQuestion}
                      onChange={(e) => setRegPasswordQuestion(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ep-form-field">
                    <label htmlFor="reg-answer" className="ep-label">
                      Password Answer
                    </label>
                    <input
                      id="reg-answer"
                      type="text"
                      className="ep-input"
                      value={regPasswordAnswer}
                      onChange={(e) => setRegPasswordAnswer(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ep-form-field">
                    <label htmlFor="reg-fullname" className="ep-label">
                      Fullname
                    </label>
                    <input
                      id="reg-fullname"
                      type="text"
                      className="ep-input"
                      value={regFullname}
                      onChange={(e) => setRegFullname(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ep-form-field">
                    <label htmlFor="reg-address" className="ep-label">
                      Address
                    </label>
                    <input
                      id="reg-address"
                      type="text"
                      className="ep-input"
                      value={regAddress}
                      onChange={(e) => setRegAddress(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ep-form-grid">
                    <div className="ep-form-field">
                      <label htmlFor="reg-city" className="ep-label">
                        City
                      </label>
                      <input
                        id="reg-city"
                        type="text"
                        className="ep-input"
                        value={regCity}
                        onChange={(e) => setRegCity(e.target.value)}
                        required
                      />
                    </div>

                    <div className="ep-form-field">
                      <label htmlFor="reg-zipcode" className="ep-label">
                        Zipcode
                      </label>
                      <input
                        id="reg-zipcode"
                        type="text"
                        className="ep-input"
                        value={regZipcode}
                        onChange={(e) => setRegZipcode(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="ep-form-grid">
                    <div className="ep-form-field">
                      <label htmlFor="reg-state" className="ep-label">
                        State
                      </label>
                      <input
                        id="reg-state"
                        type="text"
                        className="ep-input"
                        value={regState}
                        onChange={(e) => setRegState(e.target.value)}
                        required
                      />
                    </div>

                    <div className="ep-form-field">
                      <label htmlFor="reg-country" className="ep-label">
                        Country
                      </label>
                      <input
                        id="reg-country"
                        type="text"
                        className="ep-input"
                        value={regCountry}
                        onChange={(e) => setRegCountry(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="ep-form-grid">
                    <div className="ep-form-field">
                      <label htmlFor="reg-phone" className="ep-label">
                        Phone
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        className="ep-input"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        required
                      />
                    </div>

                    <div className="ep-form-field">
                      <label htmlFor="reg-gender" className="ep-label">
                        Gender
                      </label>
                      <select
                        id="reg-gender"
                        className="ep-select"
                        value={regGender}
                        onChange={(e) => setRegGender(e.target.value)}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="ep-form-field">
                    <label htmlFor="reg-dob" className="ep-label">
                      Dateofbirth
                    </label>
                    <input
                      id="reg-dob"
                      type="date"
                      className="ep-input"
                      value={regDateOfBirth}
                      onChange={(e) => setRegDateOfBirth(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="ep-btn ep-btn-primary ep-btn-full">
                    Register Account
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

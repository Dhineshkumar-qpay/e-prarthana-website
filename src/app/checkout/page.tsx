"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import type { SankalpamDetails } from "@/types";

interface CheckoutAddress {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  zip: string;
  state: string;
  country: string;
  phone: string;
}

interface EventCheckoutDetails {
  contactName: string;
  phone: string;
  email: string;
  address: string;
  cityPin: string;
  paymentMethod: string;
  shippingCharge: number;
  remarks: string;
}

interface PoojaMember {
  name: string;
  nakshatram: string;
  gothram: string;
}

const EVENT_CHECKOUT_DETAILS_KEY = "ep_event_checkout_details";
const NAKSHATRAMS = [
  "Don't Know",
  "Aswini",
  "Bharani",
  "Krittigai",
  "Rohini",
  "Mrigasirasam",
  "Tiruvadri",
  "Punarpusam",
  "Pusam",
  "Aailyam",
  "Magham",
  "Pooram",
  "Uttiram",
  "Hastam",
  "Chittirai",
  "Swadhi",
  "Vishakham",
  "Anusham",
  "Katteai",
  "Moolam",
  "Pooradam",
  "Uttiradam",
  "Tiruvonam",
  "Avittam",
  "Satayam",
  "Pooratadhi",
  "Uttaratadhi",
  "Revati",
];
const COUNTRIES = [
  "India",
  "United States of America",
  "Australia",
  "Canada",
  "France",
  "Germany",
  "Malaysia",
  "Nepal",
  "Singapore",
  "Sri Lanka",
  "United Arab Emirates",
  "United Kingdom",
  "Others",
];

function isEventCheckoutDetails(value: unknown): value is EventCheckoutDetails {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const details = value as Record<string, unknown>;
  return (
    typeof details.contactName === "string" &&
    typeof details.phone === "string" &&
    typeof details.email === "string" &&
    typeof details.address === "string" &&
    typeof details.cityPin === "string" &&
    typeof details.paymentMethod === "string" &&
    typeof details.shippingCharge === "number" &&
    typeof details.remarks === "string"
  );
}

function createCaptchaChallenge() {
  return {
    first: Math.floor(Math.random() * 9) + 1,
    second: Math.floor(Math.random() * 9) + 1,
  };
}

export default function CheckoutPage() {
  const {
    cartItems,
    subtotal,
    placeOrdersFromCart,
    currentUser,
    isAuthReady,
    setAuthMode,
    setAuthRedirectPath,
    setIsAuthSidebarOpen,
  } = useBooking();
  const [billing, setBilling] = useState<CheckoutAddress>({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    zip: "",
    state: "",
    country: "India",
    phone: "",
  });
  const [recipient, setRecipient] = useState<CheckoutAddress>({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    zip: "",
    state: "",
    country: "India",
    phone: "",
  });
  const [email, setEmail] = useState("");
  const [differentShippingAddress, setDifferentShippingAddress] =
    useState(false);
  const [gender, setGender] = useState("Male");
  const [giftMessage, setGiftMessage] = useState("");
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [members, setMembers] = useState<PoojaMember[]>([
    { name: "", nakshatram: "Don't Know", gothram: "" },
    { name: "", nakshatram: "Don't Know", gothram: "" },
    { name: "", nakshatram: "Don't Know", gothram: "" },
  ]);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [eventShippingCharge, setEventShippingCharge] = useState<number | null>(
    null,
  );
  const [captchaChallenge, setCaptchaChallenge] = useState({ first: 3, second: 5 });
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [formError, setFormError] = useState("");
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const courierCharge =
    subtotal === 0
      ? 0
      : eventShippingCharge ?? (subtotal >= 1500 ? 0 : 60);
  const grandTotal = subtotal + courierCharge;

  useEffect(() => {
    setCaptchaChallenge(createCaptchaChallenge());
  }, []);

  useEffect(() => {
    if (!isAuthReady) {
      return;
    }

    if (!currentUser) {
      setAuthRedirectPath("/checkout");
      setAuthMode("login");
      setIsAuthSidebarOpen(true);
      return;
    }

    setAuthRedirectPath(null);
    setBilling((current) => ({
      ...current,
      firstName: current.firstName || currentUser.fullName.split(" ")[0] || "",
      lastName:
        current.lastName ||
        currentUser.fullName.split(" ").slice(1).join(" "),
      address: current.address || currentUser.address,
      city: current.city || currentUser.city,
      zip: current.zip || currentUser.zipcode,
      state: current.state || currentUser.state,
      country: current.country || currentUser.country || "India",
      phone: current.phone || currentUser.phone,
    }));
    setEmail((current) => current || currentUser.email);
  }, [
    currentUser,
    isAuthReady,
    setAuthMode,
    setAuthRedirectPath,
    setIsAuthSidebarOpen,
  ]);

  useEffect(() => {
    try {
      const savedDetails = sessionStorage.getItem(EVENT_CHECKOUT_DETAILS_KEY);
      if (!savedDetails) {
        return;
      }

      const parsedDetails: unknown = JSON.parse(savedDetails);
      if (!isEventCheckoutDetails(parsedDetails)) {
        throw new Error("Saved event checkout details have an invalid format.");
      }

      const [cityState = "", zipCountry = ""] =
        parsedDetails.cityPin.split(" - ");
      const [city = "", state = ""] = cityState
        .split(",")
        .map((part) => part.trim());
      const [zip = "", country = "India"] = zipCountry
        .split(",")
        .map((part) => part.trim());
      const [firstName = "", ...lastName] = parsedDetails.contactName.split(" ");

      setBilling((current) => ({
        ...current,
        firstName,
        lastName: lastName.join(" "),
        address: parsedDetails.address,
        city,
        zip,
        state,
        country: COUNTRIES.includes(country) ? country : "India",
        phone: parsedDetails.phone,
      }));
      setEmail(parsedDetails.email);
      setPaymentMethod(parsedDetails.paymentMethod);
      setEventShippingCharge(parsedDetails.shippingCharge);
      setGiftMessage(parsedDetails.remarks);
      sessionStorage.removeItem(EVENT_CHECKOUT_DETAILS_KEY);
    } catch (error) {
      console.error("Could not restore event checkout details.", error);
    }
  }, []);

  const updateBillingField = (field: keyof CheckoutAddress, value: string) => {
    setBilling((current) => ({ ...current, [field]: value }));
  };

  const updateRecipientField = (
    field: keyof CheckoutAddress,
    value: string,
  ) => {
    setRecipient((current) => ({ ...current, [field]: value }));
  };

  const updateMember = (
    index: number,
    field: keyof PoojaMember,
    value: string,
  ) => {
    setMembers((current) =>
      current.map((member, memberIndex) =>
        memberIndex === index ? { ...member, [field]: value } : member,
      ),
    );
  };

  const handleCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (Number(captchaAnswer) !== captchaChallenge.first + captchaChallenge.second) {
      setFormError("CAPTCHA answer is incorrect. Please try again.");
      setCaptchaAnswer("");
      setCaptchaChallenge(createCaptchaChallenge());
      return;
    }

    const sankalpamMembers: SankalpamDetails[] = members.map((member) => ({
      devoteeName: member.name.trim(),
      nakshatram: member.nakshatram,
      gothram: member.gothram.trim(),
    }));
    const toOrderAddress = (address: CheckoutAddress) => ({
      name: `${address.firstName} ${address.lastName}`.trim(),
      address: address.address,
      city: address.city,
      postalCode: address.zip,
      state: address.state,
      country: address.country,
    });
    setBookingRef(
      placeOrdersFromCart(undefined, sankalpamMembers, {
        email: email.trim(),
        billingInformation: toOrderAddress(billing),
        shippingInformation: toOrderAddress(
          differentShippingAddress ? recipient : billing
        ),
        shippingCost: courierCharge,
      })
    );
  };

  const refreshCaptcha = () => {
    setCaptchaChallenge(createCaptchaChallenge());
    setCaptchaAnswer("");
    setFormError("");
  };

  if (!isAuthReady || !currentUser) {
    return (
      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-empty-state">
            <h1 className="ep-empty-state-title">Sign in to continue</h1>
            <p className="ep-empty-state-desc">
              Your checkout form will open after you sign in.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0 && !bookingRef) {
    return (
      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-empty-state">
            <ShoppingBag size={30} />
            <h1 className="ep-empty-state-title">Your cart is empty</h1>
            <p className="ep-empty-state-desc">
              Add a temple pooja before continuing to checkout.
            </p>
            <Link href="/temples" className="ep-btn ep-btn-primary">
              Browse Temples
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="ep-checkout-page">
      <div className="ep-container">
        <Link href="/cart" className="ep-checkout-back">
          <ArrowLeft size={16} />
          Back to Shopping Cart
        </Link>

        {bookingRef && (
          <div className="ep-success-banner">
            <CheckCircle2 size={18} />
            Booking Confirmed (Reference: {bookingRef})
          </div>
        )}

        {!bookingRef && (
          <>
            <header className="ep-checkout-heading">
              <span>Secure Checkout</span>
              <h1>Sender &amp; Recipient Information</h1>
              <p>
                Confirm delivery details and devotee details before placing
                your temple pooja booking.
              </p>
            </header>

            <form className="ep-checkout-layout" onSubmit={handleCheckout}>
              <div className="ep-checkout-main">
                <div className="ep-checkout-address-grid">
                  <section className="ep-checkout-address-card">
                    <h2>Sender Information</h2>
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="checkout-email">
                        Your email address *
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        className="ep-input"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="ep-form-grid">
                      <div className="ep-form-field">
                        <label className="ep-label" htmlFor="checkout-first-name">
                          First name *
                        </label>
                        <input
                          id="checkout-first-name"
                          className="ep-input"
                          autoComplete="given-name"
                          value={billing.firstName}
                          onChange={(e) => updateBillingField("firstName", e.target.value)}
                          required
                        />
                      </div>
                      <div className="ep-form-field">
                        <label className="ep-label" htmlFor="checkout-last-name">
                          Last name
                        </label>
                        <input
                          id="checkout-last-name"
                          className="ep-input"
                          autoComplete="family-name"
                          value={billing.lastName}
                          onChange={(e) => updateBillingField("lastName", e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="checkout-billing-address">
                        Address *
                      </label>
                      <input
                        id="checkout-billing-address"
                        className="ep-input"
                        autoComplete="street-address"
                        value={billing.address}
                        onChange={(e) => updateBillingField("address", e.target.value)}
                        required
                      />
                    </div>
                    <div className="ep-form-grid ep-checkout-location-grid">
                      <div className="ep-form-field">
                        <label className="ep-label" htmlFor="checkout-city">City *</label>
                        <input
                          id="checkout-city"
                          className="ep-input"
                          autoComplete="address-level2"
                          value={billing.city}
                          onChange={(e) => updateBillingField("city", e.target.value)}
                          required
                        />
                      </div>
                      <div className="ep-form-field">
                        <label className="ep-label" htmlFor="checkout-zip">Zip Code *</label>
                        <input
                          id="checkout-zip"
                          className="ep-input"
                          autoComplete="postal-code"
                          value={billing.zip}
                          onChange={(e) => updateBillingField("zip", e.target.value)}
                          required
                        />
                      </div>
                      <div className="ep-form-field">
                        <label className="ep-label" htmlFor="checkout-state">State *</label>
                        <input
                          id="checkout-state"
                          className="ep-input"
                          autoComplete="address-level1"
                          value={billing.state}
                          onChange={(e) => updateBillingField("state", e.target.value)}
                          required
                        />
                      </div>
                      <div className="ep-form-field">
                        <label className="ep-label" htmlFor="checkout-country">Country *</label>
                        <select
                          id="checkout-country"
                          className="ep-select"
                          autoComplete="country-name"
                          value={billing.country}
                          onChange={(e) => updateBillingField("country", e.target.value)}
                          required
                        >
                          {COUNTRIES.map((country) => (
                            <option key={country} value={country}>{country}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="checkout-phone">
                        Phone *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        className="ep-input"
                        autoComplete="tel"
                        value={billing.phone}
                        onChange={(e) => updateBillingField("phone", e.target.value)}
                        required
                      />
                    </div>
                    <div className="ep-checkout-gender">
                      <span>Gender</span>
                      {["Male", "Female"].map((option) => (
                        <label key={option}>
                          <input
                            type="radio"
                            name="checkout-gender"
                            value={option}
                            checked={gender === option}
                            onChange={(e) => setGender(e.target.value)}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </section>

                  <section className="ep-checkout-address-card">
                    <h2>Recipient Information</h2>
                    <label className="ep-checkout-different-address">
                      <input
                        type="checkbox"
                        checked={differentShippingAddress}
                        onChange={(e) => setDifferentShippingAddress(e.target.checked)}
                      />
                      Check this box for a different shipping address
                    </label>
                    <fieldset
                      className="ep-checkout-recipient-fields"
                      disabled={!differentShippingAddress}
                    >
                      <div className="ep-form-grid">
                        <div className="ep-form-field">
                          <label className="ep-label" htmlFor="recipient-first-name">
                            First name *
                          </label>
                          <input
                            id="recipient-first-name"
                            className="ep-input"
                            autoComplete="shipping given-name"
                            value={differentShippingAddress ? recipient.firstName : billing.firstName}
                            onChange={(e) => updateRecipientField("firstName", e.target.value)}
                            required={differentShippingAddress}
                          />
                        </div>
                        <div className="ep-form-field">
                          <label className="ep-label" htmlFor="recipient-last-name">
                            Last name
                          </label>
                          <input
                            id="recipient-last-name"
                            className="ep-input"
                            autoComplete="shipping family-name"
                            value={differentShippingAddress ? recipient.lastName : billing.lastName}
                            onChange={(e) => updateRecipientField("lastName", e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="ep-form-field">
                        <label className="ep-label" htmlFor="recipient-address">
                          Address *
                        </label>
                        <input
                          id="recipient-address"
                          className="ep-input"
                          autoComplete="shipping street-address"
                          value={differentShippingAddress ? recipient.address : billing.address}
                          onChange={(e) => updateRecipientField("address", e.target.value)}
                          required={differentShippingAddress}
                        />
                      </div>
                      <div className="ep-form-grid ep-checkout-location-grid">
                        <div className="ep-form-field">
                          <label className="ep-label" htmlFor="recipient-city">City *</label>
                          <input
                            id="recipient-city"
                            className="ep-input"
                            autoComplete="shipping address-level2"
                            value={differentShippingAddress ? recipient.city : billing.city}
                            onChange={(e) => updateRecipientField("city", e.target.value)}
                            required={differentShippingAddress}
                          />
                        </div>
                        <div className="ep-form-field">
                          <label className="ep-label" htmlFor="recipient-zip">Zip Code *</label>
                          <input
                            id="recipient-zip"
                            className="ep-input"
                            autoComplete="shipping postal-code"
                            value={differentShippingAddress ? recipient.zip : billing.zip}
                            onChange={(e) => updateRecipientField("zip", e.target.value)}
                            required={differentShippingAddress}
                          />
                        </div>
                        <div className="ep-form-field">
                          <label className="ep-label" htmlFor="recipient-state">State *</label>
                          <input
                            id="recipient-state"
                            className="ep-input"
                            autoComplete="shipping address-level1"
                            value={differentShippingAddress ? recipient.state : billing.state}
                            onChange={(e) => updateRecipientField("state", e.target.value)}
                            required={differentShippingAddress}
                          />
                        </div>
                        <div className="ep-form-field">
                          <label className="ep-label" htmlFor="recipient-country">Country *</label>
                          <select
                            id="recipient-country"
                            className="ep-select"
                            autoComplete="shipping country-name"
                            value={differentShippingAddress ? recipient.country : billing.country}
                            onChange={(e) => updateRecipientField("country", e.target.value)}
                            required={differentShippingAddress}
                          >
                            {COUNTRIES.map((country) => (
                              <option key={country} value={country}>{country}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="ep-form-field">
                        <label className="ep-label" htmlFor="recipient-phone">
                          Phone *
                        </label>
                        <input
                          id="recipient-phone"
                          type="tel"
                          className="ep-input"
                          autoComplete="shipping tel"
                          value={differentShippingAddress ? recipient.phone : billing.phone}
                          onChange={(e) => updateRecipientField("phone", e.target.value)}
                          required={differentShippingAddress}
                        />
                      </div>
                    </fieldset>
                  </section>
                </div>

                <section className="ep-checkout-notes">
                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="checkout-gift-message">
                      Message / Gift Message
                    </label>
                    <textarea
                      id="checkout-gift-message"
                      className="ep-input"
                      maxLength={250}
                      rows={3}
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                    />
                    <small>Maximum 250 characters</small>
                  </div>
                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="checkout-delivery-instructions">
                      Landmark / Delivery Instructions
                    </label>
                    <textarea
                      id="checkout-delivery-instructions"
                      className="ep-input"
                      maxLength={250}
                      rows={3}
                      value={deliveryInstructions}
                      onChange={(e) => setDeliveryInstructions(e.target.value)}
                    />
                    <small>Maximum 250 characters</small>
                  </div>
                </section>

                <section className="ep-checkout-members">
                  <h2>Perform Pooja for the following members</h2>
                  <div className="ep-checkout-members-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Nakshatra</th>
                          <th>Gothram</th>
                        </tr>
                      </thead>
                      <tbody>
                        {members.map((member, index) => (
                          <tr key={index}>
                            <td>
                              <input
                                aria-label={`Member ${index + 1} name`}
                                className="ep-input"
                                value={member.name}
                                onChange={(e) => updateMember(index, "name", e.target.value)}
                              />
                            </td>
                            <td>
                              <select
                                aria-label={`Member ${index + 1} Nakshatra`}
                                className="ep-select"
                                value={member.nakshatram}
                                onChange={(e) => updateMember(index, "nakshatram", e.target.value)}
                              >
                                {NAKSHATRAMS.map((nakshatram) => (
                                  <option key={nakshatram} value={nakshatram}>{nakshatram}</option>
                                ))}
                              </select>
                            </td>
                            <td>
                              <input
                                aria-label={`Member ${index + 1} Gothram`}
                                className="ep-input"
                                value={member.gothram}
                                onChange={(e) => updateMember(index, "gothram", e.target.value)}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p>
                    Leave Name and Nakshatra blank to perform Archana / Pooja in
                    God&apos;s name.
                  </p>
                </section>

                <div className="ep-event-captcha">
                  <div>
                    <label className="ep-label" htmlFor="checkout-captcha">
                      CAPTCHA verification *
                    </label>
                    <p>What is {captchaChallenge.first} + {captchaChallenge.second}?</p>
                  </div>
                  <div className="ep-event-captcha-entry">
                    <input
                      id="checkout-captcha"
                      type="number"
                      inputMode="numeric"
                      className="ep-input"
                      value={captchaAnswer}
                      onChange={(e) => setCaptchaAnswer(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="ep-event-captcha-refresh"
                      onClick={refreshCaptcha}
                      aria-label="Refresh CAPTCHA challenge"
                    >
                      <RefreshCw size={17} />
                    </button>
                  </div>
                </div>
                {formError && <p className="ep-event-form-error" role="alert">{formError}</p>}
              </div>

              <aside className="ep-checkout-order-card">
                <h2>Your Order</h2>
                {cartItems.map((item) => (
                  <div className="ep-checkout-order-item" key={item.entryKey}>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.itemType === 'product' ? 'Solar Lamps' : item.temple} × {item.qty}</small>
                    </div>
                    <span>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
                  </div>
                ))}
                <div className="ep-checkout-order-total">
                  <span>Subtotal</span>
                  <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                </div>
                <div className="ep-checkout-order-total">
                  <span>Shipping</span>
                  <strong>{courierCharge ? `₹${courierCharge}` : "Free"}</strong>
                </div>
                <div className="ep-checkout-order-total ep-checkout-order-grand">
                  <span>Total</span>
                  <strong>₹{grandTotal.toLocaleString("en-IN")}</strong>
                </div>

                <h3>Payment Options</h3>
                {[
                  ["Credit Card", "Credit Card"],
                  ["Demand Draft", "Demand Draft"],
                  ["NetBanking", "Net Banking"],
                  ["Debit Card", "Debit Card"],
                  ["UPI", "UPI"],
                ].map(([value, label]) => (
                  <label className="ep-event-payment-option" key={value}>
                    <input
                      type="radio"
                      name="checkout-payment"
                      value={value}
                      checked={paymentMethod === value}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>{label}</span>
                  </label>
                ))}

                <button
                  type="submit"
                  className="ep-btn ep-btn-primary ep-btn-full ep-checkout-submit"
                  disabled={!cartItems.length}
                >
                  <ShieldCheck size={17} />
                  Save &amp; Proceed
                </button>
              </aside>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

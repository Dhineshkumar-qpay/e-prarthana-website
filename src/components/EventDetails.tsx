"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Landmark,
  MapPin,
  RefreshCw,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { POOJAS } from "@/data/poojas";
import type { SacredEvent, SacredEventTemple } from "@/data/sacredEvents";
import type { Pooja } from "@/types";

interface EventDetailsProps {
  event: SacredEvent;
}

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

const EVENT_CHECKOUT_DETAILS_KEY = "ep_event_checkout_details";
const EVENT_SHIPPING_CHARGE = 95;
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
  "Afghanistan",
  "Albania",
  "Algeria",
  "American Samoa",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antigua",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Azores (Portugal)",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bermuda",
  "Bhutan",
  "Bolivia",
  "Bosnia-Herzegovina",
  "Bouvet Island",
  "Botswana",
  "British Virgin Islands",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Canary Islands (Spain)",
  "Cape Verde",
  "Cayman Islands",
  "Central African Republic",
  "Chad",
  "Channel Islands",
  "Chile",
  "China",
  "Christmas Island",
  "Cocos (Keeling) Islands",
  "Colombia",
  "Comoros",
  "Congo",
  "Cook Islands",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czech Republic",
  "Czechoslovakia",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "East Timor",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Ethiopia",
  "Falkland Islands",
  "Faroe Islands",
  "Fiji",
  "Finland",
  "France",
  "French Guiana",
  "French Polynesia",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Gibraltar",
  "Greece",
  "Greenland",
  "Grenada",
  "Guadeloupe",
  "Guam",
  "Guatemala",
  "Guinea",
  "Guinea Bissau",
  "Guyana",
  "Haiti",
  "Heard Island and McDonald Islands",
  "Honduras",
  "Hong Kong",
  "Hungary",
  "Iceland",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Ivory Coast",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Macau",
  "North Macedonia",
  "Madagascar",
  "Madeira (Portugal)",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Martinique",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montserrat",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands Antilles",
  "Netherlands",
  "New Caledonia",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "Niue",
  "Norfolk Island",
  "North Korea",
  "Northern Mariana Islands",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Pitcairn Islands",
  "Philippines",
  "Poland",
  "Portugal",
  "Puerto Rico",
  "Qatar",
  "Reunion Islands",
  "Romania",
  "Russia",
  "Rwanda",
  "Saudi Arabia",
  "Saint Helena",
  "St. Kitts & Nevis",
  "St. Lucia",
  "Saint Pierre and Miquelon",
  "St. Tome and Principe",
  "St. Vincent",
  "Samoa",
  "San Marino",
  "Scotland",
  "Senegal",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Svalbard and Jan Mayen",
  "Eswatini",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Togo",
  "Tokelau",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Turks and Caicos Islands",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "Uruguay",
  "US Minor Outlying Islands",
  "Uzbekistan",
  "Vanuatu",
  "Vatican City State",
  "Venezuela",
  "Vietnam",
  "Virgin Islands (British)",
  "US Virgin Islands",
  "Wales",
  "Wallis and Futuna",
  "Western Samoa",
  "Yemen",
  "Yugoslavia",
  "Zaire",
  "Zambia",
  "Zimbabwe",
  "Others",
];

function createCaptchaChallenge() {
  return {
    first: Math.floor(Math.random() * 9) + 1,
    second: Math.floor(Math.random() * 9) + 1,
  };
}

export default function EventDetails({ event }: EventDetailsProps) {
  const router = useRouter();
  const { addBooking, setIsCartOpen } = useBooking();
  const basePooja = POOJAS[0];
  const [selectedOffer, setSelectedOffer] = useState<Pooja | null>(null);
  const [formError, setFormError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [shippingSameAsBilling, setShippingSameAsBilling] = useState(true);
  const [captchaChallenge, setCaptchaChallenge] = useState({ first: 3, second: 5 });
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [remarks, setRemarks] = useState("");
  const [archanaDetails, setArchanaDetails] = useState({
    name: "",
    nakshatram: "",
    gothram: "",
  });
  const [billingDetails, setBillingDetails] = useState({
    firstName: "",
    lastName: "",
    country: "",
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
    phone: "",
    email: "",
  });
  const [shippingDetails, setShippingDetails] = useState({
    firstName: "",
    lastName: "",
    country: "",
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
    phone: "",
  });

  useEffect(() => {
    setCaptchaChallenge(createCaptchaChallenge());
  }, []);

  const selectEventBooking = (
    temple: SacredEventTemple | null,
    isPackage = false,
  ) => {
    const title = isPackage
      ? event.packageTitle
      : `${event.packageTitle} - ${temple?.name ?? event.deity}`;
    const bookingTemple = temple
      ? `${temple.name}, ${temple.city}`
      : `${event.packageTitle} (${event.temples.length} temples)`;

    setSelectedOffer({
      ...basePooja,
      id: `event-${event.slug}-${isPackage ? "package" : temple?.id}`,
      title,
      temple: bookingTemple,
      deity: event.deity,
      category: event.eventname,
      price: isPackage ? event.packagePrice : temple?.price ?? event.packagePrice,
      mrp: isPackage ? event.packagePrice : temple?.price ?? event.packagePrice,
      description: isPackage
        ? event.packageDescription
        : temple?.description ?? event.eventdescription,
    });
    setFormError("");
  };

  const updateBillingField = (
    field: keyof typeof billingDetails,
    value: string,
  ) => {
    setBillingDetails((current) => ({ ...current, [field]: value }));
  };

  const updateShippingField = (
    field: keyof typeof shippingDetails,
    value: string,
  ) => {
    setShippingDetails((current) => ({ ...current, [field]: value }));
  };

  const refreshCaptcha = () => {
    setCaptchaChallenge(createCaptchaChallenge());
    setCaptchaAnswer("");
    setFormError("");
  };

  const handleCheckout = (submitEvent: FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    if (!selectedOffer) {
      setFormError("Select a package or temple pooja before continuing.");
      return;
    }
    if (Number(captchaAnswer) !== captchaChallenge.first + captchaChallenge.second) {
      setCaptchaAnswer("");
      refreshCaptcha();
      setFormError("CAPTCHA answer is incorrect. Please try the new challenge.");
      return;
    }

    const deliveryDetails = shippingSameAsBilling
      ? {
          firstName: billingDetails.firstName,
          lastName: billingDetails.lastName,
          country: billingDetails.country,
          streetAddress: billingDetails.streetAddress,
          city: billingDetails.city,
          state: billingDetails.state,
          postalCode: billingDetails.postalCode,
          phone: billingDetails.phone,
        }
      : shippingDetails;

    const checkoutDetails = {
      contactName: `${deliveryDetails.firstName} ${deliveryDetails.lastName}`.trim(),
      phone: deliveryDetails.phone,
      email: billingDetails.email,
      address: deliveryDetails.streetAddress,
      cityPin: `${deliveryDetails.city}, ${deliveryDetails.state} - ${deliveryDetails.postalCode}, ${deliveryDetails.country}`,
      paymentMethod,
      shippingCharge: EVENT_SHIPPING_CHARGE,
      remarks,
    };

    try {
      sessionStorage.setItem(
        EVENT_CHECKOUT_DETAILS_KEY,
        JSON.stringify(checkoutDetails),
      );
    } catch (error) {
      console.error("Could not save event checkout details.", error);
      setFormError(
        "Your checkout details could not be saved. Please allow session storage and try again.",
      );
      return;
    }

    addBooking(selectedOffer, {
      selectedTemple: selectedOffer.temple,
      devoteeName: archanaDetails.name || "God's Name",
      gothram: archanaDetails.gothram || "To be confirmed",
      nakshatram: archanaDetails.nakshatram || "Don't Know",
      poojaDate: event.eventdate,
    });
    setIsCartOpen(false);
    router.push("/cart");
  };

  return (
    <div className="ep-event-page" data-event-slug={event.slug}>
      <div className="ep-event-container">
        <Link href="/" className="ep-event-back">
          <ArrowLeft size={16} />
          All upcoming events
        </Link>

        <section className="ep-event-hero">
          <div className="ep-event-hero-image">
            <img src={event.eventimage} alt="" />
          </div>
          <div className="ep-event-hero-content">
            <span className="ep-event-eyebrow">
              <Sparkles size={14} />
              Sacred event
            </span>
            <h1>{event.eventname}</h1>
            <p>{event.eventdescription}</p>
            <div className="ep-event-meta">
              <span>
                <CalendarDays size={16} />
                {event.eventdate}
              </span>
              <span>
                <Landmark size={16} />
                {event.deity}
              </span>
            </div>
          </div>
        </section>

        <section className="ep-event-intro">
          <div>
            <span className="ep-event-section-label">About the observance</span>
            <h2>Celebrate with a meaningful pooja</h2>
            <p>{event.about}</p>
          </div>
          <div className="ep-event-includes">
            <span className="ep-event-includes-icon">
              <Check size={18} />
            </span>
            <div>
              <strong>Personalized family prayers</strong>
              <p>Include your prayers when you place your booking.</p>
            </div>
          </div>
        </section>

        {event.notice && (
          <aside className="ep-event-notice">
            <Clock3 size={19} />
            <p>{event.notice}</p>
          </aside>
        )}

        <section className="ep-event-package">
          <div className="ep-event-section-heading">
            <div>
              <span className="ep-event-section-label">Featured offering</span>
              <h2>{event.packageTitle}</h2>
              <p>{event.packageDescription}</p>
            </div>
            <div className="ep-event-package-price">
              <span>Package price</span>
              <strong>{formatPrice(event.packagePrice)}</strong>
              <small>{event.temples.length} {event.temples.length === 1 ? "temple" : "temples"} included</small>
            </div>
          </div>
          <div className="ep-event-package-temples">
            {event.temples.map((temple, index) => (
              <div className="ep-event-package-temple" key={temple.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{temple.name}</strong>
                  <small>{temple.city}</small>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            className={`ep-event-primary-button${selectedOffer?.id === `event-${event.slug}-package` ? " is-selected" : ""}`}
            onClick={() => selectEventBooking(null, true)}
          >
            {selectedOffer?.id === `event-${event.slug}-package` ? (
              <Check size={17} />
            ) : (
              <ShoppingBag size={17} />
            )}
            {selectedOffer?.id === `event-${event.slug}-package`
              ? "Package selected"
              : "Select complete package"}
            <ArrowRight size={17} />
          </button>
        </section>

        <section className="ep-event-temple-section">
          <div className="ep-event-section-heading">
            <div>
              <span className="ep-event-section-label">Choose an offering</span>
              <h2>Individual temple bookings</h2>
              <p>Book a pooja at a single temple, or choose the complete package above.</p>
            </div>
          </div>
          <div className="ep-event-temple-grid">
            {event.temples.map((temple) => (
              <article className="ep-event-temple-card" key={temple.id}>
                <div className="ep-event-temple-icon">
                  <Landmark size={23} />
                </div>
                <div className="ep-event-temple-copy">
                  <h3>{temple.name}</h3>
                  <span className="ep-event-location">
                    <MapPin size={14} />
                    {temple.area}, {temple.city}
                  </span>
                  <p>{temple.description}</p>
                </div>
                <div className="ep-event-temple-footer">
                  <strong>{formatPrice(temple.price)}</strong>
                  <button
                    type="button"
                    className={`ep-event-secondary-button${selectedOffer?.id === `event-${event.slug}-${temple.id}` ? " is-selected" : ""}`}
                    onClick={() => selectEventBooking(temple)}
                  >
                    {selectedOffer?.id === `event-${event.slug}-${temple.id}`
                      ? "Selected"
                      : "Select pooja"}
                    {selectedOffer?.id === `event-${event.slug}-${temple.id}` ? (
                      <Check size={15} />
                    ) : (
                      <ArrowRight size={15} />
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="ep-event-checkout">
          <div className="ep-event-section-heading">
            <div>
              <span className="ep-event-section-label">Secure checkout</span>
              <h2>Billing &amp; shipping details</h2>
              <p>
                Enter your details for booking confirmation and sacred prasadam
                delivery.
              </p>
            </div>
          </div>

          <form className="ep-event-checkout-grid" onSubmit={handleCheckout}>
            <div className="ep-event-billing-card">
              <h3>Billing Information</h3>
              <p className="ep-event-card-address-note">
                For credit card verification, enter the billing address as it
                appears on your credit card statement.
              </p>
              <div className="ep-form-field">
                <label className="ep-label" htmlFor="event-email">Your eMail address *</label>
                <input
                  className="ep-input"
                  id="event-email"
                  type="email"
                  autoComplete="email"
                  value={billingDetails.email}
                  onChange={(e) => updateBillingField("email", e.target.value)}
                  required
                />
              </div>
              <div className="ep-form-grid">
                <div className="ep-form-field">
                  <label className="ep-label" htmlFor="event-first-name">First name *</label>
                  <input
                    className="ep-input"
                    id="event-first-name"
                    autoComplete="given-name"
                    value={billingDetails.firstName}
                    onChange={(e) => updateBillingField("firstName", e.target.value)}
                    required
                  />
                </div>
                <div className="ep-form-field">
                  <label className="ep-label" htmlFor="event-last-name">Last name *</label>
                  <input
                    className="ep-input"
                    id="event-last-name"
                    autoComplete="family-name"
                    value={billingDetails.lastName}
                    onChange={(e) => updateBillingField("lastName", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="ep-form-field">
                <label className="ep-label" htmlFor="event-country">Country / Region *</label>
                <select
                  className="ep-select"
                  id="event-country"
                  autoComplete="country-name"
                  value={billingDetails.country}
                  onChange={(e) => updateBillingField("country", e.target.value)}
                  required
                >
                  <option value="">--Select Country name--</option>
                  {COUNTRIES.map((country) => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>

              <div className="ep-form-field">
                <label className="ep-label" htmlFor="event-address">Credit / Debit Card Billing Address *</label>
                <input
                  className="ep-input"
                  id="event-address"
                  autoComplete="street-address"
                  placeholder="House number and street name"
                  value={billingDetails.streetAddress}
                  onChange={(e) => updateBillingField("streetAddress", e.target.value)}
                  required
                />
              </div>

              <div className="ep-form-grid">
                <div className="ep-form-field">
                  <label className="ep-label" htmlFor="event-city">Town / City *</label>
                  <input
                    className="ep-input"
                    id="event-city"
                    autoComplete="address-level2"
                    value={billingDetails.city}
                    onChange={(e) => updateBillingField("city", e.target.value)}
                    required
                  />
                </div>
                <div className="ep-form-field">
                  <label className="ep-label" htmlFor="event-state">State / Province *</label>
                  <input
                    className="ep-input"
                    id="event-state"
                    autoComplete="address-level1"
                    value={billingDetails.state}
                    onChange={(e) => updateBillingField("state", e.target.value)}
                    required
                  />
                </div>
                <div className="ep-form-field">
                  <label className="ep-label" htmlFor="event-postcode">Postcode / ZIP *</label>
                  <input
                    className="ep-input"
                    id="event-postcode"
                    autoComplete="postal-code"
                    value={billingDetails.postalCode}
                    onChange={(e) => updateBillingField("postalCode", e.target.value)}
                    required
                  />
                </div>
                <div className="ep-form-field">
                  <label className="ep-label" htmlFor="event-phone">Phone *</label>
                  <input
                    className="ep-input"
                    id="event-phone"
                    type="tel"
                    autoComplete="tel"
                    value={billingDetails.phone}
                    onChange={(e) => updateBillingField("phone", e.target.value)}
                    required
                  />
                </div>
              </div>

              <label className="ep-event-same-address">
                <input
                  type="checkbox"
                  checked={shippingSameAsBilling}
                  onChange={(e) => setShippingSameAsBilling(e.target.checked)}
                />
                <span>Delivery address same as billing address</span>
              </label>

              {!shippingSameAsBilling && (
                <section className="ep-event-shipping-fields">
                  <h3>Shipping Information (Recipient)</h3>
                  <div className="ep-form-grid">
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="event-shipping-first-name">First name *</label>
                      <input
                        className="ep-input"
                        id="event-shipping-first-name"
                        autoComplete="shipping given-name"
                        value={shippingDetails.firstName}
                        onChange={(e) => updateShippingField("firstName", e.target.value)}
                        required
                      />
                    </div>
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="event-shipping-last-name">Last name</label>
                      <input
                        className="ep-input"
                        id="event-shipping-last-name"
                        autoComplete="shipping family-name"
                        value={shippingDetails.lastName}
                        onChange={(e) => updateShippingField("lastName", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="event-shipping-address">Shipping / Delivery Address *</label>
                    <input
                      className="ep-input"
                      id="event-shipping-address"
                      autoComplete="shipping street-address"
                      value={shippingDetails.streetAddress}
                      onChange={(e) => updateShippingField("streetAddress", e.target.value)}
                      required
                    />
                  </div>
                  <div className="ep-form-grid">
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="event-shipping-city">City *</label>
                      <input
                        className="ep-input"
                        id="event-shipping-city"
                        autoComplete="shipping address-level2"
                        value={shippingDetails.city}
                        onChange={(e) => updateShippingField("city", e.target.value)}
                        required
                      />
                    </div>
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="event-shipping-state">State *</label>
                      <input
                        className="ep-input"
                        id="event-shipping-state"
                        autoComplete="shipping address-level1"
                        value={shippingDetails.state}
                        onChange={(e) => updateShippingField("state", e.target.value)}
                        required
                      />
                    </div>
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="event-shipping-postcode">ZIP / Postal Code *</label>
                      <input
                        className="ep-input"
                        id="event-shipping-postcode"
                        autoComplete="shipping postal-code"
                        value={shippingDetails.postalCode}
                        onChange={(e) => updateShippingField("postalCode", e.target.value)}
                        required
                      />
                    </div>
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="event-shipping-phone">Phone *</label>
                      <input
                        className="ep-input"
                        id="event-shipping-phone"
                        type="tel"
                        autoComplete="shipping tel"
                        value={shippingDetails.phone}
                        onChange={(e) => updateShippingField("phone", e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="event-shipping-country">Country *</label>
                    <select
                      className="ep-select"
                      id="event-shipping-country"
                      autoComplete="shipping country-name"
                      value={shippingDetails.country}
                      onChange={(e) => updateShippingField("country", e.target.value)}
                      required
                    >
                      <option value="">--Select Country--</option>
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>
                  </div>
                </section>
              )}

              <section className="ep-event-pooja-details">
                <h3>Pooja / Archana details</h3>
                <p>
                  To perform the Archana in God&apos;s name, leave Name and
                  Nakshatram blank.
                </p>
                <div className="ep-form-grid">
                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="event-archana-name">Name</label>
                    <input
                      className="ep-input"
                      id="event-archana-name"
                      value={archanaDetails.name}
                      onChange={(e) => setArchanaDetails((current) => ({ ...current, name: e.target.value }))}
                    />
                  </div>
                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="event-nakshatram">Nakshatram</label>
                    <select
                      className="ep-select"
                      id="event-nakshatram"
                      value={archanaDetails.nakshatram}
                      onChange={(e) => setArchanaDetails((current) => ({ ...current, nakshatram: e.target.value }))}
                    >
                      <option value="">Select Nakshatram</option>
                      {NAKSHATRAMS.map((nakshatram) => (
                        <option key={nakshatram} value={nakshatram}>{nakshatram}</option>
                      ))}
                    </select>
                  </div>
                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="event-gothram">Gothram</label>
                    <input
                      className="ep-input"
                      id="event-gothram"
                      value={archanaDetails.gothram}
                      onChange={(e) => setArchanaDetails((current) => ({ ...current, gothram: e.target.value }))}
                    />
                  </div>
                </div>
              </section>

              <div className="ep-event-remarks-field">
                <label className="ep-label" htmlFor="event-remarks">Remarks</label>
                <textarea
                  className="ep-input"
                  id="event-remarks"
                  maxLength={250}
                  rows={3}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
                <small>{remarks.length}/250 characters</small>
              </div>

              <div className="ep-event-captcha">
                <div>
                  <label className="ep-label" htmlFor="event-captcha">
                    CAPTCHA verification *
                  </label>
                  <p>What is {captchaChallenge.first} + {captchaChallenge.second}?</p>
                </div>
                <div className="ep-event-captcha-entry">
                  <input
                    className="ep-input"
                    id="event-captcha"
                    type="number"
                    inputMode="numeric"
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
            </div>

            <aside className="ep-event-order-card">
              <h3>Your event booking</h3>
              <div className="ep-event-order-selection">
                <span>{event.eventname}</span>
                {selectedOffer ? (
                  <>
                    <strong>{selectedOffer.title}</strong>
                    <small>{selectedOffer.temple}</small>
                    <b>{formatPrice(selectedOffer.price)}</b>
                  </>
                ) : (
                  <p>Select a package or temple pooja above to continue.</p>
                )}
              </div>

              <div className="ep-event-order-total">
                <span>Shipping</span>
                <strong>INR {EVENT_SHIPPING_CHARGE}</strong>
              </div>
              <div className="ep-event-order-total ep-event-order-grand-total">
                <span>Total</span>
                <strong>{formatPrice((selectedOffer?.price ?? 0) + EVENT_SHIPPING_CHARGE)}</strong>
              </div>
              <h4>Payment options</h4>
              {[
                ["Card", "Credit Card"],
                ["Demand Draft", "Demand Draft"],
                ["NetBanking", "Net Banking"],
                ["Debit Card", "Debit Card"],
                ["UPI", "UPI"],
              ].map(([value, label]) => (
                <label className="ep-event-payment-option" key={value}>
                  <input
                    type="radio"
                    name="event-payment-method"
                    value={value}
                    checked={paymentMethod === value}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>{label}</span>
                </label>
              ))}
              {formError && (
                <p className="ep-event-form-error" role="alert">{formError}</p>
              )}
              <button
                type="submit"
                className="ep-event-primary-button ep-event-submit-button"
                disabled={!selectedOffer}
              >
                Continue to checkout
                <ArrowRight size={17} />
              </button>
              <p className="ep-event-secure-note">
                Your booking details will be carried to the cart for final review.
              </p>
            </aside>
          </form>
        </section>

        <p className="ep-event-checkout-note">
          All fields marked * are required to complete your event booking.
        </p>
      </div>
    </div>
  );
}

// Worldwide shipping information.
// Edit THIS file to change what the website says about international delivery.
// Anything left undefined is shown as "Confirmed when you order" - so the site
// never promises a price or a delivery time you have not confirmed.

export interface ShippingRegion {
  name: string;
  countries: string; // short, readable list
  estimatedDelivery?: string; // e.g. "5-10 business days"
  estimatedCost?: string; // e.g. "from $25"
}

export const SHIPPING_HEADLINE = "We deliver worldwide";
export const SHIPPING_SUBLINE =
  "Order from Kigali and get your sneakers shipped to your country.";

export const SHIPPING_REGIONS: ShippingRegion[] = [
  {
    name: "Africa",
    countries:
      "Uganda, Kenya, Tanzania, Burundi, DR Congo, South Sudan, South Africa, Nigeria, Ghana, Egypt, Morocco",
  },
  {
    name: "Europe",
    countries: "European Union, United Kingdom, Switzerland, Norway and more",
  },
  {
    name: "North America",
    countries: "United States, Canada, Mexico and the Caribbean",
  },
  {
    name: "Asia & Middle East",
    countries:
      "China, India, Japan, South Korea, Singapore, Malaysia, UAE, Saudi Arabia, Qatar, Turkey",
  },
  {
    name: "South America",
    countries: "Brazil, Argentina, Chile, Colombia, Peru",
  },
  {
    name: "Oceania",
    countries: "Australia, New Zealand, Fiji and Pacific islands",
  },
];

// Carriers you use for international parcels (confirm these before going live).
export const SHIPPING_CARRIERS = ["DHL Express", "Iposita (Rwanda Post)"];

export const SHIPPING_STEPS = [
  "Choose your sneakers and note your size.",
  "Message us your country and city.",
  "We confirm the shipping cost, delivery time and the payment method that works for your country.",
  "Pay, and we ship your order from Kigali.",
];

export const SHIPPING_NOTE =
  "Some destinations can be restricted by carriers or local rules. We confirm that with you before you pay.";
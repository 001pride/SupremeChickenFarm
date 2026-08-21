export const initialProducts = [
  {
    id: "live",
    name: "Live Birds",
    unit: "bird",
    description:
      "Sold live and weighed at pickup or delivery ideal for customers who process at home.",
    basePrice: 6500,
  },
  {
    id: "cleaned",
    name: "Cleaned, Not Cut",
    unit: "bird",
    description:
      "Plucked, eviscerated, and cleaned sold whole, ready to cook.",
    basePrice: 6500,
  },
  {
    id: "cleaned_cut",
    name: "Cleaned & Cut",
    unit: "bird",
    description:
      "Cleaned and cut into portions the most convenient option for restaurants and households.",
    basePrice: 6500,
  },
];

export const initialStock = {
  live: 300,
  cleaned: 150,
  cleaned_cut: 100,
};

export const initialDiscountTiers = [
  { minQty: 10, discountPercent: 3 },
  { minQty: 30, discountPercent: 6 },
  { minQty: 100, discountPercent: 10 },
];

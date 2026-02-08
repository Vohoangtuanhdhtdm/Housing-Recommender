export interface Property {
  id: number;
  city: string;
  state: string;
  price: number;
  beds: number;
  baths: number;
  houseSize: number;
  imageUrl?: string;
}

export interface RecommendedProperty extends Property {
  similarityScore: number;
}

export const mockProperties: Property[] = [
  { id: 0, city: "San Francisco", state: "CA", price: 1250000, beds: 3, baths: 2, houseSize: 1850 },
  { id: 1, city: "Los Angeles", state: "CA", price: 890000, beds: 4, baths: 3, houseSize: 2400 },
  { id: 2, city: "Seattle", state: "WA", price: 750000, beds: 3, baths: 2, houseSize: 1650 },
  { id: 3, city: "Austin", state: "TX", price: 520000, beds: 4, baths: 2, houseSize: 2100 },
  { id: 4, city: "Denver", state: "CO", price: 680000, beds: 3, baths: 2, houseSize: 1800 },
  { id: 5, city: "Portland", state: "OR", price: 590000, beds: 3, baths: 2, houseSize: 1550 },
  { id: 6, city: "Miami", state: "FL", price: 720000, beds: 4, baths: 3, houseSize: 2200 },
  { id: 7, city: "Boston", state: "MA", price: 980000, beds: 3, baths: 2, houseSize: 1400 },
  { id: 8, city: "Chicago", state: "IL", price: 450000, beds: 4, baths: 2, houseSize: 2000 },
  { id: 9, city: "Phoenix", state: "AZ", price: 420000, beds: 4, baths: 3, houseSize: 2350 },
  { id: 10, city: "San Diego", state: "CA", price: 920000, beds: 3, baths: 2, houseSize: 1750 },
  { id: 11, city: "Nashville", state: "TN", price: 480000, beds: 3, baths: 2, houseSize: 1900 },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatSize = (size: number): string => {
  return new Intl.NumberFormat('en-US').format(size);
};

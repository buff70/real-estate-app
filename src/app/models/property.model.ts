export interface Property {
  id: number;
  title: string;
  type: 'Buy' | 'Rent';
  location: string;
  price: number;
  bedrooms: number;
  area: number;
  agent: string;
}

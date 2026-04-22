export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  calories: number;
  image: string;
  description: string;
  tags?: string[];
}

export interface Store {
  id: number;
  name: string;
  lat: number;
  lng: number;
  address: string;
}

export interface CartItem extends Product {
  quantity: number;
  customization?: string[];
}

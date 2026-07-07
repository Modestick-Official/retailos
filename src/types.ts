export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  sku: string;
  stock: number;
  image: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  points: number;
  tier: string;
  spend: number;
}

export interface Shipment {
  id: string;
  route: string;
  carrier: string;
  stage: number; // 0: Dispatched, 1: Transit, 2: Customs, 3: Arrived
  status: string;
}

export interface OverrideTicket {
  id: string;
  cashier: string;
  terminal: string;
  type: string;
  amount: number;
  reason: string;
}

export interface ReceiptData {
  txId: string;
  timestamp: string;
  items: { product: Product; qty: number }[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  cryptHash: string;
}

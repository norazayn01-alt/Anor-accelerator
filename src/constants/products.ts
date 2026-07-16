// src/constants/products.ts

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  size: string;
  fabric: string;
  rating: number;
}

export const PRODUCTS_DATA: Product[] = [
  {
    id: 1,
    name: "Premium Oversize Futbolka",
    category: "Futbolkalar",
    price: 25,
    image:
      "https://plus.unsplash.com/premium_photo-1677252438411-9a930d7a5168?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    size: "M/L/XL",
    fabric: "100% Paxta",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Klassik Jinsi Shim",
    category: "Shimlar",
    price: 50,
    image: "https://plus.unsplash.com/premium_photo-1677252438411-9a930d7a5168?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    size: "30/32/34",
    fabric: "Denim",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Mavsumiy Yengil Kurtka",
    category: "Kurtkalar",
    price: 45,
    image: "https://plus.unsplash.com/premium_photo-1677252438411-9a930d7a5168?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    size: "L/XL",
    fabric: "Waterproof",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Klassik Kostyum-Shalvar",
    category: "Kostyumlar",
    price: 99,
    image: "https://plus.unsplash.com/premium_photo-1677252438411-9a930d7a5168?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    size: "48/50",
    fabric: "Jun / Shoyi",
    rating: 5.0,
  },
  {
    id: 5,
    name: "Sport uslubidagi Hudi",
    category: "Hudi",
    price: 35,
    image: "https://plus.unsplash.com/premium_photo-1677252438411-9a930d7a5168?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    size: "S/M/L",
    fabric: "Futer",
    rating: 4.6,
  },
  {
    id: 6,
    name: "Yozgi Nafis Ko'ylak",
    category: "Ko'ylaklar",
    price: 50,
    image: "https://plus.unsplash.com/premium_photo-1677252438411-9a930d7a5168?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    size: "XS/S/M",
    fabric: "Zilch",
    rating: 4.9,
  },
];

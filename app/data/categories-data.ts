// types/category.ts
export interface CategoryItem {
  id: string;
  name: string;
  imageUrl: string;
  itemCount?: number; // Added for a more realistic UI layout
  featured?: boolean;
}

export const categories: CategoryItem[] = [
  { id: "mobile-phone", name: "Mobile Phone", imageUrl: "https://i.ibb.co/8LcT7KgT/Featured-Image1.png", itemCount: 142, featured: true },
  { id: "home-appliances", name: "Home Appliances", imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&auto=format&fit=crop", itemCount: 85 },
  { id: "tablet-accessories", name: "Tablet & Accessories", imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=600&auto=format&fit=crop", itemCount: 64 },
  { id: "wired-headphone", name: "Wired Headphone", imageUrl: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=600&auto=format&fit=crop", itemCount: 32 },
  { id: "laptop", name: "Laptop", imageUrl: "https://images.unsplash.com/photo-1496181130204-755241524eab?q=80&w=600&auto=format&fit=crop", itemCount: 98, featured: true },
  { id: "wireless-headphone", name: "Wireless Headphone", imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop", itemCount: 110 },
  { id: "smart-watch", name: "Smart Watch", imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop", itemCount: 76 },
  { id: "speakers", name: "Speakers", imageUrl: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=600&auto=format&fit=crop", itemCount: 45 },
  { id: "starlink", name: "Starlink", imageUrl: "https://images.unsplash.com/photo-1628126235206-5260b9ea6441?q=80&w=600&auto=format&fit=crop", itemCount: 12 },
  { id: "adapter", name: "Adapter", imageUrl: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=600&auto=format&fit=crop", itemCount: 29 },
  { id: "cables", name: "Cables", imageUrl: "https://images.unsplash.com/photo-1557853197-aefb550b6fdc?q=80&w=600&auto=format&fit=crop", itemCount: 54 },
  { id: "hubs-docks", name: "Hubs & Docks", imageUrl: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?q=80&w=600&auto=format&fit=crop", itemCount: 18 },
  { id: "wireless-charger", name: "Wireless Charger", imageUrl: "https://images.unsplash.com/photo-1622445262465-2481c4574875?q=80&w=600&auto=format&fit=crop", itemCount: 23 },
  { id: "smart-pen", name: "Smart Pen", imageUrl: "https://images.unsplash.com/photo-1585336139118-89c15330b5ef?q=80&w=600&auto=format&fit=crop", itemCount: 15 },
];
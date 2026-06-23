import { MegaMenuCategory } from "@/components/types/menu";

export const megaMenuData: MegaMenuCategory[] = [
  {
    title: "Apple Products",
    items: [
      { name: "iPhone 16 Pro Max", href: "/iphone-16-pro-max" },
      { name: "iPhone 16 Pro", href: "/iphone-16-pro" },
      { name: "iPhone 15 Series", href: "/iphone-15" },
      { name: "iPad Pro", href: "/ipad-pro" },
      { name: "iPad Air", href: "/ipad-air" },
      { name: "MacBook", 
        href: "/apple/macbook-air",
       children: [
        {
          name: "M1 Series",
          href: "/apple/macbook/m1",
        },
        {
          name: "M2 Series",
          href: "/apple/macbook/m2",
        },
        {
          name: "M3 Series",
          href: "/apple/macbook/m3",
        },
        {
          name: "M4 Series",
          href: "/apple/macbook/m4",
        },
      ],
    },

    { name: "Apple Watch", href: "/apple-watch" },
    { name: "AirPods", href: "/airpods" },
    {
      name: "iMac",
      href: "/apple/imac",

      children: [
        {
          name: "M1 iMac",
          href: "/apple/imac/m1",
        },
        {
          name: "M3 iMac",
          href: "/apple/imac/m3",
        },
        {
          name: "M4 iMac",
          href: "/apple/imac/m4",
        },
      ],
    },
      { name: "Apple TV", href: "/apple-tv" },
    ],
  },

  {
    title: "Phones",
    items: [
      { name: "Apple", href: "/phones/apple" },
      { name: "Samsung", href: "/phones/samsung" },
      { name: "Google Pixel", href: "/phones/pixel" },
      { name: "OnePlus", href: "/phones/oneplus" },
      { name: "Xiaomi", href: "/phones/xiaomi" },
      { name: "Realme", href: "/phones/realme" },
      { name: "Oppo", href: "/phones/oppo" },
      { name: "Vivo", href: "/phones/vivo" },
      { name: "Honor", href: "/phones/honor" },
      { name: "Nothing", href: "/phones/nothing" },
    ],
  },

  {
    title: "Tablets & Accessories",
    items: [
      { name: "iPad", href: "#" },
      { name: "Galaxy Tab", href: "#" },
      { name: "Cases", href: "#" },
      { name: "Stylus", href: "#" },
      { name: "Keyboards", href: "#" },
      { name: "Chargers", href: "#" },
      { name: "Power Banks", href: "#" },
      { name: "USB Hubs", href: "#" },
      { name: "Cables", href: "#" },
      { name: "Tablet Bags", href: "#" },
    ],
  },

  {
    title: "Computer & Laptops",
    items: [
      { name: "MacBook", href: "#" },
      { name: "Windows Laptop", href: "#" },
      { name: "Gaming Laptop", href: "#" },
      { name: "Mini PC", href: "#" },
      { name: "Monitor", href: "#" },
      { name: "SSD", href: "#" },
      { name: "RAM", href: "#" },
      { name: "Keyboard", href: "#" },
      { name: "Mouse", href: "#" },
      { name: "Laptop Stand", href: "#" },
    ],
  },

  {
    title: "Gadgets & Accessories",
    items: [
      { name: "Smart Watch", href: "#" },
      { name: "Earbuds", href: "#" },
      { name: "Headphones", href: "#" },
      { name: "Speakers", href: "#" },
      { name: "Chargers", href: "#" },
      { name: "Power Bank", href: "#" },
      { name: "Action Camera", href: "#" },
      { name: "VR Headset", href: "#" },
      { name: "Drone", href: "#" },
      { name: "Projector", href: "#" },
    ],
  },

  {
    title: "Home Appliances",
    items: [
      { name: "Air Conditioner", href: "#" },
      { name: "Refrigerator", href: "#" },
      { name: "Microwave", href: "#" },
      { name: "Rice Cooker", href: "#" },
      { name: "Vacuum Cleaner", href: "#" },
      { name: "Air Purifier", href: "#" },
      { name: "Iron", href: "#" },
      { name: "Blender", href: "#" },
      { name: "Coffee Machine", href: "#" },
      { name: "Smart Home", href: "#" },
    ],
  },

  {
    title: "Lifestyle & Travel",
    items: [
      { name: "Travel Bags", href: "#" },
      { name: "Backpacks", href: "#" },
      { name: "Smart Bottles", href: "#" },
      { name: "Fitness Bands", href: "#" },
      { name: "Smart Locks", href: "#" },
      { name: "Bike Gadgets", href: "#" },
      { name: "Camping Gear", href: "#" },
      { name: "Travel Adapters", href: "#" },
      { name: "GPS Tracker", href: "#" },
      { name: "Portable Fans", href: "#" },
    ],
  },

  {
    title: "Camera & Networking",
    items: [
      { name: "DSLR Camera", href: "#" },
      { name: "Mirrorless Camera", href: "#" },
      { name: "Action Camera", href: "#" },
      { name: "Router", href: "#" },
      { name: "WiFi Extender", href: "#" },
      { name: "Switch", href: "#" },
      { name: "Security Camera", href: "#" },
      { name: "Lens", href: "#" },
      { name: "Tripod", href: "#" },
      { name: "Memory Card", href: "#" },
    ],
  },
];
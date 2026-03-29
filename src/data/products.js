export const phones = [
  { id: "vx100-pro", name: "Vivo X100 Pro", price: 999, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-x100-pro.jpg", description: "Professional-grade flagship. ZEISS APO telephoto camera, Dimensity 9300 processor, 100W fast charging.", storage: ["256GB", "512GB"], colors: ["Asteroid Black", "Stardust Blue"] },
  { id: "vx100-ultra", name: "Vivo X100 Ultra", price: 1299, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-x100-ultra.jpg", description: "The ultimate camera phone. 1-inch main sensor with ZEISS T* coating, 200MP periscope zoom.", storage: ["256GB", "512GB", "1TB"], colors: ["Titanium Black", "Titanium White"] },
  { id: "vx200-pro", name: "Vivo X200 Pro", price: 1099, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-x200-pro.jpg", description: "Next-gen photography. Enhanced ZEISS optics, Dimensity 9400, 120W HyperCharge, 6000mAh battery.", storage: ["256GB", "512GB"], colors: ["Midnight Ocean", "Lunar Silver", "Cosmic Black"] },
  { id: "vx200-ultra", name: "Vivo X200 Ultra", price: 1399, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-x200-ultra.jpg", description: "Redefining mobile photography. Sony LYT-900 sensor, 10x periscope zoom, satellite connectivity.", storage: ["512GB", "1TB"], colors: ["Eclipse Black", "Aurora Green"] },
  { id: "vx300-pro", name: "Vivo X300 Pro", price: 1199, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-x200-pro.jpg", description: "Future of smartphones. Quantum AI engine, holographic ZEISS lens, 200W UltraCharge.", storage: ["256GB", "512GB", "1TB"], colors: ["Nebula Purple", "Stellar Silver", "Obsidian Black"] },
  { id: "vx300-ultra", name: "Vivo X300 Ultra", price: 1599, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-x200-ultra.jpg", description: "The pinnacle of innovation. 1.5-inch sensor, AI photography engine, titanium alloy body.", storage: ["512GB", "1TB"], colors: ["Crimson Fire", "Deep Space Black", "Glacier White"] },
];

export const tablets = [
  { id: "vivopad-ultra", name: "Vivo Pad Ultra", price: 1199, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-pad3-pro.jpg", description: "Premium tablet. 14.1-inch display, stylus support, Snapdragon processor.", storage: ["256GB", "512GB", "1TB"], colors: ["Gray", "Gold"] },
  { id: "vivopad-x", name: "Vivo Pad X", price: 899, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-pad2.jpg", description: "Mid-range tablet. 11.5-inch AMOLED display, stylus included.", storage: ["256GB", "512GB"], colors: ["Gray", "Silver"] },
  { id: "vivopad", name: "Vivo Pad", price: 699, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-pad2.jpg", description: "Essential tablet. 11-inch IPS display, solid performance.", storage: ["128GB", "256GB"], colors: ["Gray", "White"] },
  { id: "vivopad-lite", name: "Vivo Pad Lite", price: 449, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-pad3-pro.jpg", description: "Budget tablet. 10-inch display, long battery life.", storage: ["128GB", "256GB"], colors: ["Blue", "Pink", "Gray"] },
];

export const watches = [
  { id: "vivowatch-pro", name: "Vivo Watch Pro", price: 399, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-watch-3.jpg", description: "Premium smartwatch. OLED display, 14-day battery.", storage: ["16GB"], colors: ["Black", "Silver", "Gold"] },
  { id: "vivowatch", name: "Vivo Watch", price: 299, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-watch-3.jpg", description: "Everyday smartwatch. Fitness tracking, heart rate monitor.", storage: ["16GB"], colors: ["Black", "Gray", "Blue"] },
  { id: "vivofit-pro", name: "Vivo Fit Pro", price: 199, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-watch-3.jpg", description: "Fitness tracker. Waterproof, colorful bands.", storage: ["16GB"], colors: ["Black", "Red", "Green"] },
  { id: "vivofit", name: "Vivo Fit", price: 129, image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-watch-3.jpg", description: "Basic fitness tracker. Long battery life.", storage: ["16GB"], colors: ["Black", "White"] },
];

export const products = [...phones, ...tablets, ...watches];

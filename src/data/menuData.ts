import type { MenuItem } from '../context/CartContext';

export interface MenuSection {
  category: string;
  icon: string;
  items: MenuItem[];
}

export const menuData: MenuSection[] = [
  {
    category: "Signature Dishes",
    icon: "star",
    items: [
      { id: "somali-biriyani", name: "Somali Meat-Loaded Biriyani", price: "8,000", desc: "Our signature dish - fragrant basmati rice layered with tender, spiced meat and aromatic herbs.", image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweowzxt9NhlHobOjDdy_5SlMSU3Z5_srt_JvH491_d_ZhHzdpJzJAQNozHskqcI3r2l-JMSFHUUpxTMyTLT6ri9WO-Ib8wqZG8mjP_a4M1ec4kgfj0E28dK3TOvtU8fp1akAXXaO=w1600-h1067-k-no", size: "large", category: "Signature Dishes" },
      { id: "fish-biryani", name: "Fish Biryani", price: "8,000", desc: "Delicate fish biryani with aromatic spices and fresh herbs.", image: "https://images.unsplash.com/photo-1661081090288-fd8ffc486dd7?q=80&w=870&auto=format&fit=crop", size: "small", category: "Signature Dishes" },
      { id: "chicken-biryani", name: "Chicken Biryani", price: "6,000", desc: "Fragrant basmati rice with tender chicken and aromatic spices.", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=888&auto=format&fit=crop", size: "small", category: "Signature Dishes" },
      { id: "african-platters", name: "African Food Platters", price: "7,000", desc: "A selection of traditional African dishes showcasing local flavors.", image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoU6awFPlVdsVtMTvrcAvA_aftzoLZ1iOgtRCgyDBAZjfsnQIFb6vtiIj0Bh6dTw5_UII2eVrah7T1q-1L2R5WbMCcbVWR2SFB6JNHmdzpuh3_7M1411bEe-iUUmJPujBqXtTjWxg=w1600-h1067-k-no", size: "medium", category: "Signature Dishes" },
    ]
  },
  {
    category: "Main Courses",
    icon: "utensils",
    items: [
      { id: "chicken-spaghetti", name: "Chicken Spaghetti", price: "5,000", desc: "Spaghetti tossed with seasoned chicken and vegetables.", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1200", size: "small", category: "Main Courses" },
      { id: "chicken-wings", name: "Chicken Wings", price: "5,000", desc: "Spicy grilled chicken wings served with dipping sauce.", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=1200", size: "small", category: "Main Courses" },
      { id: "egg-fried-rice", name: "Egg Fried Rice", price: "4,000", desc: "Wok-fried rice with eggs, vegetables, and soy sauce.", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=1200", size: "small", category: "Main Courses" },
      { id: "grilled-meat", name: "Grilled Meat Platter", price: "10,000", desc: "Assorted grilled meats served with rice and salad.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200", size: "medium", category: "Main Courses" },
      { id: "beef-biriyani", name: "Beef Biriyani", price: "8,000", desc: "Rich and flavorful biriyani with tender beef.", image: "https://images.unsplash.com/photo-1739909364240-95e95db8dbc1?q=80&w=870&auto=format&fit=crop", size: "medium", category: "Main Courses" },
      { id: "paella", name: "Paella", price: "9,000", desc: "Spanish-inspired rice dish with seafood and vegetables.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=1200", size: "small", category: "Main Courses" },
    ]
  },
  {
    category: "Sides & Salads",
    icon: "utensils",
    items: [
      { id: "fresh-salads", name: "Fresh Salads", price: "3,000", desc: "Crisp garden salads with fresh vegetables and dressing.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200", size: "small", category: "Sides & Salads" },
      { id: "steamed-cabbage", name: "Steamed Cabbage", price: "2,500", desc: "Lightly seasoned steamed cabbage.", image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?q=80&w=1200", size: "small", category: "Sides & Salads" },
      { id: "french-fries", name: "French Fries", price: "2,500", desc: "Crispy golden fries.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1200", size: "small", category: "Sides & Salads" },
      { id: "rice", name: "Rice", price: "2,000", desc: "Steamed basmati rice.", image: "https://images.unsplash.com/photo-1536304993881-460e32f50069?q=80&w=1200", size: "small", category: "Sides & Salads" },
    ]
  },
  {
    category: "Coffee & Tea",
    icon: "coffee",
    items: [
      { id: "specialty-coffee", name: "Specialty Coffee", price: "2,500", desc: "Premium brewed coffee from carefully selected beans.", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200", size: "small", category: "Coffee & Tea" },
      { id: "cappuccino", name: "Cappuccino", price: "3,000", desc: "Classic Italian-style cappuccino with steamed milk foam.", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=1200", size: "small", category: "Coffee & Tea" },
      { id: "somali-shaah", name: "Somali Tea (Shaah)", price: "1,500", desc: "Traditional spiced tea with cardamom, cinnamon, and cloves.", image: "https://popmenucloud.com/cdn-cgi/image/width=1920,height=1920,format=auto,fit=scale-down/novglmau/a2269229-d1aa-4470-a1ed-41e6da57fedd.jpg", size: "medium", category: "Coffee & Tea" },
      { id: "tea-selection", name: "Tea Selection", price: "1,500", desc: "Variety of premium teas to choose from.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1200", size: "small", category: "Coffee & Tea" },
    ]
  },
  {
    category: "Beverages",
    icon: "droplets",
    items: [
      { id: "fresh-smoothies", name: "Fresh Smoothies", price: "5,000", desc: "Blended fruit smoothies - banana, avocado, mango & more.", image: "https://media.istockphoto.com/id/1467679261/photo/various-colourful-fresh-raw-ingredients-and-already-blended-mix-in-a-bottles-for-individual.webp?a=1&b=1&s=612x612&w=0&k=20&c=40KZZ7BmcgV-Y9y3GxY39U9DquiqKfNMSJ3swJ68F48=", size: "small", category: "Beverages" },
      { id: "fresh-juices", name: "Fresh Juices", price: "3,000", desc: "Freshly squeezed fruit juices.", image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?q=80&w=1200", size: "small", category: "Beverages" },
      { id: "mango-juice", name: "Mango Juice", price: "3,000", desc: "Sweet and refreshing mango juice.", image: "https://media.istockphoto.com/id/904617420/photo/fresh-mango-smoothie-in-the-glass.webp?a=1&b=1&s=612x612&w=0&k=20&c=owVY4fKM9_0n5MNTJ32JpUX7R39Uk0OW2v3OToswNi0=", size: "small", category: "Beverages" },
      { id: "passion-fruit", name: "Passion Fruit Juice", price: "3,000", desc: "Tangy and tropical passion fruit juice.", image: "https://images.unsplash.com/photo-1546173159-315724a31696?q=80&w=1200", size: "small", category: "Beverages" },
      { id: "banana-avocado", name: "Banana Avocado Smoothie", price: "5,000", desc: "Creamy blend of banana and avocado.", image: "https://www.halfyourplate.ca/wp-content/uploads/2017/10/avocado-smoothie.jpg", size: "small", category: "Beverages" },
      { id: "soft-drinks", name: "Soft Drinks", price: "1,500", desc: "Selection of bottled soft drinks.", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?q=80&w=1200", size: "small", category: "Beverages" },
    ]
  },
  {
    category: "Desserts",
    icon: "ice-cream",
    items: [
      { id: "halwa", name: "Halwa", price: "2,500", desc: "Traditional Somali sweet dessert with cardamom and nuts.", image: "https://images.unsplash.com/photo-1666190077588-55c7bf635b68?q=80&w=1200", size: "medium", category: "Desserts" },
      { id: "chocolate-cake", name: "Chocolate Cake", price: "3,500", desc: "Rich chocolate cake slice.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200", size: "small", category: "Desserts" },
      { id: "ice-cream", name: "Ice Cream", price: "2,500", desc: "Scoops of assorted ice cream flavors.", image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=1200", size: "small", category: "Desserts" },
    ]
  }
];

export function getMenuItemById(id: string): MenuItem | undefined {
  for (const section of menuData) {
    for (const item of section.items) {
      if (item.id === id) {
        return item;
      }
    }
  }
  return undefined;
}

export function getAllMenuItems(): MenuItem[] {
  const items: MenuItem[] = [];
  for (const section of menuData) {
    for (const item of section.items) {
      items.push(item);
    }
  }
  return items;
}

const mongoose = require('mongoose');
const Destination = require('./models/Destination');
require('dotenv').config();

const sampleDestinations = [
  {
    name: "Bali Paradise Resort",
    description: "Experience the ultimate tropical paradise in Bali! This luxurious 5-star resort nestled between pristine beaches and lush rice terraces offers an unforgettable escape. Wake up to the sound of gentle waves, practice yoga at sunrise, and indulge in world-class spa treatments. Our resort features infinity pools overlooking the Indian Ocean, traditional Balinese architecture, and authentic local cuisine. Perfect for honeymoons, family vacations, or solo wellness retreats. Includes guided tours to ancient temples, traditional dance performances, and optional adventure activities like surfing and diving.",
    location: {
      country: "Indonesia",
      city: "Bali"
    },
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 180,
    duration: 7,
    rating: 4.9,
    reviews: [],
    amenities: ["Private Beach Access", "Infinity Pool", "Luxury Spa & Wellness", "Traditional Balinese Massage", "Yoga Classes", "Authentic Local Cuisine", "Temple Tours", "Cultural Dance Shows", "Surfing Lessons", "Diving Excursions", "Rice Terrace Tours", "Free WiFi", "Airport Transfer"],
    category: "Beach",
    featured: true
  },
  {
    name: "Swiss Alpine Adventure",
    description: "Embark on an extraordinary journey to the heart of the Swiss Alps! This premium mountain retreat in Zermatt offers unparalleled access to the iconic Matterhorn and some of Europe's most spectacular alpine scenery. Stay in charming chalets with panoramic mountain views, enjoy gourmet Swiss cuisine, and experience world-class skiing and snowboarding in winter. Summer brings endless hiking trails, mountain biking adventures, and cable car rides to breathtaking viewpoints. Our package includes guided mountain excursions, traditional Swiss fondue dinners, wellness spa access, and optional helicopter tours over the glaciers. Perfect for adventure enthusiasts, nature lovers, and anyone seeking authentic Swiss mountain culture.",
    location: {
      country: "Switzerland",
      city: "Zermatt"
    },
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 280,
    duration: 6,
    rating: 4.9,
    reviews: [],
    amenities: ["Panoramic Mountain Views", "Premium Ski Pass", "Guided Hiking Tours", "Mountain Biking", "Cable Car Access", "Traditional Swiss Chalet", "Gourmet Swiss Cuisine", "Wellness Spa & Sauna", "Helicopter Tours", "Matterhorn Viewing", "Equipment Rental", "Professional Guides", "Airport Transfer", "Free WiFi"],
    category: "Mountain",
    featured: true
  },
  {
    name: "Tokyo Urban Experience",
    description: "Immerse yourself in the vibrant culture of Tokyo. From traditional temples to modern skyscrapers, experience the perfect blend of old and new Japan.",
    location: {
      country: "Japan",
      city: "Tokyo"
    },
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80",
    price: 180,
    duration: 6,
    rating: 4.7,
    reviews: [],
    amenities: ["City Tours", "Public Transport", "Shopping", "Restaurants", "WiFi"],
    category: "City",
    featured: true
  },
  {
    name: "Marrakech Cultural Journey",
    description: "Explore the rich history and culture of Marrakech. Visit ancient medinas, beautiful gardens, and experience authentic Moroccan hospitality.",
    location: {
      country: "Morocco",
      city: "Marrakech"
    },
    image: "https://images.unsplash.com/photo-1553603228-0f4033aaacd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 120,
    duration: 4,
    rating: 4.6,
    reviews: [],
    amenities: ["Cultural Tours", "Traditional Markets", "Garden Access", "Restaurant", "WiFi"],
    category: "Cultural",
    featured: false
  },
  {
    name: "New Zealand Adventure",
    description: "Embark on an epic adventure in New Zealand. From bungee jumping to hiking through stunning landscapes, this is the ultimate destination for thrill-seekers.",
    location: {
      country: "New Zealand",
      city: "Queenstown"
    },
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 250,
    duration: 8,
    rating: 4.9,
    reviews: [],
    amenities: ["Adventure Sports", "Hiking", "Scenic Views", "Restaurant", "Equipment Rental"],
    category: "Adventure",
    featured: true
  },
  {
    name: "Santorini Relaxation",
    description: "Unwind in the stunning beauty of Santorini. With its iconic white buildings, crystal-clear waters, and breathtaking sunsets, this is the perfect place to relax and rejuvenate.",
    location: {
      country: "Greece",
      city: "Santorini"
    },
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 160,
    duration: 5,
    rating: 4.8,
    reviews: [],
    amenities: ["Beach Access", "Spa", "Pool", "Restaurant", "Sunset Views"],
    category: "Relaxation",
    featured: false
  },
  {
    name: "Maldives Overwater Bungalows",
    description: "Experience luxury in the Maldives with overwater bungalows, crystal clear waters, and pristine coral reefs. Perfect for honeymoons and romantic getaways.",
    location: {
      country: "Maldives",
      city: "Male"
    },
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 350,
    duration: 7,
    rating: 4.9,
    reviews: [],
    amenities: ["Overwater Bungalows", "Snorkeling", "Spa", "Private Beach", "Water Sports"],
    category: "Beach",
    featured: true
  },
  {
    name: "Paris City of Light",
    description: "Discover the magic of Paris with its iconic landmarks, world-class museums, and romantic atmosphere. Experience the best of French culture and cuisine.",
    location: {
      country: "France",
      city: "Paris"
    },
    image: "https://images.unsplash.com/photo-1502602898534-47d3c0c0b3b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 220,
    duration: 6,
    rating: 4.7,
    reviews: [],
    amenities: ["Museum Passes", "City Tours", "Eiffel Tower Access", "Fine Dining", "Shopping"],
    category: "City",
    featured: false
  },
  {
    name: "Machu Picchu Trek",
    description: "Embark on an unforgettable journey to the ancient Incan citadel of Machu Picchu. Hike through the Andes and discover one of the world's most mysterious archaeological sites.",
    location: {
      country: "Peru",
      city: "Cusco"
    },
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 280,
    duration: 8,
    rating: 4.8,
    reviews: [],
    amenities: ["Guided Trek", "Archaeological Tours", "Mountain Views", "Cultural Experience", "Accommodation"],
    category: "Adventure",
    featured: false
  },
  {
    name: "Kyoto Traditional Japan",
    description: "Step back in time in Kyoto, Japan's cultural heart. Visit ancient temples, traditional gardens, and experience authentic Japanese culture and hospitality.",
    location: {
      country: "Japan",
      city: "Kyoto"
    },
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 190,
    duration: 5,
    rating: 4.6,
    reviews: [],
    amenities: ["Temple Tours", "Traditional Gardens", "Tea Ceremony", "Cultural Workshops", "Traditional Ryokan"],
    category: "Cultural",
    featured: false
  },
  {
    name: "Swiss Lake Geneva Retreat",
    description: "Relax by the serene waters of Lake Geneva in Switzerland. Enjoy stunning mountain views, world-class spas, and the perfect blend of nature and luxury.",
    location: {
      country: "Switzerland",
      city: "Geneva"
    },
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 240,
    duration: 6,
    rating: 4.7,
    reviews: [],
    amenities: ["Lake Views", "Spa & Wellness", "Wine Tasting", "Boat Tours", "Luxury Accommodation"],
    category: "Relaxation",
    featured: false
  },
  {
    name: "Iceland Northern Lights",
    description: "Witness the magical Northern Lights in Iceland. Explore glaciers, hot springs, and dramatic landscapes while chasing the aurora borealis.",
    location: {
      country: "Iceland",
      city: "Reykjavik"
    },
    image: "https://images.unsplash.com/photo-1539066115647-7d23c496b8c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 320,
    duration: 7,
    rating: 4.9,
    reviews: [],
    amenities: ["Northern Lights Tours", "Glacier Hiking", "Hot Springs", "Aurora Photography", "Geothermal Baths"],
    category: "Adventure",
    featured: true
  },
  {
    name: "Dubai Luxury Experience",
    description: "Experience the ultimate luxury in Dubai. From the world's tallest building to pristine beaches, enjoy opulence and adventure in the heart of the desert.",
    location: {
      country: "UAE",
      city: "Dubai"
    },
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 380,
    duration: 6,
    rating: 4.8,
    reviews: [],
    amenities: ["Burj Khalifa Access", "Desert Safari", "Luxury Hotels", "Shopping Malls", "Private Beach"],
    category: "City",
    featured: true
  },
  {
    name: "Costa Rica Rainforest Adventure",
    description: "Explore the lush rainforests of Costa Rica. Discover exotic wildlife, zip-line through the canopy, and experience the rich biodiversity of Central America.",
    location: {
      country: "Costa Rica",
      city: "Monteverde"
    },
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 210,
    duration: 7,
    rating: 4.7,
    reviews: [],
    amenities: ["Rainforest Tours", "Zip-lining", "Wildlife Watching", "Eco-lodges", "Guided Hikes"],
    category: "Adventure",
    featured: false
  },
  {
    name: "Amsterdam Canal City",
    description: "Discover the charming canals and rich history of Amsterdam. From world-class museums to picturesque waterways, experience the perfect blend of culture and relaxation.",
    location: {
      country: "Netherlands",
      city: "Amsterdam"
    },
    image: "https://images.unsplash.com/photo-1512470876302-972faa02aa51?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 170,
    duration: 5,
    rating: 4.6,
    reviews: [],
    amenities: ["Canal Cruises", "Museum Passes", "Bike Tours", "Historic Sites", "Local Markets"],
    category: "Cultural",
    featured: false
  },
  {
    name: "Thailand Island Paradise",
    description: "Escape to the pristine islands of Thailand. Crystal clear waters, white sandy beaches, and vibrant marine life await in this tropical paradise.",
    location: {
      country: "Thailand",
      city: "Phuket"
    },
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    price: 140,
    duration: 6,
    rating: 4.8,
    reviews: [],
    amenities: ["Beach Access", "Snorkeling", "Island Hopping", "Thai Massage", "Local Cuisine"],
    category: "Beach",
    featured: false
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/travelwise', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing destinations
    await Destination.deleteMany({});
    console.log('Cleared existing destinations');

    // Insert sample destinations
    const insertedDestinations = await Destination.insertMany(sampleDestinations);
    console.log(`Inserted ${insertedDestinations.length} destinations`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase(); 
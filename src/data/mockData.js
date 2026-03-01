export const products = [
    {
        id: "tv-samsung-qled",
        name: "Samsung 65\" QLED 4K TV",
        category: "Televisions",
        price: "₹85,000",
        description: "Experience vibrant colors and deep contrasts with Quantum Dot technology. Perfect for sports viewing and home theaters.",
        modelPath: "/models/tv.glb",
        fallbackImage: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=1000",
        features: ["4K QLED Display", "120Hz Refresh Rate", "Quantum HDR", "AirSlim Design"],
        specs: {
            Resolution: "3840 x 2160",
            Type: "QLED Smart TV",
            OS: "TizenOS",
            Connectivity: "3x HDMI, 2x USB, WiFi 5",
        }
    },
    {
        id: "audio-jbl-partybox",
        name: "JBL PartyBox 710",
        category: "Audio",
        price: "₹64,999",
        description: "Fill the room with 800W of JBL Original Pro Sound and dynamic, colorful light shows synced to the beat.",
        modelPath: "/models/speaker.glb",
        fallbackImage: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=1000",
        features: ["800W RMS Output", "Dynamic Light Show", "IPX4 Splashproof", "Guitar/Mic Inputs"],
        specs: {
            Power: "800W RMS",
            Drivers: "2 x 8\" woofers, 2 x 2.75\" tweeters",
            Connectivity: "Bluetooth 5.1, USB",
            Weight: "27.8 kg",
        }
    },
    {
        id: "fridge-lg-floral",
        name: "LG 190L Direct Cool Refrigerator",
        category: "Home Appliances",
        price: "₹17,500",
        description: "Elegant single-door refrigerator featuring a beautiful floral pattern finish, smartly designed to handle everyday cooling with maximum energy efficiency.",
        modelPath: "/models/fridge.glb",
        fallbackImage: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&q=80&w=1000",
        features: ["Smart Inverter Compressor", "Base Stand with Drawer", "Moist 'N' Fresh", "Toughened Glass Shelves"],
        specs: {
            Capacity: "190 Liters",
            Type: "Direct Cool Single Door",
            EnergyRating: "4 Star",
            Dimensions: "537 x 1142 x 631 mm",
        }
    },
    {
        id: "freezer-commercial",
        name: "Western Commercial Deep Freezer",
        category: "Commercial",
        price: "₹28,500",
        description: "Heavy-duty commercial chest freezer optimized for retail stores, offering massive storage and ultra-fast freezing capabilities.",
        modelPath: "/models/chest_freezer.glb",
        fallbackImage: "https://images.unsplash.com/photo-1626015525048-03820297bc08?auto=format&fit=crop&q=80&w=1000",
        features: ["Fast Freezing", "PUF Insulation", "Heavy Duty Casters", "Anti-Corrosive Body"],
        specs: {
            Capacity: "320 Liters",
            Type: "Hard Top Chest Freezer",
            TemperatureRange: "-18°C to -24°C",
            Dimensions: "1150 x 620 x 850 mm",
        }
    },
    {
        id: "mixer-bajaj-glory",
        name: "Prestige Elite Mixer Grinder",
        category: "Small Appliances",
        price: "₹3,200",
        description: "High-performance mixer grinder with 100% copper motor. Essential for every modern Indian kitchen.",
        modelPath: "/models/mixer.glb",
        fallbackImage: "https://images.unsplash.com/photo-1585832770485-e68a5dbcf525?auto=format&fit=crop&q=80&w=1000",
        features: ["750W Copper Motor", "3 Stainless Steel Jars", "Overload Protection", "Anti-Slip Feet"],
        specs: {
            Power: "750 Watts",
            Jars: "1.5L, 1.0L, 0.3L",
            Material: "ABS Body, SS Jars",
            Warranty: "2 Years",
        }
    }
];

export const getProductById = (id) => products.find(p => p.id === id);

export const categories = Array.from(new Set(products.map(p => p.category)));

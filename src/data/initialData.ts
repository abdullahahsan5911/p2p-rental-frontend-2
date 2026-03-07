import type { Store } from "./types";

const initialData: Store = {
    listings: [
        {
            id: 1,
            title: "Sony FX3 Cinema Camera Kit",
            category: "Photography",
            price: 85,
            rating: 4.97,
            reviews: 132,
            location: "Brooklyn, NY",
            trustScore: 96,
            badge: "Popular",
            image: "https://images.unsplash.com/photo-1704467324293-0164f7a87187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYW1lcmElMjBlcXVpcG1lbnQlMjByZW50YWx8ZW58MXx8fHwxNzcyNTYzMTY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
            images: [
                "https://images.unsplash.com/photo-1704467324293-0164f7a87187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYW1lcmElMjBlcXVpcG1lbnQlMjByZW50YWx8ZW58MXx8fHwxNzcyNTYzMTY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
                "https://images.unsplash.com/photo-1770411034013-e6cb865ed21a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMHF1YWRjb3B0ZXIlMjBhZXJpYWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzI1NjMxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            ],
            condition: "Excellent",
            demand: "high",
            deposit: 500,
            description: "Professional Sony FX3 Full-Frame Cinema Camera packed with everything you need for a film shoot. Includes 2x batteries, charger, cage, top handle, XLR unit, 64GB CFexpress card, and pelican hard case. Perfect for documentaries, music videos, and short films.",
            included: ["Sony FX3 Body", "XLR-K3M Adapter", "2× Sony NP-FZ100 Batteries", "Multi-battery Charger", "SmallRig Cage Kit", "64GB CFexpress Card", "Pelican 1510 Case"],
            rules: ["No commercial projects without prior notice", "Return clean & in same condition", "Report any damage immediately"],
            ownerInfo: {
                name: "Marcus R.",
                avatar: "MR",
                trustScore: 96,
                ownerRating: 4.9,
                ownerReviews: 57,
                verified: true,
                responseTime: "< 1 hr",
                member: "3 years"
            },
            reviewsList: [
                { name: "Jamie L.", rating: 5, text: "Absolutely pristine gear. Marcus was super helpful and responsive. Will rent again for sure.", time: "2 weeks ago" },
                { name: "Ola M.", rating: 5, text: "Perfect for our short film production. Everything was included and worked flawlessly.", time: "1 month ago" },
                { name: "Sam K.", rating: 4, text: "Great kit, minor scratch on the cage but camera itself was perfect. Quick handover.", time: "2 months ago" }
            ],
            ownedByUser: true,
            views: 342,
            bookings: 18,
            status: "active",
            autoPricing: false
        },
        {
            id: 2,
            title: "Trek Marlin 7 Mountain Bike",
            category: "Sports",
            price: 32,
            rating: 4.91,
            reviews: 87,
            location: "Denver, CO",
            trustScore: 91,
            badge: "Featured",
            image: "https://images.unsplash.com/photo-1578064873281-3734b7f9134d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2UlMjBjeWNsaW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MjU2MzE2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
            images: [
                "https://images.unsplash.com/photo-1578064873281-3734b7f9134d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2UlMjBjeWNsaW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MjU2MzE2N3ww&ixlib=rb-4.1.0&q=80&w=1080"
            ],
            condition: "Good",
            demand: "medium",
            deposit: 200,
            description: "Trek Marlin 7 in excellent condition. 29-inch wheels, 21-speed Shimano drivetrain, hydraulic disc brakes. Perfect for trail riding around Denver's amazing mountain trails. Helmet included.",
            included: ["Trek Marlin 7 Bike", "Lock", "Helmet (M/L)", "Pump & Patch Kit"],
            rules: ["Wear helmet at all times", "No road riding after dark", "Return with clean chain"],
            ownerInfo: {
                name: "Priya S.",
                avatar: "PS",
                trustScore: 91,
                ownerRating: 4.8,
                ownerReviews: 34,
                verified: true,
                responseTime: "< 2 hrs",
                member: "1.5 years"
            },
            reviewsList: [
                { name: "Tom B.", rating: 5, text: "Amazing bike for the trails. Priya was great and gave excellent trail recommendations.", time: "3 days ago" },
                { name: "Nina C.", rating: 5, text: "Exactly as described, very smooth ride. Will definitely rent again.", time: "3 weeks ago" }
            ],
            ownedByUser: false,
            views: 0,
            bookings: 0,
            status: "active",
            autoPricing: false
        },
        {
            id: 3,
            title: "4-Person Camping Bundle",
            category: "Outdoors",
            price: 48,
            rating: 4.88,
            reviews: 64,
            location: "Portland, OR",
            trustScore: 88,
            badge: "New",
            image: "https://images.unsplash.com/photo-1627820988643-8077d82eed7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG91dGRvb3IlMjBnZWFyfGVufDF8fHx8MTc3MjUzMzcyOXww&ixlib=rb-4.1.0&q=80&w=1080",
            images: [
                "https://images.unsplash.com/photo-1627820988643-8077d82eed7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG91dGRvb3IlMjBnZWFyfGVufDF8fHx8MTc3MjUzMzcyOXww&ixlib=rb-4.1.0&q=80&w=1080"
            ],
            condition: "Excellent",
            demand: "medium",
            deposit: 150,
            description: "Complete 4-person camping bundle including tent, sleeping bags, cooking gear, and lanterns. Everything you need for a weekend adventure in the Pacific Northwest.",
            included: ["4-Person Tent", "4× Sleeping Bags", "Camp Stove + Fuel", "Cook Set", "2× Lanterns", "Folding Chairs"],
            rules: ["Clean all gear before returning", "No pets inside the tent", "Report damage immediately"],
            ownerInfo: {
                name: "Chen W.",
                avatar: "CW",
                trustScore: 88,
                ownerRating: 4.8,
                ownerReviews: 29,
                verified: true,
                responseTime: "< 3 hrs",
                member: "2 years"
            },
            reviewsList: [
                { name: "Alex P.", rating: 5, text: "Everything was clean and in great shape. Perfect for our camping trip!", time: "1 week ago" },
                { name: "Mia T.", rating: 4, text: "Great bundle, missing one lantern but Chen sorted it quickly.", time: "3 weeks ago" }
            ],
            ownedByUser: true,
            views: 128,
            bookings: 9,
            status: "active",
            autoPricing: false
        },
        {
            id: 4,
            title: "DJI Mavic 3 Pro Drone",
            category: "Tech",
            price: 120,
            rating: 4.99,
            reviews: 41,
            location: "Austin, TX",
            trustScore: 99,
            badge: "Popular",
            image: "https://images.unsplash.com/photo-1770411034013-e6cb865ed21a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMHF1YWRjb3B0ZXIlMjBhZXJpYWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzI1NjMxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
            images: [
                "https://images.unsplash.com/photo-1770411034013-e6cb865ed21a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMHF1YWRjb3B0ZXIlMjBhZXJpYWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzI1NjMxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            ],
            condition: "Excellent",
            demand: "high",
            deposit: 800,
            description: "DJI Mavic 3 Pro with Hasselblad camera system. Triple-lens setup, 43-min flight time, 15km range. Includes 3 batteries, charging hub, ND filter set, and carrying case. FAA Part 107 waiver available.",
            included: ["DJI Mavic 3 Pro Body", "3× Smart Flight Batteries", "Charging Hub", "RC Pro Remote", "ND Filter Set", "Shoulder Bag"],
            rules: ["Valid pilot license or supervised use only", "No flights above 400ft AGL", "Return with all batteries charged"],
            ownerInfo: {
                name: "Jordan T.",
                avatar: "JT",
                trustScore: 99,
                ownerRating: 5.0,
                ownerReviews: 41,
                verified: true,
                responseTime: "< 30 min",
                member: "2.5 years"
            },
            reviewsList: [
                { name: "Chris B.", rating: 5, text: "Flawless drone. Jordan's instructions were crystal clear. Best rental experience I've had.", time: "5 days ago" },
                { name: "Dana K.", rating: 5, text: "Incredible footage from this thing. Super well maintained.", time: "2 weeks ago" }
            ],
            ownedByUser: false,
            views: 0,
            bookings: 0,
            status: "active",
            autoPricing: false
        },
        {
            id: 5,
            title: "Longboard Surfboard 9'2\"",
            category: "Water Sports",
            price: 38,
            rating: 4.85,
            reviews: 93,
            location: "Santa Cruz, CA",
            trustScore: 87,
            badge: "Featured",
            image: "https://images.unsplash.com/photo-1563179705-035836e831bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJmYm9hcmQlMjBvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc3MjU2MzE2OHww&ixlib=rb-4.1.0&q=80&w=1080",
            images: [
                "https://images.unsplash.com/photo-1563179705-035836e831bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJmYm9hcmQlMjBvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc3MjU2MzE2OHww&ixlib=rb-4.1.0&q=80&w=1080"
            ],
            condition: "Good",
            demand: "medium",
            deposit: 100,
            description: "Classic 9'2\" longboard ideal for cruising and beginner to intermediate surfers. Excellent for the gentle Santa Cruz breaks. Board wax included.",
            included: ["9'2\" Longboard", "Leash", "Board Bag", "Wax"],
            rules: ["Rinse board after use", "No reef breaks", "Notify of any dings immediately"],
            ownerInfo: {
                name: "Sofia M.",
                avatar: "SM",
                trustScore: 87,
                ownerRating: 4.7,
                ownerReviews: 52,
                verified: true,
                responseTime: "< 2 hrs",
                member: "1 year"
            },
            reviewsList: [
                { name: "Jake R.", rating: 5, text: "Perfect board for our beach day. Sofia was super friendly at dropoff.", time: "1 week ago" },
                { name: "Erin S.", rating: 4, text: "Good board, minor dings but nothing affecting the ride.", time: "1 month ago" }
            ],
            ownedByUser: false,
            views: 0,
            bookings: 0,
            status: "active",
            autoPricing: false
        },
        {
            id: 6,
            title: "DeWalt Power Tool Set (12pc)",
            category: "Tools",
            price: 55,
            rating: 4.93,
            reviews: 178,
            location: "Chicago, IL",
            trustScore: 94,
            badge: "Popular",
            image: "https://images.unsplash.com/photo-1770763233593-74dfd0da7bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZHJpbGwlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzI1NjMxNjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
            images: [
                "https://images.unsplash.com/photo-1770763233593-74dfd0da7bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZHJpbGwlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzI1NjMxNjh8MA&ixlib=rb-4.1.0&q=80&w=1080"
            ],
            condition: "Good",
            demand: "medium",
            deposit: 200,
            description: "12-piece DeWalt 20V MAX cordless tool set. Includes drill, circular saw, reciprocating saw, jigsaw, oscillating tool, grinder, and more. All batteries fully charged.",
            included: ["Drill/Driver", "Circular Saw", "Reciprocating Saw", "Jigsaw", "Oscillating Tool", "Grinder", "4× 20V Batteries", "Charger", "Hard Case"],
            rules: ["Return with batteries charged", "No concrete drilling without attachment", "Clean all bits before returning"],
            ownerInfo: {
                name: "Derek O.",
                avatar: "DO",
                trustScore: 94,
                ownerRating: 4.9,
                ownerReviews: 88,
                verified: true,
                responseTime: "< 1 hr",
                member: "4 years"
            },
            reviewsList: [
                { name: "Paul N.", rating: 5, text: "Excellent set, everything worked perfectly for my deck project.", time: "3 days ago" },
                { name: "Rose W.", rating: 5, text: "Better maintained than tools I've rented from hardware stores.", time: "2 weeks ago" }
            ],
            ownedByUser: false,
            views: 0,
            bookings: 0,
            status: "active",
            autoPricing: false
        },
        {
            id: 7,
            title: "E-Scooter Xiaomi Pro 3",
            category: "Tech",
            price: 28,
            rating: 4.82,
            reviews: 56,
            location: "San Francisco, CA",
            trustScore: 85,
            badge: "New",
            image: "https://images.unsplash.com/photo-1721734381621-1adb7da480e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHNjb290ZXIlMjBjaXR5JTIwc3RyZWV0fGVufDF8fHx8MTc3MjU2MzE2OXww&ixlib=rb-4.1.0&q=80&w=1080",
            images: [
                "https://images.unsplash.com/photo-1721734381621-1adb7da480e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHNjb290ZXIlMjBjaXR5JTIwc3RyZWV0fGVufDF8fHx8MTc3MjU2MzE2OXww&ixlib=rb-4.1.0&q=80&w=1080"
            ],
            condition: "Very Good",
            demand: "medium",
            deposit: 150,
            description: "Xiaomi Pro 3 electric scooter — 45km range, 25km/h top speed, folding design. Great for commutes and city exploration around San Francisco. Helmet provided.",
            included: ["Xiaomi Pro 3 Scooter", "Charger", "Helmet (adjustable)", "Phone Mount"],
            rules: ["Wear helmet at all times", "No riding on pedestrian paths", "Return with at least 20% battery"],
            ownerInfo: {
                name: "Lena K.",
                avatar: "LK",
                trustScore: 85,
                ownerRating: 4.7,
                ownerReviews: 31,
                verified: true,
                responseTime: "< 2 hrs",
                member: "8 months"
            },
            reviewsList: [
                { name: "Sam H.", rating: 5, text: "Smooth ride, easy pickup. Perfect for exploring the city!", time: "4 days ago" },
                { name: "Jo P.", rating: 4, text: "Good scooter but battery drained faster than expected.", time: "3 weeks ago" }
            ],
            ownedByUser: false,
            views: 0,
            bookings: 0,
            status: "active",
            autoPricing: false
        },
        {
            id: 8,
            title: "Ocean Kayak Sit-on-Top",
            category: "Water Sports",
            price: 45,
            rating: 4.78,
            reviews: 34,
            location: "Miami, FL",
            trustScore: 82,
            badge: "Featured",
            image: "https://images.unsplash.com/photo-1604520324501-f3349206be5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXlhayUyMGNhbm9lJTIwbGFrZSUyMHdhdGVyJTIwc3BvcnR8ZW58MXx8fHwxNzcyNTYzMTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
            images: [
                "https://images.unsplash.com/photo-1604520324501-f3349206be5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXlhayUyMGNhbm9lJTIwbGFrZSUyMHdhdGVyJTIwc3BvcnR8ZW58MXx8fHwxNzcyNTYzMTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
            ],
            condition: "Good",
            demand: "low",
            deposit: 100,
            description: "Stable Ocean Kayak Malibu Two sit-on-top — great for beginners and experienced paddlers. Perfect for Biscayne Bay and the Miami coastline.",
            included: ["Ocean Kayak", "2× Paddles", "2× Life Vests", "Dry Bag"],
            rules: ["Life vests must be worn", "Stay within 1 mile of shore", "Rinse kayak after saltwater use"],
            ownerInfo: {
                name: "Ivan M.",
                avatar: "IM",
                trustScore: 82,
                ownerRating: 4.6,
                ownerReviews: 19,
                verified: true,
                responseTime: "< 4 hrs",
                member: "6 months"
            },
            reviewsList: [
                { name: "Tina F.", rating: 5, text: "So fun! Ivan was helpful and the kayak was in great shape.", time: "2 weeks ago" }
            ],
            ownedByUser: false,
            views: 0,
            bookings: 0,
            status: "active",
            autoPricing: false
        },
        {
            id: 9,
            title: "Meta Quest 3 VR Headset",
            category: "Tech",
            price: 65,
            rating: 4.95,
            reviews: 29,
            location: "Seattle, WA",
            trustScore: 97,
            badge: "Popular",
            image: "https://images.unsplash.com/photo-1658555012297-edb48f0c2d4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMGhlYWRzZXQlMjBWUiUyMGdhbWluZ3xlbnwxfHx8fDE3NzI1NjMxNzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
            images: [
                "https://images.unsplash.com/photo-1658555012297-edb48f0c2d4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMGhlYWRzZXQlMjBWUiUyMGdhbWluZ3xlbnwxfHx8fDE3NzI1NjMxNzN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            ],
            condition: "Like New",
            demand: "high",
            deposit: 300,
            description: "Meta Quest 3 with 128GB storage, mixed reality, and 40+ pre-installed games. Perfect for parties, demos, and trying out VR. Sanitized between every rental.",
            included: ["Meta Quest 3 Headset", "2× Touch Plus Controllers", "Charging Cable", "Elite Strap", "Carry Case"],
            rules: ["No food or drinks while using", "Adjust IPD before strap tightening", "Report any lens scratches immediately"],
            ownerInfo: {
                name: "Ayo F.",
                avatar: "AF",
                trustScore: 97,
                ownerRating: 5.0,
                ownerReviews: 29,
                verified: true,
                responseTime: "< 1 hr",
                member: "1.5 years"
            },
            reviewsList: [
                { name: "Leo D.", rating: 5, text: "Mind-blowing experience. Ayo even set up the games for us beforehand.", time: "1 week ago" },
                { name: "Zara H.", rating: 5, text: "Immaculate condition, great game selection. Will rent again!", time: "3 weeks ago" }
            ],
            ownedByUser: false,
            views: 0,
            bookings: 0,
            status: "active",
            autoPricing: false
        },
        {
            id: 10,
            title: "Tesla Model 3 – Weekend Rental",
            category: "Vehicles",
            price: 95,
            rating: 4.96,
            reviews: 44,
            location: "Los Angeles, CA",
            trustScore: 95,
            badge: "Popular",
            image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
            images: ["https://images.unsplash.com/photo-1560958089-b8a1929cea89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"],
            condition: "Like New",
            demand: "high",
            deposit: 500,
            description: "2023 Tesla Model 3 Long Range — full charge range of 358 miles. Perfect for weekend trips, road trips, or just experiencing the future of driving. Clean title, no scratches.",
            included: ["Tesla Model 3 LR", "Charging Cable (Level 2)", "Mobile Connector Kit", "Free Supercharger Session"],
            rules: ["Must have valid driver's license", "No smoking inside", "Return with same charge level", "No off-road use"],
            ownerInfo: { name: "Nadia R.", avatar: "NR", trustScore: 95, ownerRating: 4.9, ownerReviews: 44, verified: true, responseTime: "< 1 hr", member: "2 years" },
            reviewsList: [
                { name: "Kevin L.", rating: 5, text: "Incredible car, smooth drive. Nadia was super responsive and flexible.", time: "1 week ago" },
                { name: "Amy S.", rating: 5, text: "Best road trip car ever. Charged up perfectly each night.", time: "3 weeks ago" }
            ],
            ownedByUser: false, views: 0, bookings: 0, status: "active", autoPricing: false
        },
        {
            id: 11,
            title: "Sun Joe Pressure Washer 2300 PSI",
            category: "Home & Garden",
            price: 42,
            rating: 4.87,
            reviews: 61,
            location: "Dallas, TX",
            trustScore: 89,
            badge: "Featured",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
            images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"],
            condition: "Excellent",
            demand: "medium",
            deposit: 120,
            description: "Electric pressure washer ideal for driveways, patios, decks, fences, and cars. Includes 4 interchangeable nozzle tips and a 20-ft high-pressure hose.",
            included: ["Sun Joe SPX3000 Pressure Washer", "20-ft Hose", "4× Nozzle Tips", "Extension Wand", "Foam Cannon"],
            rules: ["Return clean and dry", "No use on vehicles without foam cannon", "Don't point at people"],
            ownerInfo: { name: "Brian M.", avatar: "BM", trustScore: 89, ownerRating: 4.8, ownerReviews: 38, verified: true, responseTime: "< 2 hrs", member: "1 year" },
            reviewsList: [
                { name: "Chris D.", rating: 5, text: "Made my driveway look brand new! Great gear, easy pickup.", time: "5 days ago" },
                { name: "Pam H.", rating: 4, text: "Worked well, foam cannon was a nice bonus.", time: "2 weeks ago" }
            ],
            ownedByUser: false, views: 0, bookings: 0, status: "active", autoPricing: false
        },
        {
            id: 12,
            title: "Yamaha P-125 Digital Piano 88-Key",
            category: "Music & Audio",
            price: 35,
            rating: 4.92,
            reviews: 37,
            location: "Nashville, TN",
            trustScore: 92,
            badge: "New",
            image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
            images: ["https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"],
            condition: "Excellent",
            demand: "medium",
            deposit: 200,
            description: "Yamaha P-125 with weighted 88-key action, 24 voices, and built-in speakers. Ideal for rehearsals, small gigs, and recording sessions. Stand and sustain pedal included.",
            included: ["Yamaha P-125 Keyboard", "Keyboard Stand", "Sustain Pedal", "Power Adapter", "Sheet Music Holder"],
            rules: ["Handle with care — no drinks nearby", "Return in original case", "No modifications to settings"],
            ownerInfo: { name: "Leah C.", avatar: "LC", trustScore: 92, ownerRating: 4.9, ownerReviews: 37, verified: true, responseTime: "< 2 hrs", member: "1.5 years" },
            reviewsList: [
                { name: "Omar J.", rating: 5, text: "Perfect for our recording session. Great feel and sound.", time: "3 days ago" },
                { name: "Emma T.", rating: 5, text: "Excellent piano, weighted keys feel very real.", time: "2 weeks ago" }
            ],
            ownedByUser: false, views: 0, bookings: 0, status: "active", autoPricing: false
        },
        {
            id: 13,
            title: "UPPAbaby Vista Stroller System",
            category: "Kids & Baby",
            price: 22,
            rating: 4.88,
            reviews: 52,
            location: "Boston, MA",
            trustScore: 90,
            badge: "Featured",
            image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
            images: ["https://images.unsplash.com/photo-1555252333-9f8e92e65df9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"],
            condition: "Like New",
            demand: "medium",
            deposit: 150,
            description: "UPPAbaby Vista V2 travel stroller system. All-terrain wheels, full recline bassinet, and toddler seat included. Perfect for family trips. Machine-washable fabrics, always sanitized.",
            included: ["Vista V2 Frame", "Toddler Seat", "Bassinet", "Rain Shield", "Bug Shield", "Carry Bag"],
            rules: ["Clean before returning", "No structural modifications", "Fold flat for transport"],
            ownerInfo: { name: "Claire P.", avatar: "CP", trustScore: 90, ownerRating: 4.8, ownerReviews: 30, verified: true, responseTime: "< 3 hrs", member: "1 year" },
            reviewsList: [
                { name: "Raj B.", rating: 5, text: "Saved our trip! Spotless stroller, easy to fold.", time: "1 week ago" },
                { name: "Kate W.", rating: 4, text: "Great stroller but one wheel needed air. Claire was quick to fix.", time: "1 month ago" }
            ],
            ownedByUser: false, views: 0, bookings: 0, status: "active", autoPricing: false
        },
        {
            id: 14,
            title: "Ruffwear Dog Hiking Pack + Accessories",
            category: "Pet Gear",
            price: 18,
            rating: 4.83,
            reviews: 28,
            location: "Portland, OR",
            trustScore: 84,
            badge: "New",
            image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
            images: ["https://images.unsplash.com/photo-1587300003388-59208cc962cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"],
            condition: "Good",
            demand: "low",
            deposit: 60,
            description: "Ruffwear Approach Pack with saddle bags for medium to large dogs. Includes collapsible bowls, first aid kit, and reflective safety vest. Perfect for trail days with your pup.",
            included: ["Ruffwear Approach Pack (M/L)", "2× Collapsible Bowls", "Dog First Aid Kit", "Reflective Safety Vest", "Booties (2 pairs)"],
            rules: ["Wash pack before returning", "Check fit guide for sizing", "Report any strap damage"],
            ownerInfo: { name: "Tyler G.", avatar: "TG", trustScore: 84, ownerRating: 4.7, ownerReviews: 17, verified: true, responseTime: "< 4 hrs", member: "8 months" },
            reviewsList: [
                { name: "Hana K.", rating: 5, text: "My dog loved it! Pack was clean and all accessories included.", time: "2 weeks ago" },
                { name: "Pete N.", rating: 4, text: "Good quality gear. Took a minute to size correctly.", time: "1 month ago" }
            ],
            ownedByUser: false, views: 0, bookings: 0, status: "active", autoPricing: false
        },
        {
            id: 15,
            title: "Olympic Barbell + Weight Set (300 lb)",
            category: "Fitness",
            price: 30,
            rating: 4.90,
            reviews: 45,
            location: "Phoenix, AZ",
            trustScore: 91,
            badge: "Popular",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
            images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"],
            condition: "Good",
            demand: "medium",
            deposit: 100,
            description: "300 lb Olympic barbell and weight plate set with rubber hex dumbbells ranging from 5-50 lb. Ideal for home gym setups, event training, or a weekend lifting session.",
            included: ["7ft Olympic Bar", "300 lb Plate Set", "Spring Collars", "Rubber Hex Dumbbells 5–50 lb", "Weight Tree"],
            rules: ["Use rubber mats (not included)", "No dropping weights without mats", "Return in original weight tree arrangement"],
            ownerInfo: { name: "Dion A.", avatar: "DA", trustScore: 91, ownerRating: 4.9, ownerReviews: 45, verified: true, responseTime: "< 1 hr", member: "2.5 years" },
            reviewsList: [
                { name: "Jess M.", rating: 5, text: "Perfect for my home gym experiment. Delivered on time and in great shape.", time: "1 week ago" },
                { name: "Luis R.", rating: 5, text: "Great weight set. Exactly what I needed for contest prep.", time: "3 weeks ago" }
            ],
            ownedByUser: false, views: 0, bookings: 0, status: "active", autoPricing: false
        }
    ],

    rentals: [
        {
            id: "R001",
            listingId: 2,
            item: "Trek Marlin 7 Mountain Bike",
            owner: "Priya S.",
            dates: "Mar 8-11, 2026",
            total: 128,
            status: "upcoming",
            image: "https://images.unsplash.com/photo-1578064873281-3734b7f9134d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2UlMjBjeWNsaW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MjU2MzE2N3ww&ixlib=rb-4.1.0&q=80&w=400"
        },
        {
            id: "R002",
            listingId: 6,
            item: "DeWalt Power Tool Set",
            owner: "Derek O.",
            dates: "Feb 22-24, 2026",
            total: 165,
            status: "completed",
            image: "https://images.unsplash.com/photo-1770763233593-74dfd0da7bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZHJpbGwlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzI1NjMxNjh8MA&ixlib=rb-4.1.0&q=80&w=400"
        },
        {
            id: "R003",
            listingId: 5,
            item: "Longboard Surfboard 9ft",
            owner: "Sofia M.",
            dates: "Feb 10-12, 2026",
            total: 114,
            status: "completed",
            image: "https://images.unsplash.com/photo-1563179705-035836e831bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJmYm9hcmQlMjBvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc3MjU2MzE2OHww&ixlib=rb-4.1.0&q=80&w=400"
        }
    ],

    messages: [
        { id: 1, from: "Alex K.", item: "Sony FX3 Kit", message: "Hi! Is the kit available March 15-17?", time: "5m ago", unread: true },
        { id: 2, from: "Sam L.", item: "Camping Bundle", message: "Thanks so much, everything was perfect!", time: "2h ago", unread: true },
        { id: 3, from: "Priya S.", item: "Mountain Bike", message: "See you at the pickup point at 9am!", time: "1d ago", unread: false }
    ],

    earningsData: [
        { month: "Oct", earnings: 210 },
        { month: "Nov", earnings: 340 },
        { month: "Dec", earnings: 290 },
        { month: "Jan", earnings: 480 },
        { month: "Feb", earnings: 390 },
        { month: "Mar", earnings: 570 }
    ],

    user: {
        firstName: "Jordan",
        lastName: "Davis",
        trustScore: 92,
        topRank: "Top 8%",
        verifications: [
            { label: "Email Address", done: true, points: "+10" },
            { label: "Phone Number", done: true, points: "+10" },
            { label: "Government ID", done: true, points: "+25" },
            { label: "Payment Method", done: true, points: "+15" },
            { label: "LinkedIn Profile", done: true, points: "+8" },
            { label: "Facebook Profile", done: false, points: "+8" },
            { label: "Instagram Profile", done: false, points: "+8" }
        ]
    },
    favorites: [],
    notifications: []
};

export default initialData;

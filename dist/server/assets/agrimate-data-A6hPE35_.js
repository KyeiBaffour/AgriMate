const listings = [
  { id: "L-2041", farmer: "Akosua Mensah", location: "Ejura, Ashanti", crop: "Maize", grade: "A", qtyBags: 48, pricePerBag: 320, postedAgo: "2h ago", status: "offered" },
  { id: "L-2039", farmer: "Kwame Boateng", location: "Mampong, Ashanti", crop: "Maize", grade: "B", qtyBags: 30, pricePerBag: 280, postedAgo: "5h ago", status: "open" },
  { id: "L-2035", farmer: "Yaa Asantewaa", location: "Offinso, Ashanti", crop: "Maize", grade: "A", qtyBags: 72, pricePerBag: 335, postedAgo: "1d ago", status: "accepted" },
  { id: "L-2030", farmer: "Kojo Owusu", location: "Asante Akim, Ashanti", crop: "Maize", grade: "A", qtyBags: 60, pricePerBag: 330, postedAgo: "2d ago", status: "in_transit" }
];
const offers = [
  { id: "O-901", listingId: "L-2041", buyer: "Premium Mills Ltd.", pricePerBag: 335, qtyBags: 48, pickupBy: "Tomorrow, 10am", note: "Grade A bonus included" },
  { id: "O-902", listingId: "L-2041", buyer: "Ashanti Aggregators", pricePerBag: 320, qtyBags: 40, pickupBy: "Thu, 8am" }
];
const jobs = [
  { id: "J-551", listingId: "L-2035", from: "Offinso", to: "Kumasi Central Mkt.", distanceKm: 42, payout: 180, status: "available", qrCode: "QR-AGM-551" },
  { id: "J-548", listingId: "L-2030", from: "Asante Akim", to: "Tema Port", distanceKm: 268, payout: 720, status: "picked_up", qrCode: "QR-AGM-548" }
];
const marketPrices = [
  { crop: "Maize (Grade A)", today: 335, delta: 2.4 },
  { crop: "Maize (Grade B)", today: 285, delta: -1.1 },
  { crop: "Maize (Grade C)", today: 230, delta: 0.3 }
];
const formatGhs = (n) => `GH₵${n.toLocaleString("en-GH")}`;
export {
  formatGhs as f,
  jobs as j,
  listings as l,
  marketPrices as m,
  offers as o
};

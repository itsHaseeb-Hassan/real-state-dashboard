

export const properties = [
  { id: "p1", title: "Modern Villa in DHA", type: "house", price: 35000000, location: "DHA Phase 6, Lahore", beds: 5, baths: 4, area: 4500, description: "Beautiful modern villa with spacious rooms and a garden.", status: "available", agentId: "a1", createdAt: "2026-02-10" },
  { id: "p2", title: "Luxury Apartment", type: "apartment", price: 12000000, location: "Gulberg III, Lahore", beds: 3, baths: 2, area: 1800, description: "Fully furnished luxury apartment with city views.", status: "available", agentId: "a2", createdAt: "2026-02-08" },
  { id: "p3", title: "Commercial Plot", type: "plot", price: 50000000, location: "Bahria Town, Lahore", beds: 0, baths: 0, area: 10000, description: "Prime commercial plot on main boulevard.", status: "available", agentId: "a1", createdAt: "2026-02-05" },
  { id: "p4", title: "Family Home", type: "house", price: 22000000, location: "Johar Town, Lahore", beds: 4, baths: 3, area: 3200, description: "Spacious family home near schools and parks.", status: "sold", agentId: "a3", createdAt: "2026-01-28" },
  { id: "p5", title: "Studio Apartment", type: "apartment", price: 5500000, location: "Model Town, Lahore", beds: 1, baths: 1, area: 650, description: "Cozy studio apartment perfect for singles.", status: "rented", agentId: "a2", createdAt: "2026-01-20" },
  { id: "p6", title: "Residential Plot", type: "plot", price: 15000000, location: "DHA Phase 8, Lahore", beds: 0, baths: 0, area: 5000, description: "Ideal residential plot in a gated community.", status: "available", agentId: "a3", createdAt: "2026-01-15" },
  { id: "p7", title: "Penthouse Suite", type: "apartment", price: 28000000, location: "Mall Road, Lahore", beds: 4, baths: 3, area: 3000, description: "Luxurious penthouse with rooftop terrace.", status: "available", agentId: "a1", createdAt: "2026-02-12" },
  { id: "p8", title: "Cottage House", type: "house", price: 18000000, location: "Cantt, Lahore", beds: 3, baths: 2, area: 2400, description: "Charming cottage style house with garden.", status: "rented", agentId: "a2", createdAt: "2026-02-01" },
];

export const agents = [
  { id: "a1", name: "Ahmed Khan", email: "ahmed@realestate.pk", phone: "+92 300 1234567", photo: "", propertiesCount: 3 },
  { id: "a2", name: "Sara Ali", email: "sara@realestate.pk", phone: "+92 321 9876543", photo: "", propertiesCount: 3 },
  { id: "a3", name: "Hassan Raza", email: "hassan@realestate.pk", phone: "+92 333 5551234", photo: "", propertiesCount: 2 },
];

export const inquiries = [
  { id: "i1", name: "Ali Hussain", email: "ali@gmail.com", phone: "+92 301 1112233", propertyTitle: "Modern Villa in DHA", message: "I am interested in this property. Can I schedule a visit?", date: "2026-02-14", status: "new" },
  { id: "i2", name: "Fatima Noor", email: "fatima@gmail.com", phone: "+92 312 4445566", propertyTitle: "Luxury Apartment", message: "What is the monthly rent for this apartment?", date: "2026-02-13", status: "read" },
  { id: "i3", name: "Usman Tariq", email: "usman@gmail.com", phone: "+92 345 7778899", propertyTitle: "Commercial Plot", message: "Is the price negotiable? I want to buy for my business.", date: "2026-02-12", status: "replied" },
  { id: "i4", name: "Ayesha Malik", email: "ayesha@gmail.com", phone: "+92 300 2223344", propertyTitle: "Family Home", message: "Is this property still available?", date: "2026-02-11", status: "new" },
  { id: "i5", name: "Bilal Ahmed", email: "bilal@gmail.com", phone: "+92 321 5556677", propertyTitle: "Penthouse Suite", message: "I want to see the penthouse. Please share the details.", date: "2026-02-15", status: "new" },
];

export const recentActivity = [
  { id: 1, text: "New property 'Penthouse Suite' added", time: "2 hours ago" },
  { id: 2, text: "Inquiry from Bilal Ahmed received", time: "3 hours ago" },
  { id: 3, text: "Property 'Family Home' marked as sold", time: "1 day ago" },
  { id: 4, text: "Agent Hassan Raza updated profile", time: "2 days ago" },
  { id: 5, text: "New inquiry from Ayesha Malik", time: "3 days ago" },
];

export const monthlyInquiries = [
  { month: "Sep", count: 8 },
  { month: "Oct", count: 12 },
  { month: "Nov", count: 15 },
  { month: "Dec", count: 10 },
  { month: "Jan", count: 18 },
  { month: "Feb", count: 5 },
];

export const propertyTypeData = [
  { name: "Houses", value: 3, fill: "hsl(var(--primary))" },
  { name: "Apartments", value: 3, fill: "hsl(210 70% 55%)" },
  { name: "Plots", value: 2, fill: "hsl(150 60% 45%)" },
];
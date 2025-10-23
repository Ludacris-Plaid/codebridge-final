import apartment1 from "@/assets/apartment-1.jpg";
import apartment2 from "@/assets/apartment-2.jpg";
import apartment3 from "@/assets/apartment-3.jpg";
import apartment4 from "@/assets/apartment-4.jpg";
import apartment5 from "@/assets/apartment-5.jpg";
import apartment6 from "@/assets/apartment-6.jpg";

export interface Rental {
  id: number;
  address: string;
  bedrooms: number;
  bathrooms: number;
  rent: number;
  marketRent: number;
  images: string[];
  description: string;
  amenities: string[];
  available: boolean;
}

export const rentals: Rental[] = [
  {
    id: 1,
    address: "10125 109 St NW, Edmonton",
    bedrooms: 1,
    bathrooms: 1,
    rent: 675,
    marketRent: 1000,
    images: [apartment1, apartment3, apartment5],
    description: "Welcome to this bright and inviting one-bedroom apartment in the heart of downtown Edmonton. This cozy home features beautiful hardwood floors, large windows that flood the space with natural light, and a modern kitchen with stainless steel appliances. Perfect for professionals or newcomers starting their journey in Edmonton.",
    amenities: ["Hardwood Floors", "In-Suite Laundry", "Heat Included", "Secured Entry", "Transit Access"],
    available: true,
  },
  {
    id: 2,
    address: "10310 Jasper Ave, Edmonton",
    bedrooms: 2,
    bathrooms: 1,
    rent: 900,
    marketRent: 1350,
    images: [apartment2, apartment4, apartment6],
    description: "Discover comfortable living in this spacious two-bedroom apartment with stunning city views. This well-maintained unit offers an open-concept living area, generous bedroom sizes, and a renovated bathroom. Located near shopping, dining, and public transportation, this home provides both convenience and comfort for families or roommates.",
    amenities: ["City Views", "Storage Locker", "Parking Available", "Pet Friendly", "On-Site Management"],
    available: true,
  },
  {
    id: 3,
    address: "10135 100 St NW, Edmonton",
    bedrooms: 2,
    bathrooms: 1,
    rent: 850,
    marketRent: 1275,
    images: [apartment4, apartment1, apartment3],
    description: "This charming two-bedroom apartment offers the perfect blend of comfort and affordability. With updated fixtures, ample closet space, and a well-appointed kitchen, this home is ideal for small families or individuals seeking extra space. The building's quiet atmosphere and friendly community make it a wonderful place to call home.",
    amenities: ["Updated Kitchen", "Bike Storage", "Laundry Facilities", "Emergency Services Nearby", "Community Room"],
    available: true,
  },
  {
    id: 4,
    address: "10303 107 St NW, Edmonton",
    bedrooms: 3,
    bathrooms: 2,
    rent: 1200,
    marketRent: 1800,
    images: [apartment6, apartment2, apartment5],
    description: "Experience spacious family living in this exceptional three-bedroom, two-bathroom apartment. This generous unit features separate living and dining areas, two full bathrooms, and plenty of room for growing families. With nearby schools, parks, and community services, this home supports both comfort and connection to the community.",
    amenities: ["2 Full Bathrooms", "Balcony", "Family Sized", "Near Schools", "Playground Access"],
    available: true,
  },
  {
    id: 5,
    address: "10050 Jasper Ave, Edmonton",
    bedrooms: 1,
    bathrooms: 1,
    rent: 625,
    marketRent: 950,
    images: [apartment3, apartment5, apartment1],
    description: "Start your Edmonton journey in this affordable and welcoming one-bedroom apartment. Featuring a bright living space, efficient layout, and all essential amenities, this home is perfect for newcomers to Canada or individuals seeking quality affordable housing. The convenient location puts you within walking distance of downtown services and employment opportunities.",
    amenities: ["Affordable", "Downtown Location", "Transit Pass Available", "Support Services Nearby", "Move-in Ready"],
    available: true,
  },
  {
    id: 6,
    address: "10240 124 St NW, Edmonton",
    bedrooms: 2,
    bathrooms: 1,
    rent: 875,
    marketRent: 1300,
    images: [apartment5, apartment4, apartment2],
    description: "Embrace comfortable living in this well-maintained two-bedroom apartment. With its thoughtful layout, modern updates, and warm atmosphere, this home welcomes you with open arms. The building's supportive community and proximity to essential services make it an ideal choice for families establishing their roots in Edmonton.",
    amenities: ["Community Garden", "Workshop Space", "Cultural Activities", "Language Support", "Family Focused"],
    available: true,
  },
  {
    id: 7,
    address: "10142 104 St NW, Edmonton",
    bedrooms: 3,
    bathrooms: 2,
    rent: 1150,
    marketRent: 1725,
    images: [apartment1, apartment6, apartment4],
    description: "Welcome home to this beautiful three-bedroom apartment designed with families in mind. Featuring two full bathrooms, generous living space, and thoughtful touches throughout, this home provides the comfort and space your family deserves. Located in a supportive community with access to schools and recreational facilities.",
    amenities: ["3 Bedrooms", "2 Bathrooms", "Near Recreation Center", "Family Support Programs", "Safe Neighborhood"],
    available: true,
  },
  {
    id: 8,
    address: "10154 103 St NW, Edmonton",
    bedrooms: 2,
    bathrooms: 1,
    rent: 825,
    marketRent: 1250,
    images: [apartment2, apartment3, apartment6],
    description: "Discover your new home in this inviting two-bedroom apartment that combines affordability with comfort. The well-designed space includes modern amenities and a welcoming atmosphere, perfect for individuals or couples starting fresh in Edmonton. With its excellent location and supportive community, this apartment helps you build your Canadian dream.",
    amenities: ["Newcomer Friendly", "Settlement Services", "ESL Classes Nearby", "Job Training Access", "Community Support"],
    available: true,
  },
];

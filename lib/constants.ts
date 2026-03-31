export const COMPANY = {
  name: "Earth & Sun, LLC",
  shortName: "Earth & Sun",
  tagline: "Anything on the Earth or under the sun.",
  phone: "(304) 312-9295",
  phoneHref: "tel:+13043129295",
  email: "info@earthandsunwv.com",
  address: {
    street: "1610 Warwood Ave Suite# 203",
    city: "Wheeling",
    state: "WV",
    zip: "26003",
    full: "1610 Warwood Ave Suite# 203, Wheeling, WV 26003",
  },
  hours: {
    weekday: "Monday – Friday: 7:00 AM – 5:00 PM",
    weekend: "Saturday – Sunday: Closed",
  },
  yearsInBusiness: 16,
  googleRating: 5.0,
  googleReviewCount: 4,
  geo: { lat: 40.0794, lng: -80.7209 },
  social: {
    yelp: "https://www.yelp.com/biz/earth-and-sun-services-wheeling-2",
  },
} as const;

export const SERVICE_AREAS = [
  "Wheeling",
  "Elm Grove",
  "Triadelphia",
  "Valley Grove",
  "Warwood",
  "Woodsdale",
  "Bethlehem",
  "Bellaire, OH",
  "St. Clairsville, OH",
  "Moundsville",
  "Glen Dale",
  "McMechen",
  "Cameron",
  "New Martinsville",
  "Weirton",
] as const;

export const SERVICES = [
  {
    id: "hvac-installation",
    title: "HVAC Installation",
    description:
      "Complete heating and cooling system installation — furnaces, air conditioners, heat pumps, and ductless mini-splits sized and installed to perform for decades.",
    icon: "Thermometer",
  },
  {
    id: "heating-repair",
    title: "Heating Repair",
    description:
      "Fast, accurate furnace and heating system diagnostics. We service all brands and get your heat back on — often in a single visit.",
    icon: "Flame",
  },
  {
    id: "ac-repair",
    title: "AC Repair",
    description:
      "Air conditioning repair when you need it most. Expert troubleshooting, refrigerant recharge, compressor replacement, and full system restoration.",
    icon: "Snowflake",
  },
  {
    id: "hvac-maintenance",
    title: "HVAC Maintenance",
    description:
      "Seasonal tune-ups, filter replacements, and comprehensive system inspections that prevent breakdowns and extend equipment life.",
    icon: "Wrench",
  },
  {
    id: "refrigeration",
    title: "Refrigeration Service",
    description:
      "Commercial and residential refrigeration repair, maintenance, and installation. Walk-in coolers, reach-ins, and specialty equipment.",
    icon: "Refrigerator",
  },
  {
    id: "subzero-wolf",
    title: "Sub-Zero & Wolf Service",
    description:
      "Factory Authorized service for Sub-Zero refrigerators and Wolf cooking appliances. Genuine parts, factory-trained technicians, warranty work.",
    icon: "Award",
  },
  {
    id: "indoor-air-quality",
    title: "Indoor Air Quality",
    description:
      "Duct cleaning, air purification systems, humidity control, and ventilation improvements for healthier indoor air.",
    icon: "Wind",
  },
  {
    id: "emergency-service",
    title: "Emergency Service",
    description:
      "When your system goes down, we respond fast. Emergency HVAC repair to keep your home safe and comfortable.",
    icon: "Siren",
  },
  {
    id: "equipment-sales",
    title: "Equipment Sales",
    description:
      "Expert guidance on new HVAC systems from top manufacturers. We help you choose the right equipment for your home and budget.",
    icon: "ShoppingBag",
  },
] as const;

export const TESTIMONIALS = [
  {
    text: "Excellent selection of equipment. They helped us choose the right system for our house and the install was flawless. Really know their stuff.",
    author: "Verified Customer",
    source: "Google Review",
    rating: 5,
  },
  {
    text: "Very friendly, professional, and even nice to my dog! Hard to find that kind of service these days. They fixed our AC fast and fair.",
    author: "Wheeling Homeowner",
    source: "Google Review",
    rating: 5,
  },
  {
    text: "Our Sub-Zero stopped cooling and nobody in the area could touch it. Earth & Sun had it diagnosed and fixed the same week with factory parts. Lifesavers.",
    author: "Ohio Valley Resident",
    source: "Verified Customer",
    rating: 5,
  },
  {
    text: "Called on a Friday when our furnace quit. They came out that afternoon. Professional, honest, and got us back up and running before the weekend cold hit.",
    author: "Warwood Homeowner",
    source: "Verified Customer",
    rating: 5,
  },
  {
    text: "Had them service our Wolf range and Sub-Zero fridge — both running perfectly now. It is so rare to find an authorized service center this close. Highly recommend.",
    author: "Triadelphia Customer",
    source: "Verified Customer",
    rating: 5,
  },
] as const;

export const FAQS = [
  {
    question: "Are you a factory authorized Sub-Zero and Wolf service center?",
    answer:
      "Yes. Earth & Sun, LLC is a Factory Authorized Sub-Zero and Wolf Service Centre. Our technicians are factory-trained and we use only genuine parts for all repairs and maintenance on Sub-Zero refrigerators, freezers, and Wolf ranges, cooktops, and ovens.",
  },
  {
    question: "Do you offer emergency HVAC service?",
    answer:
      "Yes, we understand that heating and cooling emergencies don't wait. Contact us at (304) 312-9295 and we will work to get your system repaired as quickly as possible.",
  },
  {
    question: "What brands of HVAC equipment do you install and service?",
    answer:
      "We install and service all major HVAC brands. For luxury appliances, we are the factory authorized service center for Sub-Zero and Wolf products. Contact us with your specific brand and we will let you know how we can help.",
  },
  {
    question: "How much does a furnace replacement cost in Wheeling, WV?",
    answer:
      "Furnace replacement costs vary based on your home's size, the efficiency rating you choose, and ductwork condition. We provide free consultations and transparent quotes. Call us at (304) 312-9295 to schedule an assessment.",
  },
  {
    question: "How often should I have my HVAC system serviced?",
    answer:
      "We recommend a professional tune-up at least twice a year — once before heating season and once before cooling season. Regular maintenance prevents costly breakdowns, improves efficiency, and extends the life of your system.",
  },
  {
    question: "What areas in the Ohio Valley do you cover?",
    answer:
      "We serve the greater Wheeling area and Ohio Valley, including Wheeling, Elm Grove, Triadelphia, Valley Grove, Warwood, Bellaire (OH), St. Clairsville (OH), Moundsville, Glen Dale, McMechen, Weirton, and surrounding communities in Ohio County, WV and Belmont County, OH.",
  },
  {
    question: "Can you repair my Wolf range or cooktop?",
    answer:
      "Absolutely. As a Factory Authorized Wolf Service Centre, we handle all Wolf appliance repairs including ranges, cooktops, ovens, and ventilation hoods. We use genuine Wolf parts and our technicians are factory-trained.",
  },
  {
    question: "Do you sell and install new HVAC systems?",
    answer:
      "Yes, we offer complete HVAC sales and installation services. We will assess your home's needs, recommend the right equipment from top manufacturers, and handle the full installation. We also offer consultations for new construction projects.",
  },
] as const;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Sub-Zero & Wolf", href: "#luxury" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

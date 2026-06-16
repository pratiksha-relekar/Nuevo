export const cities = [
  'Mumbai',
  'Pune',
  'Delhi NCR',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Lucknow',
  'Chandigarh',
  'Kochi',
  'Indore',
  'Nagpur',
  'PCMC',
]

export const budgetChips = [
  { id: 'under5k', label: 'Under ₹5k', min: 0, max: 5000 },
  { id: '5k-15k', label: '₹5k - ₹15k', min: 5000, max: 15000 },
  { id: '15k-30k', label: '₹15k - ₹30k', min: 15000, max: 30000 },
  { id: '30k-1l', label: '₹30k - ₹1L', min: 30000, max: 100000 },
  { id: 'above1l', label: 'Above ₹1L', min: 100000, max: null },
]

export const rentBrands = [
  'Apple',
  'Dell',
  'HP',
  'Lenovo',
  'ASUS',
  'Epson',
  'Canon',
  'Samsung',
  'LG',
]

export const rentSpecs = [
  'Intel i5',
  'Intel i7',
  '8GB RAM',
  '16GB RAM',
  '32GB RAM',
  '4K Display',
]

export const rentalPlans = [
  {
    id: '1m',
    duration: '1 Month',
    description: 'Flexible short-term rental',
    discount: 0,
    popular: false,
  },
  {
    id: '3m',
    duration: '3 Months',
    description: 'Save 10% on monthly rent',
    discount: 10,
    popular: true,
  },
  {
    id: '6m',
    duration: '6 Months',
    description: 'Save 15% on monthly rent',
    discount: 15,
    popular: false,
  },
  {
    id: '12m',
    duration: '12 Months',
    description: 'Save 25% — best value',
    discount: 25,
    popular: false,
  },
]

export const howItWorksSteps = [
  {
    step: 1,
    title: 'Browse & Select',
    description: 'Search products by city or pin code, pick your device and rental plan.',
  },
  {
    step: 2,
    title: 'Complete KYC',
    description: 'Upload ID proof and address documents for quick verification.',
  },
  {
    step: 3,
    title: 'Pay Online',
    description: 'Secure payment for deposit and first month rental via UPI or card.',
  },
  {
    step: 4,
    title: 'Doorstep Delivery',
    description: 'Get your device delivered and installed at your preferred address.',
  },
]

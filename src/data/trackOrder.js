export const demoTrackOrder = {
  orderId: 'NR123456',
  productName: 'Sony Alpha Camera',
  rentalStatus: 'In Transit',
  orderDate: '16 June 2026',
  rentalPeriod: '20 June 2026 – 25 June 2026',
  expectedDeliveryDate: '18 June 2026',
  address: 'Flat 402, Skyline Apartments, Baner, Pune, Maharashtra - 411045',
  securityDeposit: 5000,
  rentalCost: 1500,
  paymentStatus: 'Paid',
  customer: {
    name: 'Rahul Sharma',
    phone: '8080808964',
    email: 'rahul.sharma@email.com',
  },
  delivery: {
    courierName: 'BlueDart Express',
    trackingNumber: 'BD784512369IN',
    trackingUrl: 'https://www.bluedart.com/track',
  },
  timeline: [
    { id: 'placed', label: 'Order Placed', status: 'completed' },
    { id: 'payment', label: 'Payment Confirmed', status: 'completed' },
    { id: 'approved', label: 'Order Approved', status: 'completed' },
    { id: 'shipped', label: 'Item Shipped', status: 'active' },
    { id: 'delivered', label: 'Delivered', status: 'pending' },
    { id: 'return-scheduled', label: 'Return Scheduled', status: 'pending' },
    { id: 'return-completed', label: 'Return Completed', status: 'pending' },
    { id: 'deposit-refunded', label: 'Deposit Refunded', status: 'pending' },
  ],
}

export function findOrderById(orderId) {
  const normalized = orderId.trim().toUpperCase()
  if (!normalized) return null
  if (normalized === demoTrackOrder.orderId || normalized === '#NR123456' || normalized === 'NR123456') {
    return demoTrackOrder
  }
  return null
}

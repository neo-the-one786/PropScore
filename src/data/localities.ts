export interface Locality {
  id: string;
  name: string;
  distance: string;
  propertyCount: number;
  image: string;
}

export const localities: Locality[] = [
  { id: 'patia', name: 'Patia', distance: '1.2 km', propertyCount: 50, image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80' },
  { id: 'kalinga-nagar', name: 'Kalinga Nagar', distance: '2.4 km', propertyCount: 35, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80' },
  { id: 'saheed-nagar', name: 'Saheed Nagar', distance: '3.6 km', propertyCount: 28, image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80' },
  { id: 'nayapalli', name: 'Nayapalli', distance: '4.1 km', propertyCount: 22, image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80' },
  { id: 'jaydev-vihar', name: 'Jaydev Vihar', distance: '5.2 km', propertyCount: 18, image: 'https://images.unsplash.com/photo-1600573472556-e636c2acda9e?w=400&q=80' },
  { id: 'rasulgarh', name: 'Rasulgarh', distance: '6.0 km', propertyCount: 20, image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80' },
  { id: 'chandrasekharpur', name: 'Chandrasekharpur', distance: '3.8 km', propertyCount: 15, image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80' },
  { id: 'sanjay-palace', name: 'Sanjay Palace', distance: '7.5 km', propertyCount: 12, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80' },
];

export interface Review {
  id: string;
  reviewerId: string;
  reviewerName: string;
  reviewerRole: string;
  targetId: string;
  rating: number;
  text: string;
  date: string;
}

export const reviews: Review[] = [
  { id: 'r1', reviewerId: 'akshat', reviewerName: 'Akshat Mishra', reviewerRole: 'Tenant', targetId: 'anushka', rating: 5, text: 'Very cooperative and quick in response. Great experience!', date: '10 May 2025' },
  { id: 'r2', reviewerId: 'pallavi', reviewerName: 'Pallavi Mohanty', reviewerRole: 'Proprietor', targetId: 'akshat', rating: 5, text: 'Excellent tenant! Pays rent on time and takes good care of the flat. Highly recommended.', date: '12 May 2025' },
  { id: 'r3', reviewerId: 'anushka', reviewerName: 'Anushka Sharma', reviewerRole: 'Proprietor', targetId: 'monalisha', rating: 5, text: 'Very professional and helpful throughout the process.', date: '11 May 2025' },
  { id: 'r4', reviewerId: 'shejal', reviewerName: 'Shejal Mishra', reviewerRole: 'Tenant', targetId: 'anushka', rating: 4, text: 'Good landlord, responsive to maintenance requests.', date: '8 May 2025' },
  { id: 'r5', reviewerId: 'sohan', reviewerName: 'Sohan Patnaik', reviewerRole: 'Tenant', targetId: 'monalisha', rating: 5, text: 'Found me the perfect flat within my budget. Highly recommended!', date: '5 May 2025' },
  { id: 'r6', reviewerId: 'amit', reviewerName: 'Amit Gosh', reviewerRole: 'Tenant', targetId: 'anushka', rating: 4, text: 'Property is well-maintained. Good experience overall.', date: '3 May 2025' },
];

export const getReviewsForUser = (userId: string): Review[] => reviews.filter(r => r.targetId === userId);

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'match' | 'payment' | 'visit' | 'message' | 'agreement' | 'request';
  icon: string;
}

export const notifications: Notification[] = [
  { id: 'n1', title: 'New Property Match', message: '94% match found in Patia for your requirements', time: '2 min ago', read: false, type: 'match', icon: '🏠' },
  { id: 'n2', title: 'Payment Due', message: 'Rent payment of ₹15,000 due in 2 days', time: '1 hour ago', read: false, type: 'payment', icon: '💰' },
  { id: 'n3', title: 'Visit Scheduled', message: 'Visit confirmed for 2 BHK at Patia tomorrow at 6 PM', time: '3 hours ago', read: true, type: 'visit', icon: '📅' },
  { id: 'n4', title: 'New Message', message: 'Anushka Sharma sent you a message', time: '5 hours ago', read: true, type: 'message', icon: '💬' },
  { id: 'n5', title: 'Agreement Sent', message: 'Rental agreement for 2 BHK Patia has been sent', time: 'Yesterday', read: true, type: 'agreement', icon: '📄' },
  { id: 'n6', title: 'Request Accepted', message: 'Your property request has been accepted', time: 'Yesterday', read: true, type: 'request', icon: '✅' },
];

export interface Payment {
  id: string;
  tenantId: string;
  proprietorId: string;
  propertyId: string;
  amount: number;
  description: string;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
  dueDate: string;
}

export const payments: Payment[] = [
  { id: 'pay-1', tenantId: 'shejal', proprietorId: 'anushka', propertyId: 'prop-1', amount: 15000, description: 'Rent for May 2025', date: '1 May 2025', status: 'paid', dueDate: '1 May 2025' },
  { id: 'pay-2', tenantId: 'amit', proprietorId: 'anushka', propertyId: 'prop-15', amount: 10000, description: 'Rent for May 2025', date: '', status: 'pending', dueDate: '1 Jun 2025' },
  { id: 'pay-3', tenantId: 'sohan', proprietorId: 'anushka', propertyId: 'prop-3', amount: 10000, description: 'Rent for May 2025', date: '1 May 2025', status: 'paid', dueDate: '1 May 2025' },
  { id: 'pay-4', tenantId: 'pallavi', proprietorId: 'anushka', propertyId: 'prop-16', amount: 15000, description: 'Rent for May 2025', date: '', status: 'pending', dueDate: '28 May 2025' },
  { id: 'pay-5', tenantId: 'akshat', proprietorId: 'anushka', propertyId: 'prop-9', amount: 50000, description: 'Rent payment for May 2025', date: '1 May 2025', status: 'paid', dueDate: '1 May 2025' },
];

export interface SocialPost {
  id: string;
  userId: string;
  userName: string;
  userInitials: string;
  type: 'need-flat' | 'has-flat' | 'flatmate' | 'pg';
  description: string;
  locality: string;
  budget?: string;
}

export const socialPosts: SocialPost[] = [
  { id: 'sp-1', userId: 'anjali', userName: 'Anjali', userInitials: 'AN', type: 'need-flat', description: 'Need flat', locality: 'Patia, BBSR' },
  { id: 'sp-2', userId: 'soham', userName: 'Soham', userInitials: 'SO', type: 'has-flat', description: '1BHK', locality: 'Kalinga Nagar' },
  { id: 'sp-3', userId: 'shukla', userName: 'Shukla', userInitials: 'SH', type: 'flatmate', description: 'Looking for Flatmate', locality: 'Chandrasekharpur' },
  { id: 'sp-4', userId: 'rahul', userName: 'Rahul', userInitials: 'RA', type: 'pg', description: 'PG Available', locality: 'Saheed Nagar' },
];

export const requirementChips = [
  '1BHK Near Patia',
  'Flat In 7000',
  '2BHK Near BBSR',
  'Flatmate Required',
  'PG Near KIIT',
  'Studio Apartment',
];

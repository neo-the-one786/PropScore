export type UserRole = 'tenant' | 'proprietor' | 'agent';

export interface User {
  id: string;
  name: string;
  initials: string;
  role: UserRole;
  secondaryRole?: UserRole;
  location: string;
  city: string;
  avatar: string;
  coverImage: string;
  verified: boolean;
  rating: number;
  reviewCount: number;
  trustScore: number;
  connections: number;
  about: string;
  memberSince: string;
  phone: string;
  email: string;
  online?: boolean;
  // Tenant specific
  paymentScore?: number;
  occupation?: string;
  company?: string;
  education?: string;
  university?: string;
  graduationYear?: string;
  currentFlat?: string;
  // Proprietor specific
  listings?: number;
  totalProperties?: number;
  occupiedProperties?: number;
  vacantProperties?: number;
  monthlyRent?: string;
  propertyTypes?: string;
  // Agent specific
  specialization?: string;
  experience?: string;
  serviceAreas?: string[];
  totalListings?: number;
  dealsClosed?: number;
  successRate?: string;
  totalDeals?: string;
}

export const users: User[] = [
  {
    id: 'akshat',
    name: 'Akshat Mishra',
    initials: 'AM',
    role: 'tenant',
    secondaryRole: 'proprietor',
    location: 'Bhubaneswar, Odisha',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: true,
    rating: 4.8,
    reviewCount: 12,
    trustScore: 92,
    connections: 6,
    paymentScore: 88,
    about: 'Working professional in IT sector. Looking for a clean and peaceful 2 BHK flat in a good locality.',
    memberSince: 'Jan 2023',
    phone: '+91 98765 43210',
    email: 'akshat@propscore.com',
    online: true,
    occupation: 'Software Engineer',
    company: 'TCS',
    education: 'B.Tech Computer Science',
    university: 'KIIT University, 2018',
    graduationYear: '2018',
    currentFlat: 'prop-1',
  },
  {
    id: 'anushka',
    name: 'Anushka Sharma',
    initials: 'AS',
    role: 'proprietor',
    location: 'Bhubaneswar, Odisha',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: true,
    rating: 4.9,
    reviewCount: 28,
    trustScore: 92,
    connections: 6,
    listings: 18,
    about: 'Verified proprietor with 12+ properties in prime locations. We provide safe, well-maintained homes for happy living.',
    memberSince: 'Jan 2020',
    phone: '+91 98765 43211',
    email: 'anushka@propscore.com',
    online: true,
    totalProperties: 12,
    occupiedProperties: 8,
    vacantProperties: 4,
    monthlyRent: '₹2.4L',
    propertyTypes: 'Apartments · Flats · Villas',
  },
  {
    id: 'monalisha',
    name: 'Monalisha Das',
    initials: 'MD',
    role: 'agent',
    location: 'Bhubaneswar, Odisha',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: true,
    rating: 4.8,
    reviewCount: 56,
    trustScore: 92,
    connections: 6,
    listings: 48,
    about: 'Professional property agent with 3+ years of experience in helping clients find the perfect homes.',
    memberSince: 'Mar 2021',
    phone: '+91 98765 43212',
    email: 'monalisha@propscore.com',
    online: true,
    specialization: 'Rentals · Residential · Commercial',
    experience: '3+ Years',
    serviceAreas: ['Patia', 'Kalinga Nagar', 'Saheed Nagar', 'Nayapalli'],
    totalListings: 48,
    dealsClosed: 126,
    successRate: '98%',
    totalDeals: '₹1.8Cr',
  },
  {
    id: 'shejal',
    name: 'Shejal Mishra',
    initials: 'SM',
    role: 'tenant',
    location: 'Bhubaneswar, Odisha',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: true,
    rating: 4.5,
    reviewCount: 8,
    trustScore: 88,
    connections: 4,
    paymentScore: 95,
    about: 'IT professional looking for a comfortable living space in Bhubaneswar.',
    memberSince: 'Jun 2023',
    phone: '+91 98765 43213',
    email: 'shejal@propscore.com',
    occupation: 'Data Analyst',
    company: 'Infosys',
  },
  {
    id: 'amit',
    name: 'Amit Gosh',
    initials: 'AG',
    role: 'tenant',
    location: 'Bhubaneswar, Odisha',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: true,
    rating: 4.2,
    reviewCount: 5,
    trustScore: 78,
    connections: 3,
    paymentScore: 72,
    about: 'Recent graduate working in the banking sector.',
    memberSince: 'Sep 2024',
    phone: '+91 98765 43214',
    email: 'amit@propscore.com',
    occupation: 'Banking Associate',
    company: 'HDFC Bank',
  },
  {
    id: 'sohan',
    name: 'Sohan Patnaik',
    initials: 'SP',
    role: 'tenant',
    location: 'Bhubaneswar, Odisha',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: true,
    rating: 4.6,
    reviewCount: 10,
    trustScore: 90,
    connections: 5,
    paymentScore: 100,
    about: 'Government employee, looking for family-friendly accommodations.',
    memberSince: 'Feb 2022',
    phone: '+91 98765 43215',
    email: 'sohan@propscore.com',
    occupation: 'Civil Servant',
    company: 'Govt. of Odisha',
  },
  {
    id: 'pallavi',
    name: 'Pallavi Mohanty',
    initials: 'PM',
    role: 'tenant',
    location: 'Bhubaneswar, Odisha',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: true,
    rating: 4.7,
    reviewCount: 15,
    trustScore: 85,
    connections: 4,
    paymentScore: 80,
    about: 'Working professional in healthcare, need a flat close to AIIMS.',
    memberSince: 'Aug 2023',
    phone: '+91 98765 43216',
    email: 'pallavi@propscore.com',
    occupation: 'Doctor',
    company: 'AIIMS Bhubaneswar',
  },
  {
    id: 'anjali',
    name: 'Anjali',
    initials: 'AN',
    role: 'tenant',
    location: 'Patia, Bhubaneswar',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: false,
    rating: 0,
    reviewCount: 0,
    trustScore: 60,
    connections: 2,
    about: 'Need flat near Patia.',
    memberSince: 'Jul 2025',
    phone: '+91 98765 43217',
    email: 'anjali@propscore.com',
  },
  {
    id: 'soham',
    name: 'Soham',
    initials: 'SO',
    role: 'tenant',
    location: 'Kalinga Nagar, Bhubaneswar',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: true,
    rating: 4.0,
    reviewCount: 3,
    trustScore: 75,
    connections: 2,
    about: 'Looking for 1 BHK in Kalinga Nagar.',
    memberSince: 'May 2025',
    phone: '+91 98765 43218',
    email: 'soham@propscore.com',
  },
  {
    id: 'shukla',
    name: 'Shukla',
    initials: 'SH',
    role: 'tenant',
    location: 'Chandrasekharpur, Bhubaneswar',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: false,
    rating: 0,
    reviewCount: 0,
    trustScore: 55,
    connections: 1,
    about: 'Looking for flatmate in Chandrasekharpur.',
    memberSince: 'Aug 2025',
    phone: '+91 98765 43219',
    email: 'shukla@propscore.com',
  },
  {
    id: 'rahul',
    name: 'Rahul',
    initials: 'RA',
    role: 'tenant',
    location: 'Saheed Nagar, Bhubaneswar',
    city: 'Bhubaneswar',
    avatar: '',
    coverImage: '',
    verified: true,
    rating: 4.3,
    reviewCount: 7,
    trustScore: 82,
    connections: 3,
    about: 'PG available in Saheed Nagar area.',
    memberSince: 'Jan 2024',
    phone: '+91 98765 43220',
    email: 'rahul@propscore.com',
  },
];

export const getUserById = (id: string): User | undefined => users.find(u => u.id === id);
export const getUsersByRole = (role: UserRole): User[] => users.filter(u => u.role === role);

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  read: boolean;
  type: 'text' | 'payment' | 'system';
  paymentAmount?: number;
  paymentDescription?: string;
  paymentStatus?: 'paid' | 'pending' | 'failed';
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    participants: ['akshat', 'anushka'],
    lastMessage: 'Great! I\'ll share the details with you.',
    lastMessageTime: '10:32 AM',
    unreadCount: 0,
    messages: [
      { id: 'm1', senderId: 'akshat', receiverId: 'anushka', text: 'Hi Anushka, I\'m interested in your 2 BHK apartment.', timestamp: '10:30 AM', read: true, type: 'text' },
      { id: 'm2', senderId: 'akshat', receiverId: 'anushka', text: 'Is it still available?', timestamp: '10:30 AM', read: true, type: 'text' },
      { id: 'm3', senderId: 'anushka', receiverId: 'akshat', text: 'Hi Akshat! Yes, it\'s available.', timestamp: '10:31 AM', read: true, type: 'text' },
      { id: 'm4', senderId: 'anushka', receiverId: 'akshat', text: 'Would you like to schedule a visit?', timestamp: '10:31 AM', read: true, type: 'text' },
      { id: 'm5', senderId: 'akshat', receiverId: 'anushka', text: 'Yes, tomorrow evening works for me.', timestamp: '10:32 AM', read: true, type: 'text' },
      { id: 'm6', senderId: 'anushka', receiverId: 'akshat', text: 'Great! I\'ll share the details with you.', timestamp: '10:32 AM', read: true, type: 'text' },
      { id: 'm7', senderId: 'akshat', receiverId: 'anushka', text: 'Thank you!', timestamp: '10:33 AM', read: true, type: 'text' },
      { id: 'm8', senderId: 'akshat', receiverId: 'anushka', text: '', timestamp: '10:35 AM', read: true, type: 'payment', paymentAmount: 50000, paymentDescription: 'Rent payment for May 2025', paymentStatus: 'paid' },
    ],
  },
  {
    id: 'conv-2',
    participants: ['akshat', 'monalisha'],
    lastMessage: 'I have a few options for you.',
    lastMessageTime: '9:15 AM',
    unreadCount: 2,
    messages: [
      { id: 'm9', senderId: 'akshat', receiverId: 'monalisha', text: 'Hi Monalisha, I\'m looking for a 2 BHK in Patia.', timestamp: '9:10 AM', read: true, type: 'text' },
      { id: 'm10', senderId: 'monalisha', receiverId: 'akshat', text: 'Hello Akshat! I have a few options for you.', timestamp: '9:15 AM', read: false, type: 'text' },
    ],
  },
  {
    id: 'conv-3',
    participants: ['anushka', 'shejal'],
    lastMessage: 'Rent received, thank you!',
    lastMessageTime: '2:00 PM',
    unreadCount: 0,
    messages: [
      { id: 'm11', senderId: 'shejal', receiverId: 'anushka', text: 'Hi, I\'ve transferred the rent for this month.', timestamp: '1:55 PM', read: true, type: 'text' },
      { id: 'm12', senderId: 'anushka', receiverId: 'shejal', text: 'Rent received, thank you!', timestamp: '2:00 PM', read: true, type: 'text' },
      { id: 'm13', senderId: 'shejal', receiverId: 'anushka', text: '', timestamp: '2:01 PM', read: true, type: 'payment', paymentAmount: 15000, paymentDescription: 'Rent for May 2025', paymentStatus: 'paid' },
    ],
  },
  {
    id: 'conv-4',
    participants: ['anushka', 'amit'],
    lastMessage: 'Please pay the rent by tomorrow.',
    lastMessageTime: '11:00 AM',
    unreadCount: 1,
    messages: [
      { id: 'm14', senderId: 'anushka', receiverId: 'amit', text: 'Hi Amit, your rent is due in 5 days.', timestamp: '10:50 AM', read: true, type: 'text' },
      { id: 'm15', senderId: 'amit', receiverId: 'anushka', text: 'I\'ll pay it by this weekend.', timestamp: '10:55 AM', read: true, type: 'text' },
      { id: 'm16', senderId: 'anushka', receiverId: 'amit', text: 'Please pay the rent by tomorrow.', timestamp: '11:00 AM', read: false, type: 'text' },
    ],
  },
];

export const getConversation = (id: string): Conversation | undefined => conversations.find(c => c.id === id);
export const getConversationsForUser = (userId: string): Conversation[] => conversations.filter(c => c.participants.includes(userId));

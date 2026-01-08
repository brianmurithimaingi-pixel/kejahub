
import { Property, PropertyStatus, Transaction, ScoutTask, User } from './types';

export const MOCK_PROPERTIES: Property[] = [
  { id: '1', name: 'Zamani Heights', landlord: 'John Kamau', price: 45000, status: PropertyStatus.PENDING, location: { lat: -1.286389, lng: 36.817223 }, imageUrl: 'https://picsum.photos/400/300?random=1' },
  { id: '2', name: 'Kijani Villa', landlord: 'Mary Wanjiku', price: 120000, status: PropertyStatus.VERIFIED, location: { lat: -1.2921, lng: 36.8219 }, imageUrl: 'https://picsum.photos/400/300?random=2' },
  { id: '3', name: 'Riverview Studio', landlord: 'Peter Otieno', price: 25000, status: PropertyStatus.REJECTED, location: { lat: -1.2754, lng: 36.8256 }, imageUrl: 'https://picsum.photos/400/300?random=3' },
  { id: '4', name: 'Summit Apartments', landlord: 'Sarah Njeri', price: 65000, status: PropertyStatus.PENDING, location: { lat: -1.3000, lng: 36.7800 }, imageUrl: 'https://picsum.photos/400/300?random=4' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', code: 'RH81B9X2L', phone: '254712345678', amount: 100, service: 'Listing Fee', date: '2023-10-24 14:30', status: 'Success' },
  { id: 't2', code: 'RH81C0X3M', phone: '254722987654', amount: 5000, service: 'Gold Subscription', date: '2023-10-24 15:45', status: 'Failed' },
  { id: 't3', code: 'RH81D1Y4N', phone: '254700112233', amount: 100, service: 'Listing Fee', date: '2023-10-25 09:15', status: 'Success' },
];

export const MOCK_TASKS: ScoutTask[] = [
  { id: 's1', propertyId: '1', propertyName: 'Zamani Heights', scoutName: 'Kevin M.', status: 'Assigned', commission: 1500 },
  { id: 's2', propertyId: '4', propertyName: 'Summit Apartments', scoutName: 'Kevin M.', status: 'Completed', commission: 2000 },
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'John Kamau', email: 'john@example.com', role: 'Landlord', listingCount: 12 },
  { id: 'u2', name: 'Kevin M.', email: 'kevin@scouts.kejahub.com', role: 'Scout', commissionBalance: 3500 },
  { id: 'u3', name: 'Alice Mutua', email: 'alice@seeker.com', role: 'Seeker' },
];

export const MONTHLY_GROWTH = [
  { name: 'May', listings: 40 },
  { name: 'Jun', listings: 30 },
  { name: 'Jul', listings: 65 },
  { name: 'Aug', listings: 45 },
  { name: 'Sep', listings: 90 },
  { name: 'Oct', listings: 120 },
];

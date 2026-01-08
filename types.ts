
export enum PropertyStatus {
  PENDING = 'Pending',
  VERIFIED = 'Verified',
  REJECTED = 'Rejected'
}

export interface Property {
  id: string;
  name: string;
  landlord: string;
  price: number;
  status: PropertyStatus;
  location: { lat: number; lng: number };
  imageUrl: string;
}

export interface Transaction {
  id: string;
  code: string;
  phone: string;
  amount: number;
  service: 'Listing Fee' | 'Gold Subscription';
  date: string;
  status: 'Success' | 'Failed';
}

export interface ScoutTask {
  id: string;
  propertyId: string;
  propertyName: string;
  scoutName: string;
  status: 'Assigned' | 'Completed' | 'Paid';
  commission: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Seeker' | 'Landlord' | 'Scout';
  listingCount?: number;
  commissionBalance?: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  type: 'Pharmaceutique' | 'Parapharma' | 'Cosmétique';
  pharmacyLocation: string;
  pharmacyComment: string;
  price: number;
  inStock: boolean;
  prescribedBy?: string;
  laboratory?: 'Seidal' | 'Merinar' | 'Biopharm' | 'Sanofi' | 'Pfizer' | 'Novartis' | 'Autre'; // New laboratory field

  pharmacyId: string; // ID of the pharmacy that owns this product
  imageUrl?: string; // Optional product image URL
  phoneNumber?: string; // Pharmacy phone number
  googleMapsUrl?: string; // Google Maps location URL
}

export interface Pharmacy {
  id: string;
  name: string;
  email: string;
  address: string;
  phoneNumber: string;
  googleMapsUrl: string;
  accountType?: 'pharmacy' | 'grossiste' | 'labo'; // New account type field
}

export interface AuthState {
  isAuthenticated: boolean;
  pharmacy: Pharmacy | null;
  userType?: 'user' | 'grossiste' | 'labo';
}

export interface FilterState {
  searchTerm: string;
  selectedType: string;
  selectedLaboratory: string;
  searchMode: 'medicament' | 'pharmacie';
}
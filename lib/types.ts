export interface Farmer {
  lfid: string;                   // LFID (e.g., "LF-2024-001234")
  rsbsaNumber?: string;           // RSBSA Registry Number
  registrationDate?: string;      // Date registered in AgroProfiler
  firstName: string;
  lastName: string;
  mobileNumber: string;
  barangay: string;
  municipality: string;
  province: string;
  photoUrl?: string;
  eligibilityAttributes: Record<string, any>;
  consent?: InformedConsent;      // Informed consent record
}

export interface InformedConsent {
  status: 'granted' | 'pending' | 'withdrawn';
  grantedAt?: string;             // ISO timestamp
  facilitatedBy?: string;         // Technician name
  method?: 'checkbox' | 'signature' | 'document';
  signatureUrl?: string;          // URL to captured signature image
  notes?: string;
}

export interface Farm {
  fid: string;                    // Farm ID (e.g., "F-001")
  farmName: string;
  location: string;               // Full barangay/municipality location
  barangay: string;               // Barangay shorthand
  totalArea: number;              // in hectares
  farmType?: string;              // e.g., "Irrigated", "Rainfed"
  landOwnership?: string;         // e.g., "Owner", "Tenant", "Leaseholder"
  coordinates?: { lat: number; lng: number };
  parcels: Parcel[];
}

export interface Parcel {
  fpid: string;                   // Parcel ID (e.g., "FP-001-A")
  commodity: string;              // Crop type, e.g., "Rice", "Corn"
  variety?: string;               // Variety name, e.g., "NSIC Rc480", "PHB-3"
  area: number;                   // in hectares
  plantingDate: string;
  season?: string;                // e.g., "Wet Season 2024"
  cropStage?: string;             // e.g., "Vegetative", "Reproductive", "Maturity"
  status: string;
  coordinates?: { lat: number; lng: number };
}

export interface Allocation {
  id: string;
  type: string;                   // Seeds, Fertilizer, Equipment, Cash Aid, etc.
  programName?: string;           // e.g., "RCEF 2024"
  source?: string;                // e.g., "DA Region III"
  distributionPoint?: string;     // e.g., "Brgy. San Isidro Hall"
  technicianName?: string;
  scheduledDate?: string;         // Expected release/distribution date
  date: string;                   // Actual or record date
  status: 'eligible' | 'pending' | 'distributed' | 'completed';
  quantity: string;
  proof?: string;                 // Photo/document URL
  farmName?: string;
  parcelId?: string;              // Linked parcel if applicable
  receivedBySignature?: string;
  eligibilityBasis?: string;      // Why farmer qualifies (for 'eligible' state)
  notes?: string;
}

export interface CropReport {
  id: string;
  farmName: string;
  parcelId?: string;
  reportType: 'monitoring' | 'damage';
  date: string;
  status: 'submitted' | 'verified' | 'resolved';
  photos?: string[];
  description: string;
  cropStage?: string;
  damageType?: string;
  affectedArea?: number;
  technicianNotes?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  farmer: Farmer | null;
  token: string | null;
}

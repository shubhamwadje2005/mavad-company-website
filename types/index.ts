// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  statusCode?: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: {
    success: boolean;
    data: T[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalItems: number;
      itemsPerPage: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
    };
  };
  statusCode: number;
}

// Admin/User Types
export interface Admin {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'superadmin';
  isActive?: boolean;
  lastLogin?: string;
  createdAt?: string;
}

export interface AuthResponse {
  admin: Admin;
  accessToken: string;
  refreshToken: string;
}

// Contact Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface Contact extends ContactFormData {
  id: string;
  status: 'new' | 'in-progress' | 'resolved' | 'closed';
  assignedTo?: string;
  notes?: string;
  ipAddress?: string;
  createdAt: string;
  updatedAt: string;
}

// Career Application Types
export interface CareerFormData {
  jobTitle: string;
  department: string;
  applicantName: string;
  email: string;
  phone: string;
  resumeUrl?: string;
  coverLetter?: string;
  linkedIn?: string;
  portfolio?: string;
  yearsOfExperience?: number;
  currentLocation?: string;
  expectedSalary?: string;
  availableFrom?: string;
}

export interface CareerApplication extends CareerFormData {
  id: string;
  status: 'new' | 'reviewing' | 'shortlisted' | 'interview' | 'rejected' | 'hired';
  reviewedBy?: string;
  reviewNotes?: string;
  createdAt: string;
  updatedAt: string;
}

// Service Inquiry Types
export interface ServiceInquiry {
  id: string;
  serviceName: string;
  companyName?: string;
  contactPerson: string;
  email: string;
  phone: string;
  projectDescription: string;
  budget?: string;
  timeline?: string;
  status: 'new' | 'quoted' | 'negotiating' | 'won' | 'lost';
  quotedAmount?: number;
  assignedTo?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Dashboard Stats Types
export interface DashboardStats {
  contacts: {
    total: number;
    new: number;
  };
  applications: {
    total: number;
    new: number;
  };
  inquiries: {
    total: number;
  };
}

// Auth State Types
export interface AuthState {
  user: Admin | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

// Filter Types
export interface ContactFilters {
  page?: number;
  limit?: number;
  status?: string;
  service?: string;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface CareerFilters {
  page?: number;
  limit?: number;
  status?: string;
  department?: string;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Login/Register Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'superadmin';
}

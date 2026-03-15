export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  createdAt?: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface SignupData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthPayload {
  token: string;
  user: User;
}

export interface UiRecord {
  id: number;
  moduleName: string;
  sectionName: string;
  recordCode: string;
  status: string;
  data: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
}

export type FieldType = 'text' | 'number' | 'date' | 'email' | 'tel' | 'select' | 'textarea';

export interface SectionField {
  key: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  options?: string[];
}

export interface SectionColumn {
  key: string;
  label: string;
  isStatus?: boolean;
}

export interface SectionConfig {
  moduleName: string;
  sectionName: string;
  title: string;
  buttonLabel: string;
  recordCodeLabel: string;
  recordCodePrefix: string;
  columns: SectionColumn[];
  fields: SectionField[];
  statusOptions?: string[];
  actions?: ('view' | 'edit' | 'delete' | 'approve' | 'reject')[];
}

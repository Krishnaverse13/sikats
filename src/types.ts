export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface CoreValue {
  letter: string;
  title: string;
  description: string;
  details: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company?: string;
  serviceInterest?: string;
  message: string;
  timestamp: string;
}

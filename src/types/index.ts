export interface Service {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  description: string;
  procedures: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  age: number;
  condition: string;
  rating: number;
  text: string;
  location: string;
}

export interface InsuranceProvider {
  name: string;
  status: 'in-network' | 'conditional' | 'referral-required';
  id: string;
}

export interface Condition {
  name: string;
  category: 'spine' | 'brain' | 'nerve';
  description: string;
  symptoms: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  location: string;
  referral: 'yes' | 'no';
  preferredDate: string;
  message: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  service?: string;
  createdAt?: Date;
}

export interface Message extends ContactFormData {
  _id?: string;
  id?: string;
  read?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  services: string[];
  year: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  strengths: string[];
  image?: string;
}

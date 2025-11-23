export interface Service {
  id: string;
  title: string;
  description: string;
  price?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface BookingFormData {
  name: string;
  role: string;
  team: string;
  contact: string;
  requirements: string;
}
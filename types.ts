export interface Service {
  id: string;
  icon: string; // Tailwind icon class or SVG string
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}
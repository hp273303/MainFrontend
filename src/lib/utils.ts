import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const menuItems = [
  {
    text: "Home",
    href: "/",
  },
  {
    text: "Election Campaign",
    href: "/election-campaign",
    items: [
      { text: "Opinion Poll", href: "/" },
      { text: "Social Media Management", href: "/" },
      { text: "Voice Call/VR", href: "/" },
      { text: "Bulk Whatsapp Campaign", href: "/" },
      { text: "App development", href: "/" },
      { text: "Nukkad Natak", href: "/" },
      { text: "Canopy/Umbrella Branding", href: "/" },
      { text: "Door-to-Door Campaign", href: "/" },
      { text: "Call Centre", href: "/" },
      { text: "Bulk SMS", href: "/" },
      { text: "Offline Branding", href: "/" },
      { text: "LED Video VAN On Rent", href: "/" },
      { text: "Video & Documentaries", href: "/" },
    ],
  },
  {
    text: "Industries",
    href: "/industries",
    items: [
      { text: "Artificial Intelligence", href: "/" },
      { text: "Banking", href: "/" },
      { text: "E-Commerce", href: "/" },
      { text: "Education", href: "/" },
      { text: "IT", href: "/" },
      { text: "NGO's", href: "/" },
      { text: "Hospitals", href: "/" },
      { text: "Real Estate", href: "/" },
      { text: "Advertising & Marketing", href: "/" },
      { text: "Travel & Tourism", href: "/" },
      { text: "Opinion Poll", href: "/" },
    ],
  },
  {
    text: "Bulk SMS",
    href: "/bulk-sms",
    items: [
      { text: "Artificial Intelligence", href: "/" },
      { text: "Toll Free Number", href: "/" },
      { text: "Call Centre Solution", href: "/" },
      { text: "IVR", href: "/" },
      { text: "Missed Call Solution", href: "/" },
      { text: "Bulk Voice Calls", href: "/" },
      { text: "Whatsapp Chatbot", href: "/" },
      { text: "Click To Call", href: "/" },
      { text: "Marketing Automation", href: "/" },
      { text: "Bulk SMS Service", href: "/" },
      { text: "Customer Service Analytics", href: "/" },
      { text: "Promotional SMS", href: "/" },
      { text: "Transactional SMS", href: "/" },
      { text: "OTP SMS", href: "/" },
      { text: "Opinion Poll", href: "/" },
    ],
  },
  {
    text: "Development",
    href: "/development",
    items: [
      { text: "AI", href: "/" },
      { text: "SAAS", href: "/" },
      { text: "Web scrapping", href: "/" },
      { text: "Web development", href: "/" },
      { text: "App development", href: "/" },
      { text: "Power BI", href: "/" },
      { text: "Machine Learning", href: "/" },
    ],
  },
  {
    text: "Blog",
    href: "/blog",
  },
];

export const dummyBlogFilters = [
  {
    id: 1,
    title: "All",
    postCount: 100,
  },
  {
    id: 2,
    title: "Election Campaign",
    postCount: 10,
  },
  {
    id: 2,
    title: "Bulk SMS",
    postCount: 10,
  },
];

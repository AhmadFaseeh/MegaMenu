import {
  LayoutGrid,
  Monitor,
  Smartphone,
  BookOpen,
  Utensils,
  Star,
  CalendarCheck,
  ClipboardList,
  MessageSquare,
  BarChart3,
  MapPin,
  TrendingUp,
  Baby,
  Key,
  Map,
} from "lucide-react";

export interface MenuItem {
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export interface MenuSection {
  title: string;
  categories: MenuCategory[];
}


export const ECOSYSTEM_ITEMS: MenuItem[] = [
  {
    title: "Guest App",
    description: "The communication channel for today's guests",
    icon: Smartphone,
  },
  {
    title: "CMS",
    description: "Manage all content and requests in one place",
    icon: Monitor,
  },
  {
    title: "Staff App",
    description: "Handle guests' requests from anywhere",
    icon: LayoutGrid,
  },
];

export const MAIN_FEATURES: MenuItem[] = [
  {
    title: "Directory",
    description: "Provide detailed information about your hotel",
    icon: BookOpen,
  },
  {
    title: "Mobile Ordering",
    description: "Easy ordering for the guest with no waits",
    icon: Smartphone,
  },
  {
    title: "Restaurants PRO",
    description: "Provide detailed information about your hotel",
    icon: Utensils,
  },
  {
    title: "Instant Feedback",
    description: "Get more feedback at the moments that matter",
    icon: Star,
  },
  {
    title: "Booking System",
    description: "Make any service you want bookable",
    icon: CalendarCheck,
  },
  {
    title: "Task manager",
    description: "Centralize all your guests' requests",
    icon: ClipboardList,
  },
  {
    title: "Concierge Chat",
    description: "Real-time communication with your guests",
    icon: MessageSquare,
  },
  {
    title: "Analytics & Insights",
    description: "Make better data-driven decisions",
    icon: BarChart3,
  },
  {
    title: "Destination Guide",
    description: "Provide detailed information about your hotel",
    icon: MapPin,
  },
  {
    title: "Upselling",
    description: "Get more feedback at the moments that matter",
    icon: TrendingUp,
  },
  {
    title: "Kids Club",
    description: "Provide detailed information about your hotel",
    icon: Baby,
  },
  {
    title: "Mobile Room Key",
    description: "Get more feedback at the moments that matter",
    icon: Key,
  },
  {
    title: "Hotel Maps",
    description: "Easy ordering for the guest with no waits",
    icon: Map,
  },
];

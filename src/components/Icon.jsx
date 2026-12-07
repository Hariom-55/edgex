import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  GraduationCap,
  Home,
  Info,
  Link2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Newspaper,
  Phone,
  Plus,
  Smartphone,
  Star,
  Target,
  Users,
  X,
} from 'lucide-react';

const ICON_MAP = {
  home: Home,
  info: Info,
  courses: BookOpen,
  faculty: GraduationCap,
  insights: Newspaper,
  contact: MessageCircle,
  phone: Phone,
  mail: Mail,
  location: MapPin,
  mapPin: MapPin,
  clock: Clock,
  menu: Menu,
  close: X,
  arrowRight: ArrowRight,
  chevronDown: ChevronDown,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  plus: Plus,
  users: Users,
  target: Target,
  compass: Compass,
  link: Link2,
  smartphone: Smartphone,
  eye: Eye,
  star: Star,
  checkCircle: CheckCircle2,
  graduationCap: GraduationCap,
};

/**
 * Centralized Lucide React interface icon renderer for consistent stroke weights,
 * sizing, and accessibility attributes.
 */
export default function Icon({
  name,
  size = 18,
  strokeWidth = 1.9,
  className = '',
  filled = false,
  ...rest
}) {
  const IconComponent = ICON_MAP[name];
  if (!IconComponent) return null;

  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      fill={filled ? 'currentColor' : 'none'}
      className={className}
      aria-hidden="true"
      {...rest}
    />
  );
}

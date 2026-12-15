import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Download,
  Eye,
  FileText,
  GraduationCap,
  HelpCircle,
  Home,
  Info,
  Layers,
  Link2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Newspaper,
  Phone,
  Plus,
  Search,
  Smartphone,
  Star,
  Tag,
  Target,
  User,
  Users,
  Video,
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
  check: Check,
  checkCircle: CheckCircle2,
  graduationCap: GraduationCap,
  download: Download,
  fileText: FileText,
  helpCircle: HelpCircle,
  layers: Layers,
  video: Video,
  calendar: Calendar,
  award: Award,
  search: Search,
  tag: Tag,
  user: User,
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

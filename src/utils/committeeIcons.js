import {
  AudioLines,
  Award,
  BadgeCheck,
  Bus,
  Camera,
  ClipboardCheck,
  ClipboardList,
  FileEdit,
  Files,
  Globe,
  Handshake,
  Hotel,
  Lightbulb,
  Mail,
  MapPin,
  Mic,
  Presentation,
  Printer,
  School,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';

const ICON_MAP = {
  Mail,
  Sparkles,
  Printer,
  Award,
  FileEdit,
  Globe,
  ClipboardCheck,
  Lightbulb,
  Camera,
  Bus,
  Hotel,
  Utensils,
  Handshake,
  Mic,
  ClipboardList,
  AudioLines,
  MapPin,
  Files,
  BadgeCheck,
  School,
  Users,
  Presentation,
};

/**
 * Resolves a Lucide icon component from its string key in centralized committee data.
 */
export function getCommitteeIcon(iconName) {
  return ICON_MAP[iconName] || Sparkles;
}

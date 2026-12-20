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
  Music,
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
  Music,
};

/**
 * Resolves a Lucide icon component from its icon key stored in the committees table.
 */
export function getCommitteeIcon(iconName) {
  return ICON_MAP[iconName] || Sparkles;
}

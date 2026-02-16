// Simple shared types if needed in the future
export interface NavItem {
  label: string;
  href: string;
}

export interface LoadingScreenProps {
  mediaType: 'video' | 'image';
  mediaUrl: string;
  logoUrl?: string;
  duration?: number;
  onComplete: () => void;
}

export interface HomeProps {
  onRestart?: () => void;
}
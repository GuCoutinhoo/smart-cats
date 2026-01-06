
import { ReactNode } from 'react';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  delay?: number;
}

export interface DifferentialItem {
  title: string;
  description: string;
  icon: ReactNode;
}

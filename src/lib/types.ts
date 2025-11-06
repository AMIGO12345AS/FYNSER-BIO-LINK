import type { LucideIcon } from "lucide-react";

export interface Link {
  id: string;
  title: string;
  url: string;
  clicks: number;
  downloads: number;
  icon?: LucideIcon | string;
}

export interface Profile {
  id: string;
  name: string;
  bio: string;
  avatar: string;
}

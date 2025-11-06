import type { Link, Profile } from '@/lib/types';
import { Github, Twitter, Linkedin, Youtube, Globe, Code } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileAvatar = PlaceHolderImages.find(p => p.id === 'profile-picture');

export const profileData: Profile = {
  name: 'Alexandre Dubois',
  bio: 'Pioneering the future of digital experiences. Join me on a journey of innovation and creativity.',
  avatar: profileAvatar?.imageUrl || 'https://picsum.photos/seed/1/200/200',
};

export const linksData: Link[] = [
  {
    id: '1',
    title: 'My Company',
    url: '#',
    clicks: 12345,
    icon: Globe,
  },
  {
    id: '2',
    title: 'X / Twitter',
    url: '#',
    clicks: 8450,
    icon: Twitter,
  },
  {
    id: '3',
    title: 'GitHub',
    url: '#',
    clicks: 23101,
    icon: Github,
  },
  {
    id: '4',
    title: 'LinkedIn',
    url: '#',
    clicks: 5678,
    icon: Linkedin,
  },
    {
    id: '5',
    title: 'YouTube',
    url: '#',
    clicks: 9823,
    icon: Youtube,
  },
];

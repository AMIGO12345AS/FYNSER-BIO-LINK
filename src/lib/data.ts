import type { Link, Profile } from '@/lib/types';
import { Github, Twitter, Linkedin, Youtube, Globe } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileAvatar = PlaceHolderImages.find(p => p.id === 'profile-picture');

export const profileData: Profile = {
  name: '@yourusername',
  bio: 'Digital creator, entrepreneur, and tech enthusiast. Here are my most important links, designed to connect and inspire.',
  avatar: profileAvatar?.imageUrl || 'https://picsum.photos/seed/1/200/200',
};

export const linksData: Link[] = [
  {
    id: '1',
    title: 'My Website & Portfolio',
    url: '#',
    clicks: 1234,
    icon: Globe,
  },
  {
    id: '2',
    title: 'Follow me on Twitter / X',
    url: '#',
    clicks: 845,
    icon: Twitter,
  },
  {
    id: '3',
    title: 'Check out my Projects on GitHub',
    url: '#',
    clicks: 2310,
    icon: Github,
  },
  {
    id: '4',
    title: 'Connect with me on LinkedIn',
    url: '#',
    clicks: 567,
    icon: Linkedin,
  },
    {
    id: '5',
    title: 'Subscribe to my YouTube Channel',
    url: '#',
    clicks: 982,
    icon: Youtube,
  },
];

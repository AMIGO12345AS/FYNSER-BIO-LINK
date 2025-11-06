import type { Profile } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileAvatar = PlaceHolderImages.find(p => p.id === 'profile-picture');

export const profileData: Profile = {
  name: 'Alexandre Dubois',
  bio: 'Pioneering the future of digital experiences. Join me on a journey of innovation and creativity.',
  avatar: profileAvatar?.imageUrl || 'https://picsum.photos/seed/1/200/200',
};

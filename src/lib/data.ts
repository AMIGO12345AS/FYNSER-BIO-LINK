import type { Profile } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileAvatar = PlaceHolderImages.find(p => p.id === 'profile-picture');

export const profileData: Profile = {
  name: 'Fynser Consultancy',
  bio: 'Solution for all your business compliances|Business Registration|LLP|Company|GST|Income Tax|KSA Taxation|International...',
  avatar: profileAvatar?.imageUrl || 'https://scontent-maa3-2.cdninstagram.com/v/t51.2885-19/251663408_1037835177033586_1317372762095148517_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=scontent-maa3-2.cdninstagram.com&_nc_cat=110&_nc_oc=Q6cZ2QF7n0K6DxPGSzKRuFW1OFFHG97suBnf6QEbYnl1b2l43119OHVrd_sIi1BEhC6lSsw&_nc_ohc=W0EyOT3cUiEQ7kNvwEU59_o&_nc_gid=UY-bIULidlBpTptoC5UVRg&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Afh_z8pOOiPM8vjraI5qWTpt6N6yBkxbhzh0gNAPb2In2A&oe=69120AB6&_nc_sid=8b3546',
};

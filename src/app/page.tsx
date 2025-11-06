
'use client';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { Link, Profile } from '@/lib/types';
import { useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Globe, Twitter, Github, Linkedin, Youtube, Link2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import linksData from '@/lib/links.json';

const iconMap: { [key: string]: React.ElementType } = {
  Globe,
  Twitter,
  Github,
  Linkedin,
  Youtube,
  Link2,
};

const Header = ({ profile, loading }: { profile?: Profile; loading: boolean }) => {
  if (loading) {
    return (
      <header className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-5xl mx-auto flex items-center gap-6">
          <Skeleton className="h-[100px] w-[100px] rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-5 w-96" />
          </div>
        </div>
      </header>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <header className="py-8 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="max-w-5xl mx-auto flex items-center gap-6">
        <Image
          src={profile.avatar}
          alt="Profile picture"
          width={100}
          height={100}
          className="rounded-full border-4 border-background shadow-lg"
          data-ai-hint="portrait person"
          priority
        />
        <div>
          <h1 className="text-3xl font-bold text-foreground">{profile.name}</h1>
          <p className="text-md text-muted-foreground mt-1 whitespace-pre-line">{profile.bio}</p>
        </div>
      </div>
    </header>
  );
};

const LinkCard = ({ link }: { link: Link }) => {
  const LinkIcon = link.icon && typeof link.icon === 'string' && iconMap[link.icon] ? iconMap[link.icon] : Link2;

  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer" className="block group">
      <Card className="transition-transform duration-300 ease-in-out group-hover:scale-[1.02] group-hover:shadow-xl bg-card">
        <CardContent className="p-4 flex items-center gap-4">
          {LinkIcon && <LinkIcon className="h-8 w-8 text-muted-foreground" />}
          <div className="flex-grow">
            <p className="font-semibold text-lg text-foreground">{link.title}</p>
            <p className="text-sm text-muted-foreground">{link.url.replace(/https?:\/\//, '')}</p>
          </div>
        </CardContent>
      </Card>
    </a>
  );
};

export default function Home() {
  const firestore = useFirestore();

  const profileQuery = firestore ? doc(firestore, 'users', 'fynser-consultancy') : null;
  const { data: profileData, loading: profileLoading } = useDoc<Profile>(profileQuery);

  const links: Link[] = linksData;

  return (
    <div className="bg-background min-h-screen">
      <Header profile={profileData} loading={profileLoading} />

      <main className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Links</h2>
        </div>
        
        <Card>
          <CardContent className="p-0">
            <div className="space-y-2">
              {links && links.map((link, index) => (
                <div key={link.id}>
                  <LinkCard link={link} />
                  {index < links.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="py-8 px-4 sm:px-6 lg:px-8 mt-12 border-t">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} {profileData?.name || ''}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

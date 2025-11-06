
'use client';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { Link, Profile } from '@/lib/types';
import { useDoc, useCollection } from '@/firebase';
import { collection, doc, updateDoc, increment } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Globe, Twitter, Github, Linkedin, Youtube, Link2, Download, Eye } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import linksData from '@/lib/links.json';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
  const firestore = useFirestore();

  const getDownloadUrl = (url: string) => {
    const fileId = url.match(/d\/(.*?)\//);
    if (fileId && fileId[1]) {
      return `https://drive.google.com/uc?export=download&id=${fileId[1]}`;
    }
    return url;
  };
  
  const handleDownload = async () => {
    if (firestore) {
      const linkRef = doc(firestore, 'links', link.id);
      await updateDoc(linkRef, {
        downloads: increment(1),
      });
    }
    window.open(getDownloadUrl(link.url), '_blank');
  };

  const handleLinkClick = async (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.download-btn')) {
      return;
    }
    if (firestore) {
      const linkRef = doc(firestore, 'links', link.id);
      await updateDoc(linkRef, {
        clicks: increment(1),
      });
    }
    window.open(link.url, '_blank');
  };

  const gstThumbnail = PlaceHolderImages.find(img => img.id === 'gst-thumbnail');

  return (
    <Card className="bg-card cursor-pointer" onClick={handleLinkClick}>
      <CardContent className="p-4 flex items-center gap-4">
        {gstThumbnail && (
          <Image 
            src={gstThumbnail.imageUrl} 
            alt={gstThumbnail.description}
            width={150} 
            height={100} 
            className="rounded-md object-cover"
            data-ai-hint={gstThumbnail.imageHint}
          />
        )}
        <div className="flex-grow">
          <div className="group">
            <p className="font-semibold text-lg text-foreground group-hover:underline">{link.title}</p>
            <p className="text-sm text-muted-foreground">{link.url.replace(/https?:\/\//, '')}</p>
          </div>
          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{link.clicks}</span>
              </div>
              <div className="flex items-center gap-1">
                <Download className="h-4 w-4" />
                <span>{link.downloads}</span>
              </div>
            </div>
        </div>
        <Button variant="outline" onClick={(e) => { e.stopPropagation(); handleDownload();}} className="download-btn">
          <Download className="mr-2 h-4 w-4" />
          Download
        </Button>
      </CardContent>
    </Card>
  );
};

export default function Home() {
  const firestore = useFirestore();

  const profileQuery = firestore ? doc(firestore, 'users', 'fynser-consultancy') : null;
  const { data: profileData, loading: profileLoading } = useDoc<Profile>(profileQuery);

  const linksQuery = firestore ? collection(firestore, 'links') : null;
  const { data: links, loading: linksLoading } = useCollection<Link>(linksQuery);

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
              {linksLoading && (
                <div className="p-4 space-y-4">
                  <Skeleton className="h-24 w-full" />
                </div>
              )}
              {!linksLoading && links && links.map((link, index) => (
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

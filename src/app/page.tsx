import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { profileData, linksData } from '@/lib/data';
import type { Link, Profile } from '@/lib/types';

const Header = ({ profile }: { profile: Profile }) => (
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
        <p className="text-md text-muted-foreground mt-1">{profile.bio}</p>
      </div>
    </div>
  </header>
);

const LinkCard = ({ link }: { link: Link }) => (
  <a href={link.url} target="_blank" rel="noopener noreferrer" className="block group">
    <Card className="transition-transform duration-300 ease-in-out group-hover:scale-[1.02] group-hover:shadow-xl">
      <CardContent className="p-4 flex items-center gap-4">
        {link.icon && <link.icon className="h-8 w-8 text-muted-foreground" />}
        <div className="flex-grow">
          <p className="font-semibold text-lg text-foreground">{link.title}</p>
          <p className="text-sm text-muted-foreground">{link.url.replace(/https?:\/\//, '')}</p>
        </div>
        <p className="text-lg font-semibold text-foreground">{link.clicks.toLocaleString()}</p>
        <span className="text-sm text-muted-foreground">Clicks</span>
      </CardContent>
    </Card>
  </a>
);

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <Header profile={profileData} />

      <main className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Links</h2>
          <Button>Add Link</Button>
        </div>
        
        <Card>
          <CardContent className="p-0">
            <div className="space-y-2">
              {linksData.map((link, index) => (
                <div key={link.id}>
                  <LinkCard link={link} />
                  {index < linksData.length - 1 && <Separator />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="py-8 px-4 sm:px-6 lg:px-8 mt-12 border-t">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

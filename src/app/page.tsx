import Image from 'next/image';
import { BarChart2, ExternalLink } from 'lucide-react';
import { profileData, linksData } from '@/lib/data';
import { Card } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute inset-0 -z-10 h-full w-full animated-gradient" />
      <main className="flex min-h-screen w-full flex-col items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl">
          <header className="flex flex-col items-center text-center mb-16">
            <Image
              src={profileData.avatar}
              alt="Profile picture"
              width={128}
              height={128}
              className="rounded-full border-4 border-card shadow-2xl"
              data-ai-hint="portrait person"
              priority
            />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mt-6">
              {profileData.name}
            </h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-xl">
              {profileData.bio}
            </p>
          </header>

          <section className="space-y-5 mb-16">
            {linksData.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <Card className="flex items-center p-4 transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-[1.03] bg-card/80 backdrop-blur-sm border-white/10">
                  {link.icon && <link.icon className="h-10 w-10 text-primary mr-5 shrink-0" />}
                  <div className="flex-grow">
                    <p className="font-bold text-lg text-foreground">{link.title}</p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <BarChart2 className="h-4 w-4 mr-1.5" />
                      <span>{link.clicks.toLocaleString()} Clicks</span>
                    </div>
                  </div>
                  <ExternalLink className="h-6 w-6 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                </Card>
              </a>
            ))}
          </section>
        </div>
      </main>
      <footer className="w-full text-center py-6">
        <p className="text-muted-foreground text-sm">&copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

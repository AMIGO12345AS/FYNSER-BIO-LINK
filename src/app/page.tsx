import Image from 'next/image';
import { BarChart2, ExternalLink, Sparkles } from 'lucide-react';
import { profileData, linksData } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import AiSuggestions from '@/components/AiSuggestions';
import { Card } from '@/components/ui/card';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl">
        <header className="flex flex-col items-center text-center mb-12">
          <Image
            src={profileData.avatar}
            alt="Profile picture"
            width={96}
            height={96}
            className="rounded-full border-2 border-primary shadow-lg"
            data-ai-hint="portrait person"
          />
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mt-4">
            {profileData.name}
          </h1>
          <p className="text-base text-muted-foreground mt-2 max-w-md">
            {profileData.bio}
          </p>
        </header>

        <section className="space-y-4 mb-12">
          <h2 className="text-xl font-semibold text-foreground px-2">My Links</h2>
          {linksData.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="flex items-center p-4 transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02] hover:bg-card/95">
                {link.icon && <link.icon className="h-8 w-8 text-muted-foreground mr-4 shrink-0" />}
                <div className="flex-grow">
                  <p className="font-semibold text-foreground">{link.title}</p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <BarChart2 className="h-4 w-4 mr-1" />
                    <span>{link.clicks.toLocaleString()} Clicks</span>
                  </div>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1" />
              </Card>
            </a>
          ))}
        </section>

        <section>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="ai-suggestions" className="border-none">
              <Card>
                <AccordionTrigger className="p-4 text-lg font-medium hover:no-underline">
                  <div className="flex items-center">
                    <Sparkles className="mr-3 h-6 w-6 text-accent" />
                    <span>AI Link Suggestion Tool</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-4 pt-0">
                  <p className="text-muted-foreground mb-4">
                    Based on your profile, content, and goals, our AI can suggest relevant links to maximize audience engagement.
                  </p>
                  <AiSuggestions />
                </AccordionContent>
              </Card>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
    </main>
  );
}

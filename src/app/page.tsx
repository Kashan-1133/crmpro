
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const influencerFeatures = [
  'Client Management',
  'Contact Inbox',
  'Team Collaboration',
  'Lead Tracking',
  'Sales Performance',
  'Basic Reporting',
];

const agencyFeatures = [
  'All Influencer Features',
  'Advanced Team Management',
  'Campaign Management Pipeline',
  'Influencer Relationship Management',
  'Advanced Financial Management',
  'Automated Client Reporting',
];

const navLinks = [
    { href: "/", label: "Home" },
    { href: "#", label: "About Us" },
    { href: "#", label: "Contact" },
    { href: "#", label: "Services" },
    { href: "#", label: "Guidance" },
]


export default function LandingPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <span className="font-bold sm:inline-block">InsightFlow</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              {navLinks.map(link => (
                  <Link key={link.label} href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </Link>
              ))}
            </nav>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
             <Button asChild className="hidden md:inline-flex">
                <Link href="/login">Login</Link>
              </Button>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
                <span className="sr-only">Toggle Menu</span>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={cn("absolute top-full left-0 w-full bg-background/95 backdrop-blur-lg md:hidden transition-all duration-300 ease-in-out", 
            isMenuOpen ? "opacity-100 visible h-screen" : "opacity-0 invisible h-0")}>
            <nav className="flex flex-col items-center justify-center h-full gap-8 text-lg font-medium">
                {navLinks.map(link => (
                  <Link key={link.label} href={link.href} className="transition-colors hover:text-primary" onClick={() => setIsMenuOpen(false)}>
                    {link.label}
                  </Link>
              ))}
              <Button asChild size="lg" className="mt-4">
                 <Link href="/login">Login</Link>
              </Button>
            </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-6xl/none font-headline">
                    The All-in-One CRM for Creators and Agencies
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    InsightFlow helps you manage your clients, track your sales, and grow your business, all from one place.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/login?role=agency">
                    <Button size="lg">Get Started as an Agency</Button>
                  </Link>
                   <Link href="/login?role=influencer">
                    <Button size="lg" variant="outline">Get Started as an Influencer</Button>
                  </Link>
                </div>
              </div>
               <img
                  src="https://picsum.photos/seed/crm-dashboard/600/400"
                  width="600"
                  height="400"
                  alt="Hero"
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                  data-ai-hint="CRM dashboard"
                />
            </div>
          </div>
        </section>

        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Pricing Plans</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Choose Your Plan</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Simple, transparent pricing. No hidden fees.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-sm items-start gap-8 sm:max-w-4xl sm:grid-cols-1 md:gap-12 lg:max-w-5xl lg:grid-cols-2 mt-12">
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="font-headline text-2xl">Influencer</CardTitle>
                  <CardDescription>Perfect for individual creators and influencers managing their business.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-baseline">
                        <span className="text-4xl font-bold">$19</span>
                        <span className="ml-1 text-muted-foreground">/month</span>
                    </div>
                  <ul className="grid gap-2">
                    {influencerFeatures.map(feature => (
                        <li key={feature} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            {feature}
                        </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href="/login?role=influencer" className="w-full">
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </CardFooter>
              </Card>
              <Card className="border-primary border-2 relative">
                <div className="absolute top-0 -translate-y-1/2 w-full flex justify-center">
                    <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">Most Popular</div>
                </div>
                <CardHeader className="pb-4">
                  <CardTitle className="font-headline text-2xl">Agency</CardTitle>
                  <CardDescription>For agencies managing multiple influencers and complex campaigns.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-baseline">
                        <span className="text-4xl font-bold">$100</span>
                        <span className="ml-1 text-muted-foreground">/month</span>
                    </div>
                  <ul className="grid gap-2">
                     {agencyFeatures.map(feature => (
                        <li key={feature} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary" />
                            {feature}
                        </li>
                     ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href="/login?role=agency" className="w-full">
                    <Button className="w-full">Get Started</Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-border/50 bg-background/80 backdrop-blur-lg">
        <p className="text-xs text-muted-foreground">&copy; 2024 InsightFlow. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}

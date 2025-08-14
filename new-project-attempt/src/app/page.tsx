import Link from 'next/link';
import { CheckCircle, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PricingCard } from '@/components/pricing-card';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 xl:py-48 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container px-4 md:px-6 text-center">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                AI-Powered Message Reply Generator
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                The ultimate Chrome extension for crafting perfect replies in seconds.
              </p>
              <div className="space-x-4">
                <Button asChild size="lg">
                  <Link href="#">Add to Chrome</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <Zap className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold">Smart Context Understanding</h3>
                <p className="text-muted-foreground">Analyzes conversation history to provide relevant and coherent replies.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <CheckCircle className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold">Multiple Reply Styles</h3>
                <p className="text-muted-foreground">Choose from various tones like professional, casual, or funny.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <Shield className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold">Secure & Private</h3>
                <p className="text-muted-foreground">Your conversations are processed securely and never stored.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Pricing</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Choose a credit package that fits your needs.
              </p>
            </div>
            <div className="grid w-full grid-cols-1 gap-6 pt-12 md:grid-cols-3">
              <PricingCard
                title="Starter"
                credits={100}
                price={500}
                description="Perfect for casual users."
              />
              <PricingCard
                title="Popular"
                credits={500}
                price={2000}
                description="Best value for regular users."
                highlighted={true}
                badge="20% OFF"
              />
              <PricingCard
                title="Pro"
                credits={1500}
                price={5000}
                description="For power users and professionals."
                badge="33% OFF"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

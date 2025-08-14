import { PricingCard } from "@/components/pricing-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function BuyPage() {
  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:px-6">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Purchase Credits</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Choose a package that's right for you.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main content: Pricing and Payment */}
        <div className="lg:col-span-2">
          <section id="packages">
            <h2 className="text-2xl font-semibold mb-6">Select a Package</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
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
               <PricingCard
                title="Custom"
                credits={-1} // Placeholder for custom amount
                price={-1} // Placeholder for custom amount
                description="Need more? Contact us."
              />
            </div>
          </section>

          <section id="payment" className="mt-12">
             <h2 className="text-2xl font-semibold mb-6">Payment Details</h2>
             <Card>
                <CardHeader>
                    <CardTitle>Stripe Payment Form</CardTitle>
                    <CardDescription>Enter your payment information below. Powered by Stripe.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-40 w-full bg-muted rounded-md flex items-center justify-center">
                        <p className="text-muted-foreground">[Stripe Elements Placeholder]</p>
                    </div>
                </CardContent>
             </Card>
          </section>
        </div>

        {/* Sidebar: Order Summary */}
        <aside className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Selected Package:</span>
                <span className="font-semibold">Popular</span>
              </div>
              <div className="flex justify-between">
                <span>Credits:</span>
                <span className="font-semibold">500</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>¥2,000</span>
              </div>
              <div className="space-y-2 pt-4">
                <Input placeholder="Coupon Code" />
                <Button variant="outline" className="w-full">Apply Coupon</Button>
              </div>
              <Separator />
              <Button className="w-full" size="lg">Confirm Purchase</Button>
              <p className="text-xs text-center text-muted-foreground pt-2">
                SSL Encrypted Checkout · Money-back guarantee
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

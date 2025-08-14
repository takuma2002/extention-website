"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"

interface PricingCardProps {
  title: string;
  credits: number;
  price: number;
  description: string;
  highlighted?: boolean;
  badge?: string;
  onPurchaseClick?: () => void;
}

export function PricingCard({ title, credits, price, description, highlighted = false, badge, onPurchaseClick }: PricingCardProps) {
  return (
    <Card className={highlighted ? 'border-primary shadow-lg' : ''}>
      <CardHeader className="relative">
        <CardTitle>{title}</CardTitle>
        {badge && <div className="absolute top-0 right-0 -mt-3 mr-3 px-2 py-1 text-xs font-bold text-white bg-primary rounded-full">{badge}</div>}
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-4xl font-bold">{credits.toLocaleString()} <span className="text-lg font-normal text-muted-foreground">credits</span></div>
        <div className="text-2xl font-bold">¥{price.toLocaleString()}</div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={onPurchaseClick}>Buy Credits</Button>
      </CardFooter>
    </Card>
  )
}

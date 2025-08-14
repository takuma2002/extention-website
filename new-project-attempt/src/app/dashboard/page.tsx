import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, BarChart, Activity } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <div className="hidden items-center space-x-2 md:flex">
          <Button>Download</Button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <CreditBalanceCard />
        <UsageCard />
        {/* Other stat cards can go here */}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <UsageChartCard />
        <RecentActivityCard />
      </div>
    </div>
  );
}

// Placeholder Components

function CreditBalanceCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Credit Balance</CardTitle>
        <DollarSign className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">150</div>
        <p className="text-xs text-muted-foreground">
          +20.1% from last month
        </p>
        <Button className="mt-4">Buy More Credits</Button>
      </CardContent>
    </Card>
  );
}

function UsageCard() {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Messages Generated</CardTitle>
          <BarChart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+2,350</div>
          <p className="text-xs text-muted-foreground">
            This month
          </p>
        </CardContent>
      </Card>
    );
  }

function UsageChartCard() {
    return (
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Usage Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
             <div className="h-80 w-full bg-muted rounded-md flex items-center justify-center">
                <p className="text-muted-foreground">Chart Placeholder</p>
             </div>
          </CardContent>
        </Card>
    )
}

function RecentActivityCard() {
    return (
        <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            You have generated 10 messages in the last 7 days.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                <div className="flex items-center">
                    <Activity className="h-4 w-4 mr-4 text-muted-foreground" />
                    <div className="flex-1">
                        <p className="text-sm font-medium leading-none">Message Generation</p>
                        <p className="text-sm text-muted-foreground">5 minutes ago</p>
                    </div>
                    <div className="ml-auto font-medium">-1 Credit</div>
                </div>
                 <div className="flex items-center">
                    <Activity className="h-4 w-4 mr-4 text-muted-foreground" />
                    <div className="flex-1">
                        <p className="text-sm font-medium leading-none">Message Generation</p>
                        <p className="text-sm text-muted-foreground">1 hour ago</p>
                    </div>
                    <div className="ml-auto font-medium">-1 Credit</div>
                </div>
            </div>
        </CardContent>
      </Card>
    )
}

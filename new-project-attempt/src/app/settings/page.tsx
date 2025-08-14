import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";

export default function SettingsPage() {
  return (
    <div className="container mx-auto max-w-3xl py-12 px-4 md:px-6">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-muted-foreground">
          Manage your account, API keys, and billing information.
        </p>
      </header>

      <div className="space-y-8">
        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Account Settings</CardTitle>
            <CardDescription>Update your personal information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="user@example.com" disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">New Password</Label>
              <Input id="password" type="password" placeholder="Enter new password" />
            </div>
            <Button>Update Password</Button>
          </CardContent>
        </Card>

        {/* API Settings */}
        <Card>
          <CardHeader>
            <CardTitle>API Settings</CardTitle>
            <CardDescription>Use your own OpenRouter API key to bypass the credit system.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
                <Label htmlFor="api-key">OpenRouter API Key</Label>
                <Input id="api-key" type="password" placeholder="sk-or-..." />
             </div>
             <Button>Save API Key</Button>
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card>
            <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose what you want to be notified about.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                    <Checkbox id="low-credit" defaultChecked />
                    <Label htmlFor="low-credit">Low credit warnings</Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <Checkbox id="purchase-confirmations" defaultChecked />
                    <Label htmlFor="purchase-confirmations">Purchase confirmations</Label>
                </div>
            </CardContent>
        </Card>

        {/* Billing History */}
        <Card>
          <CardHeader>
            <CardTitle>Billing History</CardTitle>
            <CardDescription>View and download your past invoices.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full border rounded-md">
                <div className="p-4 flex justify-between items-center border-b">
                    <span className="text-sm">2024-05-10</span>
                    <span className="text-sm font-medium">Popular Package</span>
                    <span className="text-sm font-semibold">¥2,000</span>
                    <Button variant="outline" size="sm">Download Invoice</Button>
                </div>
                 <div className="p-4 flex justify-between items-center">
                    <span className="text-sm">2024-04-12</span>
                    <span className="text-sm font-medium">Starter Package</span>
                    <span className="text-sm font-semibold">¥500</span>
                    <Button variant="outline" size="sm">Download Invoice</Button>
                </div>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
            <CardDescription>These actions are permanent and cannot be undone.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="destructive">Delete Account</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

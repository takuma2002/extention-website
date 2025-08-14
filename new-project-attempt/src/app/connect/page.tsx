"use client"

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Copy, Check } from 'lucide-react';

// A simple QR Code placeholder component
const QrCodePlaceholder = () => (
    <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
        <p className="text-muted-foreground">QR Code</p>
    </div>
);


export default function ConnectPage() {
    const [hasCopied, setHasCopied] = useState(false);
    const authToken = "placeholder-auth-token-12345-abcdefg"; // Placeholder token

    const onCopy = () => {
        navigator.clipboard.writeText(authToken);
        setHasCopied(true);
        setTimeout(() => setHasCopied(false), 2000);
    };

  return (
    <div className="container mx-auto max-w-2xl py-12 px-4 md:px-6">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Connect Your Extension</h1>
        <p className="mt-1 text-muted-foreground">
          Follow the steps below to link your Chrome extension to your account.
        </p>
      </header>

      <div className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>Step 1: Get Your Auth Token</CardTitle>
                <CardDescription>Copy the token below and paste it into the extension.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex w-full items-center space-x-2">
                    <Input
                        value={authToken}
                        readOnly
                    />
                    <Button variant="outline" size="icon" onClick={onCopy}>
                        {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                    </Button>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Step 2: Scan QR Code (for Mobile)</CardTitle>
                 <CardDescription>Alternatively, scan this QR code with your mobile device.</CardDescription>
            </Header>
            <CardContent className="flex justify-center">
                <QrCodePlaceholder />
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Step 3: Connection Status</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center space-x-4">
                 <div className="w-4 h-4 rounded-full bg-yellow-500 animate-pulse"></div>
                 <p className="text-muted-foreground">Awaiting connection from extension...</p>
                 {/* Example of a connected state:
                 <div className="w-4 h-4 rounded-full bg-green-500"></div>
                 <p className="text-green-600 font-semibold">Extension connected successfully!</p>
                 */}
            </CardContent>
        </Card>

        <Card>
             <CardHeader>
                <CardTitle>Troubleshooting</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>• Make sure you have the latest version of the Chrome extension installed.</p>
                <p>• If the token doesn't work, try generating a new one from the settings page.</p>
                <p>• Contact support if you continue to have issues.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

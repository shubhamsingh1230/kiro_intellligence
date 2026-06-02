import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { CommandMenu } from "@/components/dashboard/CommandMenu";

export const metadata: Metadata = {
  title: 'KIRO | Precision Engineering Intelligence',
  description: 'Enterprise-grade 3D printing failure prediction and fleet optimization.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen selection:bg-primary/30 bg-[#020203]">
        {children}
        <CommandMenu />
        <Toaster />
      </body>
    </html>
  );
}

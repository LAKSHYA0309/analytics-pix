'use client';

import { SignIn } from '@insforge/nextjs';
import { PixelLogo } from '@/components/pixel-logo';
import Link from 'next/link';

export default function SignInPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-background px-4 py-12 overflow-hidden select-none">
      {/* Decorative premium gradient background meshes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Main card-like box for structure */}
      <div className="z-10 w-full max-w-md flex flex-col gap-8 items-center">
        {/* Brand logo & header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <Link href="/" className="transition-transform duration-200 hover:scale-105">
            <PixelLogo showText={true} className="h-10 text-3xl font-extrabold tracking-tight" />
          </Link>
          <p className="text-sm text-muted-foreground mt-1">
            Privacy-friendly, real-time analytics simplified
          </p>
        </div>

        {/* Emotion-styled interactive pre-built Sign In Form */}
        <div className="w-full bg-card border border-border shadow-xl rounded-2xl p-2 transition-all duration-300 hover:shadow-2xl">
          <SignIn />
        </div>

        {/* Footer links */}
        <div className="flex justify-center gap-4 text-xs text-muted-foreground mt-2">
          <Link href="/" className="hover:text-primary transition-colors">
            Back to Home
          </Link>
          <span>&middot;</span>
          <Link href="/sign-up" className="hover:text-primary transition-colors font-medium">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
}

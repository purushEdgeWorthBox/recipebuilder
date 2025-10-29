'use client';

import { signInWithGoogle } from '@/lib/firebase';
import { Button } from '@headlessui/react';
import { Icons } from '@/components/icons';

interface LoginButtonProps {
  className?: string;
}

export default function LoginButton({ className }: LoginButtonProps) {
  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Error signing in:', error);
    }
  };

  return (
    <Button onClick={handleLogin} className="gap-2">
      <Icons.google className="h-4 w-4" />
      <span>Sign in with Google</span>
    </Button>
  );
}

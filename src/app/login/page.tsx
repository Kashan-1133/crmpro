'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';
import LoginClient from './LoginClient';

export default function LoginPage() {
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('influencer');

  useEffect(() => {
    const roleFromQuery = searchParams.get('role');
    if (roleFromQuery === 'agency' || roleFromQuery === 'influencer') {
      setRole(roleFromQuery);
    }
  }, [searchParams]);

  const handleLogin = () => {
    const result = login(email, password, role as 'influencer' | 'agency');
    if (result.success) {
      toast({
        title: 'Login Successful',
        description: `Welcome back, ${result.user?.name}!`,
      });
      router.push('/dashboard');
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: result.message,
      });
    }
  };



  return  (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
       <div className="absolute top-4 left-4">
            <Link href="/">
                <Button variant="ghost">
                    &larr; Back to Home
                </Button>
            </Link>
        </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Login</CardTitle>
          <CardDescription>
            Enter your credentials to access your{' '}
            <span className="font-semibold capitalize">{role}</span> account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </CardContent>
        <CardContent>
          <Button className="w-full" onClick={handleLogin}>
            Login
          </Button>
          <div className="mt-4 text-center text-sm">
            {role === 'influencer' ? (
                <span>
                    Not an influencer?{' '}
                    <Link href="/login?role=agency" className="underline" onClick={() => setRole('agency')}>
                        Login as an Agency
                    </Link>
                </span>
            ) : (
                 <span>
                    Not an agency?{' '}
                    <Link href="/login?role=influencer" className="underline" onClick={() => setRole('influencer')}>
                        Login as an Influencer
                    </Link>
                </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  ) ;<LoginClient />;
}

'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, Mail, Loader } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignInPage() {
  const router = useRouter();
  const [step, setStep] = useState<'email' | 'otp' | 'details'>('email');
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [adminId, setAdminId] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, isSignUp }),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage('OTP sent to your email');
        setStep('otp');
      } else {
        setMessage(data.error || 'Failed to send OTP');
      }
    } catch (error: any) {
      setMessage(error.message || 'Error sending OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();
      if (response.ok) {
        if (isSignUp) {
          setStep('details');
        } else {
          localStorage.setItem('authToken', data.token);
          localStorage.setItem('userId', data.userId);
          localStorage.setItem('userRole', data.role);
          router.push(`/dashboard/${data.role}`);
        }
      } else {
        setMessage(data.error || 'Invalid OTP');
      }
    } catch (error: any) {
      setMessage(error.message || 'Error verifying OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUpComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/auth/complete-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, fullName, phone, password }),
      });

      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userId', data.userId);
        localStorage.setItem('userRole', data.role);
        router.push('/dashboard/user');
      } else {
        setMessage(data.error || 'Sign up failed');
      }
    } catch (error: any) {
      setMessage(error.message || 'Error completing signup');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (adminId === 'pushkar' && adminPassword === 'pushkar3011') {
        localStorage.setItem('authToken', 'admin-token-' + Date.now());
        localStorage.setItem('userId', 'super-admin');
        localStorage.setItem('userRole', 'admin');
        router.push('/dashboard/admin');
      } else {
        setMessage('Invalid admin credentials');
      }
    } catch (error: any) {
      setMessage('Admin login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center justify-center space-x-2 mb-8">
          <Heart className="w-10 h-10 text-purple-600" />
          <span className="text-3xl font-bold text-purple-900">HealingMonk</span>
        </Link>

        <Tabs defaultValue="user" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="user">User</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>

          <TabsContent value="user">
            <Card>
              <CardHeader>
                <CardTitle>{isSignUp ? 'Create Account' : 'Sign In'}</CardTitle>
                <CardDescription>
                  {isSignUp
                    ? 'Join HealingMonk for expert physiotherapy'
                    : 'Access your account with OTP'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {message && (
                  <div className={`p-3 rounded-lg mb-4 text-sm ${
                    message.includes('sent') || message.includes('complete')
                      ? 'bg-green-50 text-green-700'
                      : 'bg-red-50 text-red-700'
                  }`}>
                    {message}
                  </div>
                )}

                {step === 'email' && (
                  <form onSubmit={handleSendOTP} className="space-y-4">
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="mt-1 h-10"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-purple-600 hover:bg-purple-700"
                      disabled={loading}
                    >
                      {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
                      Send OTP
                    </Button>

                    <div className="text-center text-sm">
                      <span className="text-gray-600">
                        {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSignUp(!isSignUp);
                          setStep('email');
                          setMessage('');
                        }}
                        className="text-purple-600 hover:underline ml-1 font-semibold"
                      >
                        {isSignUp ? 'Sign In' : 'Sign Up'}
                      </button>
                    </div>
                  </form>
                )}

                {step === 'otp' && (
                  <form onSubmit={handleVerifyOTP} className="space-y-4">
                    <div>
                      <Label htmlFor="otp">Enter OTP</Label>
                      <p className="text-sm text-gray-500 mb-2">
                        We sent a 6-digit OTP to {email}
                      </p>
                      <Input
                        id="otp"
                        type="text"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="000000"
                        className="text-center text-2xl tracking-widest h-12 mt-1"
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-purple-600 hover:bg-purple-700"
                      disabled={loading || otp.length !== 6}
                    >
                      {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
                      Verify OTP
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        setStep('email');
                        setOtp('');
                      }}
                    >
                      Back
                    </Button>
                  </form>
                )}

                {step === 'details' && isSignUp && (
                  <form onSubmit={handleSignUpComplete} className="space-y-4">
                    <div>
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        required
                        className="mt-1 h-10"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXXXXXXX"
                        required
                        className="mt-1 h-10"
                      />
                    </div>

                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="mt-1 h-10"
                      />
                    </div>

                    <div>
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="mt-1 h-10"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-purple-600 hover:bg-purple-700"
                      disabled={loading}
                    >
                      {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
                      Complete Sign Up
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admin">
            <Card>
              <CardHeader>
                <CardTitle>Super Admin Login</CardTitle>
                <CardDescription>Admin access only</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAdminSignIn} className="space-y-4">
                  {message && (
                    <div className={`p-3 rounded-lg text-sm ${
                      message.includes('Invalid') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
                    }`}>
                      {message}
                    </div>
                  )}

                  <div>
                    <Label htmlFor="adminId">Admin ID</Label>
                    <Input
                      id="adminId"
                      type="text"
                      value={adminId}
                      onChange={(e) => setAdminId(e.target.value)}
                      placeholder="Enter admin ID"
                      required
                      className="mt-1 h-10"
                    />
                  </div>

                  <div>
                    <Label htmlFor="adminPassword">Password</Label>
                    <Input
                      id="adminPassword"
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="mt-1 h-10"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700"
                    disabled={loading}
                  >
                    {loading ? <Loader className="w-4 h-4 mr-2 animate-spin" /> : null}
                    Admin Login
                  </Button>

                  <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-700">
                    <p className="font-semibold mb-1">Demo Credentials:</p>
                    <p>ID: pushkar</p>
                    <p>Password: pushkar3011</p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <p className="text-center text-sm text-gray-500 mt-6">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}

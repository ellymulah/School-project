import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/Logo';
import { useToast } from '@/hooks/use-toast';
import { Fish, ShoppingBag, ArrowRight, Eye, EyeOff } from 'lucide-react';

export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const userType = searchParams.get('type') || 'buyer';
  const [activeType, setActiveType] = useState<'farmer' | 'buyer'>(userType as 'farmer' | 'buyer');
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Registration Successful!",
      description: `Welcome to Budalangi Fish Market as a ${activeType}.`,
    });
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 py-12">
        <div className="max-w-md mx-auto w-full">
          <Link to="/" className="inline-block mb-8">
            <Logo />
          </Link>

          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Create your account
          </h1>
          <p className="text-muted-foreground mb-8">
            Join Budalangi Fish Market and start trading today
          </p>

          {/* User Type Toggle */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <button
              onClick={() => setActiveType('buyer')}
              className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
                activeType === 'buyer'
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/50'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="font-medium">I'm a Buyer</span>
            </button>
            <button
              onClick={() => setActiveType('farmer')}
              className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
                activeType === 'farmer'
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/50'
              }`}
            >
              <Fish className="w-5 h-5" />
              <span className="font-medium">I'm a Farmer</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="John" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Ochieng" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+254 700 123 456" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email (Optional)</Label>
              <Input id="email" type="email" placeholder="john@example.com" />
            </div>

            {activeType === 'farmer' && (
              <div className="space-y-2">
                <Label htmlFor="location">Farm Location</Label>
                <Input id="location" placeholder="e.g., Budalangi Beach" required />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full gap-2" size="lg">
              Create Account <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex flex-1 gradient-hero fish-pattern items-center justify-center p-12">
        <div className="max-w-md text-center text-primary-foreground">
          <div className="w-20 h-20 rounded-2xl bg-primary-foreground/20 flex items-center justify-center mx-auto mb-8">
            {activeType === 'farmer' ? (
              <Fish className="w-10 h-10" />
            ) : (
              <ShoppingBag className="w-10 h-10" />
            )}
          </div>
          <h2 className="font-display text-3xl font-bold mb-4">
            {activeType === 'farmer' 
              ? 'Sell Your Fish Directly' 
              : 'Buy Fresh Fish'}
          </h2>
          <p className="text-primary-foreground/80">
            {activeType === 'farmer'
              ? 'Connect with buyers across Kenya. Get fair prices for your fish without middlemen.'
              : 'Get the freshest fish directly from Lake Victoria farmers at competitive prices.'}
          </p>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { ArrowRight, Fish, ShoppingBag, Users, TrendingUp, MapPin, Phone, Star, CheckCircle2, MessageSquare } from 'lucide-react';
import heroImage from '@/assets/hero-fish-cages.jpg';
import tilapiaImage from '@/assets/fish-tilapia.jpg';
import catfishImage from '@/assets/fish-catfish.jpg';

const features = [
  {
    icon: Fish,
    title: 'List Your Stock',
    description: 'Farmers can easily post available fish with quantity, size, and pricing',
  },
  {
    icon: MessageSquare,
    title: 'SMS Upload',
    description: 'Create listings via SMS - no internet required, works offline',
  },
  {
    icon: ShoppingBag,
    title: 'Direct Buying',
    description: 'Buyers connect directly with farmers - no middlemen, better prices',
  },
  {
    icon: TrendingUp,
    title: 'Market Prices',
    description: 'Real-time market prices and trends to make informed decisions',
  },
  {
    icon: Users,
    title: 'Trusted Network',
    description: 'Verified farmers and buyers building a reliable marketplace',
  },
];

const stats = [
  { value: '500+', label: 'Active Farmers' },
  { value: '1,200+', label: 'Buyers Connected' },
  { value: 'KES 15M+', label: 'Monthly Trade Value' },
  { value: '4.8★', label: 'Farmer Rating' },
];

const fishProducts = [
  { name: 'Tilapia', price: 'KES 350-450/kg', image: tilapiaImage, available: '2,500 kg' },
  { name: 'Catfish', price: 'KES 400-500/kg', image: catfishImage, available: '1,800 kg' },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16">
          <Logo />
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Marketplace</a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link to="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Fish cage farming" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
        </div>
        
        <div className="container mx-auto relative z-10 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-slide-up">
              <MapPin className="w-4 h-4" />
              Lake Victoria, Kenya
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
              Fresh Fish,
              <span className="block text-primary">Direct from Farmers</span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
              Connect directly with Budalangi fish cage farmers. Buy fresh tilapia 
              and catfish at fair prices, cutting out the middlemen.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '300ms' }}>
              <Button size="lg" className="gap-2" asChild>
                <Link to="/marketplace">
                  Browse Fish <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/register?type=farmer">I'm a Farmer</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 animate-slide-up" style={{ animationDelay: '400ms' }}>
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Budalangi Fish Market?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're transforming how fish reaches your table by connecting farmers directly with buyers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {features.map((feature, index) => {
              const content = (
                <>
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </>
              );

              if (feature.title === 'SMS Upload') {
                return (
                  <Link
                    key={feature.title}
                    to="/sms-upload"
                    className="card-elevated p-6 hover:scale-[1.02] transition-transform cursor-pointer block"
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <div
                  key={feature.title}
                  className="card-elevated p-6 hover:scale-[1.02] transition-transform"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Marketplace Preview */}
      <section id="marketplace" className="py-24">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Available Now
              </h2>
              <p className="text-muted-foreground">
                Fresh fish ready for purchase from verified farmers
              </p>
            </div>
            <Button variant="outline" className="mt-4 md:mt-0" asChild>
              <Link to="/marketplace">View All Listings</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {fishProducts.map((product) => (
              <div key={product.name} className="card-elevated overflow-hidden group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="stat-badge bg-primary text-primary-foreground">
                      <CheckCircle2 className="w-4 h-4" />
                      Fresh
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display font-bold text-xl text-foreground">{product.name}</h3>
                      <p className="text-muted-foreground text-sm">From Budalangi Cooperative</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">{product.price}</div>
                      <div className="text-sm text-muted-foreground">{product.available} available</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="w-4 h-4 text-fish-gold fill-fish-gold" />
                      <span>4.9 (120 reviews)</span>
                    </div>
                    <Button size="sm" asChild>
                      <Link to="/marketplace">Contact Seller</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-hero fish-pattern">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Start Trading?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Join hundreds of farmers and buyers already using Budalangi Fish Market 
            for fair, transparent fish trading.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/register?type=buyer">Register as Buyer</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link to="/register?type=farmer">Register as Farmer</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="py-16 bg-card border-t border-border">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <Logo className="mb-4" />
              <p className="text-muted-foreground max-w-sm mb-6">
                Connecting Lake Victoria fish cage farmers directly with buyers. 
                Better prices for farmers, fresher fish for buyers.
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+254 700 123 456</span>
              </div>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/marketplace" className="text-muted-foreground hover:text-foreground transition-colors">Marketplace</Link></li>
                <li><Link to="/prices" className="text-muted-foreground hover:text-foreground transition-colors">Market Prices</Link></li>
                <li><Link to="/farmers" className="text-muted-foreground hover:text-foreground transition-colors">Our Farmers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
            © 2025 Budalangi Fish Market. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

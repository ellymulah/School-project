import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/Logo';
import { OfflineToggle } from '@/components/OfflineToggle';
import {
  Search, MapPin, Phone, MessageCircle, Star,
  CheckCircle2, Fish, Award, TrendingUp
} from 'lucide-react';

// Sample farmers data
const farmers = [
  {
    id: '1',
    name: 'John Otieno',
    location: 'Budalangi, Busia County',
    phone: '+254712345601',
    specialties: ['Tilapia', 'Mixed Fish'],
    rating: 4.9,
    totalSales: 150,
    verified: true,
    joinedYear: 2022,
    bio: 'Experienced fish farmer specializing in cage culture. Consistent quality and supply.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
  },
  {
    id: '2',
    name: 'Mary Akinyi',
    location: 'Budalangi West, Busia County',
    phone: '+254723456702',
    specialties: ['Catfish', 'African Catfish'],
    rating: 4.8,
    totalSales: 120,
    verified: true,
    joinedYear: 2021,
    bio: 'Quality catfish producer. Focus on organic farming methods and sustainable practices.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mary'
  },
  {
    id: '3',
    name: 'Peter Ouma',
    location: 'Budalangi Central, Busia County',
    phone: '+254734567803',
    specialties: ['Nile Tilapia', 'Tilapia'],
    rating: 5.0,
    totalSales: 200,
    verified: true,
    joinedYear: 2020,
    bio: 'Top-rated farmer with premium Nile Tilapia. Large-scale operations with reliable supply.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Peter'
  },
  {
    id: '4',
    name: 'Grace Adhiambo',
    location: 'Budalangi East, Busia County',
    phone: '+254745678904',
    specialties: ['African Catfish', 'Catfish'],
    rating: 4.7,
    totalSales: 90,
    verified: true,
    joinedYear: 2023,
    bio: 'New but highly skilled farmer. Fast growing operations with excellent customer service.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Grace'
  },
  {
    id: '5',
    name: 'Samuel Wafula',
    location: 'Budalangi South, Busia County',
    phone: '+254756789005',
    specialties: ['Organic Tilapia', 'Tilapia'],
    rating: 4.9,
    totalSales: 85,
    verified: true,
    joinedYear: 2022,
    bio: 'Certified organic fish farmer. Premium quality with eco-friendly farming practices.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Samuel'
  },
  {
    id: '6',
    name: 'Elizabeth Nekesa',
    location: 'Budalangi North, Busia County',
    phone: '+254767890106',
    specialties: ['Mixed Tilapia', 'Tilapia'],
    rating: 4.8,
    totalSales: 110,
    verified: true,
    joinedYear: 2021,
    bio: 'Family-run farm with traditional and modern techniques. Competitive pricing.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elizabeth'
  }
];

const stats = [
  { icon: Fish, value: '500+', label: 'Active Farmers', color: 'text-blue-600' },
  { icon: Award, value: '4.8★', label: 'Average Rating', color: 'text-yellow-600' },
  { icon: TrendingUp, value: 'KES 15M+', label: 'Monthly Trade', color: 'text-green-600' },
  { icon: CheckCircle2, value: '98%', label: 'Verified', color: 'text-primary' }
];

export function FarmersPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFarmers = farmers.filter(farmer =>
    farmer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farmer.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farmer.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16">
          <Link to="/">
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <OfflineToggle />
            <Button variant="ghost" asChild>
              <Link to="/marketplace">Marketplace</Link>
            </Button>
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
      <section className="py-16 gradient-hero">
        <div className="container mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Our Farmers
          </h1>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto text-lg">
            Meet the dedicated fish farmers of Budalangi who make fresh, quality fish available to you
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="card-elevated p-6 text-center">
                <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-background">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search farmers by name, location, or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Farmers Grid */}
      <section className="py-12 bg-background">
        <div className="container mx-auto">
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredFarmers.length} farmers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFarmers.map((farmer) => (
              <div key={farmer.id} className="card-elevated overflow-hidden group">
                {/* Farmer Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={farmer.image}
                        alt={farmer.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-semibold text-lg text-foreground">
                          {farmer.name}
                        </h3>
                        {farmer.verified && (
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="truncate">{farmer.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rating & Stats */}
                <div className="px-6 py-3 bg-muted/50 border-y border-border">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-fish-gold fill-fish-gold" />
                      <span className="font-medium">{farmer.rating}</span>
                      <span className="text-muted-foreground">({farmer.totalSales} sales)</span>
                    </div>
                    <span className="text-muted-foreground">
                      Since {farmer.joinedYear}
                    </span>
                  </div>
                </div>

                {/* Bio */}
                <div className="p-6 pt-4">
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {farmer.bio}
                  </p>

                  {/* Specialties */}
                  <div className="mb-4">
                    <p className="text-xs font-medium text-foreground mb-2">Specialties:</p>
                    <div className="flex flex-wrap gap-2">
                      {farmer.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-border">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 gap-2"
                      onClick={() => window.location.href = `tel:${farmer.phone}`}
                    >
                      <Phone className="w-4 h-4" />
                      Call
                    </Button>
                    <Button size="sm" className="flex-1 gap-2" asChild>
                      <Link to={`/marketplace?farmer=${farmer.id}`}>
                        <Fish className="w-4 h-4" />
                        View Listings
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredFarmers.length === 0 && (
            <div className="text-center py-16">
              <Fish className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No farmers found
              </h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search query
              </p>
              <Button onClick={() => setSearchQuery('')}>
                Clear Search
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 gradient-hero">
        <div className="container mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
            Become a Farmer Partner
          </h2>
          <p className="text-primary-foreground/90 max-w-xl mx-auto mb-8">
            Join our network of verified fish farmers and reach more buyers with better prices
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/register?type=farmer">Register as Farmer</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-card border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          © 2025 Budalangi Fish Market. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

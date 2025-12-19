import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/Logo';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { useOffline } from '@/contexts/OfflineContext';
import { OfflineToggle } from '@/components/OfflineToggle';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogFooter, DialogTrigger, DialogClose
} from '@/components/ui/dialog';
import {
  Search, Filter, MapPin, Star, CheckCircle2,
  Fish, MessageCircle, ChevronDown, Phone, MessageSquare
} from 'lucide-react';
import axios from 'axios';
import { sampleListings } from '@/data/sampleListings';

// --- Mock Images (replace with dynamic images if available) ---
const tilapiaImage = 'https://images.unsplash.com/photo-1575101089219-33339c4d7a7f?q=80&w=2070';
const catfishImage = 'https://images.unsplash.com/photo-1629567533176-b4b5f42339e3?q=80&w=2070';
const defaultImage = 'https://images.unsplash.com/photo-1535421596348-9854a93637e2?q=80&w=2070';

const getImageForSpecies = (species: string) => {
  if (species.toLowerCase().includes('tilapia')) return tilapiaImage;
  if (species.toLowerCase().includes('catfish')) return catfishImage;
  return defaultImage;
};
// --- End Mock Images ---

interface Farmer {
  name: string;
  location: string;
  phone?: string;
}

interface FishListing {
  _id: string;
  species: string;
  quantity: number;
  price: number;
  location: string;
  farmer: Farmer;
}

const filters = ['All Fish', 'Tilapia', 'Catfish', 'Same Day', 'Best Rated'];

export function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Fish');

  const [listings, setListings] = useState<FishListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [messageContent, setMessageContent] = useState('');
  const [selectedListing, setSelectedListing] = useState<FishListing | null>(null);
  const { toast } = useToast();
  const { isOffline, cacheData, getCachedData } = useOffline();

  const api = axios.create({
    baseURL: "/api",
  });

  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  useEffect(() => {
    const fetchListings = async () => {
      // If offline mode is enabled, load from cache
      if (isOffline) {
        setLoading(true);
        const cachedListings = getCachedData('marketplace_listings');
        if (cachedListings) {
          setListings(cachedListings);
          setError(null);
        } else {
          // Use sample listings as demo data when no cache available
          setListings(sampleListings);
          setError("Viewing sample listings (offline demo). Connect to see real listings.");
        }
        setLoading(false);
        return;
      }

      // Otherwise, fetch from API
      try {
        setLoading(true);
        const response = await api.get('/listings');
        setListings(response.data);
        // Cache the data for offline use
        cacheData('marketplace_listings', response.data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch listings:", err);
        // Try to load from cache if API fails
        const cachedListings = getCachedData('marketplace_listings');
        if (cachedListings) {
          setListings(cachedListings);
          setError("Using cached data. Unable to connect to server.");
        } else {
          // Use sample listings when both API and cache fail
          setListings(sampleListings);
          setError("Using sample listings. Unable to connect to server.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, [isOffline]);

  const handleSendMessage = async () => {
    if (!messageContent || !selectedListing) return;
    try {
      await api.post('/messages', {
        listingId: selectedListing._id,
        content: messageContent,
      });
      toast({ title: "Message Sent!", description: `Your message has been sent to ${selectedListing.farmer.name}.` });
      setMessageContent('');
    } catch (err: any) {
      toast({ variant: "destructive", title: "Failed to send message", description: err.response?.data?.message || "Please try again." });
    }
  };

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.farmer.name.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeFilter === 'All Fish') return matchesSearch;
    if (activeFilter === 'Tilapia') return matchesSearch && listing.species.toLowerCase().includes('tilapia');
    if (activeFilter === 'Catfish') return matchesSearch && listing.species.toLowerCase().includes('catfish');
    // NOTE: 'Same Day' and 'Best Rated' filters are placeholders - show all for now
    if (activeFilter === 'Same Day' || activeFilter === 'Best Rated') return matchesSearch;
    return matchesSearch;
  });

  return (
    <Dialog>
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
                <Link to="/login">Log In</Link>
              </Button>
              <Button asChild>
                <Link to="/register">Get Started</Link>
              </Button>
            </div>
          </div>
        </header>

        <div className="container mx-auto py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Fish Marketplace
            </h1>
            <p className="text-muted-foreground">
              Browse fresh fish from verified Budalangi farmers
            </p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search fish or farmer name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant={activeFilter === filter ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredListings.length} listings
            </p>
            <Button variant="ghost" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              More Filters
              <ChevronDown className="w-4 h-4" />
            </Button>
          </div>

          {/* Listings Grid */}
          {loading && <p>Loading listings...</p>}
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                ℹ️ {error}
              </p>
            </div>
          )}
          {!loading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredListings.map((listing) => (
                <div key={listing._id} className="card-elevated overflow-hidden group">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={getImageForSpecies(listing.species)}
                      alt={listing.species}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="stat-badge bg-primary text-primary-foreground text-xs">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified Farmer
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-display font-semibold text-foreground">{listing.species}</h3>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 text-fish-gold fill-fish-gold" />
                        <span className="font-medium">4.9</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{listing.location}</span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-2xl font-bold text-primary">KES {listing.price}</span>
                        <span className="text-sm text-muted-foreground">/kg</span>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        {listing.quantity} kg available
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-border">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{listing.farmer.name}</p>
                        <p className="text-xs text-muted-foreground">Farmer</p>
                      </div>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline" className="gap-1" onClick={() => setSelectedListing(listing)}>
                          <MessageCircle className="w-4 h-4" />
                          Contact
                        </Button>
                      </DialogTrigger>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredListings.length === 0 && (
            <div className="text-center py-16">
              <Fish className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No fish found
              </h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search or filters
              </p>
              <Button onClick={() => { setSearchQuery(''); setActiveFilter('All Fish'); }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Messaging Dialog */}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Contact {selectedListing?.farmer.name}</DialogTitle>
          <DialogDescription>
            Send an inquiry about their listing for "{selectedListing?.species}".
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="message">Your Message</Label>
            <Textarea
              id="message"
              placeholder="e.g., Hi, I'm interested in buying 50kg. Is it possible to get a sample?"
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
            />
          </div>

          {selectedListing?.farmer.phone && (
            <div className="border-t pt-4">
              <p className="text-sm text-muted-foreground mb-3">
                📱 Farmer's phone: <span className="font-medium text-foreground">{selectedListing.farmer.phone}</span>
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => {
                    const smsBody = encodeURIComponent(messageContent || `Hi ${selectedListing.farmer.name}, I'm interested in your ${selectedListing.species} listing.`);
                    window.location.href = `sms:${selectedListing.farmer.phone}?body=${smsBody}`;
                  }}
                >
                  <MessageSquare className="w-4 h-4" />
                  Send SMS
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => {
                    window.location.href = `tel:${selectedListing.farmer.phone}`;
                  }}
                >
                  <Phone className="w-4 h-4" />
                  Call
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                ℹ️ Works offline - uses your device's SMS/calling app
              </p>
            </div>
          )}
        </div>
        <DialogFooter className="flex-col sm:flex-row gap-2">
          {selectedListing?.farmer.phone ? (
            <p className="text-xs text-muted-foreground flex-1">
              Choose SMS/Call for offline messaging or use online messaging
            </p>
          ) : null}
          <DialogClose asChild><Button onClick={handleSendMessage}>Send Online Message</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

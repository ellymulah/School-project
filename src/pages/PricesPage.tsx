import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { TrendingUp, TrendingDown, Minus, Fish, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const priceData = [
  { date: 'Mon', tilapia: 350, catfish: 420 },
  { date: 'Tue', tilapia: 360, catfish: 430 },
  { date: 'Wed', tilapia: 355, catfish: 425 },
  { date: 'Thu', tilapia: 370, catfish: 440 },
  { date: 'Fri', tilapia: 380, catfish: 450 },
  { date: 'Sat', tilapia: 390, catfish: 460 },
  { date: 'Sun', tilapia: 385, catfish: 455 },
];

const currentPrices = [
  {
    fish: 'Tilapia (Large)',
    price: 400,
    unit: 'kg',
    change: 5.2,
    trend: 'up',
    location: 'Budalangi',
  },
  {
    fish: 'Tilapia (Medium)',
    price: 320,
    unit: 'kg',
    change: 3.1,
    trend: 'up',
    location: 'Budalangi',
  },
  {
    fish: 'Tilapia (Small)',
    price: 250,
    unit: 'kg',
    change: -1.2,
    trend: 'down',
    location: 'Budalangi',
  },
  {
    fish: 'Catfish (Large)',
    price: 480,
    unit: 'kg',
    change: 4.5,
    trend: 'up',
    location: 'Port Victoria',
  },
  {
    fish: 'Catfish (Medium)',
    price: 380,
    unit: 'kg',
    change: 0,
    trend: 'stable',
    location: 'Port Victoria',
  },
  {
    fish: 'Catfish (Small)',
    price: 300,
    unit: 'kg',
    change: 2.1,
    trend: 'up',
    location: 'Sio Port',
  },
];

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up': return <TrendingUp className="w-4 h-4 text-success" />;
    case 'down': return <TrendingDown className="w-4 h-4 text-destructive" />;
    default: return <Minus className="w-4 h-4 text-muted-foreground" />;
  }
};

const getTrendColor = (trend: string) => {
  switch (trend) {
    case 'up': return 'text-success';
    case 'down': return 'text-destructive';
    default: return 'text-muted-foreground';
  }
};

export function PricesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16">
          <Link to="/">
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/marketplace" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Marketplace</Link>
            <Link to="/prices" className="text-sm text-foreground font-medium">Prices</Link>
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

      <div className="container mx-auto py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Calendar className="w-4 h-4" />
            <span>Updated: December 19, 2025</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Market Prices
          </h1>
          <p className="text-muted-foreground">
            Real-time fish prices from Lake Victoria markets
          </p>
        </div>

        {/* Price Chart */}
        <div className="card-elevated p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl font-semibold text-foreground">
              7-Day Price Trend
            </h2>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground">Tilapia</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-fish-gold" />
                <span className="text-sm text-muted-foreground">Catfish</span>
              </div>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`KES ${value}`, '']}
                />
                <Line
                  type="monotone"
                  dataKey="tilapia"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))' }}
                />
                <Line
                  type="monotone"
                  dataKey="catfish"
                  stroke="hsl(var(--fish-gold))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--fish-gold))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Current Prices Table */}
        <div className="card-elevated overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Current Prices
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/50">
                  <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Fish Type</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Location</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground">Price (KES)</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground">Change</th>
                  <th className="text-center py-4 px-6 text-sm font-medium text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {currentPrices.map((item, index) => (
                  <tr key={index} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Fish className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">{item.fish}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{item.location}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="text-lg font-bold text-foreground">
                        {item.price}
                      </span>
                      <span className="text-sm text-muted-foreground">/{item.unit}</span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className={`flex items-center justify-end gap-1 ${getTrendColor(item.trend)}`}>
                        {getTrendIcon(item.trend)}
                        <span className="font-medium">
                          {item.change > 0 ? '+' : ''}{item.change}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Button size="sm" variant="outline" asChild>
                        <Link to="/marketplace" className="gap-1">
                          Buy <ArrowRight className="w-3 h-3" />
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Market Insights */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="card-elevated p-6">
            <h3 className="font-display font-semibold text-foreground mb-2">Supply Status</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Current fish availability in the market
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Tilapia</span>
                <span className="stat-badge bg-success/10 text-success text-xs">High</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Catfish</span>
                <span className="stat-badge bg-warning/10 text-warning text-xs">Medium</span>
              </div>
            </div>
          </div>
          <div className="card-elevated p-6">
            <h3 className="font-display font-semibold text-foreground mb-2">Best Time to Buy</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Prices tend to be lowest on weekdays
            </p>
            <div className="text-2xl font-bold text-primary">Tuesday - Thursday</div>
          </div>
          <div className="card-elevated p-6">
            <h3 className="font-display font-semibold text-foreground mb-2">Price Forecast</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Expected trend for next week
            </p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <span className="text-lg font-medium">Prices may rise 3-5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

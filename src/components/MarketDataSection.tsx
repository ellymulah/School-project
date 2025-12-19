import { TrendingUp, Fish, Users, DollarSign, Globe, Scale } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const productionData = [
  { year: '2019', production: 18500 },
  { year: '2020', production: 19200 },
  { year: '2021', production: 21000 },
  { year: '2022', production: 23500 },
  { year: '2023', production: 26000 },
  { year: '2024', production: 28500 },
];

const speciesData = [
  { name: 'Tilapia', value: 75, color: 'hsl(200, 80%, 35%)' },
  { name: 'Catfish', value: 20, color: 'hsl(180, 60%, 45%)' },
  { name: 'Others', value: 5, color: 'hsl(38, 92%, 50%)' },
];

const stats = [
  {
    icon: Globe,
    value: '1.14M',
    unit: 'hectares',
    label: 'Water resources for aquaculture',
  },
  {
    icon: Scale,
    value: '50,000',
    unit: 'MT',
    label: 'Annual fish supply gap',
  },
  {
    icon: TrendingUp,
    value: '20%',
    unit: 'growth',
    label: 'Projected expansion in 2025',
  },
  {
    icon: DollarSign,
    value: '$24B',
    unit: 'USD',
    label: 'Global tilapia market by 2034',
  },
];

export function MarketDataSection() {
  return (
    <section id="market" className="slide-section bg-muted">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
            Kenya Aquaculture
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Market Statistics
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Key data from Kenya's fish farming industry showing growth potential and market opportunities
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={stat.label} className="stat-card text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-foreground">
                {stat.value}
                <span className="text-lg font-normal text-muted-foreground ml-1">{stat.unit}</span>
              </div>
              <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Production Chart */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-serif text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Kenya Aquaculture Production (MT)
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="production" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Species Distribution */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-serif text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Fish className="w-5 h-5 text-primary" />
              Fish Species Distribution
            </h3>
            <div className="h-72 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={speciesData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {speciesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Share']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              {speciesData.map((species) => (
                <div key={species.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: species.color }}
                  />
                  <span className="text-sm text-muted-foreground">{species.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-card rounded-xl p-6 border border-border">
            <h4 className="font-semibold text-foreground mb-2">Market Demand</h4>
            <p className="text-muted-foreground text-sm">
              Per capita fish consumption in Kenya dropped from 6.0 kg (2000) to 4.3 kg (2017), 
              well below Africa's 9.7 kg average, indicating significant growth potential.
            </p>
          </div>
          <div className="bg-card rounded-xl p-6 border border-border">
            <h4 className="font-semibold text-foreground mb-2">Cage Farming Growth</h4>
            <p className="text-muted-foreground text-sm">
              Cage aquaculture has expanded rapidly in Lake Victoria since 2016, especially 
              in Busia, Kisumu, Homa Bay, and Siaya counties.
            </p>
          </div>
          <div className="bg-card rounded-xl p-6 border border-border">
            <h4 className="font-semibold text-foreground mb-2">Digital Integration</h4>
            <p className="text-muted-foreground text-sm">
              ICT tools and mobile money (M-Pesa) enable direct transactions, reducing 
              dependence on brokers and improving price transparency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

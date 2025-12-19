import { Fish, Users, TrendingUp, MessageSquare, Wallet, ClipboardList } from 'lucide-react';

const processes = [
  {
    icon: Fish,
    title: 'Cage Operations',
    description: 'Cooperative-managed fish cage production units for Tilapia and Catfish',
  },
  {
    icon: Users,
    title: 'Collective Management',
    description: 'Members coordinate stocking, feeding, monitoring, and routine cage management',
  },
  {
    icon: TrendingUp,
    title: 'Harvesting',
    description: 'Schedules planned individually or collectively based on fish growth targets',
  },
  {
    icon: Wallet,
    title: 'Market Pricing',
    description: 'Currently relying on middlemen who dictate unpredictable farm-gate prices',
  },
  {
    icon: MessageSquare,
    title: 'Communication',
    description: 'Market information shared informally through calls and WhatsApp groups',
  },
  {
    icon: ClipboardList,
    title: 'Record Keeping',
    description: 'Profit/Loss records and sales data maintained separately by individual farmers',
  },
];

export function BackgroundSection() {
  return (
    <section id="background" className="slide-section bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About The Project
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Background of the Project
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Understanding the current operations and challenges of Budalangi Fish Farmers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processes.map((process, index) => (
            <div
              key={process.title}
              className="stat-card group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <process.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg text-foreground mb-2">
                    {process.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {process.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 glass-card rounded-2xl p-8 ocean-gradient text-white">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                <Fish className="w-10 h-10" />
              </div>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold mb-2">Lake Victoria Cage Aquaculture</h3>
              <p className="text-white/80">
                Cage aquaculture has expanded rapidly in Lake Victoria since 2016, especially in Busia, 
                Kisumu, Homa Bay, and Siaya counties. Farmers use cages to rear Tilapia and Catfish 
                targeting urban markets and major cities across Kenya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

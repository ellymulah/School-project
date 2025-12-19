import { AlertTriangle, Ban, Clock, DollarSign, Search, TrendingDown } from 'lucide-react';

const problems = [
  {
    icon: DollarSign,
    title: 'Inconsistent Pricing',
    description: 'Farmers receive unpredictable and often unfair prices from middlemen',
  },
  {
    icon: TrendingDown,
    title: 'Reduced Profits',
    description: 'Heavy dependence on intermediaries cuts into farmer earnings',
  },
  {
    icon: Clock,
    title: 'Delayed Sales',
    description: 'No centralized platform leads to slow market connections',
  },
  {
    icon: Ban,
    title: 'Post-Harvest Losses',
    description: 'Occasional losses due to inability to find buyers in time',
  },
  {
    icon: Search,
    title: 'Buyer Discovery',
    description: 'Extra time and resources spent locating potential buyers',
  },
  {
    icon: AlertTriangle,
    title: 'Missed Opportunities',
    description: 'Inefficient processes lead to missed market opportunities',
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="slide-section bg-sand">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Problem Statement */}
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-destructive/10 text-destructive text-sm font-medium mb-4">
              The Challenge
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6">
              Problem Statement
            </h2>
            
            <div className="prose prose-lg text-muted-foreground">
              <p className="mb-4">
                Budalangi Fish Farmers should have direct, reliable access to markets where 
                they can sell their fish at fair and competitive prices, supported by timely 
                market information and organized buyer–farmer interactions.
              </p>
              <p className="mb-4">
                Currently, the cooperative depends heavily on <strong className="text-foreground">middlemen</strong>, 
                informal communication channels, and unstructured processes for marketing fish.
              </p>
              <p>
                Farmers lack a centralized platform to display available stock, identify 
                potential buyers, or negotiate prices directly.
              </p>
            </div>

            <div className="mt-8 p-6 rounded-xl bg-primary/5 border-l-4 border-primary">
              <h4 className="font-serif font-semibold text-foreground mb-2">The Solution</h4>
              <p className="text-muted-foreground text-sm">
                A Market Linkage Application to connect Budalangi Fish Farmers directly with buyers, 
                enabling listing of fish stock, facilitating negotiations, providing market updates, 
                and streamlining buyer–farmer interactions.
              </p>
            </div>
          </div>

          {/* Problem Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {problems.map((problem, index) => (
              <div
                key={problem.title}
                className="bg-card rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-border"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="p-2 rounded-lg bg-destructive/10 text-destructive w-fit mb-3">
                  <problem.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{problem.title}</h3>
                <p className="text-muted-foreground text-sm">{problem.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

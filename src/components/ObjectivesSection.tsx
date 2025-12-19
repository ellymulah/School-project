import { Target, ClipboardCheck, Smartphone, Search, Code, BarChart3 } from 'lucide-react';

const specificObjectives = [
  {
    icon: ClipboardCheck,
    number: '01',
    title: 'Requirements Collection',
    description: 'Collect requirements from Fish cage farmers & other stakeholders',
  },
  {
    icon: Smartphone,
    number: '02',
    title: 'User-Friendly Platform',
    description: 'Design a user-friendly mobile platform for farmers to post and manage fish stock listings',
  },
  {
    icon: Search,
    number: '03',
    title: 'Buyer Access',
    description: 'Enable buyers (hotels, traders, households) to search, view, and request available fish products',
  },
  {
    icon: Code,
    number: '04',
    title: 'Implementation',
    description: 'Implement the design using appropriate technologies (React.js, Node.js, PostgreSQL)',
  },
  {
    icon: BarChart3,
    number: '05',
    title: 'Evaluation',
    description: 'Evaluate the usability and effectiveness of the app in improving market linkages',
  },
];

export function ObjectivesSection() {
  return (
    <section id="objectives" className="slide-section bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Project Goals
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Objectives
          </h2>
        </div>

        {/* General Objective */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="ocean-gradient rounded-2xl p-8 text-white text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold mb-4">General Objective</h3>
            <p className="text-white/90 text-lg leading-relaxed">
              To develop an online application that enhances market access for Fish Cage 
              farmers by connecting them directly with buyers.
            </p>
          </div>
        </div>

        {/* Specific Objectives */}
        <div className="max-w-5xl mx-auto">
          <h3 className="font-serif text-2xl font-bold text-center text-foreground mb-10">
            Specific Objectives
          </h3>
          <div className="space-y-4">
            {specificObjectives.map((objective, index) => (
              <div
                key={objective.number}
                className="group flex items-start gap-6 p-6 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex-shrink-0 relative">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <objective.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gold text-accent-foreground text-xs font-bold flex items-center justify-center">
                    {objective.number}
                  </span>
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-lg text-foreground mb-1">
                    {objective.title}
                  </h4>
                  <p className="text-muted-foreground">{objective.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

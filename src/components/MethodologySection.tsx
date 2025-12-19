import { FileSearch, Paintbrush, Code, TestTube, Settings, ArrowRight, CheckCircle2 } from 'lucide-react';

const phases = [
  {
    icon: FileSearch,
    title: 'Analysis',
    description: 'Requirements gathering through interviews, surveys, and workshops',
    details: ['Stakeholder engagement', 'SRS document creation', 'Feasibility study'],
    color: 'bg-primary',
  },
  {
    icon: Paintbrush,
    title: 'Design',
    description: 'Architecture design, database schema, and UI mockups',
    details: ['Data Flow Diagrams', 'UML Diagrams', 'UI/UX Prototypes'],
    color: 'bg-secondary',
  },
  {
    icon: Code,
    title: 'Development',
    description: 'Front-end and back-end implementation',
    details: ['React.js / Vue.js', 'Node.js / Python', 'PostgreSQL / MongoDB'],
    color: 'bg-teal',
  },
  {
    icon: TestTube,
    title: 'Testing',
    description: 'Comprehensive testing at all levels',
    details: ['Unit Testing', 'Integration Testing', 'Beta Testing'],
    color: 'bg-gold',
  },
  {
    icon: Settings,
    title: 'Maintenance',
    description: 'Ongoing support and improvements',
    details: ['Bug fixes', 'Feature updates', 'Security patches'],
    color: 'bg-primary',
  },
];

export function MethodologySection() {
  return (
    <section id="methodology" className="slide-section bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Development Approach
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Methodology
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Following the Waterfall Model for structured, predictable development with clear milestones
          </p>
        </div>

        {/* Waterfall Phases */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-teal" />
          
          <div className="grid lg:grid-cols-5 gap-6">
            {phases.map((phase, index) => (
              <div key={phase.title} className="relative">
                {/* Arrow for mobile */}
                {index < phases.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90" />
                  </div>
                )}
                
                <div className="flex flex-col items-center text-center">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl ${phase.color} text-white flex items-center justify-center mb-4 shadow-lg relative z-10`}>
                    <phase.icon className="w-8 h-8" />
                  </div>
                  
                  {/* Phase number */}
                  <span className="text-xs font-medium text-muted-foreground mb-2">
                    Phase {index + 1}
                  </span>
                  
                  {/* Title */}
                  <h3 className="font-serif font-bold text-lg text-foreground mb-2">
                    {phase.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-4">
                    {phase.description}
                  </p>
                  
                  {/* Details */}
                  <ul className="space-y-2">
                    {phase.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advantages */}
        <div className="mt-16 glass-card rounded-2xl p-8">
          <h3 className="font-serif text-2xl font-bold text-center text-foreground mb-8">
            Why Waterfall Model?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Simplicity & Structure', desc: 'Linear, step-by-step process easy to manage' },
              { title: 'Well-Defined Requirements', desc: 'Thorough documentation at every stage' },
              { title: 'Predictability', desc: 'Easier to estimate costs and schedules' },
              { title: 'Strong Documentation', desc: 'Useful for knowledge transfer and audits' },
              { title: 'Quality Control', desc: 'Errors caught systematically at each stage' },
              { title: 'Best for Fixed Scope', desc: 'Ideal for projects with low risk of change' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-foreground">{item.title}</h4>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

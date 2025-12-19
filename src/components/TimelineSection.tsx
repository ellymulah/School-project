import { Calendar, CheckCircle2 } from 'lucide-react';

const timelineData = [
  {
    phase: 'Planning',
    weeks: [1, 2],
    month: 'Sep 2025',
    color: 'bg-primary',
  },
  {
    phase: 'Research',
    weeks: [2, 3, 4],
    month: 'Sep-Oct 2025',
    color: 'bg-secondary',
  },
  {
    phase: 'Design',
    weeks: [5, 6, 7],
    month: 'Oct 2025',
    color: 'bg-teal',
  },
  {
    phase: 'Front-end Coding',
    weeks: [7, 8, 9, 10],
    month: 'Oct-Nov 2025',
    color: 'bg-gold',
  },
  {
    phase: 'Back-end Coding',
    weeks: [9, 10, 11, 12],
    month: 'Nov 2025',
    color: 'bg-primary',
  },
  {
    phase: 'Implementation',
    weeks: [12, 13, 14],
    month: 'Nov-Dec 2025',
    color: 'bg-secondary',
  },
  {
    phase: 'Maintenance',
    weeks: [14, 15, 16],
    month: 'Dec 2025',
    color: 'bg-teal',
  },
];

const months = ['Sep 2025', 'Oct 2025', 'Nov 2025', 'Dec 2025'];

export function TimelineSection() {
  return (
    <section id="timeline" className="slide-section bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Project Schedule
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Gantt Chart Timeline
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            16-week development schedule from September to December 2025
          </p>
        </div>

        {/* Timeline Visualization */}
        <div className="max-w-6xl mx-auto">
          {/* Desktop Gantt Chart */}
          <div className="hidden lg:block glass-card rounded-2xl p-8 overflow-x-auto">
            {/* Month Headers */}
            <div className="flex mb-6">
              <div className="w-48 flex-shrink-0" />
              <div className="flex-1 grid grid-cols-16 gap-1">
                {months.map((month, i) => (
                  <div
                    key={month}
                    className="col-span-4 text-center text-sm font-semibold text-foreground border-b-2 border-primary pb-2"
                  >
                    {month}
                  </div>
                ))}
              </div>
            </div>

            {/* Week Numbers */}
            <div className="flex mb-4">
              <div className="w-48 flex-shrink-0" />
              <div className="flex-1 grid grid-cols-16 gap-1">
                {Array.from({ length: 16 }, (_, i) => (
                  <div key={i} className="text-center text-xs text-muted-foreground">
                    W{i + 1}
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline Bars */}
            <div className="space-y-3">
              {timelineData.map((item) => (
                <div key={item.phase} className="flex items-center">
                  <div className="w-48 flex-shrink-0 pr-4">
                    <span className="font-medium text-foreground">{item.phase}</span>
                  </div>
                  <div className="flex-1 grid grid-cols-16 gap-1 h-10">
                    {Array.from({ length: 16 }, (_, i) => {
                      const weekNum = i + 1;
                      const isActive = item.weeks.includes(weekNum);
                      const isFirst = item.weeks[0] === weekNum;
                      const isLast = item.weeks[item.weeks.length - 1] === weekNum;
                      
                      return (
                        <div
                          key={i}
                          className={`h-full transition-all ${
                            isActive
                              ? `${item.color} ${isFirst ? 'rounded-l-lg' : ''} ${isLast ? 'rounded-r-lg' : ''}`
                              : 'bg-muted/50'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-4">
            {timelineData.map((item, index) => (
              <div key={item.phase} className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center text-white font-bold`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{item.phase}</h4>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {item.month}
                    </p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {timelineData.map((item) => (
              <div key={item.phase} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded ${item.color}`} />
                <span className="text-sm text-muted-foreground">{item.phase}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

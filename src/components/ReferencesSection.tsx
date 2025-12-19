import { BookOpen, ExternalLink } from 'lucide-react';

const references = [
  {
    author: 'Achom, B. E.',
    year: '2024',
    title: 'Drivers of adoption of multiple sustainable aquaculture technologies among smallholder fish farmers in the Lake Victoria basin region, Kenya',
    source: 'Master\'s thesis, Strathmore University',
  },
  {
    author: 'Aquaculture Business Development Programme [ABDP]',
    year: '2022',
    title: 'Community-based cage aquaculture in Lake Victoria, Kenya',
    source: 'ABDP',
  },
  {
    author: 'Awuor, F. J., Yongo, E., Omwenga, R., & Owiti, H.',
    year: '2019',
    title: 'Market linkages and distribution channels of cultured, captured and imported fish in Kenya',
    source: 'Kenya Marine and Fisheries Research Institute (KMFRI)',
  },
  {
    author: 'Mwamburi, J., Yongo, E., Omwega, R., & Owiti, H.',
    year: '2021',
    title: 'Fish cage culture in Lake Victoria (Kenya): Fisher community perspectives',
    source: 'International Journal of Fisheries and Aquatic Studies, 9(2), 45–52',
  },
  {
    author: 'SciDev.Net',
    year: '2024',
    title: '\'Internet of fish\' empowering Lake Victoria women',
    source: 'SciDev.Net',
    url: 'https://www.scidev.net',
  },
  {
    author: 'Farm Africa',
    year: '2024',
    title: 'Aquaculture for jobs, incomes and food security',
    source: 'Farm Africa Report',
  },
  {
    author: 'Gatsby Africa',
    year: '2024',
    title: 'Transforming Commercial Aquaculture in Kenya',
    source: 'Seeds of Gold, Daily Nation',
  },
];

export function ReferencesSection() {
  return (
    <section id="references" className="slide-section bg-muted">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Academic Sources
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            References
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Key literature and sources informing this research
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {references.map((ref, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-6 hover:shadow-lg transition-shadow group"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <BookOpen className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-foreground">
                    <span className="font-semibold">{ref.author}</span>
                    {' '}({ref.year}).{' '}
                    <span className="italic">{ref.title}</span>.{' '}
                    <span className="text-muted-foreground">{ref.source}</span>
                  </p>
                  {ref.url && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline text-sm mt-2"
                    >
                      Visit source <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl ocean-gradient text-white">
            <div className="text-left">
              <p className="font-serif text-lg font-bold">Stephen Okubo</p>
              <p className="text-white/80 text-sm">BSc. Applied Computing | Reg No: 21/00442</p>
            </div>
            <div className="w-px h-12 bg-white/30" />
            <div className="text-left">
              <p className="text-white/80 text-sm">Supervised by</p>
              <p className="font-semibold">Dr. Mugoye</p>
            </div>
          </div>
          <p className="text-muted-foreground text-sm mt-8">
            © 2025 Budalangi Fish Cage Market Linkage Project
          </p>
        </div>
      </div>
    </section>
  );
}

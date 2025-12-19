import { Laptop, Cloud, Car, FileText, Wifi, AlertCircle, Calculator } from 'lucide-react';

const budgetItems = [
  { icon: Laptop, item: 'Laptop/PC (development)', qty: '1', price: '60,000', total: '60,000' },
  { icon: FileText, item: 'Software tools/licenses', qty: '1 package', price: '10,000', total: '10,000' },
  { icon: Cloud, item: 'Cloud hosting (3 months)', qty: '3 months', price: '3,000/mo', total: '9,000' },
  { icon: Car, item: 'Transport (fieldwork)', qty: '5 trips', price: '1,000/trip', total: '5,000' },
  { icon: FileText, item: 'Stationery & printing', qty: 'Lump sum', price: '3,000', total: '3,000' },
  { icon: Wifi, item: 'Airtime & data bundles', qty: '3 months', price: '3,000', total: '9,000' },
  { icon: AlertCircle, item: 'Contingency', qty: 'Lump sum', price: '5,000', total: '5,000' },
];

const totalBudget = 101000;

export function BudgetSection() {
  return (
    <section id="budget" className="slide-section bg-sand">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
            Financial Planning
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Project Budget
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Estimated costs for successful project implementation
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Budget Table */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="ocean-gradient text-white">
                    <th className="text-left py-4 px-6 font-semibold">Item</th>
                    <th className="text-center py-4 px-4 font-semibold">Quantity</th>
                    <th className="text-right py-4 px-4 font-semibold">Unit Price</th>
                    <th className="text-right py-4 px-6 font-semibold">Total (KES)</th>
                  </tr>
                </thead>
                <tbody>
                  {budgetItems.map((item, index) => (
                    <tr
                      key={item.item}
                      className={`border-b border-border last:border-0 ${
                        index % 2 === 0 ? 'bg-card' : 'bg-muted/30'
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 text-primary">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <span className="font-medium text-foreground">{item.item}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center text-muted-foreground">{item.qty}</td>
                      <td className="py-4 px-4 text-right text-muted-foreground">{item.price}</td>
                      <td className="py-4 px-6 text-right font-semibold text-foreground">{item.total}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-primary text-primary-foreground">
                    <td colSpan={3} className="py-4 px-6 font-bold text-lg">
                      <div className="flex items-center gap-2">
                        <Calculator className="w-5 h-5" />
                        Estimated Total Budget
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right font-bold text-2xl">
                      KES {totalBudget.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Budget Breakdown Visual */}
          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-2">59%</div>
              <p className="text-muted-foreground text-sm">Hardware & Software</p>
              <p className="font-semibold text-foreground">KES 70,000</p>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="text-3xl font-bold text-secondary mb-2">26%</div>
              <p className="text-muted-foreground text-sm">Operations & Research</p>
              <p className="font-semibold text-foreground">KES 26,000</p>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="text-3xl font-bold text-gold mb-2">5%</div>
              <p className="text-muted-foreground text-sm">Contingency</p>
              <p className="font-semibold text-foreground">KES 5,000</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

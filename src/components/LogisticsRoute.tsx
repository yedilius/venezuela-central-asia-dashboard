import { ArrowRight } from 'lucide-react';
import { routeSteps } from '../data/logistics';

export function LogisticsRoute() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="grid gap-3 lg:grid-cols-5">
        {routeSteps.map((step, index) => (
          <div key={step.ru} className="relative rounded-lg bg-slate-50 p-4">
            <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-white">{index + 1}</div>
            <h3 className="font-semibold text-navy-900">{step.ru}</h3>
            <p className="text-sm text-slate-500">{step.es}</p>
            {index < routeSteps.length - 1 && <ArrowRight className="absolute right-3 top-4 hidden text-teal-600 lg:block" size={18} />}
          </div>
        ))}
      </div>
    </div>
  );
}

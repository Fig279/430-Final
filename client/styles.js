// shared tailwind class strings, keeps controls looking the same everywhere
export const inputClass = 'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200';
export const labelClass = 'block text-xs font-medium text-slate-600';
export const primaryButton = 'rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300';
export const secondaryButton = 'rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50';
export const smallPrimaryButton = 'rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-500';
export const smallSecondaryButton = 'rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50';
export const panelClass = 'rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200';
export const insetClass = 'rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200';

// accent color for each pipeline status
export const statusStyles = {
    Wishlist: { dot: 'bg-slate-400', border: 'border-l-slate-400' },
    Applied: { dot: 'bg-blue-500', border: 'border-l-blue-500' },
    Interview: { dot: 'bg-amber-500', border: 'border-l-amber-500' },
    Offer: { dot: 'bg-emerald-500', border: 'border-l-emerald-500' },
    Rejected: { dot: 'bg-rose-500', border: 'border-l-rose-500' },
};

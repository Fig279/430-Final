import { STATUSES } from '../statuses.js';
import { panelClass, primaryButton, statusStyles } from '../styles.js';

// pipeline stats for premium accounts, free accounts see an upgrade prompt
const StatsPanel = (props) => {
    const applications = props.applications;

    if(!props.isPremium) {
        return (
            <div className={`${panelClass} max-w-3xl`}>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                    Premium
                </span>
                <h2 className="mt-3 text-xl font-semibold text-slate-900">See your whole search at a glance</h2>
                <p className="mt-2 text-sm text-slate-600">
                    Pipeline stats show your totals, interviews, offers, and a breakdown of every stage.
                </p>
                <button className={`${primaryButton} mt-5`} onClick={props.onUpgrade}>
                    Upgrade to premium
                </button>
                <p className="mt-3 text-xs text-slate-400">Demo only, no payment information is collected</p>
            </div>
        );
    }

    // how many applications have this status
    const countFor = (status) => applications.filter((app) => app.status === status).length;
    const total = applications.length;

    const tiles = [
        {label: 'Total', value: total},
        {label: 'Active', value: total - countFor('Rejected')},
        {label: 'Interviews', value: countFor('Interview')},
        {label: 'Offers', value: countFor('Offer')},
    ];

    return (
        <div className={`${panelClass} max-w-3xl`}>
            <h2 className="text-xl font-semibold text-slate-900">Pipeline stats</h2>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {tiles.map((tile) => (
                    <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200" key={tile.label}>
                        <p className="text-3xl font-bold text-slate-900">{tile.value}</p>
                        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                            {tile.label}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-6 space-y-3">
                {STATUSES.map((status) => {
                    const count = countFor(status);
                    // bar width is the share of all applications
                    const percent = total === 0 ? 0 : (count / total) * 100;

                    return (
                        <div className="flex items-center gap-3 text-sm" key={status}>
                            <span className="w-20 text-slate-600">{status}</span>
                            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                                <div className={`h-full rounded-full ${statusStyles[status].dot}`}
                                    style={{width: `${percent}%`}}></div>
                            </div>
                            <span className="w-6 text-right font-medium text-slate-700">{count}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StatsPanel;

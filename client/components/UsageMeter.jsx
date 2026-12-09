// plan usage, a bar for the free cap and a badge for premium
const UsageMeter = (props) => {
    const account = props.account;

    if(!account) {
        return null;
    }

    if(account.isPremium) {
        return (
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                Premium, {props.activeCount} active
            </span>
        );
    }

    const percent = Math.min(100, (props.activeCount / account.activeLimit) * 100);
    const full = props.activeCount >= account.activeLimit;

    return (
        <div className="flex items-center gap-3 text-sm text-slate-600">
            <span>{props.activeCount} / {account.activeLimit} active</span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200">
                <div className={full ? 'h-full bg-rose-500' : 'h-full bg-indigo-500'}
                    style={{width: `${percent}%`}}></div>
            </div>
        </div>
    );
};

export default UsageMeter;

import PasswordForm from './PasswordForm.jsx';
import UsageMeter from './UsageMeter.jsx';
import { panelClass, insetClass, primaryButton, secondaryButton } from '../styles.js';

// account view with plan info, demo premium toggle and password change
const AccountPage = (props) => {
    const account = props.account;

    if(!account) {
        return <p className="text-sm text-slate-500">Loading account...</p>;
    }

    return (
        <div className={`${panelClass} max-w-xl space-y-6`}>
            <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-lg font-semibold text-white">
                    {account.username.charAt(0).toUpperCase()}
                </span>
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">{account.username}</h2>
                    <p className="text-sm text-slate-500">{account.isPremium ? 'Premium plan' : 'Free plan'}</p>
                </div>
            </div>

            <div className={`${insetClass} space-y-3`}>
                <h3 className="text-sm font-semibold text-slate-900">Your plan</h3>
                <p className="text-sm text-slate-600">
                    {account.isPremium
                        ? 'Unlimited active applications and pipeline stats.'
                        : `The free plan holds ${account.activeLimit} active applications. Rejected ones do not count.`}
                </p>
                <UsageMeter account={account} activeCount={props.activeCount} />
                <button
                    className={account.isPremium ? secondaryButton : primaryButton}
                    onClick={props.onTogglePremium}
                >
                    {account.isPremium ? 'Switch to free' : 'Upgrade to premium'}
                </button>
                <p className="text-xs text-slate-400">Demo only, no payment information is collected</p>
            </div>

            <PasswordForm />
        </div>
    );
};

export default AccountPage;

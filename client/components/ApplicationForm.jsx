import { useState } from 'react';
import helper from '../helper.js';
import { STATUSES } from '../statuses.js';
import { todayInputValue } from '../dates.js';
import { inputClass, labelClass, primaryButton, panelClass } from '../styles.js';

// form for adding an application, onAdded runs after the server accepts it
const ApplicationForm = (props) => {
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [status, setStatus] = useState('Wishlist');
    const [appliedDate, setAppliedDate] = useState(todayInputValue());
    const [followUpDate, setFollowUpDate] = useState('');

    // check required fields, then post the new application
    const handleSubmit = (e) => {
        e.preventDefault();
        helper.hideError();

        if(!company || !role) {
            helper.handleError('Company and role are required!');
            return false;
        }

        const newApplication = {company, role, status, appliedDate, followUpDate};
        helper.sendPost('/tracker', newApplication, (result) => {
            if(!result.error) {
                setCompany('');
                setRole('');
                setAppliedDate(todayInputValue());
                setFollowUpDate('');
                props.onAdded();
            }
        });
        return false;
    };

    return (
        <form id="applicationForm"
            onSubmit={handleSubmit}
            name="applicationForm"
            action="/tracker"
            method="POST"
            className={`${panelClass} mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12`}
        >
            <h2 className="text-sm font-semibold text-slate-900 sm:col-span-2 lg:col-span-12">
                Add an application
            </h2>
            <label className={`${labelClass} lg:col-span-4`}>
                Company
                <input className={`${inputClass} mt-1`} type="text" placeholder="Acme Corp" value={company}
                    onChange={(e) => setCompany(e.target.value)} />
            </label>
            <label className={`${labelClass} lg:col-span-4`}>
                Role
                <input className={`${inputClass} mt-1`} type="text" placeholder="Frontend Developer" value={role}
                    onChange={(e) => setRole(e.target.value)} />
            </label>
            <label className={`${labelClass} lg:col-span-4`}>
                Status
                <select className={`${inputClass} mt-1`} value={status}
                    onChange={(e) => setStatus(e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
            </label>
            <label className={`${labelClass} lg:col-span-3`}>
                Applied (optional)
                <input className={`${inputClass} mt-1`} type="date" value={appliedDate}
                    onChange={(e) => setAppliedDate(e.target.value)} />
            </label>
            <label className={`${labelClass} lg:col-span-3`}>
                Follow up (optional)
                <input className={`${inputClass} mt-1`} type="date" value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)} />
            </label>
            <div className="flex items-end justify-end sm:col-span-2 lg:col-span-6">
                <input className={`${primaryButton} cursor-pointer`} type="submit" value="Add application" />
            </div>
        </form>
    );
};

export default ApplicationForm;

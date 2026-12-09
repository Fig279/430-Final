import { useState } from 'react';
import helper from '../helper.js';
import { STATUSES } from '../statuses.js';
import { todayInputValue } from '../dates.js';

// form for adding an application, onAdded runs after the server accepts it
const ApplicationForm = (props) => {
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [status, setStatus] = useState('Wishlist');
    const [appliedDate, setAppliedDate] = useState(todayInputValue());
    const [followUpDate, setFollowUpDate] = useState('');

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
            className="applicationForm"
        >
            <input type="text" placeholder="Company" value={company}
                onChange={(e) => setCompany(e.target.value)} />
            <input type="text" placeholder="Role" value={role}
                onChange={(e) => setRole(e.target.value)} />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <label className="dateField">
                Applied (optional)
                <input type="date" value={appliedDate}
                    onChange={(e) => setAppliedDate(e.target.value)} />
            </label>
            <label className="dateField">
                Follow up (optional)
                <input type="date" value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)} />
            </label>
            <input className="formSubmit" type="submit" value="Add application" />
        </form>
    );
};

export default ApplicationForm;

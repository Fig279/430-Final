import { useState } from 'react';
import helper from '../helper.js';
import { inputClass, primaryButton, insetClass } from '../styles.js';

// change password form, needs the current password
const PasswordForm = () => {
    const [pass, setPass] = useState('');
    const [newPass, setNewPass] = useState('');
    const [newPass2, setNewPass2] = useState('');
    const [message, setMessage] = useState('');

    // check fields, then post the password change
    const handleSubmit = (e) => {
        e.preventDefault();
        helper.hideError();
        setMessage('');

        if(!pass || !newPass || !newPass2) {
            helper.handleError('All fields are required!');
            return false;
        }

        helper.sendPost('/changePassword', {pass, newPass, newPass2}, (result) => {
            if(!result.error) {
                setPass('');
                setNewPass('');
                setNewPass2('');
                setMessage(result.message);
            }
        });
        return false;
    };

    return (
        <form id="passwordForm" onSubmit={handleSubmit} className={`${insetClass} space-y-3`}>
            <h3 className="text-sm font-semibold text-slate-900">Change password</h3>
            <input className={inputClass} type="password" placeholder="Current password" value={pass}
                onChange={(e) => setPass(e.target.value)} />
            <input className={inputClass} type="password" placeholder="New password" value={newPass}
                onChange={(e) => setNewPass(e.target.value)} />
            <input className={inputClass} type="password" placeholder="Confirm new password" value={newPass2}
                onChange={(e) => setNewPass2(e.target.value)} />
            <div className="flex items-center gap-3">
                <input className={`${primaryButton} cursor-pointer`} type="submit" value="Change password" />
                {message && <p className="text-sm font-medium text-emerald-600">{message}</p>}
            </div>
        </form>
    );
};

export default PasswordForm;

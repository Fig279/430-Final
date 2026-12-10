import { useState } from 'react';
import { STATUSES } from '../statuses.js';
import { toInputValue, formatDate } from '../dates.js';
import {
    inputClass, labelClass, smallPrimaryButton, smallSecondaryButton, statusStyles,
} from '../styles.js';
import ContactsEditor from './ContactsEditor.jsx';

// contact fields the editor works with, drops database ids
const toDraftContacts = (contacts) => contacts.map((contact) => ({
    name: contact.name,
    title: contact.title,
    email: contact.email,
    phone: contact.phone,
}));

// one application, view mode with edit and delete, edit mode with a save form
const ApplicationCard = (props) => {
    const application = props.application;
    const [editing, setEditing] = useState(false);
    const [company, setCompany] = useState(application.company);
    const [role, setRole] = useState(application.role);
    const [status, setStatus] = useState(application.status);
    const [notes, setNotes] = useState(application.notes);
    const [appliedDate, setAppliedDate] = useState(toInputValue(application.appliedDate));
    const [followUpDate, setFollowUpDate] = useState(toInputValue(application.followUpDate));
    const [contacts, setContacts] = useState(toDraftContacts(application.contacts));

    // reset the drafts to the saved values before editing
    const startEditing = () => {
        setCompany(application.company);
        setRole(application.role);
        setStatus(application.status);
        setNotes(application.notes);
        setAppliedDate(toInputValue(application.appliedDate));
        setFollowUpDate(toInputValue(application.followUpDate));
        setContacts(toDraftContacts(application.contacts));
        setEditing(true);
    };

    // send the edited fields up, the card leaves edit mode when saved
    const save = () => {
        const changes = {
            id: application._id, company, role, status, notes, appliedDate, followUpDate, contacts,
        };
        props.onSave(changes, () => setEditing(false));
    };

    // store the card id so the column it lands on knows which card moved
    const handleDragStart = (e) => {
        e.dataTransfer.setData('application/x-job-card', application._id);
        e.dataTransfer.effectAllowed = 'move';
        props.onDragStart(application._id);
    };

    if(editing) {
        return (
            <div className="applicationCard space-y-2 rounded-lg bg-white p-3 shadow-md ring-2 ring-indigo-300"
                data-id={application._id}>
                <input className={inputClass} type="text" value={company}
                    onChange={(e) => setCompany(e.target.value)} />
                <input className={inputClass} type="text" value={role}
                    onChange={(e) => setRole(e.target.value)} />
                <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <label className={labelClass}>
                    Applied
                    <input className={`${inputClass} mt-1`} type="date" value={appliedDate}
                        onChange={(e) => setAppliedDate(e.target.value)} />
                </label>
                <label className={labelClass}>
                    Follow up
                    <input className={`${inputClass} mt-1`} type="date" value={followUpDate}
                        onChange={(e) => setFollowUpDate(e.target.value)} />
                </label>
                <textarea className={inputClass} value={notes} placeholder="Notes" rows="3"
                    onChange={(e) => setNotes(e.target.value)} />
                <ContactsEditor contacts={contacts} onChange={setContacts} />
                <div className="flex gap-2 pt-1">
                    <button className={smallPrimaryButton} onClick={save}>Save</button>
                    <button className={smallSecondaryButton} onClick={() => setEditing(false)}>Cancel</button>
                </div>
            </div>
        );
    }

    const base = 'applicationCard cursor-grab rounded-lg border-l-4 bg-white p-3 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md';
    const cardClass = `${base} ${statusStyles[application.status].border}${props.isDragging ? ' opacity-80' : ''}`;

    return (
        <div
            className={cardClass}
            data-id={application._id}
            draggable="true"
            onDragStart={handleDragStart}
            onDragEnd={props.onDragEnd}
        >
            <h4 className="text-sm font-semibold text-slate-900">{application.company}</h4>
            <p className="text-sm text-slate-600">{application.role}</p>

            <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                    Applied {formatDate(application.appliedDate)}
                </span>
                {application.followUpDate && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                        Follow up {formatDate(application.followUpDate)}
                    </span>
                )}
            </div>

            {application.notes && (
                <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-xs text-slate-600">
                    {application.notes}
                </p>
            )}

            {application.contacts.length > 0 && (
                <div className="mt-2 space-y-1.5 border-t border-slate-100 pt-2">
                    {application.contacts.map((contact, index) => (
                        <div className="text-xs text-slate-600" key={index}>
                            <p className="font-medium text-slate-800">
                                {contact.name}
                                {contact.title && <span className="font-normal text-slate-500">, {contact.title}</span>}
                            </p>
                            {contact.email && <p className="break-all">{contact.email}</p>}
                            {contact.phone && <p>{contact.phone}</p>}
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-3 flex gap-3 border-t border-slate-100 pt-2 text-xs">
                <button className="text-slate-500 hover:text-indigo-600" onClick={startEditing}>Edit</button>
                <button className="text-slate-400 hover:text-rose-600"
                    onClick={() => props.onDelete(application._id)}>Delete</button>
            </div>
        </div>
    );
};

export default ApplicationCard;

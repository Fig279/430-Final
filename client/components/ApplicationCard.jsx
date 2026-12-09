import { useState } from 'react';
import { STATUSES } from '../statuses.js';
import { toInputValue, formatDate } from '../dates.js';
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
            <div className="applicationCard editing" data-id={application._id}>
                <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} />
                <input type="text" value={role} onChange={(e) => setRole(e.target.value)} />
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <label className="dateField">
                    Applied
                    <input type="date" value={appliedDate}
                        onChange={(e) => setAppliedDate(e.target.value)} />
                </label>
                <label className="dateField">
                    Follow up
                    <input type="date" value={followUpDate}
                        onChange={(e) => setFollowUpDate(e.target.value)} />
                </label>
                <textarea value={notes} placeholder="Notes" rows="3"
                    onChange={(e) => setNotes(e.target.value)} />
                <ContactsEditor contacts={contacts} onChange={setContacts} />
                <div className="cardActions">
                    <button className="cardButton save" onClick={save}>Save</button>
                    <button className="cardButton" onClick={() => setEditing(false)}>Cancel</button>
                </div>
            </div>
        );
    }

    return (
        <div
            className={props.isDragging ? 'applicationCard dragging' : 'applicationCard'}
            data-id={application._id}
            draggable="true"
            onDragStart={handleDragStart}
            onDragEnd={props.onDragEnd}
        >
            <h4 className="cardCompany">{application.company}</h4>
            <p className="cardRole">{application.role}</p>
            <p className="cardMeta">Applied {formatDate(application.appliedDate)}</p>
            {application.followUpDate && (
                <p className="cardMeta followUp">Follow up {formatDate(application.followUpDate)}</p>
            )}
            {application.notes && <p className="cardNotes">{application.notes}</p>}
            {application.contacts.map((contact, index) => (
                <p className="cardContact" key={index}>
                    <strong>{contact.name}</strong>
                    {contact.title && `, ${contact.title}`}
                    {contact.email && <span>{contact.email}</span>}
                    {contact.phone && <span>{contact.phone}</span>}
                </p>
            ))}
            <div className="cardActions">
                <button className="cardButton" onClick={startEditing}>Edit</button>
                <button className="cardButton danger" onClick={() => props.onDelete(application._id)}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default ApplicationCard;

import { inputClass, smallSecondaryButton } from '../styles.js';

const EMPTY_CONTACT = {name: '', title: '', email: '', phone: ''};

// editable list of contacts, onChange gets the whole new list
const ContactsEditor = (props) => {
    const contacts = props.contacts;

    // change one field on one contact
    const updateContact = (index, field, value) => {
        props.onChange(contacts.map((contact, i) => (
            i === index ? {...contact, [field]: value} : contact
        )));
    };

    return (
        <div className="space-y-2">
            <h5 className="text-xs font-medium text-slate-600">Contacts</h5>
            {contacts.map((contact, index) => (
                <div className="space-y-1.5 rounded-md bg-slate-50 p-2 ring-1 ring-slate-200" key={index}>
                    <input className={inputClass} type="text" placeholder="Name" value={contact.name}
                        onChange={(e) => updateContact(index, 'name', e.target.value)} />
                    <input className={inputClass} type="text" placeholder="Title" value={contact.title}
                        onChange={(e) => updateContact(index, 'title', e.target.value)} />
                    <input className={inputClass} type="text" placeholder="Email" value={contact.email}
                        onChange={(e) => updateContact(index, 'email', e.target.value)} />
                    <input className={inputClass} type="text" placeholder="Phone" value={contact.phone}
                        onChange={(e) => updateContact(index, 'phone', e.target.value)} />
                    <button className="text-xs text-slate-400 hover:text-rose-600" type="button"
                        onClick={() => props.onChange(contacts.filter((c, i) => i !== index))}>
                        Remove contact
                    </button>
                </div>
            ))}
            <button className={smallSecondaryButton} type="button"
                onClick={() => props.onChange([...contacts, {...EMPTY_CONTACT}])}>
                Add contact
            </button>
        </div>
    );
};

export default ContactsEditor;

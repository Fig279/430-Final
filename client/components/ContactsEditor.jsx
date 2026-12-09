const EMPTY_CONTACT = {name: '', title: '', email: '', phone: ''};

// editable list of contacts, onChange gets the whole new list
const ContactsEditor = (props) => {
    const contacts = props.contacts;

    const updateContact = (index, field, value) => {
        props.onChange(contacts.map((contact, i) => (
            i === index ? {...contact, [field]: value} : contact
        )));
    };

    return (
        <div className="contactsEditor">
            <h5 className="editLabel">Contacts</h5>
            {contacts.map((contact, index) => (
                <div className="contactRow" key={index}>
                    <input type="text" placeholder="Name" value={contact.name}
                        onChange={(e) => updateContact(index, 'name', e.target.value)} />
                    <input type="text" placeholder="Title" value={contact.title}
                        onChange={(e) => updateContact(index, 'title', e.target.value)} />
                    <input type="text" placeholder="Email" value={contact.email}
                        onChange={(e) => updateContact(index, 'email', e.target.value)} />
                    <input type="text" placeholder="Phone" value={contact.phone}
                        onChange={(e) => updateContact(index, 'phone', e.target.value)} />
                    <button className="cardButton danger" type="button"
                        onClick={() => props.onChange(contacts.filter((c, i) => i !== index))}>
                        Remove
                    </button>
                </div>
            ))}
            <button className="cardButton" type="button"
                onClick={() => props.onChange([...contacts, {...EMPTY_CONTACT}])}>
                Add contact
            </button>
        </div>
    );
};

export default ContactsEditor;

// most contacts one application can hold
const MAX_CONTACTS = 10;

// blank means no date, anything unparsable is invalid
const readDate = (value) => {
  if (!value) {
    return { date: null };
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? { invalid: true } : { date };
};

// clean contact rows, empty rows are dropped and a row without a name is invalid
const readContacts = (value) => {
  if (!Array.isArray(value) || value.length > MAX_CONTACTS) {
    return null;
  }

  // trimmed string, empty when missing
  const text = (field) => (field ? `${field}`.trim() : '');
  const rows = value
    .filter((row) => row && typeof row === 'object')
    .map((row) => ({
      name: text(row.name),
      title: text(row.title),
      email: text(row.email),
      phone: text(row.phone),
    }))
    .filter((row) => row.name || row.title || row.email || row.phone);

  return rows.every((row) => row.name) ? rows : null;
};

// optional application fields, only the ones that were sent
const readOptionalFields = (body) => {
  const fields = {};

  if (body.appliedDate !== undefined) {
    const applied = readDate(body.appliedDate);
    if (applied.invalid) {
      return { error: 'Invalid applied date!' };
    }
    // a blank applied date keeps the default or the saved one
    if (applied.date) {
      fields.appliedDate = applied.date;
    }
  }

  if (body.followUpDate !== undefined) {
    const followUp = readDate(body.followUpDate);
    if (followUp.invalid) {
      return { error: 'Invalid follow up date!' };
    }
    // null clears the follow up date
    fields.followUpDate = followUp.date;
  }

  if (body.contacts !== undefined) {
    const contacts = readContacts(body.contacts);
    if (!contacts) {
      return { error: `Contacts need a name, up to ${MAX_CONTACTS} allowed!` };
    }
    fields.contacts = contacts;
  }

  return { fields };
};

module.exports = {
  readOptionalFields,
};

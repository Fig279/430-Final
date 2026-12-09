const models = require('../models');
const { FREE_ACTIVE_LIMIT } = require('../limits.js');
const { readOptionalFields } = require('../validation.js');

const { Application, Account } = models;

const LIMIT_MESSAGE = `Free plan is limited to ${FREE_ACTIVE_LIMIT} active applications, upgrade to premium for unlimited`;

// true when a free account already has the max active applications
const isAtFreeLimit = async (ownerId) => {
  const account = await Account.findById(ownerId).lean().exec();
  if (account && account.isPremium) {
    return false;
  }

  // rejected cards do not count toward the cap
  const activeCount = await Application.countDocuments({
    owner: ownerId,
    status: { $ne: 'Rejected' },
  });
  return activeCount >= FREE_ACTIVE_LIMIT;
};

// true when a rejected card moving into the pipeline would pass the free cap
const reactivationBlocked = async (ownerId, oldStatus, newStatus) => {
  const reactivating = oldStatus === 'Rejected' && newStatus && newStatus !== 'Rejected';
  return reactivating && isAtFreeLimit(ownerId);
};

// order value that puts a card at the bottom of a column
const nextOrder = async (ownerId, status) => {
  const last = await Application.findOne({ owner: ownerId, status })
    .sort({ order: -1 }).select('order').lean().exec();
  return last ? last.order + 1 : 0;
};

// write ids into a column in the given order, order becomes 0, 1, 2...
const saveColumnOrder = (ownerId, status, orderedIds) => Application.bulkWrite(
  orderedIds.map((id, index) => ({
    updateOne: {
      filter: { _id: id, owner: ownerId },
      update: { $set: { status, order: index } },
    },
  })),
);

// render the tracker page, react loads the applications
const trackerPage = (req, res) => {
  return res.render('app');
};

// create an application owned by the logged in user
const makeApplication = async (req, res) => {
  const { company, role } = req.body;
  const status = req.body.status || 'Wishlist';
  const owner = req.session.account._id;

  if (!company || !role) {
    return res.status(400).json({ error: 'Company and role are required!' });
  }

  if (!Application.STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid status!' });
  }

  const { fields, error } = readOptionalFields(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    if (status !== 'Rejected' && await isAtFreeLimit(owner)) {
      return res.status(403).json({ error: LIMIT_MESSAGE });
    }

    const newApplication = new Application({
      company,
      role,
      status,
      order: await nextOrder(owner, status),
      owner,
      ...fields,
    });
    await newApplication.save();
    return res.status(201).json(Application.toAPI(newApplication));
  } catch (err) {
    console.log(err);
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'Invalid application data!' });
    }
    return res.status(500).json({ error: 'An error occured adding application!' });
  }
};

// json list of the logged in user's applications, in board order
const getApplications = async (req, res) => {
  try {
    // owner in the query so users only see their own cards
    const query = { owner: req.session.account._id };
    const docs = await Application.find(query).sort({ order: 1, createdDate: 1 }).lean().exec();

    return res.json({ applications: docs.map(Application.toAPI) });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: 'Error retrieving applications!' });
  }
};

// change fields on one application, only fields that were sent
const updateApplication = async (req, res) => {
  const { id, company, role, status, notes } = req.body;
  const owner = req.session.account._id;

  if (!id) {
    return res.status(400).json({ error: 'Application id is required!' });
  }

  if (status !== undefined && !Application.STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid status!' });
  }

  const { fields, error } = readOptionalFields(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  try {
    const application = await Application.findOne({ _id: id, owner }).exec();
    if (!application) {
      return res.status(404).json({ error: 'Application not found!' });
    }

    // moving a rejected card back into the pipeline makes it active again
    if (await reactivationBlocked(owner, application.status, status)) {
      return res.status(403).json({ error: LIMIT_MESSAGE });
    }

    // a new column puts the card at the bottom of it
    if (status !== undefined && status !== application.status) {
      application.order = await nextOrder(owner, status);
    }

    if (company !== undefined) application.company = company;
    if (role !== undefined) application.role = role;
    if (status !== undefined) application.status = status;
    if (notes !== undefined) application.notes = notes;
    Object.assign(application, fields);

    await application.save();
    return res.json(Application.toAPI(application));
  } catch (err) {
    console.log(err);
    // bad id format or empty required field
    if (err.name === 'CastError' || err.name === 'ValidationError') {
      return res.status(400).json({ error: 'Invalid application data!' });
    }
    return res.status(500).json({ error: 'An error occured updating application!' });
  }
};

// move a card to a status and position, then renumber the columns it touches
const moveApplication = async (req, res) => {
  const { id, status, index } = req.body;
  const owner = req.session.account._id;

  if (!id) {
    return res.status(400).json({ error: 'Application id is required!' });
  }

  if (!Application.STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid status!' });
  }

  // no index means the bottom of the column
  if (index !== undefined && !(Number.isInteger(index) && index >= 0)) {
    return res.status(400).json({ error: 'Invalid position!' });
  }

  try {
    const application = await Application.findOne({ _id: id, owner }).exec();
    if (!application) {
      return res.status(404).json({ error: 'Application not found!' });
    }

    if (await reactivationBlocked(owner, application.status, status)) {
      return res.status(403).json({ error: LIMIT_MESSAGE });
    }

    // other cards in the target column, without the moved one
    const targetCards = await Application.find({ owner, status, _id: { $ne: application._id } })
      .sort({ order: 1, createdDate: 1 }).select('_id').lean().exec();
    const targetIds = targetCards.map((card) => card._id);

    // splice clamps an index past the end to the bottom
    targetIds.splice(index === undefined ? targetIds.length : index, 0, application._id);

    const oldStatus = application.status;
    await saveColumnOrder(owner, status, targetIds);

    // close the gap in the column the card left
    if (oldStatus !== status) {
      const oldCards = await Application.find({ owner, status: oldStatus })
        .sort({ order: 1, createdDate: 1 }).select('_id').lean().exec();
      await saveColumnOrder(owner, oldStatus, oldCards.map((card) => card._id));
    }

    return res.json({ message: 'Application moved!' });
  } catch (err) {
    console.log(err);
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid application id!' });
    }
    return res.status(500).json({ error: 'An error occured moving application!' });
  }
};

// delete one application, owner in the query so users only delete their own
const deleteApplication = async (req, res) => {
  if (!req.body.id) {
    return res.status(400).json({ error: 'Application id is required!' });
  }

  try {
    const query = { _id: req.body.id, owner: req.session.account._id };
    const deleted = await Application.findOneAndDelete(query).lean().exec();

    if (!deleted) {
      return res.status(404).json({ error: 'Application not found!' });
    }
    return res.status(200).json({ message: 'Application deleted!' });
  } catch (err) {
    console.log(err);
    // bad id format fails the cast
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid application id!' });
    }
    return res.status(500).json({ error: 'An error occured deleting application!' });
  }
};

module.exports = {
  trackerPage,
  makeApplication,
  getApplications,
  updateApplication,
  moveApplication,
  deleteApplication,
};

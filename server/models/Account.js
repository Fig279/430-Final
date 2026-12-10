// account schema and model, bcrypt hashes the passwords
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');

// bcrypt salt rounds, higher is slower and safer
const saltRounds = 10;

let AccountModel = {};

// username, hashed password, premium flag and created date
const AccountSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    match: /^[A-Za-z0-9_\-.]{1,16}$/,
  },
  password: {
    type: String,
    required: true,
  },
  // demo premium flag, no payment info is stored
  isPremium: {
    type: Boolean,
    default: false,
  },
  createdDate: {
    type: Date,
    default: Date.now,
  },
});

// minimal account info kept in the session
AccountSchema.statics.toAPI = (doc) => ({
  username: doc.username,
  _id: doc._id,
});

// hash a password with bcrypt
AccountSchema.statics.generateHash = (password) => bcrypt.hash(password, saltRounds);

// compare a password to the stored hash, callback gets the account on a match
AccountSchema.statics.authenticate = async (username, password, callback) => {
  try {
    const doc = await AccountModel.findOne({username}).exec();
    if(!doc) {
      return callback();
    }

    const match = await bcrypt.compare(password, doc.password);
    if (match) {
      return callback(null, doc);
    }
    return callback();
  } catch (err) {
    return callback(err);
  }
};

AccountModel = mongoose.model('Account', AccountSchema);
module.exports = AccountModel;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Assuming this is where your Sequelize instance is configured
const bcrypt = require('bcryptjs'); // For password hashing

// Define the User model
const User = sequelize.define('User', {
  // Username: must be a string and is required
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true, // Ensure username is not empty
    },
  },
  // Password: hashed password for user authentication
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true, // Ensure password is not empty
      len: [8,], // Ensure password has at least 8 characters
    },
  },
  // Email: must be a valid email address
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true, // Ensure email is valid
    },
  },
  // Address: optional field for user address
  address: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  // Travel logs: stores a list of travel log IDs (array of travel logs)
  travel_logs: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  // Journey plans: stores a list of journey plan IDs (array of journey plans)
  journey_plans: {
    type: DataTypes.JSON,
    allowNull: true,
  },
}, {
  // Optionally, you can add timestamps or other configurations
  timestamps: true,
});

// Hash the password before saving the user to the database
User.beforeCreate(async (user) => {
  const salt = await bcrypt.genSalt(10); // Generate a salt
  user.password = await bcrypt.hash(user.password, salt); // Hash the password
});

module.exports = User;
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Assuming this is where your Sequelize instance is configured

// Define the TravelLog model
const TravelLog = sequelize.define('TravelLog', {
  // Title: the title or name of the travel log
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true, // Ensure title is not empty
    },
  },
  // Description: a description of the travel experience
  description: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true, // Ensure description is not empty
    },
  },
  // Start date of the travel
  start_date: {
    type: DataTypes.DATE,
    allowNull: false,
    validate: {
      isDate: true, // Ensure it's a valid date
    },
  },
  // End date of the travel
  end_date: {
    type: DataTypes.DATE,
    allowNull: false,
    validate: {
      isDate: true, // Ensure it's a valid date
    },
  },
  // Post date: when the travel log was posted
  post_date: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW, // Automatically set to current date and time
    validate: {
      isDate: true, // Ensure it's a valid date
    },
  },
  // Tags: list of tags related to the travel log (e.g., adventure, beach, etc.)
  tags: {
    type: DataTypes.JSON, // Array of strings (for tags)
    allowNull: true,
    validate: {
      isArray(value) {
        if (value && !Array.isArray(value)) {
          throw new Error('Tags must be an array');
        }
      },
    },
  },
  // User ID: references the user associated with the travel log
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      isInt: true, // Ensure it's an integer
    },
  },
}, {
  // Optionally, you can add timestamps or other configurations
  timestamps: true,
});

// Optional: Define the association between TravelLog and User (assuming you have a User model)
TravelLog.belongsTo(User, { foreignKey: 'user_id' });

module.exports = TravelLog;
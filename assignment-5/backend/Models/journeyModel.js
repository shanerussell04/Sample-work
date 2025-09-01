const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Assuming this is where your Sequelize instance is configured

// Define the JourneyPlan model
const JourneyPlan = sequelize.define('JourneyPlan', {
  // Journey plan name: the title of the journey
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
  // Journey plan locations: list of locations for the journey
  locations: {
    type: DataTypes.JSON, // Array of strings (for locations)
    allowNull: false,
    validate: {
      // Custom validation for locations
      isArray(value) {
        if (!Array.isArray(value)) {
          throw new Error('Locations must be an array');
        }
      },
    },
  },
  // Start date of the journey
  start_date: {
    type: DataTypes.DATE,
    allowNull: false,
    validate: {
      isDate: true,
    },
  },
  // End date of the journey
  end_date: {
    type: DataTypes.DATE,
    allowNull: false,
    validate: {
      isDate: true,
    },
  },
  // Activities: list of activities in the journey
  activities: {
    type: DataTypes.JSON, // Array of strings (for activities)
    allowNull: true,
    validate: {
      // Custom validation for activities
      isArray(value) {
        if (value && !Array.isArray(value)) {
          throw new Error('Activities must be an array');
        }
      },
    },
  },
  // Description of the journey plan
  description: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  // User ID: references the user associated with the journey plan
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      isInt: true,
    },
  },
}, {
  // Optionally, you can add timestamps or other configurations
  timestamps: true,
});

// Optional: Define the association between JourneyPlan and User
JourneyPlan.belongsTo(User, { foreignKey: 'user_id' });

module.exports = JourneyPlan;
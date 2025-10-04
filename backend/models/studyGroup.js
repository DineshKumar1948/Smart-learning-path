module.exports = (sequelize, DataTypes) => {
  const StudyGroup = sequelize.define('StudyGroup', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    }
  });

  return StudyGroup;
};

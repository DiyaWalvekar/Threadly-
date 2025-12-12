const schemaCleaner = (schema) => {
  schema.set('toJSON', {
    transform: (_document, returnedObject) => {
      // Only convert _id if it exists
      if (returnedObject._id) {
        returnedObject.id = returnedObject._id.toString();
      }
      
      delete returnedObject._id;
      delete returnedObject.__v;
      
      // Remove password if it exists
      if (returnedObject.passwordHash) {
        delete returnedObject.passwordHash;
      }
    },
  });
};

module.exports = schemaCleaner;

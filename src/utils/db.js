import PouchDB from 'pouchdb';
import PouchDBFind from 'pouchdb-find';

PouchDB.plugin(PouchDBFind);

// Use the proxy URL in development, and the direct URL in production
const COUCHDB_URL = process.env.NODE_ENV === 'development' 
  ? '/couchdb'  // This will be proxied through our dev server
  : 'http://127.0.0.1:5984';

export const connectDB = async (tableName) => {
  try {
    const db = new PouchDB(`${COUCHDB_URL}/${tableName}`, {
      auth: {
        username: 'admin',
        password: '1234'
      }
    });
    
    // Test the connection
    await db.info();
    
    return {
      // Implement the same interface as nano
      insert: async (doc) => {
        if (doc._id) {
          try {
            const existing = await db.get(doc._id);
            doc._rev = existing._rev;
          } catch (err) {
            if (err.status !== 404) {
              throw err;
            }
          }
        }
        const result = await db.put(doc);
        return result;
      },
      get: async (id) => {
        return await db.get(id);
      },
      find: async (query) => {
        return await db.find(query);
      }
    };
  } catch (error) {
    console.error("Error connecting to database:", error);
    throw error;
  }
}; 
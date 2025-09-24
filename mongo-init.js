// MongoDB initialization script
db = db.getSiblingDB('visitor-management');

// Create admin user
db.users.insertOne({
  username: 'admin',
  password: '$2b$10$8K1p/a0dCVWHxlyxPs62L.LcnlhNpjqGyBIzs63b.gTrpEzMQqWu6', // password: admin123
  role: 'admin',
  createdAt: new Date(),
  updatedAt: new Date()
});

// Create indexes
db.visitors.createIndex({ "createdAt": -1 });
db.visitors.createIndex({ "phoneNumber": 1 });
db.visitors.createIndex({ "flatNumber": 1 });
db.visitors.createIndex({ "vehicleNumber": 1 });

console.log('Database initialized successfully');
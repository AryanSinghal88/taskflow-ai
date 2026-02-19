const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const taskRoutes = require("./routes/taskRoutes")
const aiRoutes = require("./routes/aiRoutes");
app.get('/api/health',(req,res)=>{
    res.json({
        status : "OK",
        message : "Taskflow API is running",
        timestamp : new Date().toISOString()
    })
})

app.use('/api/tasks',taskRoutes);
app.use('/api/ai',aiRoutes);

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskflow';

mongoose
 .connect(MONGODB_URI)
 .then(() => {
   console.log('✅ Connected to MongoDB');
   console.log(`📊 Database: ${mongoose.connection.name}`);
   
   // Start server only after DB connection succeeds
   app.listen(PORT, () => {
     console.log(`🚀 Server running on http://localhost:${PORT}`);
     console.log(`🔍 Test endpoint: http://localhost:${PORT}/api/health`);
   });
 })
 .catch((error) => {
   console.error('❌ MongoDB connection error:', error.message);
   process.exit(1); // Exit if can't connect to database
 });


 process.on('unhandledRejection', (err) => {
    console.error('❌ Unhandled Rejection:', err);
    process.exit(1);
});
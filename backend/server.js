require("dotenv").config();
const app = require('./src/app');
const connectDB = require('./src/db/db');
// connect to databse
connectDB();




const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
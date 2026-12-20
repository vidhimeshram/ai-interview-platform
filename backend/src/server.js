// import dotenv from 'dotenv';
// import path from 'path';
// import { fileURLToPath } from 'url';
// import app from './app.js';
// import connectDB from './config/db.js';
// import interviewRoutes from './routes/interviewRoute.js';
// import interviewQuestionRoutes from "./routes/interviewQuestionRoutes.js";
// import authRoute from "./routes/authRoute.js";
// import interviewFlowRoutes from "./routes/interviewFlowRoutes.js";


// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Load .env from the project root (where MONGO_URI and PORT are defined)
// dotenv.config({ path: path.join(__dirname, '../../.env') });

// //middleware
// app.use("/api/auth", authRoute);
// app.use('/api/interviews', interviewRoutes);
// app.use("/api/questions", interviewQuestionRoutes);
// app.use("/api/interview-flows", interviewFlowRoutes);

// const PORT = process.env.PORT || 3000;

// // Start the server only after the database connection succeeds
// const startServer = async () => {
//     try {
//         await connectDB();
//         app.listen(PORT, () => {
//             console.log(`Server is running on port ${PORT}`);
//         });
//     } catch (error) {
//         console.error(`Failed to start server: ${error.message}`);
//         process.exit(1);
//     }
// };

// startServer();



// import dotenv from 'dotenv';
// import path from 'path';
// import { fileURLToPath } from 'url';
// import app from './app.js';
// import connectDB from './config/db.js';
// import interviewRoutes from './routes/interviewRoute.js';
// import interviewQuestionRoutes from "./routes/interviewQuestionRoutes.js";
// import authRoute from "./routes/authRoute.js";
// import interviewFlowRoutes from "./routes/interviewFlowRoute.js";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Load .env from the project root (where MONGO_URI and PORT are defined)
// dotenv.config({ path: path.join(__dirname, '../../.env') });

// // routes
// app.use("/api/auth", authRoute);
// app.use("/api/interviews", interviewFlowRoutes);  
// app.use("/api/interviews", interviewRoutes);
// app.use("/api/questions", interviewQuestionRoutes);

// const PORT = process.env.PORT || 3000;

// // Start the server only after the database connection succeeds
// const startServer = async () => {
//     try {
//         await connectDB();
//         app.listen(PORT, () => {
//             console.log(`Server is running on port ${PORT}`);
//         });
//     } catch (error) {
//         console.error(`Failed to start server: ${error.message}`);
//         process.exit(1);
//     }
// };

// startServer();

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './app.js';
import connectDB from './config/db.js';
import interviewRoutes from './routes/interviewRoute.js';
import interviewQuestionRoutes from "./routes/interviewQuestionRoutes.js";
import authRoute from "./routes/authRoute.js";
import interviewFlowRoutes from "./routes/interviewFlowRoute.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from the project root (where MONGO_URI and PORT are defined)
dotenv.config({ path: path.join(__dirname, '../../.env') });

app.use((req, res, next) => {
    console.log(req.method, req.originalUrl);
    next();
});

// routes
app.use("/api/auth", authRoute);
app.use("/api/interviews", interviewFlowRoutes);
app.use("/api/interviews", interviewRoutes);
app.use("/api/questions", interviewQuestionRoutes);

const PORT = process.env.PORT || 3000;

// Start the server only after the database connection succeeds
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error(`Failed to start server: ${error.message}`);
        process.exit(1);
    }
};

startServer();
import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./configs/db.js";
import session from 'express-session'
import MongoStore from 'connect-mongo'
import AuthRouter from "./routes/AuthRoutes.js";
import ThumbnailRouter from "./routes/ThumbnailRoutes.js";
import UserRouter from "./routes/UserRoutes.js";

app.set("trust proxy", 1);

await connectDB()

const app = express();

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000', 'https://thumbgen-phi.vercel.app/'],
    credentials: true
}));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      path: '/'
    }, // 7 days
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      collectionName: "sessions",
    }),
  })
);


app.use(express.json());

app.use('/api/auth', AuthRouter)
app.use('/api/thumbnail', ThumbnailRouter)
app.use('/api/user', UserRouter)

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Server is Live!");
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

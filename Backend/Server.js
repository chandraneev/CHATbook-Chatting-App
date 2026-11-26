require("dotenv").config();
const express=require("express");
const mongoose=require('mongoose');
const cors=require('cors');
const session=require("express-session");
const {MongoStore}=require("connect-mongo");
const userRoutes=require("./Router/UserRouter");
const messageRoutes=require("./Router/MessageRouter");
const contactRoutes=require("./Router/ContactRouter");
const http = require("http");
const initializeSocket = require("./Config/Socket");
const MessageSocket = require("./Sockets/MessageSocket");

const app= express();
const server = http.createServer(app);

app.set("trust proxy", 1);

const PORT= process.env.PORT || 3000;

app.use(cors({
    origin: ["http://localhost:5173", process.env.FRONTEND_URL],
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));

const sessionMiddleware = session({
        secret:process.env.SESSION_SECRET,
        resave:false,
        saveUninitialized:false,
        store: MongoStore.create({mongoUrl: process.env.DB_PATH,}),
        cookie:{ httpOnly:true, secure:true, sameSite:"none", maxAge: 24 * 60 * 60 * 1000,},
    })

app.use(sessionMiddleware);
initializeSocket(server, sessionMiddleware);


app.use(userRoutes);
app.use(messageRoutes);
app.use(contactRoutes);

mongoose.connect(process.env.DB_PATH).then(()=>{ console.log("connected");

 server.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});
}).catch((err)=>{console.log(err);
});

/*

const productRoutes=require("./Router/ProductRouter");
const adminRoutes=require("./Router/AdminRouter");
const contactRoutes=require("./Router/ContactRouter");

app.use(productRoutes);
app.use(adminRoutes);
app.use(contactRoutes);
*/
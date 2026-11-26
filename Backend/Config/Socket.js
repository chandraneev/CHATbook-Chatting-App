const { Server } = require("socket.io");

const registerSocketEvents = require("../Sockets/Index");

const initializeSocket = (server, sessionMiddleware) => {

    const io = new Server(server, {
        cors: {
            origin: ["http://localhost:5173", process.env.FRONTEND_URL],
            credentials: true
        }
    });
    io.engine.use(sessionMiddleware);

    io.use((socket, next) => {

        const userid = socket.request.session?.userid;

        if (!userid) {

            return next(new Error("Unauthorized"));

        }

        socket.userid = String(userid);

        next();

    });

    registerSocketEvents(io);
    return io;

};

module.exports = initializeSocket;
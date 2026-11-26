const Conversation = require("../Model/ConversetionModel");

const onlineUsers = new Map();

const PresenceSocket = (io) => {

    io.on("connection", (socket) => {
        const userid = socket.userid;

        const count = onlineUsers.get(userid) || 0;

        onlineUsers.set(userid, count + 1);

        socket.on("get_users_status", (userids, callback) => {

            const status = {};
            userids.forEach((id) => {
                status[String(id)] = onlineUsers.has(String(id));
            });
            callback?.(status);
        });

        socket.on("disconnect", () => {
            const count = onlineUsers.get(userid) || 0;

            if (count <= 1) {
                onlineUsers.delete(userid);
            } else {
                onlineUsers.set(userid, count - 1);
            }
        });
    });
};

module.exports = PresenceSocket;
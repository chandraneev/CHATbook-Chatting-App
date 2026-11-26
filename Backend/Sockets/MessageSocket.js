const MessageController = require("../Controller/MessageController");
const Message = require("../Model/MessageModel")

const MessageSocket = (io) => {

    io.on("connection", (socket) => {

        const userid = socket.userid;

        socket.join(`user:${userid}`);

        socket.on("send_message", async (data, callback) => {
                const { receiverid, message } = data;

                if (!receiverid || !message?.trim()) {
                    return callback?.({
                        success: false,
                        message: "Message is required"
                    });
                }

                if (String(receiverid) === userid) {
                    return callback?.({
                        success: false,
                        message: "Cannot send message to yourself"
                    });
                }

                const newMessage = await MessageController.sendmessage(
                    userid,
                    receiverid,
                    message.trim()
                );

                io.to(`user:${userid}`).emit("new_message", newMessage);

                io.to(`user:${receiverid}`).emit("new_message", newMessage);

                callback?.({
                    success: true,
                    data: newMessage
                });
        });
    

    socket.on("markMessagesRead", async ({ senderid }, callback) => {
        const result = await Message.updateMany(
            {
                senderid: senderid,
                receiverid: userid,
                isRead: false
            },
            {
                $set: {
                    isRead: true,
                }
            }
        );
        if (result.modifiedCount > 0) {
        io.to(`user:${senderid}`).emit("messagesRead", {
        senderid: senderid,
        readerid: userid
        });
}
        callback?.({
            success: true,
            modifiedCount: result.modifiedCount
        });
});
});
};

module.exports = MessageSocket;
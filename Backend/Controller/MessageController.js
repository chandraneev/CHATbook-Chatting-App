const User = require("../Model/UserModel");
const Message = require("../Model/MessageModel");
const Conversation = require("../Model/ConversetionModel");

exports.Searchuser = async (req, res) => {
        const { search = "" } = req.query;

        const words = search.trim().split(/\s+/);

        let query;

        if (words.length === 1) {
            query = {
                firstname: { $regex: `^${words[0]}`, $options: "i" } 
            };
        } 
        else if (words.length === 2) {
            query = {
                firstname: { $regex: `^${words[0]}$`, $options: "i" },
                lastname: { $regex: `^${words[1]}$`, $options: "i" }
            };
        } 
        else {
            return res.status(200).json([]);
        }
        const users = await User.find(query);
        res.status(200).json(users);
};

exports.getuserdetail = async (req, res) => {
    const reciverid=req.params.id;
    const user=await User.findById(reciverid);
    res.status(200).json([user]);
};

exports.sendmessage = async (senderid, receiverid, message) => {
    //const { receiverid, message } = req.body;
    //const senderid = req.session.userid;
    
    if (!message) {
       throw new Error("Message is required");
    }

    const newMessage = await Message.create({senderid,receiverid,message});

     let conversation = await Conversation.findOne(
            {
                participants: {
                    $all: [senderid, receiverid],
                    $size: 2
                }
            });

        if (conversation) {
           conversation = await Conversation.findByIdAndUpdate(
           conversation._id,
        {
            lastMessage: newMessage._id,
            lastMessageAt: new Date()
        },
        {
            returnDocument: "after"
        }
    );
} else {
    conversation = await Conversation.create({
        participants: [senderid, receiverid],
        lastMessage: newMessage._id,
        lastMessageAt: new Date()
    });
}
   return newMessage;
};

exports.getconversation = async (req, res) => {
        const userid = req.session.userid;
        const conversations = await Conversation.find({
            participants: userid
        })
        .populate("participants", "firstname lastname profileimg").populate("lastMessage").sort({ lastMessageAt: -1 });

         const result = await Promise.all(

            conversations.map(async (conversation) => {
                const otheruser = conversation.participants.find(
                    (user) => String(user._id) !== String(userid)
                );

                const unreadCount = await Message.countDocuments({
                    senderid: otheruser._id,
                    receiverid: userid,
                    isRead: false
                });

                return {
                    conversationid: conversation._id,
                    otheruser: otheruser,
                    lastMessage: conversation.lastMessage,
                    unreadCount: unreadCount
                };
            })
        );

        res.status(200).json(result);
};

exports.getmessage = async (req, res) => {
        const { receiverid } = req.params;
        const senderid = req.session.userid;

        const messages = await Message.find({
            $or: [
                {
                    senderid: senderid,
                    receiverid: receiverid
                },
                {
                    senderid: receiverid,
                    receiverid: senderid
                }
            ]
        }).sort({ createdAt: 1 });

        res.status(200).json(messages);
};

/*
{productname:{$regex:search, $options:"i"}},
            {brandname:{$regex:`^${search}\\b`, $options:"i"}},
            {category:{$regex:`^${search}\\b`, $options:"i"}},
            {subcategory:{$regex:`^${search}\\b`, $options:"i"}}



            if (!userid) {
            return res.status(401).json({
                message: "Please login first"
            });
        }


        lastMessageAt: conversation.lastMessageAt,
*/
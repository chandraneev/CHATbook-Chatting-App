const MessageSocket = require("./MessageSocket");
const PresenceSocket = require("./PresenceSocket");


const registerSocketEvents = (io) => {

    MessageSocket(io);
    PresenceSocket(io);

};


module.exports = registerSocketEvents;
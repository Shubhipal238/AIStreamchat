"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serverclient = exports.apisecret = exports.apikey = void 0;
const stream_chat_1 = require("stream-chat");
exports.apikey = process.env.STREAM_API_KEY;
exports.apisecret = process.env.STREAM_API_SECRET;
if (!exports.apikey || !exports.apisecret) {
    throw new Error("Missing reqired environment variables for STREAM_API_KEY and STREAM_API_SECRET");
}
exports.serverclient = new stream_chat_1.StreamChat(exports.apikey, exports.apisecret);
//# sourceMappingURL=serverclient.js.map
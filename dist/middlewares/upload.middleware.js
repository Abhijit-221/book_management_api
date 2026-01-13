"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
/**
 * Store file in memory (NOT disk)
 */
const storage = multer_1.default.memoryStorage();
const upload = (0, multer_1.default)({
    storage,
    limits: {
        fileSize: 2 * 1024 * 1024 // 2MB
    },
    fileFilter: (_, file, cb) => {
        if (!file.originalname.endsWith('.csv')) {
            cb(new Error('Only CSV files are allowed'));
        }
        cb(null, true);
    }
});
exports.default = upload;

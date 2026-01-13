"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
function errorHandler(err, _, res, __) {
    console.error(err);
    res.status(500).json({
        status: 500,
        error: err,
        message: 'Internal Server Error'
    });
}

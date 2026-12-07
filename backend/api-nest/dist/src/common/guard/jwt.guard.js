"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWTGuards = void 0;
const passport_1 = require("@nestjs/passport");
class JWTGuards extends (0, passport_1.AuthGuard)("jwt") {
    constructor() {
        super();
    }
}
exports.JWTGuards = JWTGuards;
//# sourceMappingURL=jwt.guard.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CareerHistoryModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_module_1 = require("../prisma/prisma.module");
const career_history_controller_1 = require("./career_history.controller");
const career_history_repository_1 = require("./career_history.repository");
const career_history_service_1 = require("./career_history.service");
let CareerHistoryModule = class CareerHistoryModule {
};
exports.CareerHistoryModule = CareerHistoryModule;
exports.CareerHistoryModule = CareerHistoryModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [career_history_controller_1.CareerHistoryController],
        providers: [career_history_service_1.CareerHistoryService, career_history_repository_1.CareerHistoryRepository],
        exports: [],
    })
], CareerHistoryModule);
//# sourceMappingURL=career_history.module.js.map
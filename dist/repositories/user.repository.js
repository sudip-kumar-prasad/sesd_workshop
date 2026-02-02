"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const base_repository_1 = require("./base.repository");
class UserRepository extends base_repository_1.BaseRepository {
    async findByEmail(email) {
        return this.findOne(user => user.email === email);
    }
}
exports.default = new UserRepository();

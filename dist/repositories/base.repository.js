"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
const uuid_1 = require("uuid");
class BaseRepository {
    data = [];
    async create(item) {
        const now = new Date();
        const newItem = {
            ...item,
            _id: (0, uuid_1.v4)(),
            createdAt: now,
            updatedAt: now,
        };
        this.data.push(newItem);
        return newItem;
    }
    async findAll(filter = () => true) {
        return this.data.filter(filter);
    }
    async findById(id) {
        return this.data.find(item => item._id === id) || null;
    }
    async findOne(filter) {
        return this.data.find(filter) || null;
    }
    async update(id, updateData) {
        const index = this.data.findIndex(item => item._id === id);
        if (index === -1)
            return null;
        const updatedItem = {
            ...this.data[index],
            ...updateData,
            updatedAt: new Date(),
        };
        this.data[index] = updatedItem;
        return updatedItem;
    }
    async delete(id) {
        const index = this.data.findIndex(item => item._id === id);
        if (index === -1)
            return null;
        const deletedItem = this.data[index];
        this.data.splice(index, 1);
        return deletedItem;
    }
    async count(filter = () => true) {
        return this.data.filter(filter).length;
    }
}
exports.BaseRepository = BaseRepository;

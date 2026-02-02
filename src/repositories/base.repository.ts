import { v4 as uuidv4 } from 'uuid';

export abstract class BaseRepository<T extends { _id: string; createdAt: Date; updatedAt: Date }> {
    protected data: T[] = [];

    public async create(item: Omit<T, '_id' | 'createdAt' | 'updatedAt'>): Promise<T> {
        const now = new Date();
        const newItem = {
            ...item,
            _id: uuidv4(),
            createdAt: now,
            updatedAt: now,
        } as T;
        this.data.push(newItem);
        return newItem;
    }

    public async findAll(filter: (item: T) => boolean = () => true): Promise<T[]> {
        return this.data.filter(filter);
    }

    public async findById(id: string): Promise<T | null> {
        return this.data.find(item => item._id === id) || null;
    }

    public async findOne(filter: (item: T) => boolean): Promise<T | null> {
        return this.data.find(filter) || null;
    }

    public async update(id: string, updateData: Partial<T>): Promise<T | null> {
        const index = this.data.findIndex(item => item._id === id);
        if (index === -1) return null;

        const updatedItem = {
            ...this.data[index],
            ...updateData,
            updatedAt: new Date(),
        };
        this.data[index] = updatedItem;
        return updatedItem;
    }

    public async delete(id: string): Promise<T | null> {
        const index = this.data.findIndex(item => item._id === id);
        if (index === -1) return null;

        const deletedItem = this.data[index];
        this.data.splice(index, 1);
        return deletedItem;
    }

    public async count(filter: (item: T) => boolean = () => true): Promise<number> {
        return this.data.filter(filter).length;
    }
}

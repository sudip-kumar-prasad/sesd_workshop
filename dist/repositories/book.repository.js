"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const base_repository_1 = require("./base.repository");
class BookRepository extends base_repository_1.BaseRepository {
    async findWithFilters(filter) {
        const { search, category, minPrice, maxPrice, page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = filter;
        let filteredItems = [...this.data];
        // Search logic
        if (search) {
            const searchRegex = new RegExp(search, 'i');
            filteredItems = filteredItems.filter(item => searchRegex.test(item.title) ||
                searchRegex.test(item.author) ||
                (item.description && searchRegex.test(item.description)));
        }
        // Filter logic
        if (category) {
            filteredItems = filteredItems.filter(item => item.category === category);
        }
        if (minPrice !== undefined) {
            filteredItems = filteredItems.filter(item => item.price >= minPrice);
        }
        if (maxPrice !== undefined) {
            filteredItems = filteredItems.filter(item => item.price <= maxPrice);
        }
        // Sorting logic
        filteredItems.sort((a, b) => {
            const valA = a[sortBy];
            const valB = b[sortBy];
            if (valA < valB)
                return sortOrder === 'asc' ? -1 : 1;
            if (valA > valB)
                return sortOrder === 'asc' ? 1 : -1;
            return 0;
        });
        // Pagination
        const total = filteredItems.length;
        const skip = (page - 1) * limit;
        const items = filteredItems.slice(skip, skip + limit);
        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }
    async findByIsbn(isbn) {
        return this.findOne(book => book.isbn === isbn);
    }
}
exports.default = new BookRepository();

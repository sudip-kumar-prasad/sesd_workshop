import { IBook } from '../models/book.model';
import { BaseRepository } from './base.repository';

export interface BookFilter {
    search?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

class BookRepository extends BaseRepository<IBook> {
    public async findWithFilters(filter: BookFilter) {
        const {
            search,
            category,
            minPrice,
            maxPrice,
            page = 1,
            limit = 10,
            sortBy = 'createdAt',
            sortOrder = 'desc'
        } = filter;

        let filteredItems = [...this.data];

        // Search logic
        if (search) {
            const searchRegex = new RegExp(search, 'i');
            filteredItems = filteredItems.filter(item =>
                searchRegex.test(item.title) ||
                searchRegex.test(item.author) ||
                (item.description && searchRegex.test(item.description))
            );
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
        filteredItems.sort((a: any, b: any) => {
            const valA = a[sortBy];
            const valB = b[sortBy];
            if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
            if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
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

    public async findByIsbn(isbn: string): Promise<IBook | null> {
        return this.findOne(book => book.isbn === isbn);
    }
}

export default new BookRepository();

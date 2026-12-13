import { DEFAULT_BOOKS, DEFAULT_CATEGORIES } from '@/data/defaultBooks'
import { apiRequest } from './apiClient'

const HAS_API = Boolean(import.meta.env?.VITE_API_BASE_URL)

function buildFallbackHierarchy() {
  const parents = DEFAULT_CATEGORIES.filter((c) => c !== 'الكل' && c !== 'المحفوظة').map((name, idx) => ({
    id: idx + 1,
    name,
    parent_id: null,
    books_count: DEFAULT_BOOKS.filter((b) => b.category === name).length,
    children: [],
  }))
  return {
    books: DEFAULT_BOOKS.map((b) => ({
      ...b,
      available_qty: b.inStock ? 10 : 0,
      in_stock: Boolean(b.inStock),
      parent_category_name: b.category,
    })),
    parentCategories: parents,
  }
}

export const bookService = {
  async listCatalog(signal) {
    if (HAS_API) {
      try {
        const [catsRes, booksRes] = await Promise.all([
          apiRequest('/store/categories', { signal }),
          apiRequest('/store/books', { signal }),
        ])
        const parentCategories = Array.isArray(catsRes?.data) ? catsRes.data : []
        const books = Array.isArray(booksRes?.data) ? booksRes.data : []
        return { books, parentCategories }
      } catch (err) {
        if (err?.name === 'AbortError') throw err
      }
    }
    return buildFallbackHierarchy()
  },

  async getRelatedBooks(bookId, signal) {
    if (!bookId) return []
    if (HAS_API) {
      try {
        const res = await apiRequest(`/store/books/${encodeURIComponent(bookId)}/related`, { signal })
        return Array.isArray(res?.data) ? res.data : []
      } catch (err) {
        if (err?.name === 'AbortError') throw err
        return []
      }
    }
    return []
  },
}

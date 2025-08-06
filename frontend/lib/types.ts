// lib/types.ts
import { z } from "zod";

// Zod schema for Author
export const AuthorSchema = z.object({
  id: z.string().uuid(),
  first_name: z.string(),
  last_name: z.string(),
  full_name: z.string(),
  image: z.string().nullable(),
  created_at: z.string(), // or z.coerce.date() if you want Date
  updated_at: z.string(),
});
export const AuthorWithBooksSchema = AuthorSchema.extend({
  author_books: z.array(
    z.object({
      id: z.string().uuid(),
      title: z.string(),
      category: z.string(),
      language: z.string(),
      publsiher_name: z.string(), // intentionally kept as-is to match your data
      created_at: z.string(),
    })
  ),
});

// TypeScript type inferred from Zod
export type Author = z.infer<typeof AuthorSchema>;
export type AuthorWithBooks = z.infer<typeof AuthorWithBooksSchema>;

// Zod schema for Books
export const BookSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  is_available: z.boolean(),
  price: z.number(),
  image: z.string().nullable(),
  created_at: z.string(), // or z.coerce.date() if you want Date
});
export const FullBookSchema = BookSchema.extend({
  author: z.string().uuid(),
  author_name: z.string(),
  publisher: z.string().uuid(),
  publisher_name: z.string(),
  category: z.string(),
  edition: z.number(),
  language: z.string(),
  pages: z.number(),
  stock: z.number(),
  summary: z.string(),
  updated_at: z.string(), // or z.coerce.date() if needed
});

// TypeScript type inferred from Zod
export type Book = z.infer<typeof BookSchema>;
export type FullBook = z.infer<typeof FullBookSchema>;

// Zod schema for Books
export const PublisherSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  address: z.string(),
  email: z.string(),
  phone: z.string(),
  website: z.string(),
  image: z.string().nullable(),
  founded_year: z.string(), // or z.coerce.date() if you want Date
  updated_at: z.string(), // or z.coerce.date() if you want Date
});
export const PublisherWithBooksSchema = PublisherSchema.extend({
  publisher_books: z.array(
    z.object({
      id: z.string().uuid(),
      title: z.string(),
      category: z.string(),
      language: z.string(),
      publsiher_name: z.string(), // intentionally kept as-is to match your data
      created_at: z.string(),
    })
  ),
});
// TypeScript type inferred from Zod
export type Publisher = z.infer<typeof PublisherSchema>;
export type PublisherWithBooks = z.infer<typeof PublisherWithBooksSchema>;
//TransactionSchema
export const TransactionSchema = z.object({
  id: z.string().uuid(),
  status: z.string(),
  total_price: z.number(),
  transaction_date: z.string(), // or z.coerce.date() if you want Date
  updated_at: z.string(), // or z.coerce.date() if you want Date
});
export type Transaction = z.infer<typeof TransactionSchema>;

export const TransactionWithBooksSchema = TransactionSchema.extend({
  user: z.string(),
  items: z.array(
    z.object({
      id: z.string().uuid(),
      book: z.string().uuid(),
      book_title: z.string(),
      book_price: z.number(),
      item_subtotal: z.number(),
      quantity: z.number(),
    })
  ),
});
export type TransactionWithBooks = z.infer<typeof TransactionWithBooksSchema>;

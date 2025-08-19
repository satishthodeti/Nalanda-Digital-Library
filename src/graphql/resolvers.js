import { GraphQLError, GraphQLScalarType, Kind } from 'graphql';
import { env } from '../config/env.js';
import { Book } from '../models/Book.js';
import { registerUser, loginUser } from '../services/auth.service.js';
import { createBook, updateBook, deleteBook, listBooks } from '../services/book.service.js';
import { borrowBook, returnBook, borrowHistory, reportMostBorrowed, reportActiveMembers, reportBookAvailability } from '../services/borrow.service.js';

function requireAuth(ctx) {
  if (!ctx.user) throw new GraphQLError('Unauthenticated', { extensions: { code: 'UNAUTHENTICATED' } });
}

function requireRole(ctx, roles) {
  requireAuth(ctx);
  if (!roles.includes(ctx.user.role)) {
    throw new GraphQLError('Forbidden', { extensions: { code: 'FORBIDDEN' } });
  }
}

function handleResolverError(error, defaultMessage = 'Internal server error') {
  if (error instanceof GraphQLError) {
    throw error;
  }
  // eslint-disable-next-line no-console
  console.error(defaultMessage, error);
  const extensions = { code: 'INTERNAL_SERVER_ERROR' };
  if (env.nodeEnv !== 'production') {
    extensions.details = error?.message;
  }
  throw new GraphQLError(defaultMessage, { extensions });
}

const resolvers = {
  Date: new GraphQLScalarType({
    name: 'Date',
    serialize(value) { return value instanceof Date ? value.toISOString() : new Date(value).toISOString(); },
    parseValue(value) { return new Date(value); },
    parseLiteral(ast) { if (ast.kind === Kind.STRING) return new Date(ast.value); return null; },
  }),
  Book: {
    id: (doc) => doc.id || doc._id?.toString(),
  },
  BorrowRecord: {
    id: (doc) => doc.id || doc._id?.toString(),
    book: async (doc) => {
      try {
        return await Book.findById(doc.bookId);
      } catch (error) {
        handleResolverError(error, 'Failed to resolve borrow record book');
      }
    },
  },

  Query: {
    hello: () => {
      try {
        return 'Hello World!';
      } catch (error) {
        handleResolverError(error, 'Failed to resolve hello');
      }
    },
    books: async (_, args) => {
      try {
        return await listBooks(args);
      } catch (error) {
        handleResolverError(error, 'Failed to list books');
      }
    },
    book: async (_, { id }) => {
      try {
        return await Book.findById(id);
      } catch (error) {
        handleResolverError(error, 'Failed to fetch book');
      }
    },
    borrowHistory: async (_, __, ctx) => {
      try {
        requireAuth(ctx);
        return await borrowHistory({ userId: ctx.user._id || ctx.user.id });
      } catch (error) {
        handleResolverError(error, 'Failed to fetch borrow history');
      }
    },
    reports: () => {
      try {
        return {};
      } catch (error) {
        handleResolverError(error, 'Failed to fetch reports');
      }
    },
  },
  Reports: {
    mostBorrowed: async (_, __, ctx) => {
      try {
        requireRole(ctx, ['admin']);
        return await reportMostBorrowed();
      } catch (error) {
        handleResolverError(error, 'Failed to fetch most borrowed report');
      }
    },
    activeMembers: async (_, __, ctx) => {
      try {
        requireRole(ctx, ['admin']);
        return await reportActiveMembers();
      } catch (error) {
        handleResolverError(error, 'Failed to fetch active members report');
      }
    },
    bookAvailability: async (_, __, ctx) => {
      try {
        requireRole(ctx, ['admin']);
        return await reportBookAvailability();
      } catch (error) {
        handleResolverError(error, 'Failed to fetch book availability report');
      }
    },
  },
  Mutation: {
    register: async (_, { input }) => {
      try {
        return await registerUser(input);
      } catch (error) {
        handleResolverError(error, 'Failed to register user');
      }
    },
    login: async (_, { input }) => {
      try {
        return await loginUser(input);
      } catch (error) {
        handleResolverError(error, 'Failed to login');
      }
    },
    addBook: async (_, { input }, ctx) => {
      try {
        requireRole(ctx, ['admin']);
        return await createBook(input);
      } catch (error) {
        handleResolverError(error, 'Failed to add book');
      }
    },
    updateBook: async (_, { id, input }, ctx) => {
      try {
        requireRole(ctx, ['admin']);
        return await updateBook(id, input);
      } catch (error) {
        handleResolverError(error, 'Failed to update book');
      }
    },
    deleteBook: async (_, { id }, ctx) => {
      try {
        requireRole(ctx, ['admin']);
        await deleteBook(id);
        return true;
      } catch (error) {
        handleResolverError(error, 'Failed to delete book');
      }
    },
    borrowBook: async (_, { bookId }, ctx) => {
      try {
        requireRole(ctx, ['member']);
        return await borrowBook({ userId: ctx.user._id || ctx.user.id, bookId });
      } catch (error) {
        handleResolverError(error, 'Failed to borrow book');
      }
    },
    returnBook: async (_, { bookId }, ctx) => {
      try {
        requireAuth(ctx);
        return await returnBook({ userId: ctx.user._id || ctx.user.id, bookId });
      } catch (error) {
        handleResolverError(error, 'Failed to return book');
      }
    },
  },
};

export default resolvers;



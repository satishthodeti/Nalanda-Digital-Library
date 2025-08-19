const typeDefs = `
  scalar Date

  enum Role {
    admin
    member
  }

  type User {
    id: ID!
    name: String!
    email: String!
    role: Role!
    createdAt: Date
  }

  type Book {
    id: ID!
    title: String!
    author: String!
    ISBN: String!
    publicationDate: Date
    genre: String
    numberOfCopies: Int!
    createdAt: Date
  }

type BorrowRecord {
  id: ID!
  userId: ID!
  book: Book!
  borrowDate: Date!
  returnDate: Date
  status: String!
}


  type PaginatedBooks {
    items: [Book!]!
    total: Int!
    page: Int!
    pages: Int!
  }

  type MostBorrowed {
    book: Book!
    borrowCount: Int!
  }

  type ActiveMember {
    user: User!
    borrowCount: Int!
  }

  type BookAvailability {
    total: Int!
    borrowed: Int!
    available: Int!
  }

  input RegisterInput {
    name: String!
    email: String!
    password: String!
    role: Role
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input BookCreateInput {
    title: String!
    author: String!
    ISBN: String!
    publicationDate: Date
    genre: String
    numberOfCopies: Int!
  }

  input BookUpdateInput {
    title: String
    author: String
    ISBN: String
    publicationDate: Date
    genre: String
    numberOfCopies: Int
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    hello: String
    books(page: Int, limit: Int, q: String, genre: String): PaginatedBooks!
    book(id: ID!): Book
    borrowHistory: [BorrowRecord!]!
    reports: Reports!
  }

  type Reports {
    mostBorrowed: [MostBorrowed!]!
    activeMembers: [ActiveMember!]!
    bookAvailability: BookAvailability!
  }

  type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    addBook(input: BookCreateInput!): Book!
    updateBook(id: ID!, input: BookUpdateInput!): Book!
    deleteBook(id: ID!): Boolean!
    borrowBook(bookId: ID!): BorrowRecord!
    returnBook(bookId: ID!): BorrowRecord!
  }
`;

export default typeDefs;



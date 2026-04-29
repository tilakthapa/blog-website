import { gql } from 'graphql-request';

// 🧩 Fragments
export const CATEGORY_FRAGMENT = gql`
  fragment CategoryFields on Category {
    id
    name
    slug
    color {
      css
    }
  }
`;

export const COMMENT_FRAGMENT = gql`
  fragment CommentFields on Comment {
    id
    name
    email
    comment
  }
`;

export const POST_FRAGMENT = gql`
  fragment PostFields on Post {
    id
    title
    slug
    coverPhoto {
      url
    }
    content {
      html
    }
    description
    createdAt
    updatedAt
  }
`;

// 📦 Fetch categories
export const QUERY_SLUG_CATEGORIES = gql`
  query GetCategories {
    categories(orderBy: name_ASC) {
      name
      slug
    }
  }
`;

// 📰 Fetch all posts
export const QUERY_POSTS = gql`
  query GetPosts($limit: Int!, $skip: Int!) {
    posts(orderBy: updatedAt_DESC, first: $limit, skip: $skip) {
      ...PostFields
      categories {
        ...CategoryFields
      }
    }
    countConnection: postsConnection(stage: PUBLISHED) {
      aggregate {
        count
      }
    }
  }
  ${POST_FRAGMENT}
  ${CATEGORY_FRAGMENT}
`;

// 🏷️ Fetch posts by category
export const QUERY_POST_BY_CATEGORY = gql`
  query GetPostsByCategory($slug: String!, $limit: Int!, $skip: Int!) {
    posts(
      orderBy: updatedAt_DESC
      first: $limit
      skip: $skip
      where: { categories_some: { slug: $slug } }
    ) {
      ...PostFields
      categories {
        ...CategoryFields
      }
    }
    countConnection: postsConnection(
      stage: PUBLISHED
      where: { categories_some: { slug: $slug } }
    ) {
      aggregate {
        count
      }
    }
  }
  ${POST_FRAGMENT}
  ${CATEGORY_FRAGMENT}
`;

// 🔍 Search posts by title, description, or category
export const QUERY_SEARCH_POSTS = gql`
  query SearchPosts($search: String!, $limit: Int!, $skip: Int!) {
    posts(
      orderBy: updatedAt_DESC
      first: $limit
      skip: $skip
      where: {
        OR: [
          { title_contains: $search }
          { description_contains: $search }
          { categories_some: { name_contains: $search } }
        ]
      }
    ) {
      ...PostFields
      categories {
        ...CategoryFields
      }
    }
    countConnection: postsConnection(
      stage: PUBLISHED
      where: {
        OR: [
          { title_contains: $search }
          { description_contains: $search }
          { categories_some: { name_contains: $search } }
        ]
      }
    ) {
      aggregate {
        count
      }
    }
  }
  ${POST_FRAGMENT}
  ${CATEGORY_FRAGMENT}
`;

// 🧾 Fetch a single post
export const QUERY_ONE_POST = gql`
  query GetOnePost($slug: String!, $limit: Int!, $skip: Int!) {
    post(where: { slug: $slug }) {
      ...PostFields
      categories {
        ...CategoryFields
      }
      comments(orderBy: updatedAt_DESC, first: $limit, skip: $skip) {
        ...CommentFields
      }
    }
    countConnection: commentsConnection(
      stage: PUBLISHED
      where: { post: { slug: $slug } }
    ) {
      aggregate {
        count
      }
    }
  }
  ${POST_FRAGMENT}
  ${CATEGORY_FRAGMENT}
  ${COMMENT_FRAGMENT}
`;

import { gql } from '@apollo/client';

export const GET_BLOGS = gql`
  query GetBlogs($page: Int, $pageSize: Int, $searchTitle: String, $sortMethod: String) {
  blogs(
    pagination: { page: $page, pageSize: $pageSize }
    filters: {
      or: [
        { title: { containsi: $searchTitle } },
        { tags: { name: { containsi: $searchTitle } } }
      ]
    }
    sort: [$sortMethod]
  ) {
    title
    documentId
    thumbnail {
      url
      size
      formats
      mime
      previewUrl
      alternativeText
    }
    description
    updatedAt
    createdAt
    slug
    tags {
      name
    } 
  } 
}
`;

export const GET_BLOG_BY_SLUG = gql`
query GET_BLOG_BY_SLUG($slug: String!) {
  blogs(filters: { slug: { eq: $slug } }) {
    documentId 
    title
    thumbnail {
      url
      size
      formats
      mime
      previewUrl
      alternativeText
    }
    description
    content
    read_minutes
    isAuthenticated
    updatedAt
    createdAt
    tags {
      documentId
      name
    }
    slug
  }
}
`;

export const GET_BLOG_COMMENTS = gql`
 query GetBlogComments($id: ID!) {
  blogComments(
    filters: {
      blog: { documentId: { eq: $id } }
      isApproved: { eq: true }
    }
    pagination: { limit: 100 }
    sort: ["createdAt:desc"]
  ) {
    documentId
    author {
      picture
      username
    }
    comment
    createdAt
    threadOf
    totalThreads
  }
}
`;

export const CREATE_BLOG_COMMENT = gql`
  mutation($comment: String!, $author: ID!, $documentId: ID!, $threadOf: Int!) {
  createBlogComment(data: { comment: $comment, blog: $documentId, author: $author, threadOf: $threadOf }) {
    totalThreads
  }
}
`;

export const GET_COURSE_COMMENTS = gql`
query GetCourseComments($id: ID!) {
  courseComments (    
    filters: {
      course: { documentId: { eq: $id } }
      isApproved: { eq: true }
    }
    pagination: { limit: 100 }
    sort: ["createdAt:desc"]
  ) {
    documentId
    author {
      picture
      username
    }
    comment
    createdAt
    threadOf
    totalThreads
  }
}
`


export const CREATE_COURSE_COMMENT = gql`
  mutation($comment: String!, $author: ID!, $documentId: ID!, $threadOf: Int!) {
    createCourseComment(data: { comment: $comment, course: $documentId, author: $author, threadOf: $threadOf }) {
      totalThreads
    }
  }
`;

export const GET_RECOMMONDED_BLOGS = gql`
query GetRelatedBlogs($documentId: ID!, $tagIds: [ID!]) {
  blogs(
    filters: {
      documentId: { ne: $documentId },
      tags: {
        documentId: { in: $tagIds }
      }
    },
    pagination: { limit: 2 }
  ) {
    documentId
    title
    thumbnail {
      url
      alternativeText
    }
    description
    createdAt
    slug
  }
}

`

export const GET_ALL_MODULES = gql`query getAllModules {
  modules(sort: "id") {
    title
    thumbnail {
      url
    }
    description
    slug
  }
}
`

export const GET_COURSES_BY_MODULE_SLUG = gql`query getCourseByModuleSlug($slug: String, $searchTitle: String, $sortMethod: String) {
  courses(
    filters: {
      or: [
        { title: { containsi: $searchTitle } },
        { tags: { name: { containsi: $searchTitle } } }
      ]
      module: { slug: { eq: $slug } }
    }
    sort: [$sortMethod]
    pagination: { limit: -1 }
  ) {
    documentId
    title
    thumbnail {
      url
    }
    description
    slug
    read_minutes
    tags {
      name
    }
  }
}
`

export const GET_ALL_MODULES_WITH_THREE_COURSES = gql`query getAllModulesWithPublishedCourses {
  modules(sort: "documentId") {
    documentId
    title
    thumbnail {
      url
    }
    description
    createdAt
    slug
    courses(
      pagination: { limit: 3 }
      sort: "createdAt:desc"
        filters: {
        publishedAt: { ne: null }  # This ensures only published courses are returned
      }
    ) {
      documentId
      title
      slug
      description
      thumbnail {
        url
      }
      createdAt
      read_minutes
    }
  }
}


`

export const GET_ALL_MODULES_WITH_TITLE_AND_SLUG = gql`query getAllModulesWithTitleAndSlug {
  modules(sort: "id") 
  {
        title
        slug
    }
}
`

export const GET_MODULE_BY_SLUG = gql`query getModuleBySlug($slug: String!) {
  modules(filters: { slug: { eq: $slug } }, sort: "id") {
        title
        description
  }
}
`

export const GET_COURSE_BY_SLUG = gql`query getCourseBySlug($slug: String) {
  courses(sort: "id", filters: { slug: { eq: $slug } }) {
    documentId
    title
    content
    thumbnail {
      url
    }
    description
    createdAt
    module {
      documentId
      slug
      title
    }
    tags {
      documentId
      name
    }
  }
}
`

export const MUTATE_CREATE_SUBSCRIBED_EMAILS = gql`mutation createSubscribedEmail($email: String!) {
  createSubscribedEmail(data: {
    email: $email
  }) {
      documentId
      email
      createdAt
      updatedAt
  }
}`

export const GET_RECOMMONDED_COURSE_BY_MODULE_AND_COURSE_ID = gql`
  query getRecommendedCourses($moduleId: ID!, $courseId: ID!) {
  module(documentId: $moduleId) {
    documentId
    title
    thumbnail {
      url
    }
    description
    createdAt
    slug
    courses(
      filters: { documentId: { ne: $courseId }, publishedAt: { ne: null } }
      pagination: { limit: 3 }
    ) {
      documentId
      title
      slug
      description
      thumbnail {
        url
      }
      read_minutes
    }
  }
}
`;

export const GET_BLOG_REACTIONS = `query GetBlogReactions($id: ID!, $userId: ID!) {
  getBlogReactions(id: $id, userId: $userId) {
    likes
    userHasReacted
    userReactionType
    userReactionDocumentId
  }
}`

export const DELETE_BLOG_REACTION = `mutation($id: ID!){
  deleteBlogReaction(documentId: $id) {
    documentId
  }
}`


export const CREATE_BLOG_REACTION = `mutation CreateBlogReaction($data: BlogReactionInput!) {
  createBlogReaction(data: $data) {
    documentId
  }
}`


export const GET_COURSE_REACTIOMS =  `query getCourseReactions($id: ID!, $userId: ID!) {
  getCourseReactions(id: $id, userId: $userId) {
    likes
    userHasReacted
    userReactionType
    userReactionDocumentId
  }
}`

export const CREATE_COURSE_REACTION =  `
  mutation createCourseCreation($data: CourseReactionInput!, ) {
    createCourseReaction(data: $data) {
      documentId
    }
  }
`

export const DELETE_COURSE_REACTION = `mutation($id: ID!){
  deleteCourseReaction(documentId: $id) {
    documentId
  }
}
`
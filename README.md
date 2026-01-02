# Blog Client

Public-facing blog for reading posts and leaving comments.

This is the reader-facing component of a three-part blog system built for [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-blog-api) curriculum. It connects to the [blog API](https://github.com/cgrustas/blog-api) and complements the [admin dashboard](https://github.com/cgrustas/blog-admin).

## Tech Stack

- **Framework:** React + Vite
- **Routing:** React Router
- **Testing:** Vitest + React Testing Library
- **Styling:** CSS Modules

## Features

- **Browse Posts** - View all published blog posts, sorted newest first
- **Read Full Posts** - Click through to see complete post content
- **User Registration** - Create an account to participate
- **Authentication** - Login to access commenting features
- **Commenting** - Leave comments on posts (authenticated users only)

## Skills Learned

- Consuming a RESTful API from a React frontend
- Managing JWT tokens on the client (localStorage, Authorization headers)
- React Context API for global authentication state
- Protected routes and conditional rendering based on auth status

## Related Repositories

- [blog-api](https://github.com/cgrustas/blog-api) - RESTful backend with JWT authentication
- [blog-admin](https://github.com/cgrustas/blog-admin) - Admin dashboard for content management

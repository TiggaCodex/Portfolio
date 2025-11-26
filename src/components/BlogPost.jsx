import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { posts } from '../data/blog';

const BlogPost = () => {
  const { slug } = useParams();
  const post = posts.find(post => post.slug === slug);

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <section id="blog-post">
      <div className="container">
        <Link to="/blog" className="btn-secondary">Back to Blog</Link>
        <div className="glass-card blog-post">
          <h2>{post.title}</h2>
          <p><em>By {post.author} on {post.date}</em></p>
          <div>{post.content}</div>
        </div>
      </div>
    </section>
  );
};

export default BlogPost;

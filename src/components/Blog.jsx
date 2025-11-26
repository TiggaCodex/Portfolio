import React from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data/blog';

const Blog = () => {
  return (
    <section id="blog">
      <h2 className="section-title">My Blog</h2>
      <div className="container">
        {posts.map(post => (
          <div key={post.slug} className="glass-card blog-post-card">
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <Link to={`/blog/${post.slug}`} className="btn-secondary">Read More</Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;

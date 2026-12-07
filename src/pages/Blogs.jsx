import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../sections/Footer";
import { blogs } from "../data/blogs";

const Blogs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="sectionDark min-h-screen">
      <div className="blogSection responsive mt-[40px] flex flex-col items-center gap-5">
        <div className="flex flex-col items-center text-center">
          <div className="blogEyebrow flex items-center gap-3">
            <span className="blogEyebrowLine" />
            <span>MY BLOG</span>
            <span className="blogEyebrowLine" />
          </div>

          <h1 className="headline blogHeading mt-5 text-3xl lg:text-5xl">
            Ideas, Lessons &amp; Stories
          </h1>

          <p className="blogSubtitle mt-3 max-w-2xl font-Poppins text-center text-sm leading-7 lg:text-lg">
            Notes about development, design, learning, and the ideas behind my
            work.
          </p>
        </div>

        <div className="mt-8 grid w-full max-w-[1180px] grid-cols-1 gap-6 lg:grid-cols-2">
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              to={`/blogs/${blog.id}`}
              className="blogCardLink"
              aria-label={`Read ${blog.title}`}
            >
              <article className="blogCard">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="blogCategory">{blog.category}</span>
                  <span className="blogMeta">
                    {blog.date} <span aria-hidden="true">•</span> {blog.readTime}
                  </span>
                </div>

                <h2 className="blogCardTitle">{blog.title}</h2>
                <p className="blogExcerpt">{blog.excerpt}</p>

                <div className="blogContent">
                  {blog.content.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-blue-100 pt-6 dark:border-blue-900/60">
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag) => (
                      <span key={tag} className="blogTag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="blogReadLabel">
                    Read article <span aria-hidden="true">↗</span>
                  </span>
                </div>

                <div className="blogImageWrap">
                  <img
                    src={blog.src}
                    alt={`${blog.title} cover`}
                    loading="lazy"
                    className="blogImage"
                  />
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Blogs;

import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Footer from "../sections/Footer";
import { blogs } from "../data/blogs";

const BlogDetails = () => {
  const { id } = useParams();
  const blog = blogs.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!blog) {
    return (
      <div className="sectionDark min-h-screen">
        <div className="responsive mt-[40px] flex min-h-[55vh] flex-col items-center justify-center gap-6 text-center">
          <h1 className="headline sectionDark text-3xl lg:text-5xl">
            Blog not found
          </h1>
          <Link
            to="/blogs"
            className="rounded-xl bg-blue-500 px-6 py-3 font-Poppins font-semibold text-white transition hover:bg-blue-600"
          >
            Back to Blogs
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const middleIndex = Math.floor(blog.content.length / 2);

  return (
    <div className="sectionDark min-h-screen">
      <main className="blogDetailSection responsive mt-[40px]">
        <Link to="/blogs" className="blogBackLink">
          <span aria-hidden="true">←</span> Back to Blogs
        </Link>

        <article className="mx-auto mt-8 max-w-[900px]">
          <header className="text-center">
            <span className="blogCategory">{blog.category}</span>
            <h1 className="blogDetailTitle">{blog.title}</h1>
            <div className="blogDetailMeta">
              {blog.date} <span aria-hidden="true">•</span> {blog.readTime}
            </div>
            <p className="blogDetailExcerpt">{blog.excerpt}</p>
          </header>

          <div className="blogDetailContent">
            {blog.content.map((paragraph, index) => (
              <React.Fragment key={paragraph}>
                <p>{paragraph}</p>

                {index === middleIndex && (
                  <div className="blogDetailGallery">
                    {blog.gallery.images.map((image, imageIndex) => (
                      <img
                        key={`${image.src}-${imageIndex}`}
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2 border-t border-blue-100 pt-6 dark:border-blue-900/60">
            {blog.tags.map((tag) => (
              <span key={tag} className="blogTag">
                {tag}
              </span>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetails;

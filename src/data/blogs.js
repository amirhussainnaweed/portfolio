export const blogs = [
  {
    id: "building-a-portfolio-with-react",
    category: "React & Frontend",
    title: "Building a Portfolio That Grows With You",
    src: "/images/projects_photos/portfolio.jpg",
    date: "April 20, 2026",
    readTime: "4 min read",
    excerpt:
      "A practical look at organizing a React portfolio so it stays easy to update as your skills and projects grow.",
    content: [
      "A portfolio is more than a collection of finished projects. It is a living record of how you think, what you are learning, and the kind of work you want to do next.",
      "When you build it with React, keeping content in a separate data file makes the site much easier to maintain. Components control the layout and styling, while the data file controls the words, dates, tags, and links that visitors see.",
      "This approach lets you add another post by copying one object, changing its values, and leaving the reusable card component untouched.",
    ],
    gallery: {
      images: [
        {
          src: "/images/projects_photos/portfolio.jpg",
          alt: "Portfolio project preview",
        },
        {
          src: "/images/projects_photos/work.jpg",
          alt: "Web development project preview",
        },
        {
          src: "/images/projects_photos/design.jpg",
          alt: "Digital design project preview",
        },
      ],
    },
    tags: ["React", "Vite", "Portfolio"],
  },
];

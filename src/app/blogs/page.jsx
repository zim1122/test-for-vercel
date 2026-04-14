import Link from "next/link";
import { Roboto } from 'next/font/google';

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

export const metadata = {
  title: 'Blogs',
  description: '...',
}

const Blogspage = () => {

const blogs = [
  {
    id: 1,
    title: "Getting Started with React",
    author: "John Doe",
    date: "2026-03-10",
    category: "Frontend",
    tags: ["React", "JavaScript", "Beginner"],
    readTime: "5 min",
    thumbnail: "https://i.ibb.co/1.png",
    content:
      "React is a popular JavaScript library for building user interfaces. It allows developers to create reusable UI components and manage application state efficiently."
  },
  {
    id: 2,
    title: "Understanding JavaScript Closures",
    author: "Jane Smith",
    date: "2026-02-28",
    category: "JavaScript",
    tags: ["Closures", "Functions", "Advanced"],
    readTime: "7 min",
    thumbnail: "https://i.ibb.co/2.png",
    content:
      "Closures are a powerful feature in JavaScript that allow functions to access variables from an outer scope even after the outer function has returned."
  },
  {
    id: 3,
    title: "Tailwind CSS Tips for Beginners",
    author: "Alex Johnson",
    date: "2026-01-15",
    category: "CSS",
    tags: ["Tailwind", "CSS", "UI"],
    readTime: "4 min",
    thumbnail: "https://i.ibb.co/3.png",
    content:
      "Tailwind CSS is a utility-first CSS framework that helps you design modern UI quickly without writing custom CSS."
  },
  {
    id: 4,
    title: "State Management in React Explained",
    author: "Emily Davis",
    date: "2026-03-20",
    category: "Frontend",
    tags: ["React", "State", "Hooks"],
    readTime: "6 min",
    thumbnail: "https://i.ibb.co/4.png",
    content:
      "Managing state in React can be done using hooks like useState and useReducer. Understanding state is key to building dynamic applications."
  },
  {
    id: 5,
    title: "Async JavaScript: Promises vs Async/Await",
    author: "Michael Brown",
    date: "2026-02-05",
    category: "JavaScript",
    tags: ["Async", "Promises", "Async/Await"],
    readTime: "8 min",
    thumbnail: "https://i.ibb.co/5.png",
    content:
      "Handling asynchronous operations in JavaScript is easier with async/await compared to traditional promises, making code more readable."
  },
  {
    id: 6,
    title: "Building Responsive Layouts",
    author: "Sophia Wilson",
    date: "2026-01-30",
    category: "CSS",
    tags: ["Responsive", "Flexbox", "Grid"],
    readTime: "5 min",
    thumbnail: "https://i.ibb.co/6.png",
    content:
      "Responsive design ensures your website looks good on all devices. Flexbox and Grid are essential tools for modern layouts."
  }
];

    return (
        <div className={roboto.className}>
            <h2 className="text-3xl font-bold my-5">BLogs</h2>
            {
                blogs.map(blog => <div className=" my-4" key={blog.id}><h2 className="font-bold text-2xl">{blog.title}</h2>
                <Link href={`/blogs/${blog.id}`}>Show Details</Link></div>)
            }
        </div>
    );
};

export default Blogspage;
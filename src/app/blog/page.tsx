"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Tag } from "lucide-react";

interface BlogData {
  _id: string;
  title: string;
  description: string;
  tags: string[];
  createdAt: string;
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        if (data.blogs) {
          setBlogs(data.blogs);
        }
      } catch (err) {
        console.error("Failed to fetch blogs", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0414] text-white pt-10 px-6 pb-24">
      {/* Background elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-0 right-[10%] w-[30%] h-[30%] bg-purple-600/10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[10%] left-[10%] w-[30%] h-[30%] bg-blue-600/10 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-black uppercase tracking-widest mb-2">
            Latest Insights
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
            Industry <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Updates & Analysis</span>
          </h1>
          <p className="text-white/50 text-lg">
            Stay informed with our latest research, market trends, and expert commentary on the global metals, mining, and fertilizer sectors.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20 bg-[#1a0b2e] rounded-3xl border border-white/10">
            <p className="text-white/50 text-lg">No blogs have been published yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article key={blog._id} className="bg-[#1a0b2e]/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:bg-[#1a0b2e] hover:border-purple-500/50 transition-all duration-300 group flex flex-col h-full">
                <div className="p-8 flex-1 flex flex-col">
                  
                  <div className="flex items-center gap-4 text-xs text-white/40 mb-4 font-semibold uppercase tracking-wider">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>

                  <h2 className="text-2xl font-black mb-4 line-clamp-2 group-hover:text-purple-400 transition-colors">
                    {blog.title}
                  </h2>
                  
                  <p className="text-white/60 mb-6 line-clamp-3 text-sm leading-relaxed flex-1">
                    {blog.description}
                  </p>

                  <div className="flex flex-col gap-6 mt-auto pt-6 border-t border-white/5">
                    {blog.tags && blog.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {blog.tags.map((tag, idx) => (
                          <span key={idx} className="flex items-center gap-1 px-2.5 py-1 bg-white/5 text-white/50 rounded-lg text-[10px] uppercase font-bold tracking-wider">
                            <Tag size={10} /> {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <Link href={`#`} className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-purple-400 transition-colors">
                      Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

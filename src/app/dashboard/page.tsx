"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Ban, Trash2, CheckCircle, LogOut, FileText, PlusCircle, LayoutDashboard } from "lucide-react";

interface UserData {
  _id: string;
  name: string;
  fullname: string;
  email: string;
  age: number;
  description: string;
  isBanned: boolean;
  role: string;
}

interface BlogData {
  _id: string;
  title: string;
  description: string;
  tags: string[];
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'blogs' | 'create-blog'>('users');
  const [users, setUsers] = useState<UserData[]>([]);
  const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Blog Form State
  const [blogTitle, setBlogTitle] = useState("");
  const [blogDesc, setBlogDesc] = useState("");
  const [blogTags, setBlogTags] = useState("");
  const [creatingBlog, setCreatingBlog] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    await Promise.all([fetchUsers(), fetchBlogs()]);
    setLoading(false);
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      const data = await res.json();
      if (data.users) {
        setUsers(data.users);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs");
      const data = await res.json();
      if (data.blogs) {
        setBlogs(data.blogs);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBanToggle = async (id: string, isBanned: boolean) => {
    try {
      const action = isBanned ? 'unban' : 'ban';
      await fetch(`/api/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action })
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await fetch(`/api/users/${id}`, { method: "DELETE" });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    try {
      await fetch(`/api/blogs/${id}`, { method: "DELETE" });
      fetchBlogs();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingBlog(true);
    try {
      await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: blogTitle, description: blogDesc, tags: blogTags })
      });
      setBlogTitle("");
      setBlogDesc("");
      setBlogTags("");
      setActiveTab('blogs');
      fetchBlogs();
      window.alert("Blog created successfully!");
    } catch (err) {
      console.error(err);
    } finally {
      setCreatingBlog(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  if (loading) {
    return <div className="min-h-screen bg-[#0a0414] flex items-center justify-center text-white">Loading Dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-[#0a0414] text-white flex pt-20">
      
      {/* Sidebar */}
      <div className="w-64 bg-[#1a0b2e] border-r border-white/10 min-h-full flex flex-col fixed left-0 top-20 bottom-0 z-40">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <LayoutDashboard className="text-purple-500" />
            <h2 className="text-xl font-black">Admin Panel</h2>
          </div>
          
          <div className="space-y-2">
            <button 
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'users' ? 'bg-purple-600 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
            >
              <Users size={18} /> Manage Users
            </button>
            
            <button 
              onClick={() => setActiveTab('blogs')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'blogs' ? 'bg-purple-600 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
            >
              <FileText size={18} /> All Blogs
            </button>

            <button 
              onClick={() => setActiveTab('create-blog')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'create-blog' ? 'bg-purple-600 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
            >
              <PlusCircle size={18} /> Add Blog
            </button>
          </div>
        </div>

        <div className="mt-auto p-6">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-xl transition-colors font-bold text-sm"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 ml-64 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">

          {activeTab === 'users' && (
            <>
              <div>
                <h1 className="text-3xl font-black mb-2">Users Management</h1>
                <p className="text-white/50">Manage user accounts, statuses, and details.</p>
              </div>

              <div className="bg-[#1a0b2e] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5">
                        <th className="p-4 text-xs uppercase tracking-wider text-white/50 font-bold">User</th>
                        <th className="p-4 text-xs uppercase tracking-wider text-white/50 font-bold">Email</th>
                        <th className="p-4 text-xs uppercase tracking-wider text-white/50 font-bold">Details</th>
                        <th className="p-4 text-xs uppercase tracking-wider text-white/50 font-bold">Status</th>
                        <th className="p-4 text-xs uppercase tracking-wider text-white/50 font-bold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-white/50">No users found.</td>
                        </tr>
                      ) : users.map(user => (
                        <tr key={user._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center font-bold text-lg">
                                {user.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="font-bold">{user.fullname}</p>
                                <p className="text-xs text-white/50">@{user.name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-sm">{user.email}</td>
                          <td className="p-4 text-sm max-w-[200px]">
                            <p><span className="text-white/50">Age:</span> {user.age || 'N/A'}</p>
                            <p className="truncate text-white/70" title={user.description}>{user.description || 'No description'}</p>
                          </td>
                          <td className="p-4">
                            {user.role === 'admin' ? (
                              <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs font-bold uppercase tracking-wider">Admin</span>
                            ) : user.isBanned ? (
                              <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs font-bold uppercase tracking-wider">Banned</span>
                            ) : (
                              <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-bold uppercase tracking-wider">Active</span>
                            )}
                          </td>
                          <td className="p-4 text-right">
                            {user.role !== 'admin' && (
                              <div className="flex items-center justify-end gap-2">
                                <button 
                                  onClick={() => handleBanToggle(user._id, user.isBanned)}
                                  className={`p-2 rounded-lg transition-colors ${user.isBanned ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20' : 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20'}`}
                                  title={user.isBanned ? "Unban User" : "Ban User"}
                                >
                                  {user.isBanned ? <CheckCircle size={18} /> : <Ban size={18} />}
                                </button>
                                <button 
                                  onClick={() => handleDeleteUser(user._id)}
                                  className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-lg transition-colors"
                                  title="Delete User"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'blogs' && (
            <>
              <div>
                <h1 className="text-3xl font-black mb-2">Manage Blogs</h1>
                <p className="text-white/50">View and delete existing blog posts.</p>
              </div>

              <div className="grid gap-4">
                {blogs.length === 0 ? (
                  <div className="p-8 text-center text-white/50 bg-[#1a0b2e] rounded-2xl border border-white/10">No blogs found.</div>
                ) : blogs.map(blog => (
                  <div key={blog._id} className="bg-[#1a0b2e] border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h3 className="text-xl font-bold">{blog.title}</h3>
                      <p className="text-white/60 text-sm mt-1 line-clamp-2 max-w-2xl">{blog.description}</p>
                      {blog.tags && blog.tags.length > 0 && (
                        <div className="flex gap-2 mt-3">
                          {blog.tags.map((tag, idx) => (
                            <span key={idx} className="px-2 py-1 bg-white/10 text-white/70 rounded text-[10px] uppercase font-bold tracking-wider">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button 
                      onClick={() => handleDeleteBlog(blog._id)}
                      className="p-2.5 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-lg transition-colors shrink-0"
                      title="Delete Blog"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'create-blog' && (
            <>
              <div>
                <h1 className="text-3xl font-black mb-2">Create New Blog</h1>
                <p className="text-white/50">Publish a new article to the website.</p>
              </div>

              <div className="bg-[#1a0b2e] border border-white/10 rounded-2xl p-8 shadow-2xl">
                <form onSubmit={handleCreateBlog} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-black text-white/40 ml-1">Blog Title</label>
                    <input 
                      type="text" 
                      value={blogTitle}
                      onChange={(e) => setBlogTitle(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" 
                      placeholder="Enter blog title"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-black text-white/40 ml-1">Description / Content</label>
                    <textarea 
                      value={blogDesc}
                      onChange={(e) => setBlogDesc(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all resize-none" 
                      placeholder="Write your blog content here..."
                      rows={6}
                      required
                    ></textarea>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-black text-white/40 ml-1">Tags (Comma Separated)</label>
                    <input 
                      type="text" 
                      value={blogTags}
                      onChange={(e) => setBlogTags(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-purple-500 transition-all" 
                      placeholder="e.g. mining, technology, future"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={creatingBlog}
                    className="bg-purple-600 hover:bg-purple-700 text-white py-3 px-6 rounded-xl font-black text-sm transition-colors disabled:opacity-50"
                  >
                    {creatingBlog ? "Publishing..." : "Publish Blog"}
                  </button>
                </form>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

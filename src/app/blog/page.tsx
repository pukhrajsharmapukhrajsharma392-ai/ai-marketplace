'use client';

import { useState, useEffect, useMemo } from 'react';
import { dbMock } from '@/lib/db-mock';
import { BlogPost } from '@/types';
import { Search, Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function BlogIndex() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    setBlogs(dbMock.getBlogs());
  }, []);

  const categories = useMemo(() => {
    return ['all', ...Array.from(new Set(blogs.map(b => b.category)))];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter(b => {
      const matchesSearch = b.title.toLowerCase().includes(search.toLowerCase()) || 
                            b.content.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || b.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [blogs, search, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Knowledge Hub</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white">Insights & Industry Guides</h1>
        <p className="text-brand-gray text-sm md:text-base max-w-xl mx-auto leading-relaxed font-light">
          Deep-dives on deploying LLM agents, scaling outbound campaigns, and configuring serverless workflow backends.
        </p>
      </div>

      {/* Search & filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between max-w-4xl mx-auto border-b border-brand-darkgray/30 pb-6">
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-lg border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-brand-primary/10 border-brand-primary text-white'
                  : 'bg-brand-card/40 border-brand-darkgray text-brand-gray hover:text-white hover:bg-brand-darkgray/30'
              }`}
            >
              {cat === 'all' ? 'All Articles' : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-brand-card/85 border border-brand-darkgray focus:border-brand-primary rounded-xl py-2.5 pl-9 pr-4 text-xs text-white placeholder-brand-gray/50 focus:outline-none focus:ring-1 focus:ring-brand-primary"
          />
          <Search className="absolute left-3 top-3 w-4 h-4 text-brand-gray/50" />
        </div>
      </div>

      {/* Grid List */}
      {filteredBlogs.length === 0 ? (
        <div className="glass-card rounded-2xl p-16 text-center max-w-md mx-auto border border-white/5 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-brand-darkgray/60 border border-brand-darkgray flex items-center justify-center mx-auto text-brand-gray">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-lg">No Articles Found</h3>
          <p className="text-xs text-brand-gray">Try resetting your search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredBlogs.map((post) => (
            <div
              key={post.id}
              className="glass-card rounded-2xl p-5 border border-white/5 flex flex-col justify-between group relative overflow-hidden h-full hover:border-brand-primary/30 transition-all duration-300"
            >
              <div>
                {/* Image */}
                {post.imageUrl && (
                  <div className="aspect-video w-full rounded-xl overflow-hidden mb-4 border border-white/5">
                    <img 
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
                    />
                  </div>
                )}
                
                <div className="flex items-center gap-3 text-[10px] text-brand-gray/60 mb-2.5">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {new Date(post.publishedAt).toLocaleDateString()}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {post.author}
                  </span>
                </div>

                <span className="text-[8px] font-bold uppercase tracking-widest text-brand-accent bg-brand-darkgray border border-white/5 px-2 py-0.5 rounded inline-block mb-3">
                  {post.category}
                </span>

                <h3 className="font-bold text-white text-base group-hover:text-brand-primary transition-colors leading-snug mb-2 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-xs text-brand-gray leading-relaxed line-clamp-3 font-light mb-6">
                  {post.content}
                </p>
              </div>

              <div className="border-t border-brand-darkgray/30 pt-4 mt-auto">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-bold uppercase tracking-wider text-brand-accent hover:text-white inline-flex items-center gap-1"
                >
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

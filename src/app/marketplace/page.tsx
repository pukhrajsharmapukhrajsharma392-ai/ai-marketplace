'use client';

import { useState, useEffect, useMemo } from 'react';
import { dbMock } from '@/lib/db-mock';
import { Product, Category } from '@/types';
import { Search, Filter, ArrowUpDown, Bot, Star, Eye, Zap, Layers } from 'lucide-react';
import Link from 'next/link';
import CompareTool from '@/components/compare-tool';

export default function Marketplace() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');

  useEffect(() => {
    setProducts(dbMock.getProducts());
    setCategories(dbMock.getCategories());
    
    // Check url search params for category
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('cat');
      if (catParam) {
        setSelectedCategory(catParam);
      }
    }
  }, []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                              p.description.toLowerCase().includes(search.toLowerCase());
        
        let matchesCategory = true;
        if (selectedCategory !== 'all') {
          const matchedCatObj = categories.find(c => c.slug === selectedCategory || c.id === selectedCategory);
          matchesCategory = p.categoryId === matchedCatObj?.id;
        }
        
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // Default featured order
      });
  }, [products, categories, search, selectedCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow">
      
      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Automations Shop</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mt-1">AI Agent Marketplace</h1>
        <p className="text-brand-gray text-sm md:text-base mt-2 max-w-xl">
          Instantly deploy battle-tested automation templates, bots, and script bundles to streamline workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card rounded-2xl p-5 border border-white/5 space-y-6">
            
            {/* Search Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-gray">Search</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Scraper, WhatsApp..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-darkgray focus:border-brand-primary rounded-xl py-2.5 pl-9 pr-4 text-xs text-white placeholder-brand-gray/50 focus:outline-none transition-colors"
                />
                <Search className="absolute left-3 top-3 w-4 h-4 text-brand-gray/50" />
              </div>
            </div>

            {/* Category selection */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-gray flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5" /> Categories
              </label>
              
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left text-xs py-2 px-3 rounded-lg border transition-all cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-brand-primary/10 border-brand-primary text-white font-medium'
                      : 'bg-transparent border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/30'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left text-xs py-2 px-3 rounded-lg border transition-all cursor-pointer ${
                      selectedCategory === cat.slug
                        ? 'bg-brand-primary/10 border-brand-primary text-white font-medium'
                        : 'bg-transparent border-transparent text-brand-gray hover:text-white hover:bg-brand-darkgray/30'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort sorting select */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-gray flex items-center gap-1.5">
                <ArrowUpDown className="w-3.5 h-3.5" /> Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-brand-bg border border-brand-darkgray focus:border-brand-primary rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none transition-colors cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

          </div>
        </div>

        {/* Products Grid Area */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="glass-card rounded-2xl p-16 text-center border border-white/5 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-darkgray/60 border border-brand-darkgray flex items-center justify-center mx-auto text-brand-gray">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white text-lg">No Automations Found</h3>
              <p className="text-xs text-brand-gray max-w-sm mx-auto">
                No templates matched your current filters. Try resetting search parameters or selecting another category.
              </p>
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('all');
                  setSortBy('featured');
                }}
                className="inline-flex items-center justify-center bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider py-2.5 px-5 rounded-lg transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="glass-card rounded-2xl p-5 flex flex-col justify-between group border border-white/5 relative overflow-hidden h-full"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="aspect-video w-full rounded-xl bg-brand-darkgray/30 overflow-hidden mb-4 border border-white/5 relative">
                      <img
                        src={product.thumbnailUrl}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-brand-bg/90 backdrop-blur border border-white/5 rounded-md px-2 py-0.5 text-[10px] text-amber-400 font-semibold flex items-center gap-0.5 shadow-md">
                        ★ {product.rating}
                      </div>
                    </div>

                    <span className="text-[9px] font-bold tracking-widest text-brand-accent uppercase bg-brand-darkgray border border-white/5 px-2 py-0.5 rounded inline-block mb-2.5">
                      {product.categoryName}
                    </span>

                    <h3 className="font-bold text-white text-base group-hover:text-brand-primary transition-colors line-clamp-1 mb-1.5">
                      {product.title}
                    </h3>
                    <p className="text-xs text-brand-gray leading-relaxed line-clamp-3 font-light mb-5">
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Pricing and CTAs */}
                  <div className="border-t border-brand-darkgray/30 pt-4 mt-auto">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] text-brand-gray uppercase tracking-widest">Price</span>
                      <span className="text-base font-extrabold text-white">₹{product.price.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/marketplace/${product.id}`}
                        className="bg-brand-darkgray hover:bg-brand-darkgray/80 text-center text-xs font-semibold py-2.5 rounded-lg border border-white/5 hover:border-brand-gray/30 text-brand-gray hover:text-white transition-all inline-flex items-center justify-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" /> Details
                      </Link>
                      <Link
                        href={`/marketplace/${product.id}?checkout=true`}
                        className="bg-brand-primary hover:bg-brand-secondary text-center text-xs font-semibold py-2.5 rounded-lg text-white transition-all inline-flex items-center justify-center gap-1.5 shadow-md shadow-purple-900/10"
                      >
                        <Zap className="w-3.5 h-3.5 fill-current" /> Deploy
                      </Link>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Floating comparison panel tool */}
      <CompareTool />

    </div>
  );
}

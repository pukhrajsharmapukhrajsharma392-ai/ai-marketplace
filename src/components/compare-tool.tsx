'use client';

import { useState, useEffect } from 'react';
import { dbMock } from '@/lib/db-mock';
import { Product } from '@/types';
import { X, RefreshCw, Layers, Check, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function CompareTool() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(dbMock.getProducts());
  }, []);

  const handleSelectProduct = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(x => x !== id));
    } else if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const removeProduct = (id: string) => {
    setSelectedIds(selectedIds.filter(x => x !== id));
  };

  const clearAll = () => {
    setSelectedIds([]);
  };

  const selectedProducts = products.filter(p => selectedIds.includes(p.id));

  // Extract all unique features to build a compare list
  const allFeatures = Array.from(new Set(products.flatMap(p => p.features)));

  return (
    <>
      {/* Floating Widget Trigger */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative bg-brand-primary hover:bg-brand-secondary text-white p-4 rounded-full shadow-lg shadow-purple-900/40 border border-brand-primary/40 flex items-center gap-2 group transition-all duration-300 cursor-pointer"
        >
          <Layers className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-semibold max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-300 whitespace-nowrap">
            Compare Automations
          </span>
          {selectedIds.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-brand-accent text-brand-bg text-[10px] font-extrabold w-5 h-5 flex items-center justify-center rounded-full">
              {selectedIds.length}
            </span>
          )}
        </button>
      </div>

      {/* Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-end justify-center transition-all duration-300">
          <div className="glass-card w-full max-w-5xl rounded-t-2xl border-t border-white/10 max-h-[85vh] overflow-y-auto p-6 sm:p-8 animate-slideUp">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-brand-darkgray/40 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-brand-primary" /> Product Comparison Panel
                </h3>
                <p className="text-xs text-brand-gray mt-0.5">Compare features, prices and details of up to 3 automations</p>
              </div>
              <div className="flex items-center gap-4">
                {selectedIds.length > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-xs text-brand-gray hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Clear All
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 bg-brand-darkgray/80 hover:bg-brand-darkgray text-brand-gray hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Selection Grid if empty */}
            {selectedIds.length === 0 ? (
              <div className="py-12 text-center text-brand-gray">
                <p className="mb-4">No automations selected. Pick from the marketplace below to compare:</p>
                <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
                  {products.map(p => (
                    <button
                      key={p.id}
                      onClick={() => handleSelectProduct(p.id)}
                      className="text-xs bg-brand-darkgray hover:bg-brand-primary/20 border border-white/5 hover:border-brand-primary rounded-lg py-2 px-3 text-white transition-colors cursor-pointer"
                    >
                      + {p.title}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Comparison Grid Table */
              <div className="space-y-6">
                
                {/* Select Quick Add buttons at top */}
                {selectedIds.length < 3 && (
                  <div className="flex gap-2 items-center overflow-x-auto pb-4">
                    <span className="text-xs text-brand-gray font-semibold shrink-0">Add More:</span>
                    {products.filter(p => !selectedIds.includes(p.id)).map(p => (
                      <button
                        key={p.id}
                        onClick={() => handleSelectProduct(p.id)}
                        className="text-xs bg-brand-darkgray/40 hover:bg-brand-primary/10 border border-brand-darkgray hover:border-brand-primary/40 rounded-lg py-1.5 px-3 text-brand-gray hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        + {p.title}
                      </button>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-4 gap-4 overflow-x-auto min-w-[700px] border-t border-brand-darkgray/30 pt-4">
                  {/* Left Specs column */}
                  <div className="space-y-8 pr-4 text-xs font-semibold text-brand-gray uppercase tracking-widest pt-32">
                    <div className="border-b border-brand-darkgray/40 pb-4">Category</div>
                    <div className="border-b border-brand-darkgray/40 pb-4">Price</div>
                    <div className="border-b border-brand-darkgray/40 pb-4">User Rating</div>
                    <div>Key Features</div>
                  </div>

                  {/* Selected products specs columns */}
                  {selectedProducts.map(p => (
                    <div key={p.id} className="relative space-y-8 text-sm">
                      {/* Close cross */}
                      <button
                        onClick={() => removeProduct(p.id)}
                        className="absolute top-0 right-0 p-1 bg-red-950/20 hover:bg-red-900/40 text-red-400 hover:text-red-300 rounded-md transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>

                      {/* Header block */}
                      <div className="h-28 pr-6 flex flex-col justify-between">
                        <h4 className="font-bold text-white leading-snug">{p.title}</h4>
                        <div className="flex flex-col gap-1.5 mt-2">
                          <Link
                            href={`/marketplace/${p.id}`}
                            className="text-[11px] text-center bg-brand-darkgray hover:bg-brand-darkgray/80 text-white py-1.5 rounded-md border border-white/5"
                          >
                            Details
                          </Link>
                        </div>
                      </div>

                      {/* Specs */}
                      <div className="border-b border-brand-darkgray/40 pb-4 text-brand-accent font-medium">
                        {p.categoryName}
                      </div>
                      
                      <div className="border-b border-brand-darkgray/40 pb-4 font-bold text-white text-lg">
                        ₹{p.price.toLocaleString('en-IN')}
                      </div>
                      
                      <div className="border-b border-brand-darkgray/40 pb-4 text-amber-400 font-semibold flex items-center gap-1">
                        ★ {p.rating}
                      </div>

                      {/* Features Bullet comparisons */}
                      <div className="space-y-2 text-xs text-brand-gray pr-4">
                        {allFeatures.map(feat => {
                          const hasFeature = p.features.includes(feat);
                          return (
                            <div key={feat} className="flex items-center gap-2">
                              {hasFeature ? (
                                <Check className="w-3.5 h-3.5 text-green-400 shrink-0" />
                              ) : (
                                <div className="w-3.5 h-3.5 border border-brand-darkgray rounded-full shrink-0" />
                              )}
                              <span className={hasFeature ? 'text-white font-medium' : 'opacity-30'}>{feat}</span>
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  ))}

                  {/* Empty columns fillers */}
                  {Array.from({ length: 3 - selectedIds.length }).map((_, i) => (
                    <div key={i} className="border border-dashed border-brand-darkgray/40 rounded-xl h-full flex flex-col items-center justify-center text-brand-gray/40 text-xs py-24 min-h-[300px]">
                      <span>Add automation to compare</span>
                    </div>
                  ))}

                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}

'use client';

import { use, useState, useEffect } from 'react';
import { dbMock } from '@/lib/db-mock';
import { paymentService } from '@/lib/payment';
import { Product, Review } from '@/types';
import { Bot, Star, Video, Check, ShoppingBag, CreditCard, Sparkles, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Props {
  params: Promise<{ id: string }>;
}

export default function ProductDetail({ params }: Props) {
  const router = useRouter();
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // Review submission state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    const prod = dbMock.getProductById(id);
    if (prod) {
      setProduct(prod);
      setReviews(dbMock.getReviews(prod.id));
      
      // Auto trigger checkout if query contains ?checkout=true
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('checkout') === 'true') {
          handleCheckout('stripe', prod);
        }
      }
    }
    setLoading(false);
  }, [id]);

  const handleCheckout = async (gateway: 'stripe' | 'razorpay', prod: Product) => {
    const options = {
      productId: prod.id,
      amount: prod.price,
      onSuccess: (orderId: string) => {
        console.log(`Payment authorized. Order ${orderId} registered.`);
        router.push('/dashboard?payment_success=true');
      },
      onCancel: () => {
        console.log('Payment checkout cancelled.');
      }
    };

    if (gateway === 'stripe') {
      await paymentService.triggerStripeCheckout(options);
    } else {
      await paymentService.triggerRazorpayCheckout(options);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !comment.trim()) return;

    dbMock.addReview(product.id, rating, comment);
    // Reload reviews and product rating
    setReviews(dbMock.getReviews(product.id));
    const updatedProd = dbMock.getProductById(product.id);
    if (updatedProd) setProduct(updatedProd);

    setComment('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-24">
        <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto py-24 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Automation Blueprint Not Found</h2>
        <p className="text-xs text-brand-gray">The blueprint might have been removed or renamed. Head back to shop.</p>
        <button
          onClick={() => router.push('/marketplace')}
          className="bg-brand-primary text-white text-xs font-bold py-2.5 px-6 rounded-lg uppercase tracking-wider"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Info & Details */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase bg-brand-darkgray border border-white/5 px-2.5 py-1 rounded-md inline-block mb-3">
              {product.categoryName}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">{product.title}</h1>
            
            <div className="flex items-center gap-2 mt-4 text-sm">
              <span className="text-amber-400 font-semibold flex items-center gap-0.5">★ {product.rating}</span>
              <span className="text-brand-gray/50">|</span>
              <span className="text-brand-gray text-xs">{reviews.length} Customer Reviews</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Overview</h3>
            <p className="text-sm text-brand-gray leading-relaxed font-light">{product.description}</p>
          </div>

          {/* Key Checklist Features */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Blueprint Specifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.features.map((feat) => (
                <div key={feat} className="flex items-center gap-2.5 bg-brand-darkgray/20 border border-brand-darkgray/60 rounded-xl p-3.5 text-xs text-brand-gray">
                  <Check className="w-4 h-4 text-brand-accent shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* User Reviews Section */}
          <div className="border-t border-brand-darkgray/30 pt-8 space-y-6">
            <h3 className="text-lg font-bold text-white">User Reviews ({reviews.length})</h3>
            
            {/* Form */}
            <form onSubmit={handleReviewSubmit} className="bg-brand-bg/50 border border-brand-darkgray/80 rounded-2xl p-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-gray block">Write a review</span>
              
              <div className="flex items-center gap-3">
                <span className="text-xs text-brand-gray">Rating:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="cursor-pointer"
                    >
                      <Star className={`w-4 h-4 ${star <= rating ? 'text-amber-400 fill-current' : 'text-brand-gray/30'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience deploying this automation..."
                  required
                  className="w-full bg-brand-bg border border-brand-darkgray focus:border-brand-primary rounded-xl py-3 px-4 text-xs text-white placeholder-brand-gray/50 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex justify-between items-center">
                {reviewSubmitted ? (
                  <p className="text-xs text-brand-accent">Review submitted successfully! Thank you.</p>
                ) : (
                  <div />
                )}
                <button
                  type="submit"
                  className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold py-2.5 px-5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  Post Review <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* List */}
            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="bg-brand-darkgray/10 border border-brand-darkgray/40 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <img src={rev.userAvatar} alt="avatar" className="w-8 h-8 rounded-full border border-white/10" />
                      <div>
                        <span className="text-xs font-bold text-white block">{rev.userName}</span>
                        <span className="text-[10px] text-brand-gray/50">{rev.createdAt}</span>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-brand-gray leading-relaxed font-light">{rev.comment}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Right Column: Checkout Pricing & Video Demo */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Checkout pricing Card */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 space-y-6 sticky top-24">
            <div className="flex justify-between items-end pb-4 border-b border-brand-darkgray/40">
              <div>
                <span className="text-[10px] text-brand-gray uppercase tracking-widest block mb-0.5">Deployment License</span>
                <span className="text-2xl font-black text-white">₹{product.price.toLocaleString('en-IN')}</span>
              </div>
              <span className="text-[10px] text-brand-accent uppercase font-bold">One-Time payment</span>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => handleCheckout('stripe', product)}
                className="w-full bg-gradient-to-r from-[#635BFF] to-[#7a74ff] hover:from-[#5851f5] hover:to-[#706bff] text-white py-3 rounded-xl font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-purple-950/25 glow-btn"
              >
                <CreditCard className="w-4 h-4" /> Deploy with Stripe
              </button>
              
              <button
                onClick={() => handleCheckout('razorpay', product)}
                className="w-full bg-brand-darkgray hover:bg-slate-800 text-white border border-brand-darkgray hover:border-brand-gray/30 py-3 rounded-xl font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> Deploy with Razorpay
              </button>
            </div>

            <div className="bg-brand-bg/50 border border-brand-darkgray/60 rounded-xl p-4 text-[10px] text-brand-gray space-y-2 leading-relaxed">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-brand-accent" />
                <span>Unlimited updates and access to the GitHub Repo</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-brand-accent" />
                <span>Fully responsive Docker / Vercel templates inside</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-brand-accent" />
                <span>Basic support setup instructions files included</span>
              </div>
            </div>

            {/* Presentation Video Demo */}
            {product.demoUrl && (
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-gray flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5" /> Video Presentation Walkthrough
                </label>
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10 relative shadow-inner">
                  <video
                    src={product.demoUrl}
                    controls
                    className="w-full h-full object-cover"
                    poster={product.thumbnailUrl}
                  />
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}

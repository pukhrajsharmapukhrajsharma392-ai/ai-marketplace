'use client';

import { use, useState, useEffect } from 'react';
import { dbMock } from '@/lib/db-mock';
import { BlogPost } from '@/types';
import { Calendar, User, ArrowLeft, Bot, Sparkles, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export default function BlogDetail({ params }: Props) {
  const router = useRouter();
  const { slug } = use(params);
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const matched = dbMock.getBlogBySlug(slug);
    if (matched) {
      setPost(matched);
    }
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-24">
        <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-md mx-auto py-24 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Article Not Found</h2>
        <p className="text-xs text-brand-gray font-light">The article slug might have changed or been archived.</p>
        <button
          onClick={() => router.push('/blog')}
          className="bg-brand-primary text-white text-xs font-bold py-2.5 px-6 rounded-lg uppercase tracking-wider"
        >
          Return to Blog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 flex-grow space-y-8">
      
      {/* Return button */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs text-brand-gray hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Articles
      </Link>

      {/* Header Info */}
      <div className="space-y-4 pb-6 border-b border-brand-darkgray/30">
        <span className="text-[10px] font-bold tracking-widest text-brand-accent uppercase bg-brand-darkgray border border-white/5 px-2.5 py-1 rounded-md inline-block">
          {post.category}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">{post.title}</h1>
        
        <div className="flex items-center gap-4 text-xs text-brand-gray/60">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {new Date(post.publishedAt).toLocaleDateString()}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" /> Written by {post.author}
          </span>
        </div>
      </div>

      {/* Article Cover Image */}
      {post.imageUrl && (
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-brand-darkgray/20 border border-white/5 relative">
          <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/40 via-transparent to-transparent pointer-events-none" />
        </div>
      )}

      {/* Article Body */}
      <article className="prose prose-invert max-w-none text-brand-gray text-sm sm:text-base leading-relaxed font-light space-y-6 pt-4">
        <p className="font-medium text-white text-base leading-relaxed">
          {post.content.split('...')[0]}...
        </p>
        
        <p>
          Deploying AI systems requires careful architectural design. Standard LLMs fail when connected blindly to public endpoints without memory layers. By configuring a local agent workflow with structured vector databases (e.g. Supabase pgvector) and RLS access permissions, developers secure confidential user queries.
        </p>
        
        <h3 className="text-lg font-bold text-white pt-4">Securing Integrations with Next.js Server Actions</h3>
        <p>
          Next.js Server Actions allow components to fetch and mutate data directly in server blocks. This eliminates exposing client API keys (like Resend, Twilio, OpenAI keys) to browser devtools. By writing webhooks handlers on Next.js server endpoints, we process payment confirmations, database updates, and email notifications safely inside server nodes.
        </p>

        <blockquote className="border-l-4 border-brand-primary pl-4 py-2 italic text-brand-accent bg-brand-primary/5 rounded-r-lg">
          "Autonomous workflows are not just about writing scripts; they are about connecting APIs securely under Row Level Security and creating predictable fail-safes."
        </blockquote>

        <p>
          As we scale Yuva Tech AI, we will continue publishing detailed guides on open-source vector store integrations, multi-agent frameworks, and high-performance React UI canvases.
        </p>
      </article>

      {/* Newsletter subscribe inline */}
      <section className="bg-brand-darkgray/20 border border-brand-darkgray/60 rounded-2xl p-6 text-center space-y-4 mt-12">
        <h4 className="font-bold text-white text-sm">Enjoyed this article?</h4>
        <p className="text-xs text-brand-gray max-w-sm mx-auto">Get new automation tutorials and system design guides straight to your inbox.</p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider py-2 px-5 rounded-lg transition-colors cursor-pointer"
        >
          Subscribe to Insights
        </Link>
      </section>

    </div>
  );
}

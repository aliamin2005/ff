import React, { useState } from 'react';
import { BookOpen, Calendar, ArrowRight, X, User } from 'lucide-react';
import { blogPosts } from '../data/toursData';

export default function Blogs() {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <section className="py-20 bg-slate-50 relative border-t border-slate-200">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[#c69214] font-bold text-xs uppercase tracking-widest block mb-2">
            Egypt Travel Guide & Insights
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#091527] mb-4">
            Al Lol Travel Articles & Blogs
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Expert recommendations from our licensed Egyptologists to help you prepare for your voyage.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md hover-lift cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#091527] text-[#e5be53] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase border border-[#c69214]">
                    {post.category}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-slate-400 font-medium mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#c69214]" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#c69214]" />
                      {post.author}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-[#091527] mb-2 group-hover:text-[#c69214] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                    {post.snippet}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center text-xs font-bold text-[#c69214] group-hover:translate-x-1 transition-transform">
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Blog Article Reader Modal */}
      {selectedPost && (
        <div className="modal-overlay" onClick={() => setSelectedPost(null)}>
          <div className="modal-content max-w-3xl p-6 sm:p-10" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-800 p-2 rounded-full transition-colors cursor-pointer border-none"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="badge-gold text-xs inline-block mb-3">
              {selectedPost.category}
            </span>

            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#091527] mb-4">
              {selectedPost.title}
            </h2>

            <div className="flex items-center gap-4 text-xs text-slate-500 font-medium mb-6 pb-4 border-b border-slate-100">
              <span>Published: {selectedPost.date}</span>
              <span>•</span>
              <span>By: {selectedPost.author}</span>
            </div>

            <div className="rounded-xl overflow-hidden h-64 mb-6">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line font-light">
              {selectedPost.content}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedPost(null)}
                className="btn-dark text-xs"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

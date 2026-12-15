import { useState } from 'react';
import { ArrowLeft, MessageSquare, ThumbsUp, User, Search, Flame, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface ParentCommunityPageProps {
  onBack: () => void;
}

export function ParentCommunityPage({ onBack }: ParentCommunityPageProps) {
  const [filter, setFilter] = useState<'hot' | 'recent'>('hot');
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Sarah M.',
      role: 'Grade 10 Parent',
      title: 'How are you handling the new Science curriculum?',
      content: 'I noticed the new physics chapters are quite heavy. My son is struggling with Chapter 3. Any tips or recommended YouTube channels that break this down better?',
      upvotes: 24,
      comments: 12,
      time: '2h ago',
      tags: ['Academics', 'Science', 'Grade 10'],
      isUpvoted: false
    },
    {
      id: 2,
      author: 'Example parent',
      role: 'Grade 9 Parent',
      title: 'Limiting screen time during exam week',
      content: 'What strategies do you all use to enforce screen time limits without causing a massive argument? Kinzo app has been great, but looking for behavioral tips too.',
      upvotes: 45,
      comments: 31,
      time: '5h ago',
      tags: ['Parenting', 'Screen Time', 'Advice'],
      isUpvoted: true
    },
    {
      id: 3,
      author: 'Priya S.',
      role: 'Grade 10 Parent',
      title: 'Study groups for finals?',
      content: 'Would anyone be interested in setting up a weekend study group at the community library for our Grade 10 kids? They can help each other with Math.',
      upvotes: 18,
      comments: 8,
      time: '1d ago',
      tags: ['Study Group', 'Math', 'Community'],
      isUpvoted: false
    }
  ]);

  const handleUpvote = (id: number) => {
    setPosts(posts.map(p => {
      if (p.id === id) {
        return {
          ...p,
          upvotes: p.isUpvoted ? p.upvotes - 1 : p.upvotes + 1,
          isUpvoted: !p.isUpvoted
        };
      }
      return p;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center gap-4">
          <button onClick={onBack} className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-slate-800">Parent Community</h1>
            <p className="text-xs font-medium text-slate-500">Preview · Fictional discussions and local reactions</p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search topics, tags, or questions..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div className="flex gap-2 bg-white border border-slate-200 p-1 rounded-xl">
            <button 
              onClick={() => setFilter('hot')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-colors ${filter === 'hot' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Flame className="w-4 h-4" /> Hot
            </button>
            <button 
              onClick={() => setFilter('recent')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-colors ${filter === 'recent' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Clock className="w-4 h-4" /> Recent
            </button>
          </div>
        </div>

        {/* Create Post Button */}
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-colors mb-6 flex items-center justify-center gap-2">
          <MessageSquare className="w-5 h-5" />
          Start a new discussion
        </button>

        {/* Posts Feed */}
        <div className="space-y-4">
          {posts.map((post) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{post.author}</h4>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <span>{post.role}</span>
                    <span>•</span>
                    <span>{post.time}</span>
                  </div>
                </div>
              </div>
              
              <h3 className="font-bold text-slate-900 text-lg mb-2">{post.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">{post.content}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map(tag => (
                  <span key={tag} className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md text-xs font-bold">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-6 border-t border-slate-100 pt-4">
                <button 
                  onClick={() => handleUpvote(post.id)}
                  className={`flex items-center gap-2 font-bold text-sm transition-colors ${post.isUpvoted ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <ThumbsUp className={`w-5 h-5 ${post.isUpvoted ? 'fill-indigo-600' : ''}`} />
                  {post.upvotes}
                </button>
                <button className="flex items-center gap-2 font-bold text-sm text-slate-500 hover:text-slate-700 transition-colors">
                  <MessageSquare className="w-5 h-5" />
                  {post.comments} Comments
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

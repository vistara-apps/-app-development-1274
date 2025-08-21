import React, { useState } from 'react';
import { Share2, Loader2, CheckCircle } from 'lucide-react';

const CastSender = ({ content, variant = 'draft' }) => {
  const [isPosting, setIsPosting] = useState(false);
  const [posted, setPosted] = useState(false);

  const handlePost = async () => {
    setIsPosting(true);
    
    // Simulate API call to Farcaster
    try {
      // In a real implementation, this would call Neynar API
      await new Promise(resolve => setTimeout(resolve, 2000));
      setPosted(true);
      
      // Show success notification
      setTimeout(() => setPosted(false), 3000);
    } catch (error) {
      console.error('Failed to post to Farcaster:', error);
    } finally {
      setIsPosting(false);
    }
  };

  if (posted) {
    return (
      <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-500/20 text-green-400 flex items-center space-x-1">
        <CheckCircle size={12} />
        <span>Posted</span>
      </span>
    );
  }

  return (
    <button
      onClick={handlePost}
      disabled={isPosting}
      className="btn-secondary text-xs py-1 px-2 flex items-center space-x-1 disabled:opacity-50"
    >
      {isPosting ? (
        <Loader2 size={12} className="animate-spin" />
      ) : (
        <Share2 size={12} />
      )}
      <span>{isPosting ? 'Posting...' : 'Cast'}</span>
    </button>
  );
};

export default CastSender;
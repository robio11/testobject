import React, { useState } from 'react';

const CommentSection = ({ comments = [], onSubmit }) => {
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      onSubmit(newComment);
      setNewComment('');
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h3 className="font-bold text-lg">Comments ({comments.length})</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {comments.length > 0 ? (
          comments.map((comment, index) => (
            <div key={index} className="mb-4 p-3 bg-gray-900 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-blue-400">{comment.user}</span>
                <span className="text-xs text-gray-500">
                  {new Date(comment.timestamp || Date.now()).toLocaleDateString()}
                </span>
              </div>
              <p className="mt-2 text-gray-300">{comment.text}</p>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500 mt-8">
            No comments yet. Be the first to comment!
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-gray-700">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default CommentSection;
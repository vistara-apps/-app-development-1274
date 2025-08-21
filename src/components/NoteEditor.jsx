import React from 'react';
import { FileText, Sparkles } from 'lucide-react';

const NoteEditor = ({ value, onChange, onGenerate, variant = 'richText' }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FileText size={20} className="text-accent" />
          <h2 className="text-xl font-semibold text-text-primary">Your Notes</h2>
        </div>
        {value.trim() && (
          <button
            onClick={onGenerate}
            className="btn-accent flex items-center space-x-2"
          >
            <Sparkles size={16} />
            <span>Generate with AI</span>
          </button>
        )}
      </div>

      <div className="card">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Start writing your thoughts, ideas, or paste content you'd like to summarize..."
          className="textarea w-full h-64 text-base leading-relaxed"
        />
      </div>

      <div className="text-sm text-text-secondary">
        <p>💡 <strong>Tips:</strong></p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>Write your raw thoughts and ideas</li>
          <li>Paste articles or content you want to summarize</li>
          <li>Add links or references for context</li>
          <li>Use bullet points for key concepts</li>
        </ul>
      </div>
    </div>
  );
};

export default NoteEditor;
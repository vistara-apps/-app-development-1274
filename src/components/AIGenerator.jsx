import React, { useState } from 'react';
import { Sparkles, FileText, Hash, Loader2 } from 'lucide-react';
import { useAI } from '../hooks/useAI';

const AIGenerator = ({ inputContent, onContentGenerated, isConnected, variant = 'draft' }) => {
  const [generationType, setGenerationType] = useState('draft');
  const [isGenerating, setIsGenerating] = useState(false);
  const { generateContent } = useAI();

  const handleGenerate = async () => {
    if (!inputContent.trim()) return;
    
    setIsGenerating(true);
    try {
      const result = await generateContent(inputContent, generationType);
      onContentGenerated({
        type: generationType,
        originalContent: inputContent,
        generatedContent: result,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Sparkles size={20} className="text-accent" />
        <h2 className="text-xl font-semibold text-text-primary">AI Generator</h2>
      </div>

      {/* Generation Type Selection */}
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Choose Generation Type</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => setGenerationType('draft')}
            className={`p-4 rounded-lg border-2 transition-colors ${
              generationType === 'draft'
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-slate-600 hover:border-slate-500 text-text-secondary'
            }`}
          >
            <div className="flex items-center space-x-3">
              <FileText size={20} />
              <div className="text-left">
                <div className="font-medium">Blog Draft</div>
                <div className="text-sm opacity-75">Transform notes into a polished blog post</div>
              </div>
            </div>
          </button>

          <button
            onClick={() => setGenerationType('summary')}
            className={`p-4 rounded-lg border-2 transition-colors ${
              generationType === 'summary'
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-slate-600 hover:border-slate-500 text-text-secondary'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Hash size={20} />
              <div className="text-left">
                <div className="font-medium">Summary</div>
                <div className="text-sm opacity-75">Create a concise summary of your content</div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Input Content Preview */}
      {inputContent && (
        <div className="card">
          <h3 className="text-lg font-medium text-text-primary mb-3">Source Content</h3>
          <div className="bg-bg rounded-lg p-3 text-sm text-text-secondary max-h-32 overflow-y-auto">
            {inputContent.substring(0, 300)}
            {inputContent.length > 300 && '...'}
          </div>
        </div>
      )}

      {/* Generate Button */}
      <div className="flex justify-center">
        <button
          onClick={handleGenerate}
          disabled={!inputContent.trim() || isGenerating}
          className="btn-accent px-8 py-3 text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isGenerating ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles size={20} />
              <span>Generate {generationType === 'draft' ? 'Blog Draft' : 'Summary'}</span>
            </>
          )}
        </button>
      </div>

      {!isConnected && (
        <div className="card border-amber-500/50 bg-amber-500/10">
          <p className="text-amber-400 text-center">
            Connect your wallet to save and monetize your generated content
          </p>
        </div>
      )}
    </div>
  );
};

export default AIGenerator;
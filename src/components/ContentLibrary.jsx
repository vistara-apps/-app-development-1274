import React, { useState } from 'react';
import { Library, FileText, Hash, ExternalLink, DollarSign, Share2 } from 'lucide-react';
import PayButton from './PayButton';
import CastSender from './CastSender';

const ContentLibrary = ({ generatedContent, isConnected }) => {
  const [selectedContent, setSelectedContent] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);

  // Mock data for demonstration
  const mockContent = [
    {
      id: 1,
      type: 'draft',
      title: 'Getting Started with Web3 Development',
      generatedContent: 'Web3 development represents the next evolution of internet applications...',
      createdAt: '2024-01-15T10:30:00Z',
      monetized: false,
    },
    {
      id: 2,
      type: 'summary',
      title: 'AI and Blockchain Summary',
      generatedContent: 'Key insights from recent AI and blockchain developments include...',
      createdAt: '2024-01-14T15:45:00Z',
      monetized: true,
      price: '$2',
    },
  ];

  const contentList = generatedContent 
    ? [{ id: Date.now(), ...generatedContent }, ...mockContent]
    : mockContent;

  const getIcon = (type) => {
    return type === 'draft' ? FileText : Hash;
  };

  const getTypeLabel = (type) => {
    return type === 'draft' ? 'Blog Draft' : 'Summary';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Library size={20} className="text-accent" />
        <h2 className="text-xl font-semibold text-text-primary">Content Library</h2>
      </div>

      {/* Content Grid */}
      <div className="grid gap-4">
        {contentList.map((content) => {
          const Icon = getIcon(content.type);
          return (
            <div key={content.id} className="card hover:bg-slate-700/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <div className={`p-2 rounded-lg ${
                    content.type === 'draft' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                  }`}>
                    <Icon size={16} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-surface border border-slate-600">
                        {getTypeLabel(content.type)}
                      </span>
                      {content.monetized && (
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-accent/20 text-accent">
                          {content.price}
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-text-primary font-medium truncate">
                      {content.title || `${getTypeLabel(content.type)} - ${new Date(content.createdAt).toLocaleDateString()}`}
                    </h3>
                    
                    <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                      {content.generatedContent.substring(0, 120)}...
                    </p>
                    
                    <div className="text-xs text-text-secondary mt-2">
                      {new Date(content.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => setSelectedContent(content)}
                    className="btn-secondary text-xs py-1 px-2"
                  >
                    <ExternalLink size={12} />
                  </button>
                  
                  {isConnected && (
                    <>
                      <CastSender content={content} variant={content.type} />
                      <PayButton 
                        content={content} 
                        variant="usdc"
                        onPaywallToggle={() => setShowPaywall(!showPaywall)}
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Content Detail Modal */}
      {selectedContent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-text-primary">
                  {selectedContent.title || getTypeLabel(selectedContent.type)}
                </h3>
                <button
                  onClick={() => setSelectedContent(null)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>
              
              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-text-primary text-base leading-relaxed">
                  {selectedContent.generatedContent}
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-600">
                <div className="text-sm text-text-secondary">
                  Created {new Date(selectedContent.createdAt).toLocaleDateString()}
                </div>
                
                {isConnected && (
                  <div className="flex items-center space-x-2">
                    <CastSender content={selectedContent} variant={selectedContent.type} />
                    <PayButton 
                      content={selectedContent} 
                      variant="usdc"
                      onPaywallToggle={() => setShowPaywall(!showPaywall)}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {contentList.length === 0 && (
        <div className="card text-center py-12">
          <Library size={48} className="text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No content yet</h3>
          <p className="text-text-secondary">
            Generate your first blog draft or summary to see it here
          </p>
        </div>
      )}
    </div>
  );
};

export default ContentLibrary;
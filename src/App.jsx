import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import AppFrame from './components/AppFrame';
import NoteEditor from './components/NoteEditor';
import AIGenerator from './components/AIGenerator';
import ContentLibrary from './components/ContentLibrary';
import { PenTool, Sparkles, Library, Settings } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('notes');
  const [currentNote, setCurrentNote] = useState('');
  const [generatedContent, setGeneratedContent] = useState(null);
  const { isConnected } = useAccount();

  const tabs = [
    { id: 'notes', label: 'Notes', icon: PenTool },
    { id: 'generate', label: 'AI Generate', icon: Sparkles },
    { id: 'library', label: 'Library', icon: Library },
  ];

  const handleNoteChange = (content) => {
    setCurrentNote(content);
  };

  const handleContentGenerated = (content) => {
    setGeneratedContent(content);
    setActiveTab('library');
  };

  return (
    <div className="min-h-screen bg-bg">
      <AppFrame>
        {/* Header */}
        <div className="border-b border-slate-700 px-5 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-text-primary">AgentFlow</h1>
              <p className="text-sm text-text-secondary">AI-powered notes to blog</p>
            </div>
            <ConnectButton />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-slate-700 px-5">
          <div className="flex space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-surface text-text-primary border-b-2 border-primary'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-5">
          {activeTab === 'notes' && (
            <NoteEditor
              value={currentNote}
              onChange={handleNoteChange}
              onGenerate={() => setActiveTab('generate')}
            />
          )}
          
          {activeTab === 'generate' && (
            <AIGenerator
              inputContent={currentNote}
              onContentGenerated={handleContentGenerated}
              isConnected={isConnected}
            />
          )}
          
          {activeTab === 'library' && (
            <ContentLibrary
              generatedContent={generatedContent}
              isConnected={isConnected}
            />
          )}
        </div>
      </AppFrame>
    </div>
  );
}

export default App;
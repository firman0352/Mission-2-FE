import React from 'react';

const MyListTabs = ({ activeTab, onTabChange, tabCounts }) => {
  const tabs = [
    { id: 'Plan to Watch', label: 'Plan to Watch', count: tabCounts['Plan to Watch'] || 0 },
    { id: 'Watching', label: 'Watching', count: tabCounts['Watching'] || 0 },
    { id: 'Watched', label: 'Watched', count: tabCounts['Watched'] || 0 }
  ];

  return (
    <div className="flex gap-1 mb-6 md:mb-8 bg-gray-800/50 rounded-lg p-1 overflow-x-auto">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex-1 min-w-0 px-3 sm:px-4 py-2 sm:py-3 font-medium transition-all duration-200 rounded-md whitespace-nowrap ${
            activeTab === tab.id
              ? 'bg-white text-gray-900 shadow-lg'
              : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
          }`}
        >
          <span className="hidden sm:inline">{tab.label}</span>
          <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
          <span className="ml-1 sm:ml-2 text-xs bg-gray-600 text-gray-300 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
            {tab.count}
          </span>
        </button>
      ))}
    </div>
  );
};

export default MyListTabs;

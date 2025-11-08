import React, { useState } from 'react';
import { IconContent, IconDownload, IconCheck, IconX, IconClock } from '../constants';
import type { Push, PushAnalytics, ReviewItem } from '../types';
import PushList from './PushList';
import PushCreator from './PushCreator';
import PushAnalyticsView from './PushAnalytics';
import ReviewQueue from './ReviewQueue';

type ContentView = 'list' | 'create' | 'analytics' | 'review';

const ContentManagement: React.FC = () => {
    const [currentView, setCurrentView] = useState<ContentView>('list');
    const [selectedPushId, setSelectedPushId] = useState<number | null>(null);

    const views: { id: ContentView; label: string; icon: React.ElementType }[] = [
        { id: 'list', label: 'All Pushes', icon: IconContent },
        { id: 'create', label: 'Create Push', icon: IconCheck },
        { id: 'analytics', label: 'Analytics', icon: IconDownload },
        { id: 'review', label: 'Review Queue', icon: IconClock },
    ];

    return (
        <div className="space-y-6">
            {/* Tabs */}
            <div className="bg-surface rounded-lg shadow-md p-2">
                <div className="flex flex-wrap gap-2">
                    {views.map(view => {
                        const Icon = view.icon;
                        return (
                            <button
                                key={view.id}
                                onClick={() => {
                                    setCurrentView(view.id);
                                    setSelectedPushId(null);
                                }}
                                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                                    currentView === view.id
                                        ? 'bg-primary text-white'
                                        : 'text-text-secondary hover:bg-background hover:text-text-primary'
                                }`}
                            >
                                <Icon className="w-5 h-5 mr-2" />
                                {view.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Content Area */}
            <div>
                {currentView === 'list' && (
                    <PushList 
                        onSelectPush={setSelectedPushId}
                        selectedPushId={selectedPushId}
                        onViewAnalytics={(id) => {
                            setSelectedPushId(id);
                            setCurrentView('analytics');
                        }}
                    />
                )}
                {currentView === 'create' && (
                    <PushCreator 
                        onSave={() => setCurrentView('list')}
                        onCancel={() => setCurrentView('list')}
                    />
                )}
                {currentView === 'analytics' && (
                    <PushAnalyticsView 
                        pushId={selectedPushId}
                        onBack={() => {
                            setSelectedPushId(null);
                            setCurrentView('list');
                        }}
                    />
                )}
                {currentView === 'review' && <ReviewQueue />}
            </div>
        </div>
    );
};

export default ContentManagement;


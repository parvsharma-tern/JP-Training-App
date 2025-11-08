import React, { useState, useMemo } from 'react';
import { PUSHES } from '../constants';
import { CLASSES, STUDENTS } from '../constants';
import type { Push, PushState } from '../types';
import { IconChevronRight, IconClock, IconUsers, IconCheck, IconX } from '../constants';

interface PushListProps {
    onSelectPush: (pushId: number | null) => void;
    selectedPushId: number | null;
    onViewAnalytics: (pushId: number) => void;
}

const PushList: React.FC<PushListProps> = ({ onSelectPush, selectedPushId, onViewAnalytics }) => {
    const [filterState, setFilterState] = useState<PushState | 'all'>('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPushes = useMemo(() => {
        return PUSHES.filter(push => {
            const matchesState = filterState === 'all' || push.state === filterState;
            const matchesSearch = push.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                push.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesState && matchesSearch;
        });
    }, [filterState, searchTerm]);

    const getStateColor = (state: PushState) => {
        switch (state) {
            case 'draft': return 'bg-gray-200 text-gray-700';
            case 'scheduled': return 'bg-blue-100 text-blue-700';
            case 'live': return 'bg-green-100 text-green-700';
            case 'closed': return 'bg-gray-100 text-gray-600';
            case 'archived': return 'bg-gray-50 text-gray-500';
            default: return 'bg-gray-200 text-gray-700';
        }
    };

    const getTargetLabel = (push: Push) => {
        if (push.target.type === 'class' && push.target.classIds) {
            const classNames = push.target.classIds
                .map(id => CLASSES.find(c => c.id === id)?.name)
                .filter(Boolean)
                .join(', ');
            return `Class: ${classNames}`;
        }
        if (push.target.type === 'individual' && push.target.studentIds) {
            const studentNames = push.target.studentIds
                .map(id => STUDENTS.find(s => s.id === id)?.name)
                .filter(Boolean)
                .slice(0, 3)
                .join(', ');
            return `Students: ${studentNames}${push.target.studentIds.length > 3 ? '...' : ''}`;
        }
        return push.target.type;
    };

    return (
        <div className="space-y-4">
            {/* Filters */}
            <div className="bg-surface p-4 rounded-lg shadow-md">
                <div className="flex flex-col md:flex-row gap-4">
                    <input
                        type="text"
                        placeholder="Search pushes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <div className="flex gap-2 flex-wrap">
                        {(['all', 'draft', 'scheduled', 'live', 'closed'] as const).map(state => (
                            <button
                                key={state}
                                onClick={() => setFilterState(state)}
                                className={`px-4 py-2 rounded-lg transition-colors ${
                                    filterState === state
                                        ? 'bg-primary text-white'
                                        : 'bg-background text-text-secondary hover:bg-background/50'
                                }`}
                            >
                                {state.charAt(0).toUpperCase() + state.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Push List */}
            <div className="space-y-3">
                {filteredPushes.map(push => (
                    <div
                        key={push.id}
                        className={`bg-surface p-6 rounded-lg shadow-md border-2 transition-all ${
                            selectedPushId === push.id
                                ? 'border-primary'
                                : 'border-transparent hover:border-border'
                        }`}
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-xl font-bold text-text-primary">{push.title}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStateColor(push.state)}`}>
                                        {push.state}
                                    </span>
                                </div>
                                <p className="text-text-secondary mb-3">{push.description}</p>
                                
                                <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                                    <div className="flex items-center">
                                        <IconUsers className="w-4 h-4 mr-1" />
                                        {getTargetLabel(push)}
                                    </div>
                                    <div className="flex items-center">
                                        <IconClock className="w-4 h-4 mr-1" />
                                        {push.items.length} items • ~{push.items.reduce((sum, item) => sum + item.estimatedTime, 0)} min
                                    </div>
                                    {push.deadline && (
                                        <div className="flex items-center">
                                            <IconClock className="w-4 h-4 mr-1" />
                                            Due: {new Date(push.deadline).toLocaleDateString()}
                                        </div>
                                    )}
                                    {push.lessonTags.length > 0 && (
                                        <div className="flex items-center gap-1">
                                            Tags: {push.lessonTags.slice(0, 3).join(', ')}
                                            {push.lessonTags.length > 3 && '...'}
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            <div className="flex gap-2 ml-4">
                                <button
                                    onClick={() => onViewAnalytics(push.id)}
                                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                                >
                                    Analytics
                                </button>
                                <button
                                    onClick={() => onSelectPush(selectedPushId === push.id ? null : push.id)}
                                    className="px-4 py-2 bg-background text-text-primary rounded-lg hover:bg-background/50 transition-colors"
                                >
                                    {selectedPushId === push.id ? 'Hide' : 'Details'}
                                </button>
                            </div>
                        </div>

                        {selectedPushId === push.id && (
                            <div className="mt-4 pt-4 border-t border-border">
                                <h4 className="font-semibold mb-2 text-text-primary">Items ({push.items.length}):</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {push.items.map(item => (
                                        <div key={item.id} className="bg-background p-3 rounded-lg">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-medium text-text-primary">{item.title}</span>
                                                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                                                    {item.type}
                                                </span>
                                            </div>
                                            <p className="text-sm text-text-secondary">{item.content.substring(0, 100)}...</p>
                                            <div className="flex items-center gap-2 mt-2 text-xs text-text-secondary">
                                                <span>{item.estimatedTime} min</span>
                                                <span>•</span>
                                                <span>{item.difficulty}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {push.prerequisites && push.prerequisites.length > 0 && (
                                    <div className="mt-3 text-sm text-text-secondary">
                                        <strong>Prerequisites:</strong> {push.prerequisites.join(', ')}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {filteredPushes.length === 0 && (
                <div className="text-center py-10 text-text-secondary">
                    <p>No pushes found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default PushList;


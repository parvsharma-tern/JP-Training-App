import React, { useState } from 'react';
import { REVIEW_QUEUE } from '../constants';
import type { ReviewItem } from '../types';
import { IconCheck, IconX, IconClock } from '../constants';

const ReviewQueue: React.FC = () => {
    const [selectedItem, setSelectedItem] = useState<ReviewItem | null>(null);
    const [reviewedItems, setReviewedItems] = useState<Set<number>>(new Set());

    const pendingItems = REVIEW_QUEUE.filter(item => !reviewedItems.has(item.submissionId));

    const handleReview = (item: ReviewItem, scores: number[], feedback?: string) => {
        // In a real app, this would save the review
        console.log('Reviewing item:', item, { scores, feedback });
        setReviewedItems(new Set([...reviewedItems, item.submissionId]));
        setSelectedItem(null);
    };

    const getItemTypeLabel = (type: string) => {
        return type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ');
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-text-primary">Review Queue</h2>
                    <p className="text-text-secondary mt-1">
                        {pendingItems.length} item{pendingItems.length !== 1 ? 's' : ''} pending review
                    </p>
                </div>
            </div>

            {pendingItems.length === 0 ? (
                <div className="bg-surface p-10 rounded-lg shadow-md text-center">
                    <IconCheck className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <p className="text-text-secondary text-lg">All items have been reviewed!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Queue List */}
                    <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-text-primary">Pending Reviews</h3>
                        {pendingItems.map(item => (
                            <div
                                key={item.submissionId}
                                onClick={() => setSelectedItem(item)}
                                className={`bg-surface p-4 rounded-lg shadow-md cursor-pointer transition-all ${
                                    selectedItem?.submissionId === item.submissionId
                                        ? 'border-2 border-primary'
                                        : 'border-2 border-transparent hover:border-border'
                                }`}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="font-semibold text-text-primary">{item.studentName}</span>
                                            <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                                                {getItemTypeLabel(item.itemType)}
                                            </span>
                                        </div>
                                        <p className="text-sm text-text-secondary mb-1">{item.pushTitle}</p>
                                        <p className="text-xs text-text-secondary">
                                            Submitted: {new Date(item.submittedAt).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Review Panel */}
                    <div>
                        {selectedItem ? (
                            <ReviewPanel
                                item={selectedItem}
                                onReview={handleReview}
                                onCancel={() => setSelectedItem(null)}
                            />
                        ) : (
                            <div className="bg-surface p-10 rounded-lg shadow-md text-center">
                                <p className="text-text-secondary">Select an item to review</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

interface ReviewPanelProps {
    item: ReviewItem;
    onReview: (item: ReviewItem, scores: number[], feedback?: string) => void;
    onCancel: () => void;
}

const ReviewPanel: React.FC<ReviewPanelProps> = ({ item, onReview, onCancel }) => {
    const [scores, setScores] = useState<number[]>(
        item.rubric?.scores || item.rubric?.criteria.map(() => 0) || []
    );
    const [feedback, setFeedback] = useState(item.rubric?.feedback || '');

    const criteria = item.rubric?.criteria || ['Overall Quality'];

    const handleScoreChange = (index: number, value: number) => {
        const newScores = [...scores];
        newScores[index] = value;
        setScores(newScores);
    };

    const handleSubmit = () => {
        if (scores.every(s => s > 0)) {
            onReview(item, scores, feedback);
        }
    };

    const avgScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;

    return (
        <div className="bg-surface p-6 rounded-lg shadow-md sticky top-4">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Review Submission</h3>
            
            <div className="space-y-4 mb-6">
                <div>
                    <p className="text-sm text-text-secondary mb-1">Student</p>
                    <p className="font-medium text-text-primary">{item.studentName}</p>
                </div>
                <div>
                    <p className="text-sm text-text-secondary mb-1">Push</p>
                    <p className="font-medium text-text-primary">{item.pushTitle}</p>
                </div>
                <div>
                    <p className="text-sm text-text-secondary mb-1">Item Type</p>
                    <p className="font-medium text-text-primary">{item.itemType}</p>
                </div>
            </div>

            {/* Submission Content */}
            <div className="mb-6">
                <p className="text-sm font-semibold text-text-primary mb-2">Submission</p>
                <div className="bg-background p-4 rounded-lg border border-border">
                    {item.itemType === 'speaking' ? (
                        <div className="text-center">
                            <IconClock className="w-12 h-12 text-primary mx-auto mb-2" />
                            <p className="text-text-secondary">Audio recording</p>
                            <button className="mt-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
                                Play Audio
                            </button>
                        </div>
                    ) : (
                        <p className="text-text-primary whitespace-pre-wrap">{JSON.stringify(item.submission, null, 2)}</p>
                    )}
                </div>
            </div>

            {/* Rubric Scoring */}
            <div className="mb-6">
                <p className="text-sm font-semibold text-text-primary mb-3">Rubric Scoring</p>
                <div className="space-y-4">
                    {criteria.map((criterion, index) => (
                        <div key={index}>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-text-primary">{criterion}</span>
                                <span className="font-semibold text-primary">{scores[index] || 0}/10</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="10"
                                value={scores[index] || 0}
                                onChange={(e) => handleScoreChange(index, parseInt(e.target.value))}
                                className="w-full"
                            />
                            <div className="flex justify-between text-xs text-text-secondary mt-1">
                                <span>0</span>
                                <span>5</span>
                                <span>10</span>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-text-primary">Average Score</span>
                        <span className="text-2xl font-bold text-primary">{avgScore.toFixed(1)}/10</span>
                    </div>
                </div>
            </div>

            {/* Feedback */}
            <div className="mb-6">
                <label className="block text-sm font-semibold text-text-primary mb-2">Feedback (Optional)</label>
                <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Provide feedback for the student..."
                />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
                <button
                    onClick={onCancel}
                    className="flex-1 px-4 py-2 bg-background text-text-primary rounded-lg hover:bg-background/50"
                >
                    Skip
                </button>
                <button
                    onClick={handleSubmit}
                    disabled={scores.some(s => s === 0)}
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Submit Review
                </button>
            </div>
        </div>
    );
};

export default ReviewQueue;


import React, { useState } from 'react';
import { CLASSES, STUDENTS } from '../constants';
import type { Push, PushItem, PushItemType, PushTarget, TargetType } from '../types';
import { IconCheck, IconX, IconClock } from '../constants';

interface PushCreatorProps {
    onSave: () => void;
    onCancel: () => void;
}

const PushCreator: React.FC<PushCreatorProps> = ({ onSave, onCancel }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [targetType, setTargetType] = useState<TargetType>('class');
    const [selectedClassIds, setSelectedClassIds] = useState<number[]>([]);
    const [selectedStudentIds, setSelectedStudentIds] = useState<number[]>([]);
    const [scheduledAt, setScheduledAt] = useState('');
    const [deadline, setDeadline] = useState('');
    const [expiresAt, setExpiresAt] = useState('');
    const [prerequisites, setPrerequisites] = useState<string[]>(['']);
    const [lessonTags, setLessonTags] = useState<string[]>(['']);
    const [skillTags, setSkillTags] = useState<string[]>(['']);
    const [showModelAnswers, setShowModelAnswers] = useState(true);
    const [allowRetries, setAllowRetries] = useState(true);
    const [maxAttempts, setMaxAttempts] = useState(3);
    const [items, setItems] = useState<PushItem[]>([]);
    const [currentItemType, setCurrentItemType] = useState<PushItemType>('flashcard');
    const [showItemForm, setShowItemForm] = useState(false);

    const itemTypeOptions: { value: PushItemType; label: string }[] = [
        { value: 'flashcard', label: 'Flashcard' },
        { value: 'quiz', label: 'Quiz' },
        { value: 'homework', label: 'Homework Pack' },
        { value: 'listening', label: 'Listening Snippet' },
        { value: 'speaking', label: 'Speaking Drill' },
        { value: 'reading', label: 'Reading Block' },
        { value: 'kanji', label: 'Kanji Capsule' },
        { value: 'caregiving', label: 'Caregiving Scenario' },
        { value: 'announcement', label: 'Announcement' },
    ];

    const handleAddItem = (item: PushItem) => {
        setItems([...items, item]);
        setShowItemForm(false);
    };

    const handleRemoveItem = (itemId: string) => {
        setItems(items.filter(item => item.id !== itemId));
    };

    const handleSave = () => {
        // In a real app, this would save to backend
        console.log('Saving push:', {
            title,
            description,
            target: {
                type: targetType,
                classIds: targetType === 'class' ? selectedClassIds : undefined,
                studentIds: targetType === 'individual' ? selectedStudentIds : undefined,
            },
            items,
            scheduledAt,
            deadline,
            expiresAt,
            prerequisites: prerequisites.filter(p => p.trim()),
            lessonTags: lessonTags.filter(t => t.trim()),
            skillTags: skillTags.filter(t => t.trim()),
            showModelAnswers,
            allowRetries,
            maxAttempts,
        });
        onSave();
    };

    return (
        <div className="bg-surface p-6 rounded-lg shadow-md space-y-6">
            <h2 className="text-2xl font-bold text-text-primary">Create New Content Push</h2>

            {/* Basic Info */}
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-text-primary mb-2">Title *</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="e.g., Lesson 5 Vocabulary Review"
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-text-primary mb-2">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Brief description of this push..."
                    />
                </div>
            </div>

            {/* Targeting */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary">Targeting</h3>
                <div>
                    <label className="block text-sm font-semibold text-text-primary mb-2">Target Type</label>
                    <select
                        value={targetType}
                        onChange={(e) => setTargetType(e.target.value as TargetType)}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        <option value="class">Class</option>
                        <option value="cohort">Cohort</option>
                        <option value="group">Group</option>
                        <option value="individual">Individual Students</option>
                    </select>
                </div>
                {targetType === 'class' && (
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Select Classes</label>
                        <div className="space-y-2">
                            {CLASSES.map(cls => (
                                <label key={cls.id} className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedClassIds.includes(cls.id)}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setSelectedClassIds([...selectedClassIds, cls.id]);
                                            } else {
                                                setSelectedClassIds(selectedClassIds.filter(id => id !== cls.id));
                                            }
                                        }}
                                        className="mr-2"
                                    />
                                    {cls.name}
                                </label>
                            ))}
                        </div>
                    </div>
                )}
                {targetType === 'individual' && (
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Select Students</label>
                        <div className="max-h-48 overflow-y-auto border border-border rounded-lg p-2 space-y-2">
                            {STUDENTS.map(student => (
                                <label key={student.id} className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedStudentIds.includes(student.id)}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setSelectedStudentIds([...selectedStudentIds, student.id]);
                                            } else {
                                                setSelectedStudentIds(selectedStudentIds.filter(id => id !== student.id));
                                            }
                                        }}
                                        className="mr-2"
                                    />
                                    {student.name}
                                </label>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Scheduling */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary">Scheduling</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Schedule Send</label>
                        <input
                            type="datetime-local"
                            value={scheduledAt}
                            onChange={(e) => setScheduledAt(e.target.value)}
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Deadline</label>
                        <input
                            type="datetime-local"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Expires At</label>
                        <input
                            type="datetime-local"
                            value={expiresAt}
                            onChange={(e) => setExpiresAt(e.target.value)}
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </div>
            </div>

            {/* Items */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-text-primary">Content Items ({items.length})</h3>
                    <button
                        onClick={() => setShowItemForm(true)}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
                    >
                        + Add Item
                    </button>
                </div>
                {items.length > 0 && (
                    <div className="space-y-2">
                        {items.map(item => (
                            <div key={item.id} className="flex items-center justify-between bg-background p-3 rounded-lg">
                                <div>
                                    <span className="font-medium text-text-primary">{item.title}</span>
                                    <span className="ml-2 text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                                        {item.type}
                                    </span>
                                    <span className="ml-2 text-sm text-text-secondary">{item.estimatedTime} min</span>
                                </div>
                                <button
                                    onClick={() => handleRemoveItem(item.id)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    <IconX className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Tags & Settings */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-text-primary">Tags & Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Lesson Tags</label>
                        {lessonTags.map((tag, idx) => (
                            <input
                                key={idx}
                                type="text"
                                value={tag}
                                onChange={(e) => {
                                    const newTags = [...lessonTags];
                                    newTags[idx] = e.target.value;
                                    setLessonTags(newTags);
                                }}
                                onBlur={() => {
                                    if (lessonTags[lessonTags.length - 1].trim()) {
                                        setLessonTags([...lessonTags, '']);
                                    }
                                }}
                                className="w-full mb-2 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="e.g., Lesson 5, JLPT N5"
                            />
                        ))}
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Skill Tags</label>
                        {skillTags.map((tag, idx) => (
                            <input
                                key={idx}
                                type="text"
                                value={tag}
                                onChange={(e) => {
                                    const newTags = [...skillTags];
                                    newTags[idx] = e.target.value;
                                    setSkillTags(newTags);
                                }}
                                onBlur={() => {
                                    if (skillTags[skillTags.length - 1].trim()) {
                                        setSkillTags([...skillTags, '']);
                                    }
                                }}
                                className="w-full mb-2 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="e.g., vocabulary, listening"
                            />
                        ))}
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            checked={showModelAnswers}
                            onChange={(e) => setShowModelAnswers(e.target.checked)}
                            className="mr-2"
                        />
                        Show model answers after completion
                    </label>
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            checked={allowRetries}
                            onChange={(e) => setAllowRetries(e.target.checked)}
                            className="mr-2"
                        />
                        Allow retries
                    </label>
                    {allowRetries && (
                        <div className="ml-6">
                            <label className="block text-sm font-semibold text-text-primary mb-2">Max Attempts</label>
                            <input
                                type="number"
                                value={maxAttempts}
                                onChange={(e) => setMaxAttempts(parseInt(e.target.value) || 1)}
                                min={1}
                                className="w-24 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Prerequisites */}
            <div>
                <label className="block text-sm font-semibold text-text-primary mb-2">Prerequisites</label>
                {prerequisites.map((prereq, idx) => (
                    <input
                        key={idx}
                        type="text"
                        value={prereq}
                        onChange={(e) => {
                            const newPrereqs = [...prerequisites];
                            newPrereqs[idx] = e.target.value;
                            setPrerequisites(newPrereqs);
                        }}
                        onBlur={() => {
                            if (prerequisites[prerequisites.length - 1].trim()) {
                                setPrerequisites([...prerequisites, '']);
                            }
                        }}
                        className="w-full mb-2 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="e.g., Complete Lesson 5"
                    />
                ))}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 pt-4 border-t border-border">
                <button
                    onClick={onCancel}
                    className="px-6 py-2 bg-background text-text-primary rounded-lg hover:bg-background/50 transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={handleSave}
                    disabled={!title || items.length === 0}
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Save as Draft
                </button>
                <button
                    onClick={handleSave}
                    disabled={!title || items.length === 0}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Publish
                </button>
            </div>

            {/* Item Form Modal */}
            {showItemForm && (
                <ItemFormModal
                    itemType={currentItemType}
                    onSave={handleAddItem}
                    onCancel={() => setShowItemForm(false)}
                    onItemTypeChange={setCurrentItemType}
                    itemTypeOptions={itemTypeOptions}
                />
            )}
        </div>
    );
};

interface ItemFormModalProps {
    itemType: PushItemType;
    onSave: (item: PushItem) => void;
    onCancel: () => void;
    onItemTypeChange: (type: PushItemType) => void;
    itemTypeOptions: { value: PushItemType; label: string }[];
}

const ItemFormModal: React.FC<ItemFormModalProps> = ({ itemType, onSave, onCancel, onItemTypeChange, itemTypeOptions }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [estimatedTime, setEstimatedTime] = useState(5);
    const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
    const [tags, setTags] = useState<string[]>(['']);

    const handleSave = () => {
        const item: PushItem = {
            id: `item-${Date.now()}`,
            type: itemType,
            title,
            content,
            estimatedTime,
            difficulty,
            tags: tags.filter(t => t.trim()),
        };
        onSave(item);
        // Reset form
        setTitle('');
        setContent('');
        setEstimatedTime(5);
        setDifficulty('beginner');
        setTags(['']);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-surface p-6 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <h3 className="text-xl font-bold text-text-primary mb-4">Add Content Item</h3>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Item Type</label>
                        <select
                            value={itemType}
                            onChange={(e) => onItemTypeChange(e.target.value as PushItemType)}
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                            {itemTypeOptions.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Title *</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Content *</label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={4}
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-text-primary mb-2">Estimated Time (min)</label>
                            <input
                                type="number"
                                value={estimatedTime}
                                onChange={(e) => setEstimatedTime(parseInt(e.target.value) || 5)}
                                min={1}
                                max={60}
                                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-primary mb-2">Difficulty</label>
                            <select
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value as any)}
                                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">Intermediate</option>
                                <option value="advanced">Advanced</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">Tags</label>
                        {tags.map((tag, idx) => (
                            <input
                                key={idx}
                                type="text"
                                value={tag}
                                onChange={(e) => {
                                    const newTags = [...tags];
                                    newTags[idx] = e.target.value;
                                    setTags(newTags);
                                }}
                                onBlur={() => {
                                    if (tags[tags.length - 1].trim()) {
                                        setTags([...tags, '']);
                                    }
                                }}
                                className="w-full mb-2 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="e.g., JLPT N5, vocabulary"
                            />
                        ))}
                    </div>
                </div>

                <div className="flex justify-end gap-4 mt-6 pt-4 border-t border-border">
                    <button
                        onClick={onCancel}
                        className="px-6 py-2 bg-background text-text-primary rounded-lg hover:bg-background/50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={!title || !content}
                        className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50"
                    >
                        Add Item
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PushCreator;


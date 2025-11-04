import React, { useState, useEffect } from 'react';
import { getAiRecommendations } from '../services/geminiService';
import type { Student, PerformanceData, AiAnalysis, Recommendation, AssignmentPayload } from '../types';
import AssignContentModal from './AssignContentModal';
import { IconCheck } from '../constants';

// A simple loading skeleton component
const RecommendationSkeleton: React.FC = () => (
    <div className="space-y-3 animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
                <div key={i} className="p-4 border border-border rounded-lg">
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-full mb-3"></div>
                    <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                </div>
            ))}
        </div>
    </div>
);


interface AiRecommendationsProps {
  student: Student;
  performanceData: PerformanceData[];
}

const AiRecommendations: React.FC<AiRecommendationsProps> = ({ student, performanceData }) => {
  const [analysis, setAnalysis] = useState<AiAnalysis | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRec, setSelectedRec] = useState<Recommendation | null>(null);
  const [assignedSuggestions, setAssignedSuggestions] = useState<string[]>([]);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      setError(null);
      setAssignedSuggestions([]);
      try {
        const result = await getAiRecommendations(student, performanceData);
        setAnalysis(result);
      } catch (err) {
        setError("Failed to fetch AI recommendations.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (student && performanceData.length > 0) {
      fetchRecommendations();
    } else {
        setLoading(false);
        setAnalysis(null);
    }
  }, [student, performanceData]);
  
  const handleOpenAssignModal = (rec: Recommendation) => {
    setSelectedRec(rec);
    setIsModalOpen(true);
  };
  
  const handleAssignContent = (payload: AssignmentPayload) => {
    if(selectedRec) {
        console.log("Assigning content:", {
            studentId: student.id,
            ...selectedRec,
            ...payload
        });
        setAssignedSuggestions(prev => [...prev, selectedRec.suggestion]);
    }
    setIsModalOpen(false);
    setSelectedRec(null);
  }

  const renderContent = () => {
    if (loading) {
      return <RecommendationSkeleton />;
    }

    if (error || !analysis || analysis.recommendations.length === 0) {
      const errorMessage = error || "No recommendations available at this time.";
      return (
        <div className="text-center py-8 text-text-secondary">
          <p>{analysis?.summary || errorMessage}</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <p className="text-sm text-text-secondary italic">"{analysis.summary}"</p>
        {analysis.recommendations.map((rec, index) => (
          <div key={index} className="bg-background/50 border border-border p-4 rounded-lg">
            <p className="font-bold text-text-primary text-sm">{rec.weakness}</p>
            <p className="mt-2 text-sm text-text-primary">
              <span className="font-semibold text-primary">Suggestion:</span> {rec.suggestion}
            </p>
            <p className="mt-2 text-xs text-text-secondary">
              <span className="font-semibold">Why it helps:</span> {rec.rationale}
            </p>
            <div className="mt-4 pt-4 border-t border-border/50">
                {assignedSuggestions.includes(rec.suggestion) ? (
                     <div className="flex items-center text-sm font-semibold text-green-600">
                        <IconCheck className="w-5 h-5 mr-2" />
                        Content Assigned!
                    </div>
                ) : (
                    <button 
                        onClick={() => handleOpenAssignModal(rec)}
                        className="w-full text-center bg-primary text-white text-sm font-semibold py-2 px-4 rounded-lg hover:bg-secondary transition-colors"
                    >
                        Assign Content
                    </button>
                )}
            </div>
          </div>
        ))}
      </div>
    );
  };
  
  return (
    <>
        <div className="bg-surface p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-text-primary flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-2 text-primary">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.311a12.061 12.061 0 01-4.5 0m3.75 2.311a12.061 12.061 0 01-4.5 0M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            AI-Powered Recommendations
        </h3>
        {renderContent()}
        </div>
         {isModalOpen && selectedRec && (
            <AssignContentModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAssign={handleAssignContent}
                student={student}
                recommendation={selectedRec}
            />
        )}
    </>
  );
};

export default AiRecommendations;

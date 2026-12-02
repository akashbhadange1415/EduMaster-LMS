import { useContext } from 'react';
import { LearningContext } from '../context/learningContextInstance';

/**
 * Hook for accessing EduMaster enrollments, course progress, and wishlist actions.
 */
export function useLearning() {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error('useLearning must be used within a LearningProvider');
  }
  return context;
}

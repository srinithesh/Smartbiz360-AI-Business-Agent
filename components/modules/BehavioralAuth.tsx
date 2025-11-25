import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { BehavioralQuestion } from '../../types';
import * as api from '../../api';
import backendClient from '../../api/backendClient';

const BehavioralAuth: React.FC = () => {
  const [step, setStep] = useState<'initial' | 'setup' | 'verify' | 'success'>('initial');
  const [personalTopic, setPersonalTopic] = useState('');
  const [questions, setQuestions] = useState<BehavioralQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [verificationError, setVerificationError] = useState(false);
  const [existingQuestions, setExistingQuestions] = useState<any[]>([]);

  useEffect(() => {
    fetchExistingQuestions();
  }, []);

  const fetchExistingQuestions = async () => {
    try {
      const res = await backendClient.get('/security/questions');
      setExistingQuestions(res.data);
    } catch (error) {
      console.error('Failed to fetch security questions', error);
    }
  };

  const handleStartSetup = async () => {
    if (!personalTopic || personalTopic.length < 5) {
      alert("Please enter a topic with at least 5 characters.");
      return;
    }
    setIsLoading(true);
    try {
      const generatedQuestions = await api.generateBehavioralQuestions(personalTopic);
      setQuestions(generatedQuestions);
      setAnswers({});
      if (generatedQuestions.length > 0) {
        setStep('setup');
      } else {
        alert("Could not generate questions. Please try again.");
      }
    } catch (error) {
      console.error("Failed to generate questions", error);
      alert("Failed to generate questions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (qIndex: number, aIndex: number) => {
    setAnswers(prev => ({ ...prev, [qIndex]: aIndex }));
  };

  const saveAnswers = async () => {
    try {
      // Save each question and answer to backend
      for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        const answer = q.options[answers[i]];
        await backendClient.post('/security/questions', {
          question: q.question,
          answer: answer
        });
      }
      alert("Your behavioral authentication has been set up successfully!");
      setStep('initial');
      fetchExistingQuestions();
    } catch (error) {
      console.error('Failed to save answers', error);
      alert('Failed to save answers');
    }
  };

  const startVerification = () => {
    if (existingQuestions.length === 0) {
      alert("Please set up your behavioral authentication first.");
      return;
    }
    // For verification, we would typically fetch random questions from backend
    // Here we just simulate by asking user to enter answer for a stored question
    const randomQ = existingQuestions[0]; // Pick first for now
    const answer = prompt(`Verify identity: ${randomQ.question}`);
    if (answer) {
      verifyAnswer(randomQ.id, answer);
    }
  };

  const verifyAnswer = async (questionId: string, answer: string) => {
    try {
      const res = await backendClient.post('/security/verify', { questionId, answer });
      if (res.data.success) {
        setStep('success');
      } else {
        alert('Verification failed');
      }
    } catch (error) {
      console.error('Verification error', error);
      alert('Verification error');
    }
  };

  const renderContent = () => {
    switch (step) {
      case 'initial':
        return (
          <div className="space-y-6">
            <p className="text-on-surface-variant">Set up or test your Behavioral Authentication.</p>
            <Input
              label="Enter a personal topic for questions (min 5 chars)"
              value={personalTopic}
              onChange={e => setPersonalTopic(e.target.value)}
            />
            <div className="flex gap-4 pt-2">
              <Button onClick={handleStartSetup} isLoading={isLoading} disabled={!personalTopic || personalTopic.length < 5}>
                {existingQuestions.length > 0 ? "Reset Setup" : "Start Setup"}
              </Button>
              {existingQuestions.length > 0 && <Button onClick={startVerification} variant="outlined">Verify Identity</Button>}
            </div>
            {existingQuestions.length > 0 && (
              <div className="mt-4">
                <h3 className="font-semibold">Setup Complete</h3>
                <p className="text-sm text-gray-500">{existingQuestions.length} questions stored.</p>
              </div>
            )}
          </div>
        );
      case 'setup':
        return (
          <div className="space-y-6">
            {questions.map((q, qIndex) => (
              <div key={qIndex}>
                <p className="font-semibold text-on-surface">{q.question}</p>
                <div className="mt-2 space-y-2">
                  {q.options.map((opt, aIndex) => (
                    <label key={aIndex} className={`flex items-center p-3 rounded-lg border-2 cursor-pointer ${answers[qIndex] === aIndex ? 'bg-primary-container border-primary' : 'border-outline'}`}>
                      <input type="radio" name={`q-${qIndex}`} className="h-4 w-4 text-primary border-gray-300 focus:ring-primary" onChange={() => handleAnswerSelect(qIndex, aIndex)} />
                      <span className="ml-3 text-sm text-on-surface">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <Button onClick={saveAnswers} disabled={Object.keys(answers).length !== questions.length}>
              Save Answers
            </Button>
          </div>
        );
      case 'success':
        return (
          <div className="text-center space-y-4">
            <p className="text-2xl font-bold text-green-500">Verification Successful!</p>
            <p className="text-on-surface-variant">Access granted.</p>
            <Button onClick={() => setStep('initial')}>Done</Button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-on-surface">Behavioral Password Authentication</h1>
      <Card header={<h2 className="text-xl font-semibold">{step.charAt(0).toUpperCase() + step.slice(1)} Stage</h2>}>
        {renderContent()}
      </Card>
    </div>
  );
};

export default BehavioralAuth;
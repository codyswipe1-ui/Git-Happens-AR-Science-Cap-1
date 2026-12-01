import { useEffect, useState } from 'react';
import { Button, Platform, ScrollView, Text, View } from 'react-native';

const API_URL = (
  process.env.EXPO_PUBLIC_API_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, '');

type Lesson = {
  id: number;
  title: string;
  subject: string;
  quiz_id: string;
};

type Quiz = {
  id: string;
  title: string;
  questions: {
    id: number;
    question: string;
    choices: Record<string, string>;
  }[];
};

type QuizResult = {
  score: number;
  total: number;
  percentage: number;
  results: {
    question_id: number;
    selected_answer: string;
    correct_answer: string;
    is_correct: boolean;
    explanation: string;
  }[];
};

export default function QuizScreen() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadLessons() {
      try {
        const response = await fetch(`${API_URL}/lessons/`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Lessons request failed (HTTP ${response.status}).`);
        }

        const data: Lesson[] = await response.json();
        setLessons(data);
      } catch (cause) {
        if (controller.signal.aborted) return;

        setError(
          cause instanceof Error ? cause.message : 'Could not load lessons.'
        );
      }
    }

    void loadLessons();

    return () => controller.abort();
  }, []);

  if (selectedLesson) {
    return (
      <View style={{ flex: 1 }}>
        <View
          style={{
            paddingHorizontal: 24,
            paddingTop: Platform.OS === 'web' ? 88 : 24,
          }}>
          <Button
            title="Back to lessons"
            onPress={() => setSelectedLesson(null)}
          />
        </View>

        <LessonQuiz
          key={selectedLesson.id}
          quizId={selectedLesson.quiz_id}
        />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 24,
        paddingTop: Platform.OS === 'web' ? 88 : 24,
        gap: 16,
      }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        Choose a lesson quiz
      </Text>

      {error ? (
        <Text>{error}</Text>
      ) : lessons.length === 0 ? (
        <Text>Loading lessons…</Text>
      ) : (
        lessons.map((lesson) => (
          <Button
            key={lesson.id}
            title={`${lesson.title} — Take quiz`}
            onPress={() => setSelectedLesson(lesson)}
          />
        ))
      )}
    </ScrollView>
  );
}

function LessonQuiz({ quizId }: { quizId: string }) {
  const QUIZ_URL = `${API_URL}/quizzes/${encodeURIComponent(quizId)}`;
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loadError, setLoadError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadQuiz() {
      try {
        const response = await fetch(QUIZ_URL);

        if (!response.ok) {
          throw new Error(`Quiz request failed (HTTP ${response.status}).`);
        }

        const data: Quiz = await response.json();
        setQuiz(data);
      } catch (error) {
        setLoadError(error instanceof Error ? error.message : 'Could not load quiz.');
      }
    }

    void loadQuiz();
   }, [QUIZ_URL]);

  const allAnswered = quiz?.questions.every(({ id }) => Boolean(answers[id])) ?? false;

  async function submitQuiz() {
    if (!allAnswered || submitting || result) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch(`${QUIZ_URL}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (HTTP ${response.status}).`);
      }

      const data: QuizResult = await response.json();
      setResult(data);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Could not submit quiz.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 24,
        paddingTop: Platform.OS === 'web' ? 88 : 24,
        gap: 16,
        backgroundColor: 'white',
      }}>
      {loadError ? <Text>{loadError}</Text> : null}
      {!quiz && !loadError ? <Text>Loading quiz…</Text> : null}

      {quiz && (
        <>
          <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{quiz.title}</Text>

          {result && (
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
              Score: {result.score}/{result.total} ({result.percentage}%)
            </Text>
          )}

          {quiz.questions.map((question, index) => {
            const feedback = result?.results.find(
              (item) => item.question_id === question.id
            );

            return (
              <View key={question.id} style={{ gap: 6 }}>
                <Text style={{ fontWeight: 'bold' }}>
                  {index + 1}. {question.question}
                </Text>

                {Object.entries(question.choices).map(([letter, label]) => (
                  <Button
                    key={letter}
                    title={`${answers[question.id] === letter ? 'Selected: ' : ''}${letter}. ${label}`}
                    disabled={submitting || result !== null}
                    onPress={() =>
                      setAnswers((previous) => ({
                        ...previous,
                        [question.id]: letter,
                      }))
                    }
                  />
                ))}

                {feedback && (
                  <Text>
                    {feedback.is_correct ? 'Correct.' : 'Incorrect.'}{' '}
                    Correct answer: {feedback.correct_answer}.{' '}
                    {question.choices[feedback.correct_answer]}
                    {'\n'}
                    {feedback.explanation}
                  </Text>
                )}
              </View>
            );
          })}

          {submitError ? <Text>{submitError}</Text> : null}

          {!result && (
            <Button
              title={submitting ? 'Submitting…' : 'Submit quiz'}
              disabled={!allAnswered || submitting}
              onPress={() => void submitQuiz()}
            />
          )}
        </>
      )}
    </ScrollView>
  );
}
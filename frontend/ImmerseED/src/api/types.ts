// Shared data shapes for the app.
// Keep these matched to what the back end returns.

// A cell students can explore (from the team's CellModel class diagram)
export type CellModel = {
  id: number;
  name: string;
  modelType: 'animal' | 'plant' | 'bacterial' | 'fungal' | 'protist' | 'archaeal' | 'specialized';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  partsCount: number;
  sceneId?: string;  // ReactVision Studio scene (phone AR)
  modelUrl?: 'animal' | 'plant' | 'human' | 'bacterial' | 'fungal' | 'protist' | 'archaeal'; // Local GLB key in public/models
  quizId?: string;   // matches a quiz on the back end, e.g. 'animal-cell'
  locked?: boolean;
};

// One part of a cell model that students can tap and read about.
export type CellPart = {
  name: string;     // e.g. 'Nucleus'
  summary: string;  // one or two short sentences
  meshes: string[]; // how the piece names start inside the model's .glb file
};

// One step of a lesson: one cell part, explained.
// A lesson is a short story: an intro, each part up close, then a wrap-up.
//   intro – what this cell is, plus a list of the parts we're about to explore (built from the part steps)
//   part  – one part up close (the default)
//   recap – how all the parts work together
export type LessonStep = {
  kind?: 'intro' | 'part' | 'recap';
  part: string;       // name shown on the model, e.g. 'Nucleus' (empty on intro and recap)
  title: string;      // the heading: the real part name, e.g. 'Mitochondria'
  nickname?: string;  // a friendly comparison shown under the title, e.g. 'Like a power plant'
  body: string;       // the explanation. Separate short paragraphs with a blank line.
  lookFor?: string;   // where to find it on the model
  funFact?: string;   // one surprising, true fact
  meshes: string[];   // the pieces of the 3D model this step is about (they pulse on screen)
};

// A section of the course, e.g. Section 1 · Types of Cells. Teachers open sections.
export type Section = {
  id: number;
  title: string;
  description: string;
};

// A lesson and the student's progress in it. One lesson per cell in the section.
export type Lesson = {
  id: number;
  title: string;
  modelId: number; // the CellModel this lesson explores
  partsDone: number;
  partsTotal: number;
  status: 'done' | 'current' | 'todo'; // nothing is locked inside an open section
  steps?: LessonStep[]; // the lesson content (only some lessons have it so far)
};

// ---- Quizzes: shapes returned by backend/routes/quizzes.py ----

export type QuizQuestion = {
  id: number;
  question: string;
  choices: Record<string, string>; // { A: 'Nucleus', B: '...' }
};

export type Quiz = {
  id: string;
  title: string;
  questions: QuizQuestion[]; // answers are NOT included (graded on the server)
};

// What the student picked: question id -> choice letter, e.g. { 1: 'B', 2: 'C' }
export type QuizAnswers = Record<number, string>;

export type QuizResult = {
  question_id: number;
  selected_answer: string | null;
  correct_answer: string;
  is_correct: boolean;
  explanation: string;
};

export type QuizSubmission = {
  quiz_id: string;
  score: number;
  total: number;
  percentage: number;
  results: QuizResult[];
};

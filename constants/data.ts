import { Question } from '@/.expo/types/screen';

export const mockQuestions: Question[] = [
  {
    id: '1',
    text: 'What field connects both Biology and Computer Science?',
    options: [
      { id: 'A', text: 'Innovation' },
      { id: 'B', text: 'Chemistry' },
      { id: 'C', text: 'Art' },
      { id: 'D', text: 'History' },
    ],
    correctId: 'A',
  },
  {
    id: '2',
    text: 'Which of these is part of what’s inside the Gressio Science video?',
    options: [
      { id: 'A', text: 'Student success stories' },
      { id: 'B', text: 'Quick tour of top science departments' },
      { id: 'C', text: 'Campus events and sports' },
      { id: 'D', text: 'Job interview tips' },
    ],
    correctId: 'B',
  },
  {
    id: '3',
    text: 'Which skill is MOST important for planning a science project?',
    options: [
      { id: 'A', text: 'Curiosity' },
      { id: 'B', text: 'Ignoring data' },
      { id: 'C', text: 'Copying others’ work' },
      { id: 'D', text: 'Guessing without testing' },
    ],
    correctId: 'A',
  },
];


export const courses = [
  {
    id: '1',
    title: 'Data Management',
    image: require('@/assets/images/courseone.jpg'),
    label: 'See Course',
  },
  {
    id: '2',
    title: 'Data Management',
    image: require('@/assets/images/coursetwo.jpg'),
    label: 'See Course',
  },
  {
    id: '3',
    title: 'Data Management',
    image: require('@/assets/images/coursethree.jpg'),
    label: 'See Course',
  },
  {
    id: '4',
    title: 'Data Management',
    image: require('@/assets/images/coursefour.jpg'),
    label: 'See Course',
  },
];

export const steps = [
  { label: 'INTRO', time: '00:00–01:35' },
  { label: 'Step 1', time: '01:36–04:10' },
  { label: 'Step 2', time: '04:11–07:20' },
  { label: 'Step 3', time: '07:21–10:00' },
  { label: 'Step 4', time: '10:01–12:30' },
];
// Sample data until the back end has a /models endpoint.
// Section 1 · Types of Cells: the same 6 cells as the lessons.
// A model without modelUrl isn't built yet and shows as "Coming soon".
import { CellModel } from '@/api/types';

export const CELL_MODELS: CellModel[] = [
  {
    id: 1,
    name: 'Animal Cell',
    modelUrl: 'animal',
    modelType: 'animal',
    level: 'Beginner',
    description: 'The building block of animals, including you.',
    partsCount: 12,
    sceneId: '877e0989-706e-49be-99c7-e17073f20c18',
    quizId: 'animal-cell',
  },
  {
    id: 2,
    name: 'Plant Cell',
    modelUrl: 'plant',
    modelType: 'plant',
    level: 'Beginner',
    description: 'Has a cell wall, chloroplasts and a big central vacuole.',
    partsCount: 10,
  },
  {
    id: 3,
    name: 'Bacterial Cell',
    modelUrl: 'bacterial',
    modelType: 'bacterial',
    level: 'Beginner',
    description: 'A tiny cell with no nucleus that can swim with its tail.',
    partsCount: 11,
  },
  {
    id: 4,
    name: 'Fungal Cell',
    modelUrl: 'fungal',
    modelType: 'fungal',
    level: 'Beginner',
    description: 'A yeast cell growing a new baby cell called a bud.',
    partsCount: 14,
  },
  {
    id: 5,
    name: 'Protist Cell',
    modelType: 'protist',
    level: 'Beginner',
    description: 'A paramecium, a one-celled pond swimmer covered in tiny hairs.',
    modelUrl: 'protist',
    partsCount: 15,
  },
  {
    id: 6,
    name: 'Archaeal Cell',
    modelType: 'archaeal',
    level: 'Beginner',
    description: 'Tiny cells that look like bacteria but can live in boiling hot springs.',
    modelUrl: 'archaeal',
    partsCount: 9,
  },
];

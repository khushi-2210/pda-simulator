import { PDAConfig, Transition } from './types';

let idCounter = 0;
const tid = (): string => `t${++idCounter}`;

export interface PDAPreset {
  name: string;
  description: string;
  config: PDAConfig;
  sampleInput: string;
}

export const PDA_PRESETS: PDAPreset[] = [
  {
    name: 'aⁿbⁿ',
    description: 'Matches equal numbers of a\'s followed by b\'s',
    sampleInput: 'aabb',
    config: {
      states: ['q0', 'q1', 'q2'],
      inputAlphabet: ['a', 'b'],
      stackAlphabet: ['Z', 'A'],
      startState: 'q0',
      acceptStates: ['q2'],
      transitions: [
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'Z', nextState: 'q0', stackOperation: 'push', pushSymbol: 'A' },
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'A', nextState: 'q0', stackOperation: 'push', pushSymbol: 'A' },
        { id: tid(), currentState: 'q0', inputSymbol: 'b', stackTop: 'A', nextState: 'q1', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q1', inputSymbol: 'b', stackTop: 'A', nextState: 'q1', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q1', inputSymbol: '', stackTop: 'Z', nextState: 'q2', stackOperation: 'none', pushSymbol: '' },
      ],
    },
  },
  {
    name: 'aⁿb⁽ⁿ⁺¹⁾',
    description: 'One more b than a\'s (e.g., abb, aabbb)',
    sampleInput: 'aabbb',
    config: {
      states: ['q0', 'q1', 'q2'],
      inputAlphabet: ['a', 'b'],
      stackAlphabet: ['Z', 'A'],
      startState: 'q0',
      acceptStates: ['q2'],
      transitions: [
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'Z', nextState: 'q0', stackOperation: 'push', pushSymbol: 'A' },
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'A', nextState: 'q0', stackOperation: 'push', pushSymbol: 'A' },
        { id: tid(), currentState: 'q0', inputSymbol: 'b', stackTop: 'A', nextState: 'q1', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q1', inputSymbol: 'b', stackTop: 'A', nextState: 'q1', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q1', inputSymbol: 'b', stackTop: 'Z', nextState: 'q2', stackOperation: 'none', pushSymbol: '' },
      ],
    },
  },
  {
    name: 'Equal a\'s and b\'s',
    description: 'Any ordering with equal counts (e.g., abab, baab)',
    sampleInput: 'abab',
    config: {
      states: ['q0', 'q1'],
      inputAlphabet: ['a', 'b'],
      stackAlphabet: ['Z', 'A', 'B'],
      startState: 'q0',
      acceptStates: ['q1'],
      transitions: [
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'Z', nextState: 'q0', stackOperation: 'push', pushSymbol: 'A' },
        { id: tid(), currentState: 'q0', inputSymbol: 'b', stackTop: 'Z', nextState: 'q0', stackOperation: 'push', pushSymbol: 'B' },
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'A', nextState: 'q0', stackOperation: 'push', pushSymbol: 'A' },
        { id: tid(), currentState: 'q0', inputSymbol: 'b', stackTop: 'B', nextState: 'q0', stackOperation: 'push', pushSymbol: 'B' },
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'B', nextState: 'q0', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q0', inputSymbol: 'b', stackTop: 'A', nextState: 'q0', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q0', inputSymbol: '', stackTop: 'Z', nextState: 'q1', stackOperation: 'none', pushSymbol: '' },
      ],
    },
  },
  {
    name: 'Even Palindrome (wwᴿ)',
    description: 'Even-length palindromes (e.g., abba, 1001)',
    sampleInput: 'abba',
    config: {
      states: ['q0', 'q1', 'q2'],
      inputAlphabet: ['a', 'b'],
      stackAlphabet: ['Z', 'A', 'B'],
      startState: 'q0',
      acceptStates: ['q2'],
      transitions: [
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'Z', nextState: 'q0', stackOperation: 'push', pushSymbol: 'A' },
        { id: tid(), currentState: 'q0', inputSymbol: 'b', stackTop: 'Z', nextState: 'q0', stackOperation: 'push', pushSymbol: 'B' },
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'A', nextState: 'q0', stackOperation: 'push', pushSymbol: 'A' },
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'B', nextState: 'q0', stackOperation: 'push', pushSymbol: 'A' },
        { id: tid(), currentState: 'q0', inputSymbol: 'b', stackTop: 'A', nextState: 'q0', stackOperation: 'push', pushSymbol: 'B' },
        { id: tid(), currentState: 'q0', inputSymbol: 'b', stackTop: 'B', nextState: 'q0', stackOperation: 'push', pushSymbol: 'B' },
        { id: tid(), currentState: 'q0', inputSymbol: '', stackTop: 'A', nextState: 'q1', stackOperation: 'none', pushSymbol: '' },
        { id: tid(), currentState: 'q0', inputSymbol: '', stackTop: 'B', nextState: 'q1', stackOperation: 'none', pushSymbol: '' },
        { id: tid(), currentState: 'q1', inputSymbol: 'a', stackTop: 'A', nextState: 'q1', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q1', inputSymbol: 'b', stackTop: 'B', nextState: 'q1', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q1', inputSymbol: '', stackTop: 'Z', nextState: 'q2', stackOperation: 'none', pushSymbol: '' },
      ],
    },
  },
  {
    name: 'aⁿb²ⁿ',
    description: 'Double b\'s per a (e.g., abb, aabbbb)',
    sampleInput: 'aabbbb',
    config: {
      states: ['q0', 'q1', 'q2'],
      inputAlphabet: ['a', 'b'],
      stackAlphabet: ['Z', 'A'],
      startState: 'q0',
      acceptStates: ['q2'],
      transitions: [
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'Z', nextState: 'q0', stackOperation: 'push', pushSymbol: 'AA' },
        { id: tid(), currentState: 'q0', inputSymbol: 'a', stackTop: 'A', nextState: 'q0', stackOperation: 'push', pushSymbol: 'AA' },
        { id: tid(), currentState: 'q0', inputSymbol: 'b', stackTop: 'A', nextState: 'q1', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q1', inputSymbol: 'b', stackTop: 'A', nextState: 'q1', stackOperation: 'pop', pushSymbol: '' },
        { id: tid(), currentState: 'q1', inputSymbol: '', stackTop: 'Z', nextState: 'q2', stackOperation: 'none', pushSymbol: '' },
      ],
    },
  },
];

export interface Transition {
  id: string;
  currentState: string;
  inputSymbol: string; // '' for epsilon
  stackTop: string;
  nextState: string;
  stackOperation: 'push' | 'pop' | 'replace' | 'none';
  pushSymbol: string;
}

export interface PDAConfig {
  states: string[];
  inputAlphabet: string[];
  stackAlphabet: string[];
  startState: string;
  acceptStates: string[];
  transitions: Transition[];
}

export interface SimulationStep {
  stepNumber: number;
  currentState: string;
  remainingInput: string;
  processedInput: string;
  stack: string[];
  transition: Transition | null;
  explanation: string;
  stackAction: string;
}

export interface SimulationState {
  isRunning: boolean;
  isComplete: boolean;
  isAccepted: boolean | null;
  currentStep: number;
  steps: SimulationStep[];
  currentState: string;
  remainingInput: string;
  processedInput: string;
  stack: string[];
  activeTransition: Transition | null;
  explanation: string;
  stackAction: string;
}

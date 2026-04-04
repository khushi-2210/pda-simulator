import { PDAConfig, SimulationState, SimulationStep, Transition } from './types';

function getExplanation(t: Transition): string {
  const input = t.inputSymbol || 'ε';
  if (t.stackOperation === 'push') {
    return `Reading '${input}' → pushing ${t.pushSymbol} onto stack`;
  }
  if (t.stackOperation === 'pop') {
    return `Reading '${input}' → popping ${t.stackTop} from stack`;
  }
  if (t.stackOperation === 'replace') {
    return `Reading '${input}' → replacing ${t.stackTop} with ${t.pushSymbol}`;
  }
  return `Reading '${input}' → no stack change (transition to ${t.nextState})`;
}

function getStackAction(t: Transition): string {
  if (t.stackOperation === 'push') return `Push ${t.pushSymbol} onto stack`;
  if (t.stackOperation === 'pop') return `Pop ${t.stackTop} from stack`;
  if (t.stackOperation === 'replace') return `Replace ${t.stackTop} with ${t.pushSymbol}`;
  return 'No stack change';
}

export function createInitialState(config: PDAConfig, inputString: string): SimulationState {
  const initialStep: SimulationStep = {
    stepNumber: 0,
    currentState: config.startState,
    remainingInput: inputString,
    processedInput: '',
    stack: ['Z'],
    transition: null,
    explanation: 'Initial configuration: PDA starts at ' + config.startState + ' with Z on stack',
    stackAction: '',
  };

  return {
    isRunning: true,
    isComplete: false,
    isAccepted: null,
    currentStep: 0,
    steps: [initialStep],
    currentState: config.startState,
    remainingInput: inputString,
    processedInput: '',
    stack: ['Z'],
    activeTransition: null,
    explanation: initialStep.explanation,
    stackAction: '',
  };
}

function findTransition(config: PDAConfig, state: string, input: string, stackTop: string): Transition | null {
  // Try matching with actual input first, then epsilon
  const match = config.transitions.find(
    (t) => t.currentState === state && t.inputSymbol === input && t.stackTop === stackTop
  );
  if (match) return match;

  if (input !== '') {
    return null;
  }
  return null;
}

function findAnyTransition(config: PDAConfig, state: string, remainingInput: string, stackTop: string): { transition: Transition; consumeInput: boolean } | null {
  const inputChar = remainingInput.length > 0 ? remainingInput[0] : '';

  // Try input transition first
  if (inputChar) {
    const t = findTransition(config, state, inputChar, stackTop);
    if (t) return { transition: t, consumeInput: true };
  }

  // Try epsilon transition
  const epsilonT = config.transitions.find(
    (t) => t.currentState === state && t.inputSymbol === '' && t.stackTop === stackTop
  );
  if (epsilonT) return { transition: epsilonT, consumeInput: false };

  return null;
}

export function stepSimulation(config: PDAConfig, state: SimulationState): SimulationState {
  if (state.isComplete) return state;

  const stackTop = state.stack[state.stack.length - 1] || '';
  const result = findAnyTransition(config, state.currentState, state.remainingInput, stackTop);

  if (!result) {
    // No transition found — reject
    return {
      ...state,
      isComplete: true,
      isAccepted: false,
      activeTransition: null,
      explanation: 'No valid transition found — string rejected',
      stackAction: '',
    };
  }

  const { transition, consumeInput } = result;
  const newStack = [...state.stack];

  // Apply stack operation
  if (transition.stackOperation === 'pop') {
    newStack.pop();
  } else if (transition.stackOperation === 'push') {
    // pushSymbol can be multi-char (e.g. 'AA' for aⁿb²ⁿ)
    for (const ch of transition.pushSymbol) {
      newStack.push(ch);
    }
  } else if (transition.stackOperation === 'replace') {
    newStack.pop();
    for (const ch of transition.pushSymbol) {
      newStack.push(ch);
    }
  }
  // 'none' — do nothing

  const newProcessed = consumeInput
    ? state.processedInput + state.remainingInput[0]
    : state.processedInput;
  const newRemaining = consumeInput
    ? state.remainingInput.slice(1)
    : state.remainingInput;

  const stepNumber = state.currentStep + 1;
  const explanation = getExplanation(transition);
  const stackAction = getStackAction(transition);

  const step: SimulationStep = {
    stepNumber,
    currentState: transition.nextState,
    remainingInput: newRemaining,
    processedInput: newProcessed,
    stack: [...newStack],
    transition,
    explanation,
    stackAction,
  };

  const newState: SimulationState = {
    ...state,
    currentStep: stepNumber,
    steps: [...state.steps, step],
    currentState: transition.nextState,
    remainingInput: newRemaining,
    processedInput: newProcessed,
    stack: newStack,
    activeTransition: transition,
    explanation,
    stackAction,
  };

  // Check if done
  if (newRemaining === '') {
    // Check if we can still do epsilon transitions
    const nextStackTop = newStack[newStack.length - 1] || '';
    const nextResult = findAnyTransition(config, transition.nextState, '', nextStackTop);

    if (!nextResult && config.acceptStates.includes(transition.nextState)) {
      return { ...newState, isComplete: true, isAccepted: true };
    }
    if (!nextResult && !config.acceptStates.includes(transition.nextState)) {
      return { ...newState, isComplete: true, isAccepted: false };
    }
  }

  return newState;
}

export function validateConfig(config: PDAConfig, inputString: string): string[] {
  const errors: string[] = [];
  if (config.states.length === 0) errors.push('At least one state is required');
  if (!config.startState) errors.push('Start state is required');
  if (config.acceptStates.length === 0) errors.push('At least one accept state is required');
  if (!config.states.includes(config.startState)) errors.push('Start state must be in the states list');
  for (const s of config.acceptStates) {
    if (!config.states.includes(s)) errors.push(`Accept state "${s}" is not in the states list`);
  }
  for (const ch of inputString) {
    if (!config.inputAlphabet.includes(ch)) errors.push(`Input symbol "${ch}" is not in the input alphabet`);
  }
  if (config.transitions.length === 0) errors.push('At least one transition is required');
  return errors;
}

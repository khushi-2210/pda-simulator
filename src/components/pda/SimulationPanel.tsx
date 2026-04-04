import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SimulationState } from '@/lib/pda/types';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Props {
  state: SimulationState | null;
}

function formatTransition(t: { currentState: string; inputSymbol: string; stackTop: string; nextState: string; stackOperation: string; pushSymbol: string }) {
  const input = t.inputSymbol || 'ε';
  let op = t.stackOperation;
  if (t.stackOperation === 'push') op = `push ${t.pushSymbol}`;
  if (t.stackOperation === 'pop') op = `pop`;
  if (t.stackOperation === 'replace') op = `replace → ${t.pushSymbol}`;
  return `(${t.currentState}, ${input}, ${t.stackTop}) → (${t.nextState}, ${op})`;
}

export function SimulationPanel({ state }: Props) {
  if (!state) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-sm text-muted-foreground">
          Configure a PDA and run the simulation to see results here.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Status bar */}
      <Card>
        <CardContent className="pt-4 pb-4 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">State:</span>
              <Badge className="font-mono bg-primary text-primary-foreground">{state.currentState}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Step:</span>
              <Badge variant="secondary">{state.currentStep}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Stack Depth:</span>
              <Badge variant="outline" className="font-mono">{state.stack.length}</Badge>
            </div>
            {state.isComplete && (
              <Badge className={state.isAccepted ? 'bg-accent text-accent-foreground' : 'bg-destructive text-destructive-foreground'}>
                {state.isAccepted ? '✓ ACCEPTED' : '✗ REJECTED'}
              </Badge>
            )}
          </div>

          {/* Input visualization */}
          <div>
            <span className="text-xs text-muted-foreground">Input:</span>
            <div className="font-mono text-sm mt-1 flex items-center">
              <span className="text-muted-foreground line-through">{state.processedInput}</span>
              <span className="font-semibold text-primary">{state.remainingInput}</span>
              {state.remainingInput === '' && state.processedInput !== '' && (
                <span className="text-xs text-muted-foreground ml-2">(fully consumed)</span>
              )}
            </div>
          </div>

          {/* Active transition */}
          {state.activeTransition && (
            <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20">
              <span className="text-xs text-muted-foreground">Active Transition:</span>
              <p className="font-mono text-xs font-semibold text-primary">{formatTransition(state.activeTransition)}</p>
            </div>
          )}

          {/* Explanation */}
          <div className="p-2.5 rounded-lg bg-muted">
            <span className="text-xs text-muted-foreground">Execution Details:</span>
            <p className="text-sm font-light mt-0.5">{state.explanation}</p>
          </div>
        </CardContent>
      </Card>

      {/* Transition log */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Simulation Log</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="max-h-[200px]">
            <div className="space-y-1">
              {state.steps.map((step, i) => (
                <div
                  key={i}
                  className={`text-xs p-1.5 rounded font-mono ${
                    i === state.steps.length - 1
                      ? 'bg-primary/10 border border-primary/20 font-medium'
                      : 'text-muted-foreground'
                  }`}
                >
                  <span className="text-muted-foreground mr-1">#{step.stepNumber}</span>
                  {step.transition
                    ? formatTransition(step.transition)
                    : 'Initial state'}
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Final result */}
      {state.isComplete && (
        <Card className={state.isAccepted ? 'border-accent' : 'border-destructive'}>
          <CardContent className="pt-4 pb-4 text-center space-y-2">
            <p className={`text-lg font-bold ${state.isAccepted ? 'text-accent' : 'text-destructive'}`}>
              {state.isAccepted ? '✓ String ACCEPTED' : '✗ String REJECTED'}
            </p>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>Final State: <span className="font-mono font-medium text-foreground">{state.currentState}</span></p>
              <p>Final Stack: <span className="font-mono font-medium text-foreground">[{state.stack.join(', ')}]</span></p>
              <p className="font-light">{state.isAccepted ? 'All symbols matched successfully' : 'No valid transition or not in accept state'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

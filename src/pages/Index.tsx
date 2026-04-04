import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { PDAConfigPanel } from '@/components/pda/PDAConfigPanel';
import { StackVisualization } from '@/components/pda/StackVisualization';
import { SimulationPanel } from '@/components/pda/SimulationPanel';
import { PDAConfig, SimulationState } from '@/lib/pda/types';
import { PDA_PRESETS } from '@/lib/pda/presets';
import { createInitialState, stepSimulation, validateConfig } from '@/lib/pda/engine';
import { Play, StepForward, RotateCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const emptyConfig: PDAConfig = {
  states: [],
  inputAlphabet: [],
  stackAlphabet: [],
  startState: '',
  acceptStates: [],
  transitions: [],
};

const Index = () => {
  const [config, setConfig] = useState<PDAConfig>(emptyConfig);
  const [inputString, setInputString] = useState('');
  const [simState, setSimState] = useState<SimulationState | null>(null);
  const { toast } = useToast();

  const isRunning = simState?.isRunning && !simState?.isComplete;

  const handleLoadPreset = useCallback((index: number) => {
    const preset = PDA_PRESETS[index];
    setConfig({ ...preset.config });
    setInputString(preset.sampleInput);
    setSimState(null);
    toast({ title: `Loaded "${preset.name}"`, description: preset.description });
  }, [toast]);

  const handleStart = useCallback(() => {
    const errors = validateConfig(config, inputString);
    if (errors.length > 0) {
      toast({ title: 'Configuration Error', description: errors[0], variant: 'destructive' });
      return;
    }
    setSimState(createInitialState(config, inputString));
  }, [config, inputString, toast]);

  const handleStep = useCallback(() => {
    if (!simState || simState.isComplete) return;
    setSimState(stepSimulation(config, simState));
  }, [config, simState]);

  const handleReset = useCallback(() => {
    setSimState(null);
  }, []);

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Interactive PDA Simulator
          </h1>
          <p className="text-sm text-muted-foreground font-light max-w-xl mx-auto">
            A visual simulator to understand pushdown automata using step-by-step stack execution
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3">
          <Button onClick={handleStart} disabled={isRunning} className="gap-1.5">
            <Play className="h-4 w-4" /> Run Simulation
          </Button>
          <Button onClick={handleStep} disabled={!isRunning} variant="secondary" className="gap-1.5">
            <StepForward className="h-4 w-4" /> Step
          </Button>
          <Button onClick={handleReset} variant="outline" className="gap-1.5">
            <RotateCcw className="h-4 w-4" /> Clear
          </Button>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left: config */}
          <div className="lg:col-span-4">
            <PDAConfigPanel
              config={config}
              onConfigChange={setConfig}
              inputString={inputString}
              onInputStringChange={setInputString}
              onLoadPreset={handleLoadPreset}
              disabled={!!isRunning}
            />
          </div>

          {/* Center: simulation */}
          <div className="lg:col-span-5">
            <SimulationPanel state={simState} />
          </div>

          {/* Right: stack */}
          <div className="lg:col-span-3">
            <StackVisualization
              stack={simState?.stack ?? []}
              stackAction={simState?.stackAction ?? ''}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-2 pb-4">
          <p className="text-xs text-muted-foreground font-light">
            TAFL Project — PDA Simulator · Developed by <span className="font-medium text-foreground/70">Khushi Roy(2024UCS1597)</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;

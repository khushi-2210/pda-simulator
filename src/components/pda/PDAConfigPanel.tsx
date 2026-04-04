import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PDAConfig, Transition } from '@/lib/pda/types';
import { PDA_PRESETS } from '@/lib/pda/presets';
import { Plus, Trash2, FlaskConical, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Props {
  config: PDAConfig;
  onConfigChange: (config: PDAConfig) => void;
  inputString: string;
  onInputStringChange: (s: string) => void;
  onLoadPreset: (presetIndex: number) => void;
  disabled: boolean;
}

let nextId = 100;

export function PDAConfigPanel({ config, onConfigChange, inputString, onInputStringChange, onLoadPreset, disabled }: Props) {
  const updateField = (field: string, value: string) => {
    const arr = value.split(',').map(s => s.trim()).filter(Boolean);
    onConfigChange({ ...config, [field]: arr });
  };

  const addTransition = () => {
    const t: Transition = {
      id: `t${++nextId}`,
      currentState: config.states[0] || '',
      inputSymbol: '',
      stackTop: config.stackAlphabet[0] || '',
      nextState: config.states[0] || '',
      stackOperation: 'push',
      pushSymbol: '',
    };
    onConfigChange({ ...config, transitions: [...config.transitions, t] });
  };

  const removeTransition = (id: string) => {
    onConfigChange({ ...config, transitions: config.transitions.filter(t => t.id !== id) });
  };

  const updateTransition = (id: string, field: keyof Transition, value: string) => {
    onConfigChange({
      ...config,
      transitions: config.transitions.map(t =>
        t.id === id ? { ...t, [field]: value } : t
      ),
    });
  };

  return (
    <div className="space-y-4">
      {/* Preset selector as dropdown */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <FlaskConical className="h-4 w-4 text-primary" />
            Test Examples
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between" disabled={disabled}>
                Select an example PDA
                <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)]">
              {PDA_PRESETS.map((p, i) => (
                <DropdownMenuItem key={i} onClick={() => onLoadPreset(i)}>
                  <div className="flex flex-col">
                    <span className="font-medium text-sm">{p.name}</span>
                    <span className="text-xs text-muted-foreground">{p.description}</span>
                  </div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </CardContent>
      </Card>

      {/* Config fields */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Automaton Setup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label className="text-xs">States (comma-separated)</Label>
            <Input value={config.states.join(',')} onChange={e => updateField('states', e.target.value)} disabled={disabled} placeholder="q0,q1,q2" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs">Input Alphabet</Label>
              <Input value={config.inputAlphabet.join(',')} onChange={e => updateField('inputAlphabet', e.target.value)} disabled={disabled} placeholder="a,b" />
            </div>
            <div>
              <Label className="text-xs">Stack Alphabet</Label>
              <Input value={config.stackAlphabet.join(',')} onChange={e => updateField('stackAlphabet', e.target.value)} disabled={disabled} placeholder="Z,A" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs">Start State</Label>
              <Select value={config.startState} onValueChange={v => onConfigChange({ ...config, startState: v })} disabled={disabled}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {config.states.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Accept States</Label>
              <Input value={config.acceptStates.join(',')} onChange={e => updateField('acceptStates', e.target.value)} disabled={disabled} placeholder="q2" />
            </div>
          </div>
          <div>
            <Label className="text-xs">Input String</Label>
            <Input value={inputString} onChange={e => onInputStringChange(e.target.value)} disabled={disabled} placeholder="aabb" className="font-mono" />
          </div>
        </CardContent>
      </Card>

      {/* Transition table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm">Transitions</CardTitle>
            <Button size="sm" variant="outline" onClick={addTransition} disabled={disabled}>
              <Plus className="h-3 w-3 mr-1" /> Add
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 max-h-[300px] overflow-y-auto">
          {config.transitions.map((t) => (
            <div key={t.id} className="flex items-center gap-1 text-xs p-2 rounded-md border bg-muted/30">
              <span className="text-muted-foreground">(</span>
              <Select value={t.currentState} onValueChange={v => updateTransition(t.id, 'currentState', v)} disabled={disabled}>
                <SelectTrigger className="h-7 w-16 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>{config.states.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
              <span className="text-muted-foreground">,</span>
              <Input className="h-7 w-10 text-xs text-center font-mono" value={t.inputSymbol} onChange={e => updateTransition(t.id, 'inputSymbol', e.target.value)} disabled={disabled} placeholder="ε" />
              <span className="text-muted-foreground">,</span>
              <Select value={t.stackTop} onValueChange={v => updateTransition(t.id, 'stackTop', v)} disabled={disabled}>
                <SelectTrigger className="h-7 w-14 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>{config.stackAlphabet.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
              <span className="text-muted-foreground">→ (</span>
              <Select value={t.nextState} onValueChange={v => updateTransition(t.id, 'nextState', v)} disabled={disabled}>
                <SelectTrigger className="h-7 w-16 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>{config.states.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
              <span className="text-muted-foreground">,</span>
              <Select value={t.stackOperation} onValueChange={v => updateTransition(t.id, 'stackOperation', v as Transition['stackOperation'])} disabled={disabled}>
                <SelectTrigger className="h-7 w-20 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="push">push</SelectItem>
                  <SelectItem value="pop">pop</SelectItem>
                  <SelectItem value="replace">replace</SelectItem>
                  <SelectItem value="none">none</SelectItem>
                </SelectContent>
              </Select>
              {(t.stackOperation === 'push' || t.stackOperation === 'replace') && (
                <Input className="h-7 w-12 text-xs text-center font-mono" value={t.pushSymbol} onChange={e => updateTransition(t.id, 'pushSymbol', e.target.value)} disabled={disabled} placeholder="sym" />
              )}
              <span className="text-muted-foreground">)</span>
              <Button variant="ghost" size="icon" className="h-6 w-6 ml-auto" onClick={() => removeTransition(t.id)} disabled={disabled}>
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          ))}
          {config.transitions.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-4">No transitions defined. Add transitions or load an example.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

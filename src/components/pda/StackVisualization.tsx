import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUp } from 'lucide-react';

interface Props {
  stack: string[];
  stackAction: string;
}

export function StackVisualization({ stack, stackAction }: Props) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm">Stack Memory</CardTitle>
        {stackAction && (
          <p className="text-xs font-medium text-primary">{stackAction}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center">
          {/* Top label */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
            <ArrowUp className="h-3 w-3" />
            <span>Top of Stack</span>
          </div>

          {/* Stack symbols (top first) */}
          <div className="flex flex-col items-center w-full max-w-[120px]">
            {[...stack].reverse().map((symbol, i) => (
              <div
                key={`${i}-${symbol}`}
                className={`w-full text-center py-2 px-4 border font-mono text-sm font-semibold transition-all duration-300 ${
                  i === 0
                    ? 'bg-primary text-primary-foreground border-primary rounded-t-md'
                    : 'bg-muted border-border'
                } ${i === stack.length - 1 ? 'rounded-b-md' : ''}`}
              >
                {symbol}
              </div>
            ))}
            {stack.length === 0 && (
              <div className="w-full text-center py-4 border border-dashed rounded-md text-xs text-muted-foreground">
                Empty
              </div>
            )}
          </div>

          {/* Bottom label */}
          <p className="text-xs text-muted-foreground mt-1">Bottom of Stack</p>
        </div>
      </CardContent>
    </Card>
  );
}

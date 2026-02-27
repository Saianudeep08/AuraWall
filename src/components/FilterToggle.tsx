import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { Zap, Cloud, Layers } from 'lucide-react';

interface FilterToggleProps {
  value: string;
  onValueChange: (value: string) => void;
}

export function FilterToggle({ value, onValueChange }: FilterToggleProps) {
  return (
    <Tabs value={value} onValueChange={onValueChange} className="w-fit">
      <TabsList className="bg-secondary/50 border border-border">
        <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-white gap-2">
          <Layers className="w-4 h-4" />
          All
        </TabsTrigger>
        <TabsTrigger value="lively" className="data-[state=active]:bg-accent data-[state=active]:text-background gap-2">
          <Zap className="w-4 h-4" />
          Lively
        </TabsTrigger>
        <TabsTrigger value="normal" className="data-[state=active]:bg-secondary data-[state=active]:text-white gap-2">
          <Cloud className="w-4 h-4" />
          Normal
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

"use client";

import { useState, useMemo, useCallback, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

export function PixelConverter() {
  const [baseSize, setBaseSize] = useState<number | string>(16);
  const [pixelValue, setPixelValue] = useState<number | string>('');
  const [isCopied, setIsCopied] = useState(false);
  const [isAutoCopy, setIsAutoCopy] = useState(false);
  const { toast } = useToast();

  const remValue = useMemo(() => {
    const px = parseFloat(String(pixelValue));
    const base = parseFloat(String(baseSize));
    if (isNaN(px) || isNaN(base) || base <= 0) {
      return '0';
    }
    const result = px / base;
    return String(parseFloat(result.toFixed(3)));
  }, [pixelValue, baseSize]);

  const handleCopy = useCallback(() => {
    if (remValue !== '0' && !isCopied) {
      navigator.clipboard.writeText(remValue);
      setIsCopied(true);
      toast({
        title: "Copiado!",
        description: "O valor em REM foi copiado para a área de transferência.",
      });
      setTimeout(() => setIsCopied(false), 2000);
    }
  }, [remValue, isCopied, toast]);

  useEffect(() => {
    if (isAutoCopy && remValue !== '0' && typeof navigator.clipboard !== 'undefined') {
      navigator.clipboard.writeText(remValue);
      toast({
        title: "Copiado automaticamente!",
        description: "O novo valor em REM foi copiado para a área de transferência.",
      });
    }
  }, [remValue, isAutoCopy, toast]);
  
  const handlePixelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
      setPixelValue(value);
    }
  };

  const handleBaseSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
      setBaseSize(value);
    }
  };


  return (
    <Card className="w-full max-w-md shadow-xl rounded-lg border">
      <CardHeader className="text-center p-6">
        <CardTitle className="text-2xl font-bold tracking-tight">Conversor Pixel para REM</CardTitle>
        <CardDescription className="pt-2">Converta valores de pixel para unidades REM sem esforço.</CardDescription>
      </CardHeader>
      <CardContent className="p-6 grid gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="pixel-value" className="font-medium">Pixels (px)</Label>
            <Input
              id="pixel-value"
              type="text"
              inputMode="decimal"
              placeholder="ex: 24"
              value={pixelValue}
              onChange={handlePixelChange}
              className="text-base"
              autoFocus
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="base-size" className="font-medium">Tamanho Base (px)</Label>
            <Input
              id="base-size"
              type="text"
              inputMode="decimal"
              value={baseSize}
              onChange={handleBaseSizeChange}
              className="text-base"
            />
          </div>
        </div>

        <Separator />

        <div className="grid gap-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="rem-value" className="font-medium">Resultado (rem)</Label>
            <div className="flex items-center space-x-2">
              <Checkbox id="auto-copy" checked={isAutoCopy} onCheckedChange={(checked) => setIsAutoCopy(Boolean(checked))} />
              <Label htmlFor="auto-copy" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Cópia automática
              </Label>
            </div>
          </div>
          <div className="relative">
            <Input
              id="rem-value"
              readOnly
              value={remValue}
              className="pr-12 text-2xl font-bold text-foreground bg-muted/50 border-0"
              aria-live="polite"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 text-muted-foreground"
              onClick={handleCopy}
              aria-label="Copiar valor em REM"
              disabled={isCopied}
            >
              {isCopied ? <Check className="h-5 w-5 text-accent" /> : <Copy className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

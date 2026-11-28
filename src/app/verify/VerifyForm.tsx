import { Search } from "lucide-react";
import { Button, Input, Label } from "@/components/ui";

export function VerifyForm({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <form action="/verify" method="get" className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex-1">
        <Label htmlFor="code">Verification code</Label>
        <Input id="code" name="code" placeholder="AA-XXXX-XXXX" defaultValue={defaultValue} autoComplete="off" spellCheck={false} className="font-mono uppercase" required maxLength={20} />
      </div>
      <Button type="submit" size="lg"><Search className="h-4 w-4" aria-hidden /> Verify</Button>
    </form>
  );
}

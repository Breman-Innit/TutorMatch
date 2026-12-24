import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-md border bg-background px-3.5 text-sm placeholder:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

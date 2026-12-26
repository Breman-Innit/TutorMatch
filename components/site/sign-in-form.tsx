"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { buttonStyles } from "@/components/ui/button";

export function SignInForm({ nextPath = "/tutors" }: { nextPath?: string }) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(nextPath);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      <div className="grid gap-5">
        <label htmlFor="email" className="grid gap-1.5 text-sm font-medium">
          Email address
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
        <label htmlFor="password" className="grid gap-1.5 text-sm font-medium">
          Password
          <span className="relative block">
            <Input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" required className="pr-12" />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground">
              {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
          </span>
        </label>
      </div>

      <button type="submit" className={`${buttonStyles({ size: "lg" })} mt-7 w-full`}>
        Sign in <ArrowRight className="size-4" aria-hidden="true" />
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">Preview mode: sign-in details are not checked, sent, or saved.</p>
    </form>
  );
}

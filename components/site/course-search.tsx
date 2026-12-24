import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function CourseSearch() {
  return (
    <form action="/tutors" role="search" className="flex max-w-2xl gap-2">
      <div className="relative flex-1">
        <label htmlFor="course-search" className="sr-only">
          Search for a course
        </label>
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          id="course-search"
          name="q"
          type="search"
          placeholder="Search for a course or tutor, e.g. ACCT 201"
          className="pl-10"
          autoComplete="off"
        />
      </div>
      <Button type="submit" size="lg">
        Search
      </Button>
    </form>
  );
}

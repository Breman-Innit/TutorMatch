"use client";

import { useState, type FormEvent } from "react";
import { Building2, BookOpen, Pencil, Plus, School } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { sampleCourses } from "@/lib/sample-data";
import { pentecostProgrammeGroups } from "@/lib/programmes";

type CatalogueTab = "universities" | "programmes" | "courses";
type CatalogueEntry = { id: string; name: string; code?: string; parent?: string; active: boolean };
type CatalogueData = Record<CatalogueTab, CatalogueEntry[]>;

const initialCatalogue: CatalogueData = {
  universities: [{ id: "university-1", name: "Pentecost University", active: true }],
  programmes: pentecostProgrammeGroups.slice(0, 3).flatMap((group, groupIndex) => group.programmes.slice(0, 2).map((name, programmeIndex) => ({
    id: `programme-${groupIndex}-${programmeIndex}`,
    name,
    parent: "Pentecost University",
    active: true,
  }))),
  courses: sampleCourses.map((course, index) => ({
    id: `course-${index}`,
    name: course.name,
    code: course.code,
    parent: course.programme,
    active: true,
  })),
};

const tabLabels: Record<CatalogueTab, string> = {
  universities: "Universities",
  programmes: "Programmes",
  courses: "Courses",
};

const tabIcons = {
  universities: Building2,
  programmes: School,
  courses: BookOpen,
};

export function AdminCatalogueManagerPreview() {
  const [catalogue, setCatalogue] = useState<CatalogueData>(initialCatalogue);
  const [tab, setTab] = useState<CatalogueTab>("universities");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [parent, setParent] = useState("");
  const [notice, setNotice] = useState("");

  const startAdd = () => {
    setEditingId(null);
    setName("");
    setCode("");
    setParent("");
    setNotice("");
    setFormOpen(true);
  };

  const startEdit = (entry: CatalogueEntry) => {
    setEditingId(entry.id);
    setName(entry.name);
    setCode(entry.code ?? "");
    setParent(entry.parent ?? "");
    setNotice("");
    setFormOpen(true);
  };

  const cancelForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setNotice("");
  };

  const saveEntry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    if (editingId) {
      setCatalogue((current) => ({
        ...current,
        [tab]: current[tab].map((entry) => entry.id === editingId ? { ...entry, name: trimmedName, code: tab === "courses" ? code.trim() : undefined, parent: parent.trim() || undefined } : entry),
      }));
      setNotice("Edit preview saved locally. The sample catalogue was not changed outside this page.");
    } else {
      const nextEntry: CatalogueEntry = {
        id: `${tab}-${catalogue[tab].length + 1}`,
        name: trimmedName,
        ...(tab === "courses" ? { code: code.trim() } : {}),
        ...(parent.trim() ? { parent: parent.trim() } : {}),
        active: true,
      };
      setCatalogue((current) => ({ ...current, [tab]: [...current[tab], nextEntry] }));
      setNotice("Add preview saved locally. No real catalogue record was created.");
    }
    setFormOpen(false);
    setEditingId(null);
  };

  const toggleActive = (entry: CatalogueEntry) => {
    const nextActive = !entry.active;
    setCatalogue((current) => ({
      ...current,
      [tab]: current[tab].map((item) => item.id === entry.id ? { ...item, active: nextActive } : item),
    }));
    setNotice(`${entry.name} ${nextActive ? "activated" : "deactivated"} in local preview only.`);
  };

  const TabIcon = tabIcons[tab];
  const entries = catalogue[tab];

  return (
    <section id="catalogue-management" aria-labelledby="catalogue-management-heading" className="mt-5 scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="text-xs font-medium text-primary">Interactive UI preview</p><h2 id="catalogue-management-heading" className="mt-1 text-lg font-semibold">Catalogue management</h2><p className="mt-1 text-sm text-muted-foreground">Add, edit, or deactivate sample universities, programmes, and courses.</p></div>
        <span className="rounded-full border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">Local state only</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-b pb-3">
        {(Object.keys(tabLabels) as CatalogueTab[]).map((item) => {
          const Icon = tabIcons[item];
          return <button key={item} type="button" aria-pressed={tab === item} onClick={() => { setTab(item); setFormOpen(false); setEditingId(null); setNotice(""); }} className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${tab === item ? "border-primary bg-primary/5 font-medium text-primary" : "text-muted-foreground hover:bg-muted"}`}>
            <Icon className="size-4" aria-hidden="true" />{tabLabels[item]}
          </button>;
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2"><TabIcon className="size-4 text-primary" aria-hidden="true" /><h3 className="text-sm font-semibold">{tabLabels[tab]} <span className="font-normal text-muted-foreground">({entries.length} sample)</span></h3></div>
        {!formOpen && <button type="button" onClick={startAdd} className={buttonStyles({ size: "md" })}><Plus className="size-4" aria-hidden="true" />Add {tab === "universities" ? "university" : tab === "programmes" ? "programme" : "course"}</button>}
      </div>

      {formOpen && <form onSubmit={saveEntry} className="mt-4 grid gap-3 rounded-lg border bg-muted/20 p-4 sm:grid-cols-2">
        <label htmlFor="catalogue-entry-name" className="grid gap-1.5 text-sm font-medium">{tab === "courses" ? "Course name" : tab === "programmes" ? "Programme name" : "University name"}
          <input id="catalogue-entry-name" value={name} onChange={(event) => setName(event.target.value)} required className="h-11 rounded-md border bg-background px-3.5 text-sm font-normal" />
        </label>
        {tab === "courses" && <label htmlFor="catalogue-entry-code" className="grid gap-1.5 text-sm font-medium">Course code
          <input id="catalogue-entry-code" value={code} onChange={(event) => setCode(event.target.value)} required className="h-11 rounded-md border bg-background px-3.5 text-sm font-normal" />
        </label>}
        {tab !== "universities" && <label htmlFor="catalogue-entry-parent" className="grid gap-1.5 text-sm font-medium sm:col-span-2">{tab === "programmes" ? "University" : "Programme or course grouping"}
          <input id="catalogue-entry-parent" value={parent} onChange={(event) => setParent(event.target.value)} required placeholder={tab === "programmes" ? "e.g. Pentecost University" : "Enter the related programme or grouping"} className="h-11 rounded-md border bg-background px-3.5 text-sm font-normal" />
        </label>}
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button type="submit" disabled={!name.trim() || (tab === "courses" && !code.trim()) || (tab !== "universities" && !parent.trim())} className={buttonStyles({ size: "md" })}>{editingId ? "Save edit preview" : "Save add preview"}</button>
          <button type="button" onClick={cancelForm} className={buttonStyles({ variant: "outline", size: "md" })}>Cancel</button>
        </div>
      </form>}

      <ul className="mt-4 divide-y rounded-lg border">
        {entries.map((entry) => <li key={entry.id} className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4">
          <div className="min-w-0">
            <p className={`text-sm font-medium ${entry.active ? "" : "text-muted-foreground line-through"}`}>{entry.code && <span className="mr-2 text-primary">{entry.code}</span>}{entry.name}</p>
            {entry.parent && <p className="mt-1 truncate text-xs text-muted-foreground">{entry.parent}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${entry.active ? "border-primary/25 bg-primary/5 text-primary" : "border-border bg-muted/40 text-muted-foreground"}`}>{entry.active ? "Active" : "Inactive"}</span>
            <button type="button" aria-label={`Edit ${entry.name}`} onClick={() => startEdit(entry)} className={buttonStyles({ variant: "outline", size: "md", className: "px-3" })}><Pencil className="size-4" aria-hidden="true" /><span className="sr-only sm:not-sr-only">Edit</span></button>
            <button type="button" onClick={() => toggleActive(entry)} className={buttonStyles({ variant: "outline", size: "md" })}>{entry.active ? "Deactivate" : "Reactivate"}</button>
          </div>
        </li>)}
      </ul>

      {notice && <p role="status" className="mt-3 rounded-lg border border-primary/25 bg-primary/5 px-3 py-2.5 text-sm leading-relaxed">{notice} Refreshing the page resets these changes.</p>}
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">These are sample records. This preview does not add or change the live course catalogue, and no other users can see these edits.</p>
    </section>
  );
}

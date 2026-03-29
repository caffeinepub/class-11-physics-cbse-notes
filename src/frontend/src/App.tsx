import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Atom,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  Flame,
  FlaskConical,
  Printer,
  Search,
  Target,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { chapterDiagrams } from "./components/Diagrams";
import { FormulaCard } from "./components/FormulaCard";
import { chapters } from "./data/physicsNotes";
import {
  useChapterProgress,
  useDailyGoal,
  useSetDailyGoal,
  useStreak,
  useToggleChapter,
} from "./hooks/useQueries";

type View = "notes" | "progress";

export default function App() {
  const [view, setView] = useState<View>("notes");
  const [selectedChapterId, setSelectedChapterId] = useState(chapters[0].id);
  const [search, setSearch] = useState("");
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState("");

  const { data: progressData = [] } = useChapterProgress();
  const { data: streak = BigInt(0) } = useStreak();
  const { data: dailyGoal = BigInt(3) } = useDailyGoal();
  const toggleChapter = useToggleChapter();
  const setDailyGoal = useSetDailyGoal();

  const studiedMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const ch of chapters) {
      const found = progressData.find((p) => p.chapterName === ch.title);
      map[ch.id] = found?.studied ?? false;
    }
    return map;
  }, [progressData]);

  const studiedCount = Object.values(studiedMap).filter(Boolean).length;
  const progressPercent = Math.round((studiedCount / chapters.length) * 100);

  const filteredChapters = useMemo(
    () =>
      chapters.filter((c) =>
        c.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );

  const selectedChapter =
    chapters.find((c) => c.id === selectedChapterId) ?? chapters[0];

  const DiagramComponent = chapterDiagrams[selectedChapter.id];
  const hasDiagram = !!DiagramComponent;

  const handleToggle = (chapterId: string) => {
    const chapter = chapters.find((c) => c.id === chapterId);
    if (!chapter) return;
    toggleChapter.mutate(chapter.title, {
      onSuccess: (studied) => {
        toast.success(
          studied
            ? `"${chapter.title}" marked as studied!`
            : `"${chapter.title}" unmarked.`,
        );
      },
    });
  };

  const handleGoalSave = () => {
    const n = Number.parseInt(goalInput);
    if (!Number.isNaN(n) && n > 0 && n <= 15) {
      setDailyGoal.mutate(n, {
        onSuccess: () => {
          toast.success(`Daily goal updated to ${n} chapters.`);
          setEditingGoal(false);
        },
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="no-print sticky top-0 z-40 bg-card/90 backdrop-blur-sm border-b border-border px-4 md:px-6 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Atom className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-foreground tracking-tight hidden sm:block">
            Physics Notes
          </span>
        </div>

        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-ocid="header.search_input"
            placeholder="Search chapters\u2026"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-full bg-muted/40 border-border h-9 text-sm"
          />
        </div>

        <nav className="flex items-center gap-1 shrink-0">
          <Button
            data-ocid="nav.notes.tab"
            variant={view === "notes" ? "default" : "ghost"}
            size="sm"
            onClick={() => setView("notes")}
            className="gap-1.5 rounded-full"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes</span>
          </Button>
          <Button
            data-ocid="nav.progress.tab"
            variant={view === "progress" ? "default" : "ghost"}
            size="sm"
            onClick={() => setView("progress")}
            className="gap-1.5 rounded-full"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Progress</span>
          </Button>
        </nav>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <AnimatePresence mode="wait">
          {view === "notes" ? (
            <motion.div
              key="notes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex overflow-hidden"
            >
              {/* Sidebar */}
              <aside className="no-print w-60 shrink-0 border-r border-border bg-card/50 flex flex-col overflow-hidden hidden md:flex">
                <div className="p-3 border-b border-border">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-1">
                    Chapters
                  </p>
                </div>
                <ScrollArea className="flex-1">
                  <div className="p-2 space-y-0.5">
                    {filteredChapters.map((ch) => (
                      <button
                        type="button"
                        key={ch.id}
                        data-ocid="sidebar.chapter.button"
                        onClick={() => setSelectedChapterId(ch.id)}
                        className={`group w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-sm transition-all ${
                          selectedChapterId === ch.id
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-accent text-foreground/80"
                        }`}
                      >
                        <span className="font-mono text-xs opacity-50 shrink-0">
                          {ch.number.toString().padStart(2, "0")}
                        </span>
                        <span className="flex-1 truncate font-medium">
                          {ch.title}
                        </span>
                        <button
                          type="button"
                          className="shrink-0"
                          aria-label={
                            studiedMap[ch.id]
                              ? "Unmark as studied"
                              : "Mark as studied"
                          }
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggle(ch.id);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.stopPropagation();
                              handleToggle(ch.id);
                            }
                          }}
                        >
                          {studiedMap[ch.id] ? (
                            <CheckCircle2
                              className={`w-4 h-4 ${
                                selectedChapterId === ch.id
                                  ? "text-primary-foreground"
                                  : "text-primary"
                              }`}
                            />
                          ) : (
                            <Circle
                              className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${
                                selectedChapterId === ch.id
                                  ? "text-primary-foreground/60"
                                  : "text-muted-foreground"
                              }`}
                            />
                          )}
                        </button>
                      </button>
                    ))}
                    {filteredChapters.length === 0 && (
                      <p
                        className="text-sm text-muted-foreground px-3 py-4 text-center"
                        data-ocid="sidebar.empty_state"
                      >
                        No chapters found
                      </p>
                    )}
                  </div>
                </ScrollArea>
                {/* Mini progress */}
                <div className="p-4 border-t border-border">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                    <span>Overall progress</span>
                    <span>
                      {studiedCount}/{chapters.length}
                    </span>
                  </div>
                  <Progress value={progressPercent} className="h-1.5" />
                </div>
              </aside>

              {/* Center Content */}
              <div className="flex-1 overflow-y-auto">
                <div className="max-w-3xl mx-auto px-4 md:px-8 py-6 md:py-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedChapter.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="chapter-printable"
                    >
                      {/* Chapter header */}
                      <div className="bg-card rounded-2xl border border-border shadow-card p-6 md:p-8 mb-5">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge
                                variant="secondary"
                                className="text-xs font-mono"
                              >
                                Ch.{" "}
                                {selectedChapter.number
                                  .toString()
                                  .padStart(2, "0")}
                              </Badge>
                              {studiedMap[selectedChapter.id] && (
                                <Badge className="text-xs bg-primary/10 text-primary border-primary/20">
                                  <CheckCircle2 className="w-3 h-3 mr-1" />{" "}
                                  Studied
                                </Badge>
                              )}
                            </div>
                            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                              {selectedChapter.title}
                            </h1>
                            <p className="text-muted-foreground text-sm mt-1">
                              Class 11 CBSE Physics
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 no-print">
                            <Button
                              data-ocid="chapter.print.button"
                              variant="outline"
                              size="sm"
                              onClick={handlePrint}
                              className="rounded-full gap-1.5"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              Print
                            </Button>
                            <Button
                              data-ocid="chapter.toggle.button"
                              variant={
                                studiedMap[selectedChapter.id]
                                  ? "secondary"
                                  : "default"
                              }
                              size="sm"
                              onClick={() => handleToggle(selectedChapter.id)}
                              className="shrink-0 rounded-full"
                            >
                              {studiedMap[selectedChapter.id]
                                ? "Unmark"
                                : "Mark Studied"}
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Tabs: Notes | Formulas | Diagram */}
                      <Tabs defaultValue="notes" className="w-full">
                        <TabsList
                          className="no-print mb-5 bg-card border border-border rounded-full h-10 p-1"
                          data-ocid="chapter.tab"
                        >
                          <TabsTrigger
                            value="notes"
                            className="rounded-full text-sm px-5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                          >
                            Notes
                          </TabsTrigger>
                          <TabsTrigger
                            value="formulas"
                            className="rounded-full text-sm px-5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                          >
                            <FlaskConical className="w-3.5 h-3.5 mr-1.5" />
                            Formulas
                          </TabsTrigger>
                          {hasDiagram && (
                            <TabsTrigger
                              value="diagram"
                              className="rounded-full text-sm px-5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                            >
                              Diagram
                            </TabsTrigger>
                          )}
                        </TabsList>

                        {/* Notes tab */}
                        <TabsContent value="notes" className="space-y-5 mt-0">
                          {/* Important Notes */}
                          <div className="bg-card rounded-2xl border border-border shadow-card p-6 md:p-8">
                            <h2 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                              <div className="w-1.5 h-5 bg-primary rounded-full" />
                              Important Notes
                            </h2>
                            <ul className="space-y-3">
                              {selectedChapter.notes.map((note) => (
                                <li
                                  key={note}
                                  className="flex items-start gap-3 text-sm text-foreground/90 leading-relaxed"
                                >
                                  <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                  <span>{note}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Key Concepts */}
                          <div className="bg-card rounded-2xl border border-border shadow-card p-6 md:p-8">
                            <h2 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                              <div className="w-1.5 h-5 bg-primary rounded-full" />
                              Key Concepts
                            </h2>
                            <div className="flex flex-wrap gap-2">
                              {selectedChapter.concepts.map((concept) => (
                                <Badge
                                  key={concept}
                                  variant="secondary"
                                  className="text-sm py-1 px-3 rounded-full"
                                >
                                  {concept}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </TabsContent>

                        {/* Formulas tab */}
                        <TabsContent value="formulas" className="mt-0">
                          <div className="bg-card rounded-2xl border border-border shadow-card p-6 md:p-8">
                            <h2 className="text-base font-semibold text-foreground mb-5 flex items-center gap-2">
                              <div className="w-1.5 h-5 bg-primary rounded-full" />
                              Formula Cards
                              <Badge
                                variant="secondary"
                                className="ml-auto text-xs"
                              >
                                {selectedChapter.structuredFormulas.length}{" "}
                                formulas
                              </Badge>
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {selectedChapter.structuredFormulas.map((f) => (
                                <FormulaCard key={f.name} formula={f} />
                              ))}
                            </div>
                          </div>
                        </TabsContent>

                        {/* Diagram tab */}
                        {hasDiagram && (
                          <TabsContent value="diagram" className="mt-0">
                            <div className="bg-card rounded-2xl border border-border shadow-card p-6 md:p-8">
                              <h2 className="text-base font-semibold text-foreground mb-5 flex items-center gap-2">
                                <div className="w-1.5 h-5 bg-primary rounded-full" />
                                Chapter Diagram
                              </h2>
                              <div className="flex justify-center items-center bg-accent/20 rounded-xl p-6 border border-border">
                                <DiagramComponent />
                              </div>
                              <p className="text-xs text-muted-foreground text-center mt-3">
                                {selectedChapter.title} \u2014 Visual
                                representation
                              </p>
                            </div>
                          </TabsContent>
                        )}
                      </Tabs>

                      {/* Print-only: all content visible when printing */}
                      <div className="print-only hidden">
                        {/* Print: Notes */}
                        <div className="print-section">
                          <h2 className="print-section-title">
                            Important Notes
                          </h2>
                          <ul className="print-list">
                            {selectedChapter.notes.map((note) => (
                              <li key={note}>{note}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Print: Formula Cards */}
                        <div className="print-section">
                          <h2 className="print-section-title">Key Formulas</h2>
                          <div className="print-formulas-grid">
                            {selectedChapter.structuredFormulas.map((f) => (
                              <div key={f.name} className="print-formula-card">
                                <p className="print-formula-name">{f.name}</p>
                                <p className="print-formula-expr">
                                  {f.expression}
                                </p>
                                <ul className="print-formula-vars">
                                  {f.variables.map((v) => (
                                    <li key={v}>{v}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Print: Key Concepts */}
                        <div className="print-section">
                          <h2 className="print-section-title">Key Concepts</h2>
                          <ul className="print-concepts">
                            {selectedChapter.concepts.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Print: Diagram */}
                        {hasDiagram && (
                          <div className="print-section">
                            <h2 className="print-section-title">Diagram</h2>
                            <DiagramComponent />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Rail */}
              <aside className="no-print w-72 shrink-0 hidden lg:flex flex-col border-l border-border bg-card/50 overflow-y-auto">
                <div className="p-5 space-y-5">
                  {/* Streak */}
                  <div className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                      <Flame className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Study Streak
                      </p>
                      <p className="text-xl font-bold text-foreground">
                        {Number(streak)}{" "}
                        <span className="text-sm font-normal text-muted-foreground">
                          days
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Daily Goal */}
                  <div
                    className="bg-card rounded-xl border border-border p-4"
                    data-ocid="goal.card"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary" />
                        <p className="text-sm font-semibold text-foreground">
                          Today's Goal
                        </p>
                      </div>
                      {!editingGoal && (
                        <button
                          type="button"
                          data-ocid="goal.edit_button"
                          onClick={() => {
                            setGoalInput(String(Number(dailyGoal)));
                            setEditingGoal(true);
                          }}
                          className="text-xs text-primary hover:underline"
                        >
                          Edit
                        </button>
                      )}
                    </div>
                    {editingGoal ? (
                      <div className="flex gap-2">
                        <Input
                          data-ocid="goal.input"
                          type="number"
                          min={1}
                          max={15}
                          value={goalInput}
                          onChange={(e) => setGoalInput(e.target.value)}
                          className="h-8 text-sm"
                          onKeyDown={(e) =>
                            e.key === "Enter" && handleGoalSave()
                          }
                        />
                        <Button
                          data-ocid="goal.save_button"
                          size="sm"
                          onClick={handleGoalSave}
                          className="h-8 text-xs"
                        >
                          Save
                        </Button>
                        <Button
                          data-ocid="goal.cancel_button"
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditingGoal(false)}
                          className="h-8 text-xs"
                        >
                          \u2715
                        </Button>
                      </div>
                    ) : (
                      <div>
                        <p className="text-3xl font-bold text-foreground">
                          {studiedCount}
                          <span className="text-muted-foreground text-base font-normal">
                            /{Number(dailyGoal)}
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          chapters studied today
                        </p>
                        <Progress
                          value={Math.min(
                            (studiedCount / Math.max(Number(dailyGoal), 1)) *
                              100,
                            100,
                          )}
                          className="h-1.5 mt-3"
                        />
                      </div>
                    )}
                  </div>

                  {/* Overall Progress */}
                  <div
                    className="bg-card rounded-xl border border-border p-4"
                    data-ocid="progress.card"
                  >
                    <p className="text-sm font-semibold text-foreground mb-3">
                      Study Progress
                    </p>
                    <div className="flex items-end gap-1 mb-2">
                      <span className="text-3xl font-bold text-foreground">
                        {progressPercent}
                      </span>
                      <span className="text-muted-foreground text-sm mb-1">
                        %
                      </span>
                    </div>
                    <Progress value={progressPercent} className="h-2 mb-3" />
                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="bg-accent/40 rounded-lg py-2">
                        <p className="text-xl font-bold text-primary">
                          {studiedCount}
                        </p>
                        <p className="text-xs text-muted-foreground">Studied</p>
                      </div>
                      <div className="bg-accent/40 rounded-lg py-2">
                        <p className="text-xl font-bold text-foreground">
                          {chapters.length - studiedCount}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Remaining
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Chapter list mini */}
                  <div className="bg-card rounded-xl border border-border p-4">
                    <p className="text-sm font-semibold text-foreground mb-3">
                      All Chapters
                    </p>
                    <div className="space-y-1.5">
                      {chapters.map((ch, i) => (
                        <div key={ch.id} className="flex items-center gap-2">
                          <Checkbox
                            data-ocid={`rightpanel.checkbox.${i + 1}`}
                            checked={studiedMap[ch.id]}
                            onCheckedChange={() => handleToggle(ch.id)}
                            className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedChapterId(ch.id);
                            }}
                            className={`text-xs flex-1 text-left truncate hover:text-primary transition-colors ${
                              studiedMap[ch.id]
                                ? "line-through text-muted-foreground"
                                : "text-foreground/80"
                            }`}
                          >
                            {ch.title}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </motion.div>
          ) : (
            <motion.div
              key="progress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex-1 overflow-y-auto"
            >
              <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
                {/* Progress header */}
                <div className="bg-card rounded-2xl border border-border shadow-card p-6 md:p-8 mb-6">
                  <h1 className="text-2xl font-bold text-foreground mb-1">
                    Study Progress
                  </h1>
                  <p className="text-muted-foreground text-sm mb-6">
                    Track your Class 11 Physics journey
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-accent/40 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-primary">
                        {studiedCount}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Chapters Done
                      </p>
                    </div>
                    <div className="bg-accent/40 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-foreground">
                        {chapters.length - studiedCount}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Remaining
                      </p>
                    </div>
                    <div className="bg-accent/40 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-orange-500">
                        {Number(streak)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Day Streak
                      </p>
                    </div>
                    <div className="bg-accent/40 rounded-xl p-4 text-center">
                      <p className="text-3xl font-bold text-foreground">
                        {progressPercent}%
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Complete
                      </p>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-2">
                      <span>Overall Progress</span>
                      <span>
                        {studiedCount} of {chapters.length} chapters
                      </span>
                    </div>
                    <Progress
                      value={progressPercent}
                      className="h-3 rounded-full"
                    />
                  </div>
                </div>

                {/* Chapters grid */}
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
                  data-ocid="progress.list"
                >
                  {chapters.map((ch, i) => (
                    <motion.div
                      key={ch.id}
                      data-ocid={`progress.item.${i + 1}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className={`bg-card rounded-xl border p-4 transition-all cursor-pointer hover:shadow-card ${
                        studiedMap[ch.id]
                          ? "border-primary/30 bg-primary/5"
                          : "border-border"
                      }`}
                      onClick={() => {
                        setSelectedChapterId(ch.id);
                        setView("notes");
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-mono text-muted-foreground">
                            Ch. {ch.number.toString().padStart(2, "0")}
                          </span>
                          <p className="text-sm font-semibold text-foreground mt-0.5 leading-snug">
                            {ch.title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {ch.structuredFormulas.length} formulas
                            {chapterDiagrams[ch.id] ? " \u00b7 diagram" : ""}
                          </p>
                        </div>
                        <button
                          type="button"
                          data-ocid={`progress.toggle.${i + 1}`}
                          aria-label={
                            studiedMap[ch.id]
                              ? "Unmark as studied"
                              : "Mark as studied"
                          }
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggle(ch.id);
                          }}
                          className="shrink-0 mt-0.5"
                        >
                          {studiedMap[ch.id] ? (
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                          ) : (
                            <Circle className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                          )}
                        </button>
                      </div>
                      {studiedMap[ch.id] && (
                        <Badge className="mt-2 text-xs bg-primary/10 text-primary border-primary/20 rounded-full">
                          Studied \u2713
                        </Badge>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="no-print text-center py-4 text-xs text-muted-foreground border-t border-border bg-card/50">
        \u00a9 {new Date().getFullYear()}. Built with \u2665 using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}

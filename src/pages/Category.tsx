import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DraftCard } from "@/components/DraftCard";
import { SearchBar } from "@/components/SearchBar";
import draftsData from "@/data/drafts.json";

export default function Category() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [searchQuery, setSearchQuery] = useState("");

  const category = draftsData.categories.find((cat) => cat.id === categoryId);
  const drafts = categoryId ? draftsData.drafts[categoryId as keyof typeof draftsData.drafts] || [] : [];

  const filteredDrafts = useMemo(() => {
    if (!searchQuery.trim()) return drafts;
    
    const query = searchQuery.toLowerCase();
    return drafts.filter(
      (draft) =>
        draft.name.toLowerCase().includes(query) ||
        draft.content.toLowerCase().includes(query)
    );
  }, [drafts, searchQuery]);

  if (!category) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground">Category not found</h1>
          <Link to="/">
            <Button variant="default">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <Link to="/">
            <Button variant="ghost" className="mb-6 -ml-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Categories
            </Button>
          </Link>
          
          <div className="mb-6">
            <h1 className="mb-2 text-4xl font-bold text-foreground">{category.name}</h1>
            <p className="text-lg text-muted-foreground">{category.description}</p>
          </div>

          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder={`Search ${category.name.toLowerCase()} drafts...`}
          />
        </div>

        {filteredDrafts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="text-lg text-muted-foreground">
              {searchQuery ? "No drafts found matching your search." : "No drafts available in this category."}
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredDrafts.map((draft) => (
              <DraftCard key={draft.id} name={draft.name} content={draft.content} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { CategoryCard } from "@/components/CategoryCard";
import draftsData from "@/data/drafts.json";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <header className="mb-12 text-center">
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground">
            Support Draft Manager
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Access and copy customer support response templates instantly
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {draftsData.categories.map((category) => {
            const draftCount = draftsData.drafts[category.id as keyof typeof draftsData.drafts]?.length || 0;
            return (
              <CategoryCard
                key={category.id}
                id={category.id}
                name={category.name}
                description={category.description}
                icon={category.icon}
                draftCount={draftCount}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Index;

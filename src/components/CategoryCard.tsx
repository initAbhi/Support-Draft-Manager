import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, CreditCard, Wrench, User, HelpCircle, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Shield,
  Lock,
  CreditCard,
  Wrench,
  User,
  HelpCircle,
};

interface CategoryCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  draftCount: number;
}

export function CategoryCard({ id, name, description, icon, draftCount }: CategoryCardProps) {
  const Icon = iconMap[icon] || HelpCircle;

  return (
    <Link to={`/category/${id}`}>
      <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] border-border bg-card">
        <CardHeader>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
            <Icon className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl font-semibold text-foreground">{name}</CardTitle>
          <CardDescription className="text-muted-foreground">{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground">
            {draftCount} {draftCount === 1 ? "draft" : "drafts"}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

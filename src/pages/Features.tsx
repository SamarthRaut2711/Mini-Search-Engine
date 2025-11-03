import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Zap, Target, TrendingUp, Database, Code } from "lucide-react";

const features = [
  {
    icon: Database,
    title: "Efficient Document Indexing",
    description: "Documents are preprocessed and indexed using inverted index data structure, allowing for rapid keyword lookups across large document collections."
  },
  {
    icon: Zap,
    title: "Fast Keyword Search",
    description: "Hash table-based indexing enables O(1) average-case keyword lookup, making searches virtually instantaneous even with growing data."
  },
  {
    icon: Target,
    title: "Relevance Ranking",
    description: "Sophisticated ranking algorithms (TF-IDF, BM25) ensure the most relevant documents appear first in search results."
  },
  {
    icon: Code,
    title: "String Matching",
    description: "Advanced pattern matching algorithms like KMP and Boyer-Moore enable efficient phrase and substring searching."
  }
];

const insights = [
  {
    title: "Importance of Hash Tables",
    content: "Hash tables reduce search time from O(n) linear scan to O(1) lookup, making keyword searches scale to millions of documents efficiently."
  },
  {
    title: "Role of Sorting Algorithms",
    content: "Efficient sorting (O(n log n)) is crucial for ranking results by relevance score, ensuring users see the best matches first."
  },
  {
    title: "Inverted Index Power",
    content: "By mapping each term to its document locations, inverted indices enable fast boolean queries and phrase matching across the entire corpus."
  },
  {
    title: "Query Optimization",
    content: "Preprocessing queries (tokenization, stemming) and using efficient data structures reduce computational overhead and improve response time."
  }
];

const Features = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container px-4">
        <div className="mx-auto max-w-5xl">
          {/* Features Section */}
          <div className="mb-16 animate-fade-in">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Key Features</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Powerful capabilities enabled by fundamental data structures and algorithms
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature, index) => (
                <Card 
                  key={feature.title}
                  className="shadow-soft hover:shadow-medium transition-all animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-primary">
                        <feature.icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Insights Section */}
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">DSA Insights</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Understanding the importance of data structures and algorithms in search optimization
              </p>
            </div>

            <div className="space-y-6">
              {insights.map((insight, index) => (
                <Card 
                  key={insight.title}
                  className="shadow-soft animate-slide-in-right"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <CardTitle className="text-xl mb-2">{insight.title}</CardTitle>
                        <CardDescription className="text-base">{insight.content}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* Performance Comparison */}
          <Card className="mt-12 shadow-soft animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Performance Impact
              </CardTitle>
              <CardDescription>Time complexity comparison of different approaches</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-semibold">Linear Search (No Index)</p>
                    <p className="text-sm text-muted-foreground">Scanning every document</p>
                  </div>
                  <span className="font-mono text-sm px-3 py-1 rounded bg-destructive/10 text-destructive">O(n)</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-semibold">Binary Search (Sorted)</p>
                    <p className="text-sm text-muted-foreground">Requires sorted data</p>
                  </div>
                  <span className="font-mono text-sm px-3 py-1 rounded bg-primary/10 text-primary">O(log n)</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-primary/5 border-2 border-primary/20">
                  <div>
                    <p className="font-semibold">Hash Table Lookup</p>
                    <p className="text-sm text-muted-foreground">Our implementation</p>
                  </div>
                  <span className="font-mono text-sm px-3 py-1 rounded bg-primary text-primary-foreground font-bold">O(1)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Features;

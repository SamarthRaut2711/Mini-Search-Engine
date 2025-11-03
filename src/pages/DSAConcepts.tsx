import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Hash, ListOrdered, FileText, TrendingUp } from "lucide-react";

const concepts = [
  {
    icon: Hash,
    title: "Hash Tables & Inverted Index",
    description: "Core data structure for fast keyword lookup",
    details: [
      "Maps keywords to document IDs in O(1) time",
      "Inverted index stores posting lists for each term",
      "Enables efficient boolean queries and phrase matching",
      "Collision handling using chaining or open addressing"
    ],
    complexity: "Time: O(1) average, Space: O(n×m)"
  },
  {
    icon: FileText,
    title: "Strings & Arrays",
    description: "Foundation for text processing and storage",
    details: [
      "String matching algorithms (KMP, Boyer-Moore)",
      "Tokenization and normalization of text",
      "Dynamic arrays for flexible data storage",
      "Character encoding and Unicode handling"
    ],
    complexity: "Time: O(n+m) for pattern matching"
  },
  {
    icon: ListOrdered,
    title: "Sorting Algorithms",
    description: "Organizing search results by relevance",
    details: [
      "QuickSort for average O(n log n) performance",
      "MergeSort for stable sorting of results",
      "HeapSort for top-k document retrieval",
      "Custom comparators for multi-criteria ranking"
    ],
    complexity: "Time: O(n log n), Space: O(log n)"
  },
  {
    icon: TrendingUp,
    title: "Ranking Algorithms",
    description: "Determining document relevance and order",
    details: [
      "TF-IDF (Term Frequency-Inverse Document Frequency)",
      "BM25 probabilistic ranking function",
      "PageRank-style authority scoring",
      "Relevance score computation and normalization"
    ],
    complexity: "Time: O(k log k) for top-k results"
  }
];

const DSAConcepts = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container px-4">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl font-bold mb-4">DSA Concepts Used</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore the key data structures and algorithms that power our mini search engine
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {concepts.map((concept, index) => (
              <Card 
                key={concept.title} 
                className="shadow-soft hover:shadow-medium transition-all animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-primary">
                      <concept.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{concept.title}</CardTitle>
                      <CardDescription>{concept.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        {concept.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                            <span className="text-sm text-muted-foreground">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <p className="text-sm font-mono text-primary bg-primary/5 px-3 py-2 rounded">
                        {concept.complexity}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Visual Flow Diagram */}
          <Card className="mt-12 shadow-soft animate-fade-in">
            <CardHeader>
              <CardTitle>Search Engine Data Flow</CardTitle>
              <CardDescription>How DSA concepts work together in the search process</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-4">
                <div className="flex-1 text-center">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-3">
                    <FileText className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">1. Document Processing</h3>
                  <p className="text-sm text-muted-foreground">String & Array Operations</p>
                </div>
                <div className="hidden md:block text-2xl text-muted-foreground">→</div>
                <div className="flex-1 text-center">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-3">
                    <Hash className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">2. Indexing</h3>
                  <p className="text-sm text-muted-foreground">Hash Tables & Inverted Index</p>
                </div>
                <div className="hidden md:block text-2xl text-muted-foreground">→</div>
                <div className="flex-1 text-center">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-3">
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">3. Ranking</h3>
                  <p className="text-sm text-muted-foreground">Scoring & Sorting</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DSAConcepts;

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, Database, Zap, BookOpen } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl text-center animate-fade-in">
            <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-6xl">
              Mini Search Engine
            </h1>
            <p className="mb-8 text-xl text-muted-foreground md:text-2xl">
              Discover how Data Structures and Algorithms power efficient information retrieval
            </p>
            <p className="mb-10 text-lg text-muted-foreground max-w-2xl mx-auto">
              This project demonstrates the implementation of core DSA concepts to build a functional 
              search engine that retrieves relevant information from document collections based on user queries.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="shadow-medium">
                <Link to="/search">
                  <Search className="mr-2 h-5 w-5" />
                  Try Search Engine
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/concepts">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Learn DSA Concepts
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Overview Section */}
      <section className="py-16">
        <div className="container px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="group rounded-lg border border-border bg-card p-6 shadow-soft transition-all hover:shadow-medium animate-scale-in">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Data Indexing</h3>
              <p className="text-muted-foreground">
                Efficient document indexing using hash tables and inverted indices for fast keyword lookup.
              </p>
            </div>
            
            <div className="group rounded-lg border border-border bg-card p-6 shadow-soft transition-all hover:shadow-medium animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Search className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Query Processing</h3>
              <p className="text-muted-foreground">
                Advanced string matching and keyword extraction algorithms for accurate search results.
              </p>
            </div>
            
            <div className="group rounded-lg border border-border bg-card p-6 shadow-soft transition-all hover:shadow-medium animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Result Ranking</h3>
              <p className="text-muted-foreground">
                Sophisticated sorting and ranking algorithms to deliver the most relevant results first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Objective Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold">Project Objective</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The primary goal of this mini project is to demonstrate how fundamental data structures 
              and algorithms work together to create an efficient search engine. By implementing concepts 
              like hash tables, inverted indices, string algorithms, and sorting techniques, we showcase 
              the practical application of DSA in solving real-world information retrieval problems.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

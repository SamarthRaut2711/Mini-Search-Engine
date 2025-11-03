import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Search, Code2, Clock, Folder, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface StoredSearch {
  query: string;
  answer: string;
  timestamp: string;
}

const SearchEngine = () => {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchHistory, setSearchHistory] = useState<StoredSearch[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("codeSearchHistory");
    if (stored) {
      setSearchHistory(JSON.parse(stored));
    }
  }, []);

  const saveSearchToHistory = (searchQuery: string, searchAnswer: string) => {
    const newSearch: StoredSearch = {
      query: searchQuery,
      answer: searchAnswer,
      timestamp: new Date().toISOString()
    };

    const updated = [newSearch, ...searchHistory].slice(0, 10);
    setSearchHistory(updated);
    localStorage.setItem("codeSearchHistory", JSON.stringify(updated));
  };

  const handleSearch = async () => {
    if (!query.trim()) return;

    setIsSearching(true);
    setAnswer("");

    try {
      const { data, error } = await supabase.functions.invoke('code-search', {
        body: { query }
      });

      if (error) {
        console.error('Error calling code-search function:', error);
        toast({
          title: "Error",
          description: error.message || "Failed to get response. Please try again.",
          variant: "destructive",
        });
        return;
      }

      if (data?.error) {
        toast({
          title: "Error",
          description: data.error,
          variant: "destructive",
        });
        return;
      }

      const aiAnswer = data.answer;
      setAnswer(aiAnswer);
      saveSearchToHistory(query, aiAnswer);
      
      toast({
        title: "Success",
        description: "Answer generated and saved to history!",
      });

    } catch (err) {
      console.error('Error:', err);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const loadHistorySearch = (search: StoredSearch) => {
    setQuery(search.query);
    setAnswer(search.answer);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Code2 className="h-12 w-12 text-primary" />
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-blue-600 to-primary bg-clip-text text-transparent">
                AI Code Search
              </h1>
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <p className="text-muted-foreground text-lg">
              Ask anything about programming and get instant AI-powered answers
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8 animate-scale-in">
            <Card className="shadow-medium">
              <CardContent className="p-6">
                <Textarea
                  placeholder="Ask me anything about code... e.g., 'How to sort an array in JavaScript?'"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSearch();
                    }
                  }}
                  className="min-h-[100px] text-base mb-4 resize-none"
                />
                <Button 
                  onClick={handleSearch} 
                  size="lg"
                  disabled={isSearching || !query.trim()}
                  className="w-full shadow-soft"
                >
                  <Search className="mr-2 h-5 w-5" />
                  {isSearching ? "Searching..." : "Get Answer"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* AI Answer */}
          {answer && (
            <Card className="mb-8 animate-scale-in shadow-medium">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  AI Answer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <pre className="whitespace-pre-wrap bg-accent/50 p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
                    {answer}
                  </pre>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Search History */}
          {searchHistory.length > 0 && (
            <Card className="mt-8 shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Folder className="h-5 w-5" />
                  Search History
                </CardTitle>
                <CardDescription>
                  Your recent code searches (saved locally)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {searchHistory.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => loadHistorySearch(search)}
                      className="w-full text-left p-4 rounded-lg hover:bg-accent transition-all border border-transparent hover:border-primary/20"
                    >
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <p className="font-medium truncate">{search.query}</p>
                        </div>
                        <span className="text-xs text-muted-foreground flex-shrink-0">
                          {new Date(search.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 ml-7">
                        {search.answer}
                      </p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchEngine;

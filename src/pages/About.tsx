import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, Target, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl font-bold mb-4">About This Project</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A comprehensive demonstration of Data Structures and Algorithms in action
            </p>
          </div>

          {/* Project Overview */}
          <Card className="mb-8 shadow-soft animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Project Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                The Mini Search Engine is an educational project designed to showcase the practical 
                application of fundamental data structures and algorithms in building a functional 
                information retrieval system.
              </p>
              <p>
                This project demonstrates how concepts learned in DSA courses directly translate to 
                solving real-world problems. By implementing hash tables, inverted indices, string 
                matching algorithms, and sophisticated ranking systems, we've created a search engine 
                that efficiently retrieves and ranks documents based on user queries.
              </p>
              <p>
                The system handles document indexing, query processing, and result ranking - all while 
                maintaining optimal time and space complexity through careful algorithm selection and 
                data structure design.
              </p>
            </CardContent>
          </Card>

          {/* Learning Outcomes */}
          <Card className="mb-8 shadow-soft animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Learning Outcomes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[
                  "Understanding hash table implementation and collision resolution",
                  "Designing and implementing inverted index data structures",
                  "Applying string matching algorithms for pattern searching",
                  "Implementing efficient sorting algorithms for result ranking",
                  "Analyzing time and space complexity of search operations",
                  "Optimizing query processing for better performance",
                  "Combining multiple DSA concepts to solve complex problems"
                ].map((outcome, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{outcome}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Course Information */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="shadow-soft animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Course Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span className="font-semibold">Course:</span>
                  <span>Data Structures & Algorithms</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Project Type:</span>
                  <span>Mini Project</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Focus Area:</span>
                  <span>Information Retrieval</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Key Concepts:</span>
                  <span>Hash Tables, Sorting, Strings</span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-soft animate-scale-in" style={{ animationDelay: "0.3s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-primary" />
                  Project Team
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-4">
                  This project was developed as part of the Data Structures and Algorithms course 
                  curriculum to demonstrate practical applications of core DSA concepts.
                </p>
                <p>
                  The implementation showcases how theoretical knowledge translates into functional 
                  software systems that solve real-world information retrieval challenges.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Technical Stack */}
          <Card className="mt-8 shadow-soft animate-fade-in">
            <CardHeader>
              <CardTitle>Technical Implementation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h3 className="font-semibold mb-2 text-sm">Frontend</h3>
                  <p className="text-sm text-muted-foreground">React, TypeScript, Tailwind CSS</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-sm">Core Algorithms</h3>
                  <p className="text-sm text-muted-foreground">Hash Tables, Sorting, String Matching</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-sm">Data Structures</h3>
                  <p className="text-sm text-muted-foreground">Arrays, Objects, Inverted Index</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;

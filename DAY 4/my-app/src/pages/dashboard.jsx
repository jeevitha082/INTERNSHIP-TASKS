import { useState } from "react";
  import Navbar from "../components/Navbar";
  import Sidebar from "../components/Sidebar";
  import { Card, CardContent } from "../../srccomponents/ui/card";

  const TASKS = [
    {
      id: 1,
      name: "title1",
      message: "title 1 is shown",
      age: 20,
      status: "pending",
    },
    {
      id: 2,
      name: "title2",
      message: "title 2 is shown",
      age: 30,
      status: "pending",
    },
    {
      id: 3,
      name: "title3",
      message: "title 3 is shown",
      age: 40,
      status: "completed",
    },
  ];

  function Dashboard() {
    const [activeSection, setActiveSection] = useState("Dashboard");
    const [searchQuery, setSearchQuery] = useState("");

    const query = searchQuery.trim().toLowerCase();
    const visibleTasks = TASKS.filter((task) => {
      const matchesSearch =
        !query ||
        task.name.toLowerCase().includes(query) ||
        task.message.toLowerCase().includes(query) ||
        String(task.age).includes(query);

      if (!matchesSearch) return false;
      if (activeSection === "Pending") return task.status === "pending";
      if (activeSection === "Completed") return task.status === "completed";
      return true;
    });

    const heading =
      activeSection === "Dashboard" || activeSection === "Task List"
        ? "Task List :"
        : `${activeSection} :`;

    return (
      <div className="min-h-screen bg-muted/40 p-4 md:p-6">
        <div className="mx-auto max-w-5xl space-y-4">
          <Navbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectSection={setActiveSection}
          />

          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-[220px_1fr]">
            <Sidebar
              activeSection={activeSection}
              onSelectSection={setActiveSection}
            />

            <main className="rounded-2xl border border-border bg-card p-6 shadow-2xs">
              <h1 className="mb-5 text-2xl font-bold text-foreground">
                {heading}
              </h1>

              {activeSection === "Settings" ? (
                <div className="flex flex-col gap-3.5">
                  <Card>
                    <CardContent>
                      <h3 className="text-lg font-bold text-foreground">Role</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Student · Task Manager
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="flex flex-col gap-3.5">
                  {visibleTasks.length === 0 ? (
                    <Card>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          No tasks match your search.
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    visibleTasks.map((task) => (
                      <Card key={task.id}>
                        <CardContent>
                          <h3 className="text-lg font-bold text-foreground">
                            {task.name}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {task.message} · Age {task.age}
                          </p>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    );
  }

  export default Dashboard;
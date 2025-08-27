import { ChatInterface } from "@/components/chat-interface";
import { Bot } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background font-body">
      <header className="w-full p-4 border-b bg-card flex items-center justify-center gap-3 sticky top-0 z-10">
        <Bot className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-bold">Yukdigitalz Assist</h1>
      </header>
      <ChatInterface />
    </main>
  );
}

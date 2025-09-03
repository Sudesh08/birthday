import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import SurpriseWaiting from "./pages/SurpriseWaiting";
import BirthdaySurprise from "./pages/BirthdaySurprise";
import BirthdayBook from "./pages/BirthdayBook";   // 👈 import it
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/surprise-waiting" element={<SurpriseWaiting />} />
          <Route path="/birthday-surprise" element={<BirthdaySurprise />} />
          <Route path="/birthday-book" element={<BirthdayBook />} /> {/* 👈 add route */}
          
          {/* Keep this last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

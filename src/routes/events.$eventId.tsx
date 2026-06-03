import { createFileRoute, useSearch } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { events } from "@/data/events";
import { useState, useEffect } from "react";

// define search params for tab switching
type EventSearch = {
  tab?: "details" | "register";
};

export const Route = createFileRoute("/events/$eventId")({
  validateSearch: (search: Record<string, unknown>): EventSearch => {
    return {
      tab: search.tab === "register" ? "register" : "details",
    };
  },
  component: EventPage,
});

function EventPage() {
  const { eventId } = Route.useParams();
  const search = Route.useSearch();
  const event = events.find((e) => e.id === eventId);
  const [activeTab, setActiveTab] = useState<"details" | "register">(search.tab || "details");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!event) {
    return (
      <main className="bg-background text-foreground antialiased min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-3xl font-bold">Event Not Found</h1>
            <p className="text-muted-foreground mt-2">The event you are looking for does not exist.</p>
            <a href="/#events" className="mt-6 inline-block bg-primary text-primary-foreground px-6 py-2 rounded-full">Back to Events</a>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="bg-background text-foreground antialiased min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1">
        {/* Full-width Hero Section */}
        <div className="relative h-[40vh] min-h-[400px] w-full mt-20">
          <img src={event.img} alt={event.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
          
          <div className="container mx-auto px-6 h-full flex flex-col justify-end pb-12 relative z-10">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold mb-4 w-fit shadow-lg">
              {event.tag}
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight max-w-4xl shadow-sm">
              {event.title}
            </h1>
            <div className="flex items-center gap-6 mt-6 text-white/90">
              <div className="flex items-center gap-2 font-medium">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                {event.date}
              </div>
              <div className="flex items-center gap-2 font-medium">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s-8-7.58-8-13a8 8 0 1 1 16 0c0 5.42-8 13-8 13z"></path><circle cx="12" cy="9" r="3"></circle></svg>
                {event.location}
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex gap-6 border-b border-border pb-4 mb-12">
              <button 
                onClick={() => setActiveTab("details")}
                className={`px-6 py-3 text-base font-semibold transition-all rounded-t-lg ${activeTab === "details" ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}>
                Event Details
              </button>
              <button 
                onClick={() => setActiveTab("register")}
                className={`px-6 py-3 text-base font-semibold transition-all rounded-t-lg ${activeTab === "register" ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}>
                Register / Enquiry
              </button>
            </div>

            {activeTab === "details" && (
              <div className="grid lg:grid-cols-3 gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="lg:col-span-2">
                  <h2 className="text-3xl font-display font-bold mb-6">About the Event</h2>
                  <div className="prose prose-lg text-muted-foreground">
                    <p className="text-xl leading-relaxed text-foreground/80 font-medium mb-6">{event.desc}</p>
                    <p className="leading-relaxed mb-4">
                      Join industry leaders, experts, and enthusiasts for an immersive experience. 
                      Our comprehensive program features keynote presentations, interactive workshops, 
                      and unparalleled networking opportunities designed to advance your knowledge and connections.
                    </p>
                    <p className="leading-relaxed">
                      Whether you are looking to discover the latest trends, showcase your innovations, or build 
                      meaningful partnerships, this event is the premier destination for professionals in the field.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-muted/30 border border-border p-8 rounded-3xl shadow-sm">
                    <h3 className="text-xl font-bold mb-6 font-display">Key Information</h3>
                    <div className="space-y-6">
                      <div>
                        <strong className="block text-sm text-muted-foreground uppercase tracking-wider mb-1">Date</strong>
                        <span className="text-foreground font-medium text-lg">{event.date}</span>
                      </div>
                      <div>
                        <strong className="block text-sm text-muted-foreground uppercase tracking-wider mb-1">Location</strong>
                        <span className="text-foreground font-medium text-lg">{event.location}</span>
                      </div>
                      <div>
                        <strong className="block text-sm text-muted-foreground uppercase tracking-wider mb-1">Theme</strong>
                        <div className="inline-block px-3 py-1 mt-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                          {event.tag}
                        </div>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab("register")}
                    className="w-full rounded-full py-4 text-base font-semibold bg-[image:var(--gradient-primary)] text-primary-foreground hover:scale-[1.02] hover:shadow-[var(--shadow-glow)] transition-all">
                    Register Now
                  </button>
                </div>
              </div>
            )}

            {activeTab === "register" && (
              <div className="max-w-3xl mx-auto bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-display font-bold mb-3">Register Your Interest</h2>
                  <p className="text-lg text-muted-foreground">Fill out the form below to receive ticketing information and exclusive updates for this event.</p>
                </div>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Enquiry submitted successfully! We will contact you soon.'); }}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-sm font-medium">First Name</label>
                      <input required type="text" className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all" placeholder="John" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-medium">Last Name</label>
                      <input required type="text" className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Email Address</label>
                    <input required type="email" className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all" placeholder="john@company.com" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Company / Organization</label>
                    <input required type="text" className="flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all" placeholder="Your Company" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Additional Message (Optional)</label>
                    <textarea className="flex min-h-[120px] w-full rounded-xl border border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all" placeholder="How can we help you?"></textarea>
                  </div>
                  <button type="submit" className="w-full rounded-full py-4 text-base font-semibold bg-[image:var(--gradient-primary)] text-primary-foreground hover:scale-[1.02] hover:shadow-[var(--shadow-glow)] transition-all mt-6">
                    Submit Registration Enquiry
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

var VIDEOS = [
];

var POSTS = [
];

var TIMELINE = [
  { title: "Decoder-Only Transformer", status: "done", date: "July 2026", tags: ["PyTorch", "Self Attention", "Apple silicon GPU"] },
  { title: "QnA RaG with LLM integration", status: "done", date: "September 2026", tags: ["Gemini API", "FastAPI", "Pydantic"] },
  { title: "NoteBookLM with Langchain", status: "active", date: "October 2026", tags: ["LangChain", "hybrid search", "evaluation metrics"] },
  { title: "SMS LLM using Langchain", status: "next", date: "November 2026", tags: ["LangChain", "SerpAPI", "FastAPI", "Twilio"] }
];

var MAIN_PROJECTS = [
  {
    title: "AI SMS Chatbot",
    status: "in progress",
    tags: ["LangChain", "SerpAPI", "FastAPI", "Twilio"],
    summary: "Ask an LLM questions over plain SMS, with no mobile data needed. A LangChain agent calls live Google search (SerpAPI) to answer with current information, and a FastAPI webhook handles Twilio and keeps each sender's chat history by phone number. Replies are kept short to fit SMS limits like per-segment cost and the context window. Work in progress.",
    links: []
  }
];

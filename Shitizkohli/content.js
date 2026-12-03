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
    title: "Decoder-Only Transformer (GPT from scratch)",
    tags: ["PyTorch", "Self-Attention", "BPE", "Apple Silicon"],
    summary: "A GPT-style decoder-only transformer written from scratch in PyTorch, with self-attention, trained on an Apple silicon GPU. I extended the baseline by replacing the character-level tokenizer with BPE, adding temperature-controlled sampling, and tying weights between the embedding and output layers. I also trained a variant on an SMS spam dataset to recognize and filter spam messages.",
    links: []
  },
  {
    title: "NotebookLM-Style RAG App",
    status: "in progress",
    tags: ["LangChain", "Hybrid Search", "Evaluation"],
    summary: "A NotebookLM-style app for asking questions over my college notes and other documents. Files are split into chunks, embedded, and searched with hybrid retrieval (keyword + semantic) so answers stay grounded in my own material. I'm also adding evaluation metrics to measure how good the retrieval and the answers are.",
    links: []
  },
  {
    title: "AI SMS Chatbot",
    status: "in progress",
    tags: ["LangChain", "SerpAPI", "FastAPI", "Twilio"],
    summary: "Ask an LLM questions over plain SMS, with no mobile data needed. A LangChain agent calls live Google search (SerpAPI) to answer with current information, and a FastAPI webhook handles Twilio and keeps each sender's chat history by phone number. Replies are kept short to fit SMS limits like per-segment cost and the context window. Work in progress.",
    links: []
  }
];

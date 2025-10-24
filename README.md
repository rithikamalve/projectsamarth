# Project Samarth: An Intelligent Agricultural Q&A System

Project Samarth is a functional prototype of an intelligent Q&A system designed to make India's vast agricultural and climate data accessible and actionable. It allows users like policy advisors, researchers, and farmers to ask complex questions in natural language and receive data-backed answers, complete with visualizations and source citations.

## 1. Problem Solving & Initiative

**The Problem:** The Indian government, through portals like [data.gov.in](https://data.gov.in), publishes extensive data from the Ministry of Agriculture & Farmers Welfare and the India Meteorological Department (IMD). However, this data is often raw, siloed, and difficult for non-technical users to analyze. Answering a simple question like "How has rainfall affected wheat production in Punjab over the last 5 years?" can require downloading multiple datasets, cleaning them, and performing complex analysis.

**Our Initiative:** Project Samarth tackles this open-ended problem by building a bridge between the user and the data. Instead of forcing users to find and interpret data themselves, we provide a simple, conversational interface.

-   **Data Discovery & Access:** The system is designed to intelligently identify and query the necessary (simulated) datasets based on the user's question. For example, a question about "crop production" and "rainfall" would trigger queries to both agricultural and meteorological data sources.
-   **From Data to Prototype:** We developed a prototype that demonstrates this end-to-end flow. It uses a powerful AI flow (`answerQuestion`) that can parse natural language, synthesize information, and generate comprehensive, data-driven answers, including charts and policy arguments. This demonstrates a clear path from a complex problem to a functional and user-friendly solution.

## 2. System Architecture

The application is built on a modern, server-centric web stack (Next.js and React) with a generative AI backend powered by Google's Gemini model through Genkit.

-   **Frontend:** A Next.js application with React Server Components (RSC) provides a fast, responsive user interface. UI components from `shadcn/ui` are used for a polished, consistent look and feel.
-   **Backend (AI Logic):** The core Q&A logic resides in a Genkit flow (`src/ai/flows/answer-question.ts`). This is a server-side function that acts as the "brain" of the system.
    -   **Unified Flow:** We consolidated multiple, narrow-purpose AI tools into a single, powerful `answerQuestion` flow. This design choice makes the system more robust and easier to maintain. It can handle a wide variety of questions, from simple data lookups to complex policy analysis, without needing to invoke different endpoints.
    -   **Structured I/O with Zod:** The flow uses `zod` schemas for defining structured inputs (question, filters) and outputs (answer, sources, chart data). This ensures that the data moving between the AI model and the frontend is always well-defined, predictable, and type-safe.
-   **Data Integration:** In this prototype, data integration with government portals is simulated by the AI model, which is prompted to act as an expert with access to these datasets. In a production system, the AI flow would be extended with **Tools** that could make live API calls to `data.gov.in` or other data sources, retrieve real-time data, and feed it into the model for generating an answer. The current architecture is designed to easily accommodate this extension.

## 3. Accuracy & Traceability

Accuracy and traceability are core principles of the system's design.

-   **Data-Backed Answers:** The system prompt for the AI model explicitly instructs it to generate "comprehensive, data-backed" answers and to synthesize information from both agricultural and climate sources. It is primed to avoid making up information and to ground its responses in the (simulated) data.
-   **Source Citations:** A key requirement for the AI is to **cite its sources**. The `AnswerQuestionOutputSchema` includes a `sources` array, ensuring that the model returns a list of the datasets used to formulate its answer. The UI then displays these sources in a collapsible section, allowing users to trace the origin of the information and verify its accuracy.

## 4. Adherence to Core Values (Accuracy & Data Security)

-   **Accuracy:** As described above, the entire system is architected around providing accurate, verifiable answers. By enforcing source citations and instructing the AI to be data-driven, we build user trust and ensure the information is reliable.
-   **Data Security:**
    -   **No User Data Storage:** The current prototype does not require user authentication and does not store any user data, queries, or personal information, ensuring a high degree of privacy.
    -   **Server-Side Logic:** All AI processing and data synthesis happens on the server within the Genkit flow. The client-side only sends the question and receives the final answer. This minimizes the client's exposure and prevents sensitive logic or data from being exposed in the browser.
    -   **Public Data Focus:** The application is designed to work with public, open-government data, which minimizes the risk associated with handling sensitive information.

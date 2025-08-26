# NewsWise: AI-Powered News Analysis

Developed by **PRIYANKA**.

## 📖 Introduction

NewsWise is a modern, AI-driven news aggregator application designed to provide users with a personalized and insightful reading experience. It leverages the power of generative AI to not only deliver a curated news feed but also to offer deeper analysis of articles, including summaries and reliability assessments.

Built with a cutting-edge technology stack, this project serves as an excellent example of integrating AI into a web application using Next.js and Google's Genkit.

## ✨ Features

- **Personalized News Feed**: The home page displays a news feed that can be tailored to the user's preferred topics.
- **AI-Powered Summarization**: Get a concise, AI-generated summary for any article, allowing for quick insights.
- **AI Reliability Score**: Each article is analyzed by an AI to provide a reliability score, helping users critically evaluate the content.
- **Save Articles**: Bookmark articles to read them later from the "Saved Articles" page.
- **Topic & Search Filtering**: Easily filter the news feed by topic or search for specific articles by keywords.
- **Responsive Design**: A clean, modern, and fully responsive user interface built with ShadCN UI and Tailwind CSS.
- **Light & Dark Mode**: The UI supports both light and dark themes to suit user preferences.

## 🛠️ Technology Stack

This project is built with a modern, production-ready tech stack:

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **AI Integration**: [Genkit (Google's Generative AI Toolkit)](https://firebase.google.com/docs/genkit)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## 🚀 Getting Started

To get this project up and running on your local machine, follow these steps.

### Prerequisites

- [Node.js](https://nodejs.org/en) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

## 📂 Project Structure

- `src/app/`: Contains the main pages and layouts of the application (uses Next.js App Router).
- `src/components/`: Shared React components, including UI components from ShadCN.
- `src/ai/`: Home for all AI-related code, including Genkit flows.
- `src/lib/`: Utility functions and type definitions.
- `src/hooks/`: Custom React hooks used throughout the application.
- `public/`: Static assets.
# NewsWise

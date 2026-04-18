# Social Media Fact-Check & Q&A Bot

A Next.js application that monitors public social media posts and comments in real-time, identifies factual claims or questions, and responds with concise information using cost-free Wikipedia lookups and source links.

## Features

- Frontend dashboard to view monitored posts and bot responses
- Manual input for users to enter posts/questions and get fact-checked responses
- Backend API routes for handling bot logic
- Cost-free fact-checking using Wikipedia lookups and source links
- Minimal structure with clean code organization

## Project Structure

```
qna/
├── app/
│   ├── api/
│   │   ├── factcheck/
│   │   │   └── route.ts    # API for manual fact-checking
│   │   ├── monitor/
│   │   │   └── route.ts    # API for monitoring and processing posts
│   │   └── posts/
│   │       └── route.ts    # API for fetching posts
│   ├── layout.tsx
│   ├── page.tsx            # Frontend dashboard with manual input
│   └── globals.css
├── lib/
│   ├── factCheck.ts        # Fact-checking utility using OpenAI
│   └── posts.ts            # Shared posts data
├── .env.local              # Environment variables (add your OpenAI API key)
└── package.json
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Copy `.env.local` and add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_actual_openai_api_key
     ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

5. Use the "Manual Fact-Check" section to enter a post or question and get a response.

6. Click "Start Monitoring" to process the sample posts and see fact-checked responses.

## Notes

- This is a basic implementation with mock data for demonstration.
- For real social media integration, add APIs like Twitter API v2 or Reddit API in the monitor route.
- The bot currently processes predefined posts; extend to fetch from social media platforms.

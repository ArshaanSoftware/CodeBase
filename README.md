# NoteCoder - Smart Notes & Code Snippets

A modern, responsive note-taking application designed specifically for developers. Built with Next.js 15, TypeScript, and Tailwind CSS.

## ✨ Features

- **📝 Rich Note Management**: Create, edit, delete, and organize notes with ease
- **💻 Code Snippet Support**: Syntax highlighting for 20+ programming languages
- **🏷️ Smart Tagging**: Organize notes with color-coded tags and categories
- **🔍 Powerful Search**: Real-time search through notes, tags, and content
- **🌓 Dark/Light Mode**: Automatic theme switching with system preference detection
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **💾 Local Storage**: Data persistence with JSON export/import functionality
- **⚡ Performance**: Fast, SEO-optimized, and production-ready

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd notecoder
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

### Build for Production

```bash
# Build the application
npm run build

# Start the production server (optional for static export)
npm run start
```

## 🏗️ Project Structure

```
├── app/                    # Next.js 15 App Router
│   ├── layout.tsx         # Root layout with SEO metadata
│   ├── page.tsx           # Main dashboard page
│   ├── sitemap.ts         # Dynamic sitemap generation
│   ├── robots.ts          # SEO robots configuration
│   └── manifest.ts        # PWA manifest
├── components/            # Reusable UI components
│   ├── ui/               # Shadcn/ui components
│   ├── header.tsx        # Main navigation header
│   ├── note-card.tsx     # Note display component
│   ├── note-editor.tsx   # Note creation/editing form
│   ├── code-block.tsx    # Syntax-highlighted code display
│   └── empty-state.tsx   # Empty state illustrations
├── hooks/                # Custom React hooks
│   └── use-notes.ts      # Notes management logic
├── lib/                  # Utilities and configurations
│   ├── types.ts          # TypeScript type definitions
│   ├── storage.ts        # Local storage management
│   └── utils/            # Helper functions
├── public/               # Static assets
└── styles/               # Global CSS styles
```

## 💻 Example Usage

### Creating a Code Snippet Note

```typescript
// Example: React Hook for API calls
import { useState, useEffect } from 'react';

export function useApi<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(url)
      .then(response => response.json())
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
}
```

**Tags**: `react`, `typescript`, `hooks`, `api`
**Language**: TypeScript

### Creating a Regular Text Note

**Title**: "Project Ideas for 2024"

**Content**: 
```
1. Build a personal finance tracker
   - Feature: Budget tracking
   - Feature: Expense categorization
   - Tech stack: Next.js, PostgreSQL, Prisma

2. Create a habit tracking app
   - Feature: Daily check-ins
   - Feature: Progress visualization
   - Tech stack: React Native, Firebase

3. Develop a code snippet manager
   - Feature: Syntax highlighting
   - Feature: Tag-based organization
   - Tech stack: Next.js, TypeScript, Tailwind
```

**Tags**: `ideas`, `projects`, `2024`, `planning`

## 🎨 Customization

### Adding New Programming Languages

Edit `lib/utils/notes.ts` and add your language to the `getSupportedLanguages()` function:

```typescript
export function getSupportedLanguages(): string[] {
  return [
    'javascript', 'typescript', 'python', 'java',
    // Add your custom language here
    'dart', 'elixir', 'haskell'
  ];
}
```

### Customizing Theme Colors

Modify `tailwind.config.ts` to adjust the color scheme:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: 'hsl(var(--primary))', // Customize primary color
        foreground: 'hsl(var(--primary-foreground))',
      },
      // Add custom color variants
    },
  },
},
```

## 🚀 Deployment on Vercel

### Automatic Deployment

1. **Push to GitHub**: Commit your changes and push to your repository
2. **Connect to Vercel**: Link your GitHub repository to Vercel
3. **Deploy**: Vercel will automatically build and deploy your application

### Manual Deployment

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel --prod
   ```

### Configuration Files

The project includes all necessary configuration files:

- `vercel.json`: Vercel deployment configuration with security headers
- `next.config.js`: Next.js configuration for static export
- Security headers and performance optimizations included

## 📊 SEO Features

- **Dynamic Metadata**: Automatic title and description generation
- **Open Graph Tags**: Rich social media previews
- **Twitter Cards**: Optimized Twitter sharing
- **Structured Data**: JSON-LD markup for search engines
- **Sitemap**: Automatic sitemap generation
- **Robots.txt**: Search engine crawling instructions
- **Semantic HTML**: Proper heading hierarchy and ARIA labels
- **Performance**: Optimized images and code splitting

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for custom configurations:

```bash
# Optional: Google Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# Optional: Custom API endpoints
NEXT_PUBLIC_API_URL=https://your-api.com
```

### PWA Support

The application includes PWA manifest configuration in `app/manifest.ts`. Users can install the app on their devices for a native-like experience.

## 🛠️ Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint checks

### Code Quality

The project follows modern development practices:

- **TypeScript**: Full type safety
- **ESLint**: Code linting and formatting
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG guidelines compliance
- **Performance**: Core Web Vitals optimization


## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.



**Made with care , caffeine , and a good playlist**


**Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS** 
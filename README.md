# AI Assistant - Document Analysis

A modern, futuristic personal AI chat assistant built with Next.js, TypeScript, and Tailwind CSS. Upload documents and get instant manager-style analysis with actionable insights in clean JSON format.

## Features

✨ **Modern Futuristic Design**
- Glassmorphism UI with backdrop blur effects
- Smooth animations and transitions using Framer Motion
- Gradient backgrounds and glowing elements
- Custom scrollbars and hover effects

🤖 **AI-Powered Document Analysis**
- Support for multiple file formats (PDF, Word, Excel, CSV, TXT)
- Intelligent document processing and analysis
- Manager-style insights and recommendations
- Risk assessment and action items
- Confidence scoring

📊 **Clean JSON Output**
- Structured analysis results
- Copy to clipboard functionality
- Download JSON reports
- Toggle between formatted view and raw JSON

🎨 **User Experience**
- Drag & drop file upload
- Real-time processing indicators
- Responsive design for all devices
- Error handling and validation

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Styling**: Tailwind CSS, Custom CSS animations
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **File Handling**: Native File API

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager
- OpenAI API key (optional, for real AI analysis)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd chat-assistant
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional for AI features):
```bash
# Create .env.local file in the root directory
echo "OPENAI_API_KEY=your_openai_api_key_here" > .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Upload Document**: Drag and drop a file or click to browse
2. **Analyze**: Click the "Analyze Document" button
3. **Review Results**: Get comprehensive analysis with:
   - Executive summary
   - Key insights
   - Risk assessment
   - Recommendations
   - Action items with priorities and timelines
4. **Export**: Copy to clipboard or download as JSON

## Supported File Types

- **PDF**: `.pdf`
- **Word Documents**: `.doc`, `.docx`
- **Excel Spreadsheets**: `.xls`, `.xlsx`
- **Text Files**: `.txt`
- **CSV Files**: `.csv`

Maximum file size: 10MB

## API Endpoints

### POST /api/analyze
Analyzes uploaded documents and returns structured insights.

**Request**: FormData with `document` field
**Response**: JSON with analysis results

```typescript
interface AnalysisResult {
  summary: string;
  keyInsights: string[];
  recommendations: string[];
  riskAssessment: {
    level: 'Low' | 'Medium' | 'High';
    factors: string[];
  };
  actionItems: {
    priority: 'High' | 'Medium' | 'Low';
    task: string;
    timeline: string;
  }[];
  confidence: number;
}
```

## AI Integration

### Real AI Analysis
The application now supports real AI-powered document analysis using OpenAI's GPT models:

**Setup Steps:**
1. Get an OpenAI API key from [OpenAI Platform](https://platform.openai.com/)
2. Create `.env.local` file in the root directory:
```bash
OPENAI_API_KEY=your_actual_openai_api_key_here
```
3. Restart the development server

**How it works:**
- Documents are parsed to extract text content
- Text is sent to OpenAI's GPT-4o-mini model for analysis
- AI generates structured business insights in JSON format
- Falls back to mock analysis if API key is not configured

**Supported AI Features:**
- Intelligent document parsing (PDF, Word, Excel, CSV, TXT)
- Context-aware business analysis
- Risk assessment with confidence scoring
- Actionable recommendations with priorities
- Professional manager-style insights

## Customization

### Extending AI Analysis
The AI analysis system is modular and can be extended:
- **Document Parser** (`/src/lib/documentParser.ts`): Add support for new file types
- **AI Analyzer** (`/src/lib/aiAnalyzer.ts`): Customize prompts or integrate different AI services
- **API Route** (`/src/app/api/analyze/route.ts`): Modify the analysis pipeline

### Styling
- Global styles: `/src/app/globals.css`
- Component styles: Tailwind classes in component files
- Custom animations: CSS keyframes in globals.css

### Adding File Types
Update the `allowedTypes` array in the API route and the `isValidFileType` function in the DocumentUpload component.

## Project Structure

```
src/
├── app/
│   ├── api/analyze/
│   │   └── route.ts          # Document analysis API
│   ├── globals.css           # Global styles and animations
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main application page
├── components/
│   ├── DocumentUpload.tsx   # File upload component
│   └── AnalysisDisplay.tsx  # Results display component
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit your changes: `git commit -m 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Future Enhancements

- [ ] Integration with real AI services (OpenAI, Claude)
- [ ] Advanced document parsing (OCR for images)
- [ ] User authentication and document history
- [ ] Batch document processing
- [ ] Custom analysis templates
- [ ] Export to different formats (PDF, Word)
- [ ] Real-time collaboration features

---

Built with ❤️ using Next.js and modern web technologies.
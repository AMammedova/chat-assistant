import { NextRequest, NextResponse } from 'next/server';
import { DocumentParser } from '@/lib/documentParser';
import AIAnalyzer, { AnalysisResult } from '@/lib/aiAnalyzer';
import { MultilingualAnalysisResult } from '@/lib/types';

// Real AI analysis function (multilingual)
async function analyzeDocumentWithAI(file: File, multilingual: boolean = true): Promise<AnalysisResult | MultilingualAnalysisResult> {
  try {
    // Step 1: Parse the document to extract text
    const parsedDoc = await DocumentParser.parseDocument(file);
    
    // Step 2: Initialize AI analyzer
    const aiAnalyzer = new AIAnalyzer();
    
    // Step 3: Perform AI analysis (multilingual or single language)
    if (multilingual) {
      const analysis = await aiAnalyzer.analyzeDocumentMultilingual(parsedDoc.text, parsedDoc.metadata);
      return analysis;
    } else {
      const analysis = await aiAnalyzer.analyzeDocument(parsedDoc.text, parsedDoc.metadata);
      return analysis;
    }
  } catch (error) {
    console.error('Document analysis error:', error);
    throw new Error(`Failed to analyze document: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('document') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Unsupported file type' },
        { status: 400 }
      );
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 10MB.' },
        { status: 400 }
      );
    }

    // Add some processing delay for better UX (simulate AI thinking time)
    const processingTime = Math.random() * 2000 + 1000;
    await new Promise(resolve => setTimeout(resolve, processingTime));

    // Check if multilingual analysis is requested
    const multilingual = formData.get('multilingual') === 'true';
    
    // Generate analysis using real AI
    const analysis = await analyzeDocumentWithAI(file, multilingual);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Internal server error during analysis' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { 
      message: 'Document analysis API endpoint. Use POST to analyze documents.',
      status: 'AI-powered analysis ready',
      supportedTypes: [
        'PDF (.pdf)',
        'Word Documents (.doc, .docx)',
        'Excel Spreadsheets (.xls, .xlsx)',
        'Text Files (.txt)',
        'CSV Files (.csv)'
      ]
    },
    { status: 200 }
  );
}
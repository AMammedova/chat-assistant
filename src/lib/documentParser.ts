import mammoth from 'mammoth';
import * as XLSX from 'xlsx';
// PDF parsing will be imported dynamically to avoid initialization issues

export interface ParsedDocument {
  text: string;
  metadata: {
    pages?: number;
    wordCount: number;
    fileType: string;
    fileName: string;
  };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export class DocumentParser {
  static async parseDocument(file: File): Promise<ParsedDocument> {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    switch (file.type) {
      case 'application/pdf':
        return await this.parsePDF(buffer, file.name);
      
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        return await this.parseDocx(buffer, file.name);
      
      case 'application/msword':
        return await this.parseDoc(buffer, file.name);
      
      case 'text/plain':
        return await this.parseText(buffer, file.name);
      
      case 'text/csv':
        return await this.parseCSV(buffer, file.name);
      
      case 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
      case 'application/vnd.ms-excel':
        return await this.parseExcel(buffer, file.name);
      
      default:
        throw new Error(`Unsupported file type: ${file.type}`);
    }
  }

  private static async parsePDF(buffer: Buffer, fileName: string): Promise<ParsedDocument> {
    try {
      // Dynamic import to avoid initialization issues
      const pdfParse = (await import('pdf-parse')).default;
      const data = await pdfParse(buffer);
      return {
        text: data.text,
        metadata: {
          pages: data.numpages,
          wordCount: data.text.split(/\s+/).length,
          fileType: 'PDF',
          fileName
        }
      };
    } catch (error) {
      throw new Error(`Failed to parse PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private static async parseDocx(buffer: Buffer, fileName: string): Promise<ParsedDocument> {
    try {
      const result = await mammoth.extractRawText({ buffer });
      const text = result.value;
      return {
        text,
        metadata: {
          wordCount: text.split(/\s+/).length,
          fileType: 'Word Document',
          fileName
        }
      };
    } catch (error) {
      throw new Error(`Failed to parse DOCX: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private static async parseDoc(buffer: Buffer, fileName: string): Promise<ParsedDocument> {
    // For .doc files, we'll use a simplified approach
    // In production, you might want to use a more sophisticated parser
    try {
      const text = buffer.toString('utf8');
      // Basic cleanup for .doc files
      const cleanText = text.replace(/[^\x20-\x7E\n\r]/g, ' ').replace(/\s+/g, ' ').trim();
      return {
        text: cleanText,
        metadata: {
          wordCount: cleanText.split(/\s+/).length,
          fileType: 'Word Document (Legacy)',
          fileName
        }
      };
    } catch (error) {
      throw new Error(`Failed to parse DOC: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private static async parseText(buffer: Buffer, fileName: string): Promise<ParsedDocument> {
    try {
      const text = buffer.toString('utf8');
      return {
        text,
        metadata: {
          wordCount: text.split(/\s+/).length,
          fileType: 'Text File',
          fileName
        }
      };
    } catch (error) {
      throw new Error(`Failed to parse text file: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private static async parseCSV(buffer: Buffer, fileName: string): Promise<ParsedDocument> {
    try {
      const csvText = buffer.toString('utf8');
      const lines = csvText.split('\n');
      const headers = lines[0]?.split(',') || [];
      
      // Convert CSV to readable text format
      let text = `CSV Data Analysis\n\nHeaders: ${headers.join(', ')}\n\n`;
      text += `Total Rows: ${lines.length - 1}\n`;
      text += `Sample Data:\n${lines.slice(0, 6).join('\n')}`;
      
      if (lines.length > 6) {
        text += `\n... and ${lines.length - 6} more rows`;
      }

      return {
        text,
        metadata: {
          wordCount: text.split(/\s+/).length,
          fileType: 'CSV File',
          fileName
        }
      };
    } catch (error) {
      throw new Error(`Failed to parse CSV: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private static async parseExcel(buffer: Buffer, fileName: string): Promise<ParsedDocument> {
    try {
      const workbook = XLSX.read(buffer, { type: 'buffer' });
      const sheetNames = workbook.SheetNames;
      
      let text = `Excel Workbook Analysis\n\nWorksheets: ${sheetNames.join(', ')}\n\n`;
      
      // Process first sheet
      if (sheetNames.length > 0) {
        const worksheet = workbook.Sheets[sheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        text += `Sheet: ${sheetNames[0]}\n`;
        text += `Rows: ${jsonData.length}\n`;
        text += `Columns: ${Math.max(...jsonData.map((row: any) => Array.isArray(row) ? row.length : 0))}\n\n`;
        
        // Add sample data
        text += 'Sample Data:\n';
        jsonData.slice(0, 5).forEach((row: any, index: number) => {
          if (Array.isArray(row)) {
            text += `Row ${index + 1}: ${row.join(', ')}\n`;
          }
        });
      }

      return {
        text,
        metadata: {
          wordCount: text.split(/\s+/).length,
          fileType: 'Excel Spreadsheet',
          fileName
        }
      };
    } catch (error) {
      throw new Error(`Failed to parse Excel file: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  static getWordCount(text: string): number {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  static truncateText(text: string, maxLength: number = 4000): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '... [truncated]';
  }
}

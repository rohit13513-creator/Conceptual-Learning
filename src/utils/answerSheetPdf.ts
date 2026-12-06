import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { PDFDocument } from 'pdf-lib';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

// Turns a student's photos (or a PDF) of a written answer sheet into PDF file(s) in the browser, so the server has nothing to
// convert and no outside service is used. Every page is shrunk to a clear but light picture; when a sheet is so long that one
// PDF would pass the size one upload may carry, it is cut into parts (each its own PDF) that the server joins by name.

export const SHEET_PART_LIMIT = 3.5 * 1024 * 1024; // the server takes up to 4 MB per part; this leaves room for the form wrapping
export const MAX_SHEET_PAGES = 60;
const MAX_SIDE = 1700;
const JPEG_QUALITY = 0.65;
const PAGE_WIDTH = 595; // points (A4 width)

async function canvasToJpeg(canvas: HTMLCanvasElement): Promise<Uint8Array> {
  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY));
  canvas.width = 0;
  canvas.height = 0;
  if (!blob) throw new Error('Could not prepare a page.');
  return new Uint8Array(await blob.arrayBuffer());
}

function newCanvas(w: number, h: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(w));
  canvas.height = Math.max(1, Math.round(h));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('This device cannot prepare the pages. Please try another browser.');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return { canvas, ctx };
}

// One photo: turned upright the way the phone saved it, shrunk, and re-saved as a JPEG.
async function photoToJpeg(file: File): Promise<{ jpg: Uint8Array; w: number; h: number }> {
  let source: ImageBitmap | HTMLImageElement;
  let url = '';
  try {
    source = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    url = URL.createObjectURL(file);
    const img = new Image();
    img.src = url;
    try { await img.decode(); } catch { URL.revokeObjectURL(url); throw new Error(`"${file.name}" could not be read as a photo.`); }
    source = img;
  }
  try {
    const sw = 'naturalWidth' in source ? source.naturalWidth : source.width;
    const sh = 'naturalHeight' in source ? source.naturalHeight : source.height;
    const scale = Math.min(1, MAX_SIDE / Math.max(sw, sh));
    const { canvas, ctx } = newCanvas(sw * scale, sh * scale);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    const w = canvas.width, h = canvas.height;
    return { jpg: await canvasToJpeg(canvas), w, h };
  } finally {
    if (url) URL.revokeObjectURL(url);
    if ('close' in source) source.close();
  }
}

export async function buildSheetParts(files: File[], onProgress?: (message: string) => void): Promise<File[]> {
  const parts: Uint8Array[] = [];
  let doc = await PDFDocument.create();
  let bytes = 0;
  let count = 0;
  let total = 0;
  const flush = async () => {
    if (count > 0) parts.push(await doc.save());
    doc = await PDFDocument.create();
    bytes = 0;
    count = 0;
  };
  const addPage = async (jpg: Uint8Array, w: number, h: number) => {
    total++;
    if (total > MAX_SHEET_PAGES) throw new Error(`An answer sheet can have up to ${MAX_SHEET_PAGES} pages.`);
    if (count > 0 && bytes + jpg.length + 3000 > SHEET_PART_LIMIT) await flush();
    const img = await doc.embedJpg(jpg);
    const pageHeight = PAGE_WIDTH * (h / w);
    doc.addPage([PAGE_WIDTH, pageHeight]).drawImage(img, { x: 0, y: 0, width: PAGE_WIDTH, height: pageHeight });
    bytes += jpg.length + 3000;
    count++;
  };

  for (const file of files) {
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    if (!isPdf) {
      onProgress?.(`Preparing page ${total + 1}...`);
      const { jpg, w, h } = await photoToJpeg(file);
      await addPage(jpg, w, h);
      continue;
    }
    const src = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
    try {
      for (let i = 1; i <= src.numPages; i++) {
        onProgress?.(`Preparing page ${total + 1}...`);
        const page = await src.getPage(i);
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: Math.min(MAX_SIDE / Math.max(base.width, base.height), 3) });
        const { canvas, ctx } = newCanvas(viewport.width, viewport.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        const w = canvas.width, h = canvas.height;
        const jpg = await canvasToJpeg(canvas);
        page.cleanup();
        await addPage(jpg, w, h);
      }
    } catch (e: any) {
      if (/pages\./.test(String(e?.message))) throw e;
      throw new Error(`"${file.name}" could not be opened as a PDF.`);
    } finally {
      await src.destroy();
    }
  }
  await flush();
  if (parts.length === 0) throw new Error('Please add at least one photo or PDF.');
  return parts.map((bytesOfPart, i) => new File([bytesOfPart], `answer-sheet-part-${i + 1}.pdf`, { type: 'application/pdf' }));
}

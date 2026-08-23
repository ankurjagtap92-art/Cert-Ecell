import * as htmlToImage from 'html-to-image';
import { jsPDF } from 'jspdf';

/**
 * Universal browser trigger to download a Blob or DataURL file
 */
export function triggerFileDownload(url: string, fileName: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  
  // Dispatch click
  link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));

  setTimeout(() => {
    try {
      document.body.removeChild(link);
    } catch {
      // ignore cleanup error
    }
  }, 500);
}

/**
 * Helper to get clean canvas/image dataUrl from element using html-to-image
 * Configured with skipFonts: true to prevent cross-origin stylesheet cssRules access errors.
 */
async function captureElementToDataUrl(elementId: string): Promise<string> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Certificate element with ID "${elementId}" not found in DOM`);
  }

  // Ensure document fonts are loaded before capturing
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font ready errors
    }
  }

  const options: Parameters<typeof htmlToImage.toPng>[1] = {
    quality: 0.98,
    pixelRatio: 2.5, // Crisp 2.5x high resolution
    backgroundColor: '#ffffff',
    cacheBust: true,
    skipFonts: true, // Prevents "Failed to read the 'cssRules' property from 'CSSStyleSheet'" CORS security error
    style: {
      transform: 'none',
      margin: '0 auto',
    },
  };

  try {
    const dataUrl = await htmlToImage.toPng(element, options);
    return dataUrl;
  } catch (err) {
    console.warn('htmlToImage.toPng attempt failed, trying toBlob with skipFonts...', err);
    try {
      const blob = await htmlToImage.toBlob(element, options);
      if (!blob) throw new Error('Blob generation resulted in null');
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (fallbackErr) {
      console.error('All image rasterization strategies failed', fallbackErr);
      throw fallbackErr;
    }
  }
}

/**
 * Download certificate as high-resolution PNG
 */
export async function downloadCertificateAsPNG(
  elementId: string,
  fileName: string
): Promise<{ success: boolean; dataUrl: string }> {
  const fullFileName = fileName.endsWith('.png') ? fileName : `${fileName}.png`;
  
  const dataUrl = await captureElementToDataUrl(elementId);

  // Trigger download directly
  triggerFileDownload(dataUrl, fullFileName);

  return { success: true, dataUrl };
}

/**
 * Download certificate as high-resolution standard A4 Landscape PDF
 */
export async function downloadCertificateAsPDF(
  elementId: string,
  fileName: string
): Promise<{ success: boolean; dataUrl: string }> {
  const fullPdfName = fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`;

  const imgData = await captureElementToDataUrl(elementId);

  // A4 Landscape standard: 297mm x 210mm
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');

  // Attempt direct pdf.save
  try {
    pdf.save(fullPdfName);
  } catch (saveErr) {
    console.warn('pdf.save direct trigger failed, falling back to Blob download...', saveErr);
    const pdfBlob = pdf.output('blob');
    const blobUrl = URL.createObjectURL(pdfBlob);
    triggerFileDownload(blobUrl, fullPdfName);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
  }

  return { success: true, dataUrl: imgData };
}

export function printCertificate(): void {
  window.print();
}

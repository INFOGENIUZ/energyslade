import pptxgen from 'pptxgenjs';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Presentation, Slide } from '../types/presentation';

// Export to PPTX
export async function exportToPPTX(presentation: Presentation): Promise<void> {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.title = presentation.title;
  pptx.author = 'SlideGenius AI';
  pptx.company = 'SlideGenius Presentation Platform';

  const theme = presentation.design;
  const isDark = theme.isDark;
  const bgColor = theme.backgroundColor.replace('#', '');
  const textColor = theme.textColor.replace('#', '');
  const primaryColor = theme.primaryColor.replace('#', '');
  const surfaceColor = theme.surfaceColor.replace('#', '');

  presentation.slides.forEach((slide, index) => {
    const pptxSlide = pptx.addSlide();
    pptxSlide.background = { color: bgColor };

    // Slide category / section tag
    if (slide.content.categoryBadge) {
      pptxSlide.addText(slide.content.categoryBadge.toUpperCase(), {
        x: 0.8,
        y: 0.5,
        w: 5.0,
        h: 0.3,
        fontSize: 10,
        color: primaryColor,
        bold: true,
      });
    }

    // Slide Title
    pptxSlide.addText(slide.content.title, {
      x: 0.8,
      y: 0.8,
      w: 8.5,
      h: 0.8,
      fontSize: 24,
      fontFace: 'Arial',
      color: textColor,
      bold: true,
    });

    // Subtitle
    if (slide.content.subtitle) {
      pptxSlide.addText(slide.content.subtitle, {
        x: 0.8,
        y: 1.6,
        w: 8.5,
        h: 0.4,
        fontSize: 14,
        color: isDark ? '94a3b8' : '64748b',
      });
    }

    // Body
    let yPos = 2.2;
    if (slide.content.body) {
      pptxSlide.addText(slide.content.body, {
        x: 0.8,
        y: yPos,
        w: 8.5,
        h: 0.8,
        fontSize: 13,
        color: textColor,
      });
      yPos += 0.9;
    }

    // Bullet points
    if (slide.content.bulletPoints && slide.content.bulletPoints.length > 0) {
      const bullets = slide.content.bulletPoints.map(b => ({
        text: b,
        options: { fontSize: 12, color: textColor, bullet: true },
      }));
      pptxSlide.addText(bullets, {
        x: 0.8,
        y: yPos,
        w: 8.5,
        h: 2.0,
      });
    }

    // Cards representation
    if (slide.content.cards && slide.content.cards.length > 0) {
      const cardWidth = 8.5 / slide.content.cards.length - 0.2;
      slide.content.cards.forEach((card, cIdx) => {
        const xPos = 0.8 + cIdx * (cardWidth + 0.2);
        pptxSlide.addShape(pptx.ShapeType.rect, {
          x: xPos,
          y: yPos,
          w: cardWidth,
          h: 2.5,
          fill: { color: surfaceColor },
          line: { color: isDark ? '334155' : 'cbd5e1', width: 1 },
        });

        pptxSlide.addText(card.title, {
          x: xPos + 0.15,
          y: yPos + 0.2,
          w: cardWidth - 0.3,
          h: 0.5,
          fontSize: 13,
          bold: true,
          color: textColor,
        });

        pptxSlide.addText(card.description, {
          x: xPos + 0.15,
          y: yPos + 0.7,
          w: cardWidth - 0.3,
          h: 1.5,
          fontSize: 10,
          color: isDark ? 'a1a1aa' : '475569',
        });
      });
    }

    // Statistics layout
    if (slide.content.statistic) {
      pptxSlide.addText(slide.content.statistic.value, {
        x: 0.8,
        y: 2.4,
        w: 4.5,
        h: 1.2,
        fontSize: 48,
        bold: true,
        color: primaryColor,
      });

      pptxSlide.addText(slide.content.statistic.label, {
        x: 0.8,
        y: 3.6,
        w: 4.5,
        h: 0.6,
        fontSize: 16,
        bold: true,
        color: textColor,
      });
    }

    // Quote
    if (slide.content.quote) {
      pptxSlide.addText(slide.content.quote.text, {
        x: 1.5,
        y: 2.5,
        w: 7.0,
        h: 1.5,
        fontSize: 18,
        italic: true,
        color: textColor,
      });

      pptxSlide.addText(`— ${slide.content.quote.author} (${slide.content.quote.role || ''})`, {
        x: 1.5,
        y: 4.2,
        w: 7.0,
        h: 0.5,
        fontSize: 12,
        bold: true,
        color: primaryColor,
      });
    }

    // Speaker notes
    if (slide.content.speakerNotes) {
      pptxSlide.addNotes(slide.content.speakerNotes);
    }
  });

  await pptx.writeFile({ fileName: `${presentation.title.replace(/\s+/g, '_')}.pptx` });
}

// Export DOM element to PDF
export async function exportToPDF(containerId: string, title: string): Promise<void> {
  const element = document.getElementById(containerId);
  if (!element) {
    throw new Error('Slide container element not found');
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: null,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [canvas.width, canvas.height],
  });

  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
  pdf.save(`${title.replace(/\s+/g, '_')}.pdf`);
}

// Export single slide to PNG
export async function exportSlideToPNG(elementId: string, filename: string): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('Slide element not found');
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: null,
  });

  const link = document.createElement('a');
  link.download = `${filename}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// Export raw JSON
export function exportToJSON(presentation: Presentation): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(presentation, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `${presentation.title.replace(/\s+/g, '_')}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

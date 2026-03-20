import { jsPDF } from 'jspdf';

// Helper to get risk color for PDF
const getRiskColor = (percentage) => {
  if (percentage <= 30) return [34, 197, 94]; // green-500
  if (percentage <= 69) return [249, 115, 22]; // orange-500
  return [239, 68, 68]; // red-500
};

const getRiskColorHex = (percentage) => {
  if (percentage <= 30) return '#22C55E';
  if (percentage <= 69) return '#f97316';
  return '#ef4444';
};

const getRiskBgColor = (percentage) => {
  if (percentage <= 30) return [240, 253, 244]; // green-50
  if (percentage <= 69) return [255, 251, 235]; // orange-50
  return [254, 242, 242]; // red-50
};

// Draw a simple gauge bar instead of arc
const drawGaugeBar = (doc, centerX, centerY, width, height, percentage, color) => {
  const halfWidth = width / 2;
  
  // Background bar (gray, rounded)
  doc.setFillColor(229, 231, 235);
  doc.roundedRect(centerX - halfWidth, centerY - height/2, width, height, height/2, height/2, 'F');
  
  // Foreground bar (colored, based on percentage)
  const fillWidth = (percentage / 100) * width;
  doc.setFillColor(color[0], color[1], color[2]);
  if (fillWidth > height) {
    doc.roundedRect(centerX - halfWidth, centerY - height/2, fillWidth, height, height/2, height/2, 'F');
  }
};

export const generateAMLReportPDF = (reportData, walletStats) => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  let y = 20;
  
  const riskColor = getRiskColor(reportData.riskPercentage);
  const riskColorHex = getRiskColorHex(reportData.riskPercentage);
  const riskBgColor = getRiskBgColor(reportData.riskPercentage);
  
  // Header with Trust Wallet logo text
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, 25, 'F');
  doc.setFontSize(16);
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'bold');
  doc.text('Trust Wallet', pageWidth / 2, 15, { align: 'center' });
  
  // Draw header line
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.5);
  doc.line(margin, 25, pageWidth - margin, 25);
  
  y = 35;
  
  // Risk Gauge Section Background
  doc.setFillColor(riskBgColor[0], riskBgColor[1], riskBgColor[2]);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 60, 5, 5, 'F');
  
  // Draw gauge bar instead of arc
  const gaugeCenterX = pageWidth / 2;
  const gaugeY = y + 30;
  drawGaugeBar(doc, gaugeCenterX, gaugeY, 80, 10, reportData.riskPercentage, riskColor);
  
  // Risk percentage below gauge
  doc.setFontSize(32);
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'bold');
  doc.text(`${reportData.riskPercentage}%`, gaugeCenterX, gaugeY + 20, { align: 'center' });
  
  // Risk level text
  doc.setFontSize(14);
  doc.setTextColor(riskColor[0], riskColor[1], riskColor[2]);
  doc.setFont('helvetica', 'bold');
  doc.text(reportData.riskLevel, pageWidth / 2, y + 55, { align: 'center' });
  
  // Legend
  y = 105;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'normal');
  
  const legendItems = [
    { color: [34, 197, 94], label: '0 - 30' },
    { color: [249, 115, 22], label: '31 - 69' },
    { color: [239, 68, 68], label: '70 - 100' }
  ];
  
  let legendX = pageWidth / 2 - 50;
  legendItems.forEach((item) => {
    doc.setFillColor(item.color[0], item.color[1], item.color[2]);
    doc.circle(legendX, y - 2, 2, 'F');
    doc.text(item.label, legendX + 6, y);
    legendX += 35;
  });
  
  y = 120;
  
  // Wallet Info Section
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 35, 3, 3, 'F');
  doc.setDrawColor(229, 231, 235);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 35, 3, 3, 'S');
  
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'bold');
  doc.text('AML report for a wallet:', margin + 5, y + 10);
  
  doc.setFont('courier', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(55, 65, 81);
  const addressLines = doc.splitTextToSize(reportData.walletAddress, pageWidth - margin * 2 - 10);
  doc.text(addressLines, margin + 5, y + 20);
  
  y = 165;
  
  // Helper function to draw section
  const drawSection = (title, items, titleColor) => {
    // Check if we need a new page
    if (y > 250) {
      doc.addPage();
      y = 20;
    }
    
    // Section background
    doc.setFillColor(255, 255, 255);
    const sectionHeight = 20 + Object.keys(items).length * 12;
    doc.roundedRect(margin, y, pageWidth - margin * 2, sectionHeight, 3, 3, 'F');
    doc.setDrawColor(229, 231, 235);
    doc.roundedRect(margin, y, pageWidth - margin * 2, sectionHeight, 3, 3, 'S');
    
    // Title
    doc.setFontSize(13);
    doc.setTextColor(titleColor[0], titleColor[1], titleColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.text(title, margin + 5, y + 10);
    
    // Items
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'normal');
    
    let itemY = y + 22;
    const itemKeys = Object.keys(items);
    itemKeys.forEach((key, index) => {
      doc.setFont('helvetica', 'normal');
      doc.text(`${key}:`, margin + 5, itemY);
      
      doc.setFont('helvetica', 'bold');
      const value = items[key];
      // Align value to right
      const valueWidth = doc.getTextWidth(value);
      doc.text(value, pageWidth - margin - 5 - valueWidth, itemY);
      
      // Separator line
      if (index < itemKeys.length - 1) {
        doc.setDrawColor(229, 231, 235);
        doc.setLineWidth(0.3);
        doc.line(margin + 5, itemY + 3, pageWidth - margin - 5, itemY + 3);
      }
      
      itemY += 12;
    });
    
    y += sectionHeight + 8;
  };
  
  // Trusted sources (green)
  drawSection('Trusted sources:', reportData.trustedSources, [34, 197, 94]);
  
  // Suspicious sources (orange)
  drawSection('Suspicious sources:', reportData.suspiciousSources, [249, 115, 22]);
  
  // Dangerous sources (red)
  drawSection('Dangerous sources:', reportData.dangerousSources, [239, 68, 68]);
  
  // Footer with date
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  
  doc.setFontSize(9);
  doc.setTextColor(156, 163, 175);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated on ${dateStr}`, pageWidth / 2, 285, { align: 'center' });
  
  return doc;
};

export const downloadPDF = (doc, filename) => {
  doc.save(filename);
};

export const sharePDF = async (doc, filename, title, text) => {
  // Generate PDF as blob
  const pdfBlob = doc.output('blob');
  const file = new File([pdfBlob], filename, { type: 'application/pdf' });
  
  // Check if Web Share API supports files
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: title,
        text: text,
        files: [file]
      });
      return { success: true, method: 'native' };
    } catch (error) {
      if (error.name === 'AbortError') {
        return { success: false, error: 'User cancelled sharing' };
      }
      console.error('Error sharing:', error);
      // Fall through to fallback
    }
  }
  
  // Fallback: download the file
  const url = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  return { success: true, method: 'download' };
};

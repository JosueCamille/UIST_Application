export function printElementById(elementId: string, title = 'Document UIST') {
  const element = document.getElementById(elementId);
  if (!element) {
    alert('Document introuvable pour impression.');
    return;
  }

  const printWindow = window.open('', '_blank', 'width=900,height=1200');
  if (!printWindow) {
    alert('Veuillez autoriser les fenetres popup pour imprimer ce document.');
    return;
  }

  const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
    .map(node => node.outerHTML)
    .join('\n');

  printWindow.document.write(`
    <!doctype html>
    <html lang="fr">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${title}</title>
        ${styles}
        <style>
          @page { size: A4; margin: 0; }
          html {
            width: 210mm;
            min-height: 297mm;
            background: white;
          }
          body {
            margin: 0;
            background: white;
            color: #0f172a;
            width: 210mm;
            min-height: 297mm;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          #print-document-root {
            width: 210mm;
            min-height: 297mm;
            margin: 0;
            background: white;
            box-sizing: border-box;
          }
          #print-document-root > * {
            width: 210mm !important;
            max-width: none !important;
            min-height: 297mm !important;
            margin: 0 !important;
            box-sizing: border-box !important;
            box-shadow: none !important;
          }
          #receipt-printable {
            padding: 18mm !important;
            font-size: 13px !important;
            line-height: 1.7 !important;
          }
          #pv-printable,
          #bulletin_pdf_area,
          .printable-releve {
            padding: 12mm !important;
          }
          table {
            page-break-inside: auto;
          }
          tr {
            page-break-inside: avoid;
            page-break-after: auto;
          }
        </style>
      </head>
      <body>
        <main id="print-document-root">${element.outerHTML}</main>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();

  window.setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 250);
}

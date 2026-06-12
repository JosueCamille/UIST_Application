type ExportRow = Record<string, string | number | boolean | null | undefined>;

function safeFileName(name: string) {
  return name
    .trim()
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '-')
    .toLowerCase();
}

export function downloadTextFile(fileName: string, content: string, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = safeFileName(fileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function exportRowsToCsv(fileName: string, rows: ExportRow[]) {
  if (rows.length === 0) {
    downloadTextFile(`${fileName}.csv`, 'Aucune donnee disponible', 'text/csv;charset=utf-8');
    return;
  }

  const headers = Object.keys(rows[0]);
  const escape = (value: unknown) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const csv = [
    headers.map(escape).join(';'),
    ...rows.map(row => headers.map(header => escape(row[header])).join(';'))
  ].join('\n');

  downloadTextFile(`${fileName}.csv`, `\ufeff${csv}`, 'text/csv;charset=utf-8');
}

export function exportRowsToExcel(fileName: string, rows: ExportRow[]) {
  const headers = rows[0] ? Object.keys(rows[0]) : ['Information'];
  const bodyRows = rows.length > 0 ? rows : [{ Information: 'Aucune donnee disponible' }];
  const html = `
    <html>
      <head><meta charset="utf-8" /></head>
      <body>
        <table border="1">
          <thead>
            <tr>${headers.map(header => `<th>${header}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${bodyRows.map(row => `
              <tr>${headers.map(header => `<td>${String(row[header] ?? '')}</td>`).join('')}</tr>
            `).join('')}
          </tbody>
        </table>
      </body>
    </html>
  `;

  downloadTextFile(`${fileName}.xls`, html, 'application/vnd.ms-excel;charset=utf-8');
}

export function printHtmlDocument(title: string, html: string, orientation: 'portrait' | 'landscape' = 'portrait') {
  const printWindow = window.open('', '_blank', 'width=1100,height=800');
  if (!printWindow) {
    alert('Veuillez autoriser les fenetres popup pour imprimer ce document.');
    return;
  }

  printWindow.document.write(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${title}</title>
        <style>
          @page { size: A4 ${orientation}; margin: 0; }
          * { box-sizing: border-box; }
          html, body { margin: 0; background: #fff; color: #0f172a; font-family: "Segoe UI", Arial, sans-serif; }
          body { width: ${orientation === 'landscape' ? '297mm' : '210mm'}; min-height: ${orientation === 'landscape' ? '210mm' : '297mm'}; padding: 12mm; }
          table { width: 100%; border-collapse: collapse; font-size: 11px; }
          th, td { border: 1px solid #cbd5e1; padding: 6px; text-align: left; vertical-align: top; }
          th { background: #f1f5f9; font-weight: 700; }
          h1, h2, h3, p { margin-top: 0; }
          .header { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #0f172a; padding-bottom: 8px; margin-bottom: 14px; }
          .logo { max-height: 52px; max-width: 120px; object-fit: contain; }
          .muted { color: #64748b; font-size: 11px; }
        </style>
      </head>
      <body>${html}</body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 250);
}

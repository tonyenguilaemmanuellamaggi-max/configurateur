const PDFDocument = require('pdfkit');

module.exports = (config) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    let buffers = [];
    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => resolve(Buffer.concat(buffers)));

    doc.fontSize(25).text('PC Configuration');
    doc.text(`Name: ${config.name || 'Untitled'}`);
    doc.text('Components:');
    config.components.forEach(comp => {
      doc.text(`- ${comp.title} (${comp.brand})`);
    });
    doc.end();
  });
};
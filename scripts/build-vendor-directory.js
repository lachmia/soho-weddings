// Builds the Recommended Vendor Directory (Word) from data/vendors/.
// Usage: NODE_PATH=<node_modules> node scripts/build-vendor-directory.js "output/<file>.docx"
// Style: the approved Soho template (see CLAUDE.md section 5). Never edit the output by hand.
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, ExternalHyperlink,
  AlignmentType, WidthType, BorderStyle, ShadingType, Footer, PageNumber, VerticalAlign,
  TableLayoutType } = require('docx');

const ROOT = path.join(__dirname, '..');
const VDIR = path.join(ROOT, 'data', 'vendors');

// ---- Data: published vendors only, in category order ----
const cats = yaml.load(fs.readFileSync(path.join(VDIR, 'categories.yaml'), 'utf8')).categories;
const data = cats.map(c => {
  const dir = path.join(VDIR, c.id);
  const vendors = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.yaml'))
    .map(f => yaml.load(fs.readFileSync(path.join(dir, f), 'utf8')))
    .filter(v => v.status === 'active' && v.show_in_directory)
    .sort((a, b) => (a.order || 0) - (b.order || 0)) : [];
  return { cat: c.name, intro: c.intro, vendors };
}).filter(c => c.vendors.length);

// ---- Style ----
const BODY = "Red Hat Display", SERIF = "Cormorant Garamond", TITLE = "The Seasons";
const INK = "2B2B2B", LABEL = "3A3A3A", LINK = "1155CC", BEIGE = "EFEBE5", LINE = "6B6B6B";
const PAGE_W = 11906, MARGIN = 1080, TW = PAGE_W - 2 * MARGIN; // A4 portrait
const C1 = 4380, C2 = TW - C1;
const b = { style: BorderStyle.SINGLE, size: 6, color: LINE };
const borders = { top: b, bottom: b, left: b, right: b };
const noB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const cellM = { top: 90, bottom: 90, left: 140, right: 140 };

const run = (t, o = {}) => new TextRun({ text: t, font: o.font || BODY, size: o.size || 19, color: o.color || INK,
  bold: o.bold, italics: o.italics, characterSpacing: o.cs });
const href = (url) => url.startsWith('http') ? url : 'https://' + url;
const linkRun = (text, url) => new ExternalHyperlink({ link: url,
  children: [new TextRun({ text, font: BODY, size: 19, color: LINK, underline: {} })] });

function infoLine(label, value) {
  if (!value) return null; // blank details are left out
  const kids = [run(label.toUpperCase() + "  ", { size: 15, color: LABEL, cs: 20 })];
  if (label === 'Email') kids.push(linkRun(value, 'mailto:' + value));
  else if (label === 'Web') kids.push(linkRun(value, href(value)));
  else if (label === 'Instagram') kids.push(linkRun(value, 'https://instagram.com/' + value.replace(/^@/, '')));
  else kids.push(run(value));
  return new Paragraph({ spacing: { after: 40 }, children: kids });
}

function vendorRow(v) {
  const left = [
    new Paragraph({ spacing: { after: 60 }, keepNext: true, children: [run(v.company, { size: 23, color: "111111" })] }),
    new Paragraph({ spacing: { after: 0, line: 264 }, children: [run(v.summary || '', { size: 18 })] }),
  ];
  const right = [
    infoLine('Contact', v.contact_name), infoLine('Phone', v.phone), infoLine('Email', v.email),
    infoLine('Web', v.website), infoLine('Instagram', v.instagram), infoLine('Distance', v.distance_from_soho),
    v.soho_comments ? new Paragraph({ spacing: { before: 60, after: 0, line: 264 }, children: [
      run("SOHO COMMENT  ", { size: 15, color: LABEL, cs: 20 }), run(v.soho_comments, { size: 19 })] }) : null,
  ].filter(Boolean);
  return new TableRow({ cantSplit: true, children: [
    new TableCell({ borders, width: { size: C1, type: WidthType.DXA }, margins: cellM, children: left }),
    new TableCell({ borders, width: { size: C2, type: WidthType.DXA }, margins: cellM, children: right }),
  ]});
}

function categoryTable(c) {
  const head = new TableRow({ cantSplit: true, tableHeader: true, children: [ new TableCell({ columnSpan: 2, borders,
    width: { size: TW, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 100, right: 100 },
    children: [ new Paragraph({ shading: { type: ShadingType.CLEAR, fill: BEIGE, color: "auto" }, keepNext: true,
      spacing: { before: 40, after: 40 }, indent: { left: 60 },
      children: [run(c.cat.toUpperCase(), { size: 24, cs: 40, color: "222222" })] }) ] }) ]});
  const intro = new TableRow({ cantSplit: true, children: [ new TableCell({ columnSpan: 2, borders,
    width: { size: TW, type: WidthType.DXA }, margins: cellM,
    children: [ new Paragraph({ keepNext: true, children: [run(c.intro, { font: SERIF, italics: true, size: 23 })] }) ] }) ]});
  return new Table({ width: { size: TW, type: WidthType.DXA }, columnWidths: [C1, C2], layout: TableLayoutType.FIXED,
    rows: [head, intro, ...c.vendors.map(vendorRow)] });
}

// ---- Masthead ----
const logo = fs.readFileSync(path.join(ROOT, 'templates', 'soho-logo.png'));
const nb = { top: noB, bottom: noB, left: noB, right: noB };
const headerTbl = new Table({ width: { size: TW, type: WidthType.DXA }, columnWidths: [2600, TW - 2600], layout: TableLayoutType.FIXED,
  borders: { ...nb, insideHorizontal: noB, insideVertical: noB },
  rows: [ new TableRow({ children: [
    new TableCell({ width: { size: 2600, type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER, borders: nb,
      children: [ new Paragraph({ children: [ new ImageRun({ type: 'png', data: logo, transformation: { width: 150, height: 93 } }) ] }) ] }),
    new TableCell({ width: { size: TW - 2600, type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER, borders: nb,
      children: [
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [run("RECOMMENDED", { font: TITLE, size: 52, cs: 120, color: "222222" })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [run("VENDOR DIRECTORY", { font: TITLE, size: 52, cs: 120, color: "222222" })] }),
      ] }),
  ]})]});

const introP = (t) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 140 }, indent: { left: 500, right: 500 },
  children: [run(t, { font: SERIF, italics: true, size: 24 })] });

const children = [
  headerTbl,
  new Paragraph({ spacing: { after: 160 }, children: [] }),
  introP("At Soho Estate, your wedding is completely your choice – and that includes the people who help bring it to life. Over many weddings we’ve come to know, trust and love working with some wonderful local professionals."),
  introP("Below are our recommended vendors, grouped by category. You book and arrange each service directly with your chosen vendor. If you have someone else in mind, that’s perfectly OK – we love working with everyone."),
  new Paragraph({ spacing: { after: 200 }, children: [] }),
];
data.forEach(c => {
  children.push(categoryTable(c));
  children.push(new Paragraph({ spacing: { after: 220 }, children: [] }));
});
children.push(new Paragraph({ spacing: { before: 80 }, children: [run("Vendors are independent businesses and are not operated by Soho Estate. Details, offers and pricing are a guide only – please confirm directly when booking. Your Soho Event Manager is always happy to help with introductions and coordination.", { italics: true, size: 17 })] }));

const footer = new Footer({ children: [ new Paragraph({ alignment: AlignmentType.RIGHT, children: [
  run("Soho Estate – Recommended Vendor Directory   ", { size: 16 }), new TextRun({ children: [PageNumber.CURRENT], font: BODY, size: 20, color: INK }) ] }) ] });

const doc = new Document({
  creator: "Soho Estate", title: "Soho Estate – Recommended Vendor Directory",
  styles: { default: { document: { run: { font: BODY, size: 19, color: INK } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 900, bottom: 900, left: MARGIN, right: MARGIN, footer: 400 } } },
    footers: { default: footer }, children }],
});
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(process.argv[2], buf);
  console.log(`ok: ${data.length} categories, ${data.reduce((n, c) => n + c.vendors.length, 0)} vendors`);
});

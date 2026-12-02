import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  HeightRule,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
  type ITableBordersOptions,
  type ParagraphChild,
} from "docx";
import { DARTA_NO, KYM_PAGES, ORG, type Block, type Cell, type Item } from "./kym-schema";
import { safeFileNamePart, sanitizeValues } from "./kym-sanitize";

export type KYMValues = Record<string, string>;

const CONTENT_W = 9794; // A4 width (11906) minus 1056 side margins, in twips
const SIDE_MARGIN = 1056;
const LINE = 280;
const SIZE = 19;
const FONT = { ascii: "Arial", hAnsi: "Arial", cs: "Nirmala UI", eastAsia: "Nirmala UI" };
const SYMBOL_FONT = { ascii: "Segoe UI Symbol", hAnsi: "Segoe UI Symbol", cs: "Segoe UI Symbol", eastAsia: "Segoe UI Symbol" };

const NO_BORDER = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" } as const;
const NO_BORDERS: ITableBordersOptions = {
  top: NO_BORDER,
  bottom: NO_BORDER,
  left: NO_BORDER,
  right: NO_BORDER,
  insideHorizontal: NO_BORDER,
  insideVertical: NO_BORDER,
};
const LINE_BORDER = { style: BorderStyle.SINGLE, size: 4, color: "000000" } as const;
const GRID_BORDERS: ITableBordersOptions = {
  top: LINE_BORDER,
  bottom: LINE_BORDER,
  left: LINE_BORDER,
  right: LINE_BORDER,
  insideHorizontal: LINE_BORDER,
  insideVertical: LINE_BORDER,
};

const dxa = (pct: number, total = CONTENT_W) => Math.round((pct / 100) * total);

const run = (text: string, o: { bold?: boolean; size?: number; underline?: boolean; font?: typeof FONT; color?: string; border?: boolean } = {}) =>
  new TextRun({
    text,
    font: o.font ?? FONT,
    size: o.size ?? SIZE,
    bold: o.bold,
    color: o.color,
    underline: o.underline ? {} : undefined,
    border: o.border ? { style: BorderStyle.SINGLE, size: 4, color: "000000", space: 1 } : undefined,
  });

const box = (on: boolean) => run(on ? "☒" : "☐", { font: SYMBOL_FONT, size: 26 });

const dots = (n: number) => ".".repeat(n);

const para = (children: ParagraphChild[], o: { pad?: number; align?: (typeof AlignmentType)[keyof typeof AlignmentType]; before?: number; after?: number; keepNext?: boolean } = {}) =>
  new Paragraph({
    children,
    alignment: o.align,
    indent: o.pad ? { left: o.pad } : undefined,
    keepNext: o.keepNext,
    spacing: { before: o.before ?? 0, after: o.after ?? 0, line: LINE, lineRule: "exact" },
  });

const blank = (lines = 1) => new Paragraph({ spacing: { line: Math.round(lines * LINE * 0.6), lineRule: "exact" }, children: [] });

function itemRuns(it: Item, v: KYMValues): ParagraphChild[] {
  const sp = () => run("  ");
  switch (it.t) {
    case "txt":
      return [run(it.text, { bold: it.b }), sp()];
    case "in":
      return [run(`${it.label} `), run(v[it.id] ?? "", { underline: !!v[it.id] }), sp()];
    case "chk":
      return [run(it.label ? `${it.label} ` : ""), box(v[it.id] === "1"), sp()];
    case "opt": {
      const out: ParagraphChild[] = [run(it.label)];
      if (it.detail) {
        const d = v[`${it.id}.d`];
        out.push(run(` (${it.detail}`), d ? run(d, { underline: true }) : run(dots(14)), run(")"));
      }
      out.push(run(" "), box(v[it.id] === "1"), sp());
      return out;
    }
    case "box": {
      const val = v[it.id] ?? "";
      return [run(`${it.label} `), run(`\u00A0${val || "\u00A0".repeat(16)}\u00A0`, { border: true }), sp()];
    }
  }
}

function plainTable(widths: number[], cells: ParagraphChild[][], pad = 0, total = CONTENT_W) {
  const cols = widths.map((w) => dxa(w));
  cols[cols.length - 1] = total - cols.slice(0, -1).reduce((x, y) => x + y, 0);
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: cols,
    layout: TableLayoutType.FIXED,
    borders: NO_BORDERS,
    rows: [
      new TableRow({
        children: cells.map(
          (children, i) =>
            new TableCell({
              width: { size: cols[i], type: WidthType.DXA },
              borders: NO_BORDERS,
              margins: { top: 0, bottom: 0, left: i === 0 ? dxa(pad) : 0, right: 40 },
              verticalAlign: VerticalAlign.BOTTOM,
              children: [para(children)],
            }),
        ),
      }),
    ],
  });
}

const fillerAfterTable = () => new Paragraph({ spacing: { line: 20, lineRule: "exact" }, children: [] });

function gridTable(b: Extract<Block, { k: "table" }>, v: KYMValues, boldHead: boolean) {
  const total = dxa(b.w);
  const cols = b.widths.map((w) => dxa(w, total));
  const cellFor = (cell: Cell, r: number, c: number): ParagraphChild[] => {
    const val = v[`${b.id}.${r}.${c}`] ?? "";
    if (cell === null) return [run(val)];
    if (typeof cell === "string") return [run(cell)];
    if ("b" in cell) return [run(cell.b, { bold: true })];
    return [run(`${cell.s} `), run(val)];
  };
  const mk = (children: ParagraphChild[], i: number, centered: boolean) =>
    new TableCell({
      width: { size: cols[i], type: WidthType.DXA },
      margins: { top: 0, bottom: 0, left: 60, right: 60 },
      verticalAlign: VerticalAlign.CENTER,
      children: [para(children, { align: centered ? AlignmentType.CENTER : undefined })],
    });
  const numCols = new Set([0, b.id === "t382" ? 4 : -1]);
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: cols,
    layout: TableLayoutType.FIXED,
    indent: { size: dxa(b.pad), type: WidthType.DXA },
    borders: GRID_BORDERS,
    rows: [
      new TableRow({
        height: { value: 300, rule: HeightRule.ATLEAST },
        cantSplit: true,
        children: b.head.map((h, i) => mk([run(h, { bold: boldHead })], i, true)),
      }),
      ...b.rows.map(
        (r, ri) =>
          new TableRow({
            height: { value: 300, rule: HeightRule.ATLEAST },
            cantSplit: true,
            children: r.map((cell, ci) => mk(cellFor(cell, ri, ci), ci, numCols.has(ci))),
          }),
      ),
    ],
  });
}

type Assets = { logo: Uint8Array; qr: Uint8Array; photo: Uint8Array | null; photoType: "png" | "jpg" | "gif" | "bmp" };

function header(a: Assets): (Paragraph | Table)[] {
  const logoW = dxa(14);
  const textW = CONTENT_W - logoW;
  const center = AlignmentType.CENTER;
  const title = new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: [logoW, textW],
    layout: TableLayoutType.FIXED,
    borders: NO_BORDERS,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: logoW, type: WidthType.DXA },
            borders: NO_BORDERS,
            margins: { top: 0, bottom: 0, left: 0, right: 0 },
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                children: [new ImageRun({ type: "png", data: a.logo, transformation: { width: 88, height: 85 }, altText: { name: "logo", title: "logo", description: "Janasagar logo" } })],
              }),
            ],
          }),
          new TableCell({
            width: { size: textW, type: WidthType.DXA },
            borders: NO_BORDERS,
            margins: { top: 0, bottom: 0, left: 0, right: logoW },
            children: [
              new Paragraph({ alignment: center, spacing: { line: 520, lineRule: "exact" }, children: [run(ORG.nameNe, { bold: true, size: 38 })] }),
              new Paragraph({ alignment: center, spacing: { line: 360, lineRule: "exact" }, children: [run(ORG.nameEn, { bold: true, size: 28 })] }),
              new Paragraph({ alignment: center, spacing: { line: 300, lineRule: "exact" }, children: [run(ORG.address, { bold: true, size: 22 })] }),
              new Paragraph({
                alignment: center,
                spacing: { line: 300, lineRule: "exact" },
                children: [
                  run("इमेल : ", { bold: true, size: 20 }),
                  new ExternalHyperlink({ link: `mailto:${ORG.email}`, children: [run(ORG.email, { bold: true, size: 20, color: "0000EE", underline: true })] }),
                  run(`, वेब :${ORG.web}`, { bold: true, size: 20 }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  return [
    para([run(`दर्ता नं. ${DARTA_NO}`, { bold: true })], { align: AlignmentType.RIGHT }),
    title,
    new Paragraph({
      alignment: center,
      spacing: { before: 200, after: 160, line: 340, lineRule: "exact" },
      shading: { type: ShadingType.CLEAR, color: "auto", fill: "000000" },
      children: [run(`${ORG.title} `, { bold: true, size: 26, color: "FFFFFF" }), run(ORG.titleEn, { bold: true, size: 24, color: "FFFFFF" })],
    }),
  ];
}

function photoBox(a: Assets) {
  const w = 1330;
  const h = 1560;
  const border = { style: BorderStyle.SINGLE, size: 6, color: "000000" } as const;
  return new Table({
    width: { size: w, type: WidthType.DXA },
    columnWidths: [w],
    layout: TableLayoutType.FIXED,
    rows: [
      new TableRow({
        height: { value: h, rule: HeightRule.EXACT },
        children: [
          new TableCell({
            width: { size: w, type: WidthType.DXA },
            borders: { top: border, bottom: border, left: border, right: border },
            margins: { top: 0, bottom: 0, left: 0, right: 0 },
            verticalAlign: VerticalAlign.CENTER,
            children: [
              a.photo
                ? new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [new ImageRun({ type: a.photoType, data: a.photo, transformation: { width: 96, height: 108 }, altText: { name: "photo", title: "photo", description: "Member photo" } })],
                  })
                : new Paragraph({ children: [] }),
            ],
          }),
        ],
      }),
    ],
  });
}

function stampBoxes() {
  const side = { style: BorderStyle.SINGLE, size: 6, color: "000000" } as const;
  const boxed = { top: side, bottom: side, left: side, right: side };
  const w = 1100;
  const gapW = 200;
  const cell = (borders: typeof NO_BORDERS | typeof boxed, width: number) =>
    new TableCell({ width: { size: width, type: WidthType.DXA }, borders, children: [new Paragraph({ children: [] })] });
  return new Table({
    width: { size: w * 2 + gapW, type: WidthType.DXA },
    columnWidths: [w, gapW, w],
    layout: TableLayoutType.FIXED,
    borders: NO_BORDERS,
    rows: [new TableRow({ height: { value: 1300, rule: HeightRule.EXACT }, children: [cell(boxed, w), cell(NO_BORDERS, gapW), cell(boxed, w)] })],
  });
}

function signBlock(v: KYMValues): (Paragraph | Table)[] {
  const left = dxa(62.6);
  const mid = dxa(26.4);
  const right = CONTENT_W - left - mid;
  const stamp: (Paragraph | Table)[] = [
    para([run("औंठा छाप", { bold: true })], { align: AlignmentType.CENTER }),
    new Table({
      width: { size: mid, type: WidthType.DXA },
      columnWidths: [dxa(50, mid), dxa(50, mid)],
      layout: TableLayoutType.FIXED,
      borders: NO_BORDERS,
      rows: [
        new TableRow({
          children: ["दायाँ", "बायाँ"].map(
            (t) =>
              new TableCell({
                width: { size: dxa(50, mid), type: WidthType.DXA },
                borders: NO_BORDERS,
                margins: { top: 0, bottom: 0, left: 0, right: 0 },
                children: [para([run(t, { bold: true })], { align: AlignmentType.CENTER })],
              }),
          ),
        }),
      ],
    }),
    stampBoxes(),
    para([run("")]),
  ];
  return [
    new Table({
      width: { size: CONTENT_W, type: WidthType.DXA },
      columnWidths: [left, mid, right],
      layout: TableLayoutType.FIXED,
      borders: NO_BORDERS,
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: left, type: WidthType.DXA },
              borders: NO_BORDERS,
              margins: { top: 0, bottom: 0, left: dxa(4), right: 0 },
              children: [
                para([run("दस्तखत :  "), run(v.sig ?? ""), run("        नाम :  "), run(v.sigName ?? "")]),
              ],
            }),
            new TableCell({
              width: { size: mid, type: WidthType.DXA },
              borders: NO_BORDERS,
              margins: { top: 0, bottom: 0, left: 0, right: 0 },
              children: stamp,
            }),
            new TableCell({ width: { size: right, type: WidthType.DXA }, borders: NO_BORDERS, children: [new Paragraph({ children: [] })] }),
          ],
        }),
      ],
    }),
  ];
}

function renderBlocks(blocks: Block[], v: KYMValues, a: Assets, total = CONTENT_W): (Paragraph | Table)[] {
  const out: (Paragraph | Table)[] = [];
  for (const b of blocks) {
    switch (b.k) {
      case "header":
        out.push(...header(a));
        break;
      case "sec":
        out.push(para([run(b.title, { bold: true })], { before: 40, keepNext: true }));
        break;
      case "row":
        out.push(plainTable(b.widths, b.cells.map((c) => c.flatMap((it) => itemRuns(it, v))), b.pad ?? 0, total));
        break;
      case "para": {
        const children: ParagraphChild[] = [run(`${b.text} `)];
        if (b.id) children.push(v[b.id] ? run(v[b.id], { underline: true }) : run(dots(b.tail ? 40 : Math.max(6, 112 - b.text.length))));
        if (b.tail) children.push(run(` ${b.tail}`));
        out.push(para(children, { pad: dxa(b.pad ?? 0) }));
        for (let n = 0; n < (b.extraLines ?? 0); n++) {
          const val = v[`${b.id}.x${n}`];
          out.push(para([val ? run(val, { underline: true }) : run(dots(150))], { pad: dxa(b.pad ?? 0) }));
        }
        break;
      }
      case "table":
        out.push(gridTable(b, v, b.id === "t381" || b.id === "t382"), fillerAfterTable());
        break;
      case "gap":
        out.push(blank(b.lines));
        break;
      case "group": {
        const left = dxa(86);
        const right = CONTENT_W - left;
        const inner = renderBlocks(b.blocks, v, a, left);
        out.push(
          new Table({
            width: { size: CONTENT_W, type: WidthType.DXA },
            columnWidths: [left, right],
            layout: TableLayoutType.FIXED,
            borders: NO_BORDERS,
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: left, type: WidthType.DXA },
                    borders: NO_BORDERS,
                    margins: { top: 0, bottom: 0, left: 0, right: 0 },
                    children: [...inner.map((x) => x), new Paragraph({ spacing: { line: 20, lineRule: "exact" }, children: [] })],
                  }),
                  new TableCell({
                    width: { size: right, type: WidthType.DXA },
                    borders: NO_BORDERS,
                    margins: { top: 0, bottom: 0, left: 0, right: 0 },
                    children: [photoBox(a), new Paragraph({ spacing: { line: 20, lineRule: "exact" }, children: [] })],
                  }),
                ],
              }),
            ],
          }),
        );
        break;
      }
      case "sign":
        out.push(...signBlock(v));
        break;
      case "rule":
        out.push(
          new Paragraph({
            spacing: { before: 120, after: 40, line: 20, lineRule: "exact" },
            border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 1 } },
            children: [],
          }),
        );
        break;
      case "recommend": {
        const c1 = dxa(37.7);
        const c2 = dxa(33);
        const c3 = CONTENT_W - c1 - c2;
        const col = (p: "rec1" | "rec2", w: number, first: boolean) =>
          new TableCell({
            width: { size: w, type: WidthType.DXA },
            borders: NO_BORDERS,
            margins: { top: 0, bottom: 0, left: first ? dxa(4) : 0, right: 0 },
            children: [
              para([run(`सिफारिस कर्ता सदस्यको दस्तखत${p === "rec1" ? "ः" : " :"}`, { bold: true })]),
              para([run("नाम          :  "), run(v[`${p}.name`] ?? "")]),
              para([run("सदस्यता नं.  :  "), run(v[`${p}.no`] ?? "")]),
            ],
          });
        out.push(
          blank(1),
          new Table({
            width: { size: CONTENT_W, type: WidthType.DXA },
            columnWidths: [c1, c2, c3],
            layout: TableLayoutType.FIXED,
            borders: NO_BORDERS,
            rows: [
              new TableRow({
                children: [
                  col("rec1", c1, true),
                  col("rec2", c2, false),
                  new TableCell({
                    width: { size: c3, type: WidthType.DXA },
                    borders: NO_BORDERS,
                    margins: { top: 0, bottom: 0, left: 0, right: 0 },
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.RIGHT,
                        children: [new ImageRun({ type: "png", data: a.qr, transformation: { width: 96, height: 96 }, altText: { name: "qr", title: "qr", description: "QR code" } })],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          blank(1),
        );
        break;
      }
      case "map": {
        const side = { style: BorderStyle.SINGLE, size: 6, color: "000000" } as const;
        out.push(
          new Table({
            width: { size: CONTENT_W, type: WidthType.DXA },
            columnWidths: [CONTENT_W],
            layout: TableLayoutType.FIXED,
            rows: [
              new TableRow({
                height: { value: 4700, rule: HeightRule.EXACT },
                children: [
                  new TableCell({
                    width: { size: CONTENT_W, type: WidthType.DXA },
                    borders: { top: side, bottom: side, left: side, right: side },
                    children: [
                      para([run("सदस्यको आवास बसोवास गरेको ठाउको नक्सा", { bold: true, size: 22 })], { align: AlignmentType.CENTER, before: 300 }),
                      new Paragraph({ alignment: AlignmentType.RIGHT, indent: { right: 500 }, spacing: { before: 200, line: 400, lineRule: "exact" }, children: [run("N", { bold: true, size: 30 })] }),
                      new Paragraph({ alignment: AlignmentType.RIGHT, indent: { right: 440 }, spacing: { line: 1000, lineRule: "exact" },                       children: [run("⬆", { bold: true, size: 64, font: SYMBOL_FONT })] }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        );
        break;
      }
      case "office":
        out.push(
          para([run("कार्यालय प्रयोजनको लागी मात्र", { bold: true, underline: true })], { align: AlignmentType.CENTER, before: 40 }),
          para([run("सदस्यको नाम   "), v["office.name"] ? run(v["office.name"], { underline: true }) : run(dots(40))], { before: 120 }),
          blank(2),
          plainTable([50, 50], [[run("रुजुगर्नेको दस्तखत")], [run("प्रमाणित गर्नेको दस्तखत")]], 0),
        );
        break;
    }
  }
  return out;
}

const mimeOf = (dataUrl: string): "png" | "jpg" | "gif" | "bmp" => {
  const m = /^data:image\/(\w+)/.exec(dataUrl)?.[1];
  return m === "png" || m === "gif" ? m : "jpg";
};

const toBytes = async (src: string) => new Uint8Array(await (await fetch(src)).arrayBuffer());

export async function buildKYMDocument(rawValues: KYMValues, photoDataUrl: string | null) {
  const values = sanitizeValues(rawValues);
  const assets: Assets = {
    logo: await toBytes(ORG.logo),
    qr: await toBytes(ORG.qr),
    photo: photoDataUrl ? await toBytes(photoDataUrl) : null,
    photoType: photoDataUrl ? mimeOf(photoDataUrl) : "jpg",
  };

  return new Document({
    creator: ORG.nameEn,
    title: `${ORG.title} (KYM)`,
    styles: { default: { document: { run: { font: FONT, size: SIZE } } } },
    sections: KYM_PAGES.map((blocks) => ({
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 420, bottom: 300, left: SIDE_MARGIN, right: SIDE_MARGIN, header: 0, footer: 0 },
        },
      },
      children: [...renderBlocks(blocks, values, assets), new Paragraph({ spacing: { line: 20, lineRule: "exact" }, children: [] })],
    })),
  });
}

export async function downloadKYMDocument(values: KYMValues, photoDataUrl: string | null) {
  const doc = await buildKYMDocument(values, photoDataUrl);
  const blob = await Packer.toBlob(doc);
  const name = safeFileNamePart(values.name ?? "");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `KYM-Form${name ? `-${name}` : ""}.docx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

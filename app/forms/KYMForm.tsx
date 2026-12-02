"use client";

import Image from "next/image";
import { useState, type ChangeEvent, type CSSProperties, type ReactNode } from "react";
import { Download, RotateCcw } from "lucide-react";
import { DARTA_NO, KYM_PAGES, ORG, type Block, type Cell, type Item } from "./kym-schema";
import type { KYMValues } from "./kym-docx-generator";
import { MAX_FIELD_LENGTH, preparePhoto, sanitizeText } from "./kym-sanitize";

const gridCols = (widths: number[]) => widths.map((w) => `${w}fr`).join(" ");

export function KYMForm() {
  const [values, setValues] = useState<KYMValues>({});
  const [photo, setPhoto] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const get = (id: string) => values[id] ?? "";
  const set = (id: string, v: string) => setValues((prev) => ({ ...prev, [id]: sanitizeText(v) }));

  const onPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    const result = await preparePhoto(file);
    input.value = "";
    if (result.ok) {
      setPhoto(result.dataUrl);
      setError("");
    } else {
      setError(result.message);
    }
  };

  const download = async () => {
    setBusy(true);
    setError("");
    try {
      const { downloadKYMDocument } = await import("./kym-docx-generator");
      await downloadKYMDocument(values, photo);
    } catch (err) {
      console.error(err);
      setError("DOCX तयार गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।");
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    if (window.confirm("भरिएका सबै विवरण हटाउने हो?")) {
      setValues({});
      setPhoto(null);
    }
  };

  const check = (id: string, label: string) => (
    <label className="kym-chk" key={id}>
      {label && <span>{label}</span>}
      <input type="checkbox" checked={get(id) === "1"} onChange={(e) => set(id, e.target.checked ? "1" : "")} aria-label={label || id} />
    </label>
  );

  const line = (id: string, label: string, className = "kym-line") => (
    <input className={className} value={get(id)} onChange={(e) => set(id, e.target.value)}     aria-label={label} autoComplete="off" maxLength={MAX_FIELD_LENGTH} spellCheck={false} enterKeyHint="next" />
  );

  const renderItem = (it: Item, i: number): ReactNode => {
    switch (it.t) {
      case "txt":
        return it.b ? <strong key={i}>{it.text}</strong> : <span key={i}>{it.text}</span>;
      case "in":
        return (
          <label className="kym-in" key={i}>
            <span>{it.label}</span>
            {line(it.id, it.label)}
          </label>
        );
      case "chk":
        return check(it.id, it.label);
      case "opt":
        return it.detail ? (
          <span className="kym-opt" key={i}>
            <span>
              {it.label} ({it.detail}
            </span>
            {line(`${it.id}.d`, `${it.label} ${it.detail}`)}
            <span>)</span>
            {check(it.id, "")}
          </span>
        ) : (
          check(it.id, it.label)
        );
      case "box":
        return (
          <label className="kym-in" key={i}>
            <span>{it.label}</span>
            {line(it.id, it.label, "kym-roundbox")}
          </label>
        );
    }
  };

  const renderCell = (tid: string, cell: Cell, r: number, c: number): ReactNode => {
    const id = `${tid}.${r}.${c}`;
    if (cell === null) return line(id, `${tid} ${r + 1}.${c + 1}`, "kym-cell");
    if (typeof cell === "string") return <span>{cell}</span>;
    if ("b" in cell) return <strong>{cell.b}</strong>;
    return (
      <span className="kym-cellin">
        <span>{cell.s}</span>
        {line(id, cell.s, "kym-cell")}
      </span>
    );
  };

  const renderBlock = (b: Block, key: number): ReactNode => {
    switch (b.k) {
      case "header":
        return (
          <header className="kym-header" key={key}>
            <p className="kym-darta">दर्ता नं. {DARTA_NO}</p>
            <div className="kym-brand">
              <Image className="kym-logo" src={ORG.logo} alt="जनसागर सहकारी लोगो" width={194} height={187} unoptimized priority />
              <div className="kym-brand__text">
                <h2 className="kym-org-ne">{ORG.nameNe}</h2>
                <p className="kym-org-en">{ORG.nameEn}</p>
                <p className="kym-org-addr">{ORG.address}</p>
                <p className="kym-org-mail">
                  इमेल : <a href={`mailto:${ORG.email}`}>{ORG.email}</a>, वेब :{ORG.web}
                </p>
              </div>
            </div>
            <h1 className="kym-title">
              {ORG.title} <span>{ORG.titleEn}</span>
            </h1>
          </header>
        );
      case "sec":
        return (
          <h3 className="kym-sec" key={key}>
            {b.title}
          </h3>
        );
      case "row":
        return (
          <div className="kym-row" key={key} style={{ "--cols": gridCols(b.widths), "--pad": b.pad ?? 0 } as CSSProperties}>
            {b.cells.map((cell, i) => (
              <div className="kym-cellwrap" key={i}>
                {cell.map(renderItem)}
              </div>
            ))}
          </div>
        );
      case "para":
        return (
          <div className="kym-para" key={key} style={{ "--pad": b.pad ?? 0 } as CSSProperties}>
            <span>{b.text} </span>
            {b.id && line(b.id, b.text, b.tail ? "kym-line kym-line--inline" : "kym-line kym-line--run")}
            {b.tail && <span> {b.tail}</span>}
            {Array.from({ length: b.extraLines ?? 0 }, (_, n) => (
              <span key={n}>{line(`${b.id}.x${n}`, `${b.text} ${n + 2}`, "kym-line kym-line--full")}</span>
            ))}
          </div>
        );
      case "table":
        return (
          <div className="kym-tablewrap" key={key} data-id={b.id} role="region" tabIndex={0} aria-label={`तालिका ${b.id}`} style={{ "--tpad": b.pad, "--tw": b.w } as CSSProperties}>
            <table className="kym-table">
              <colgroup>
                {b.widths.map((w, i) => (
                  <col key={i} style={{ width: `${w}%` }} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  {b.head.map((h, i) => (
                    <th key={i} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((cell, ci) => (
                      <td key={ci} className={ci === 0 || (b.id === "t382" && ci === 4) ? "kym-td-num" : undefined}>
                        {renderCell(b.id, cell, ri, ci)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "gap":
        return <div className="kym-gap" key={key} style={{ height: `${b.lines * 0.9}em` }} aria-hidden />;
      case "group":
        return (
          <div className="kym-group" key={key}>
            <label className="kym-photo">
              {photo ? (
                <Image src={photo} alt="सदस्यको फोटो" width={300} height={340} unoptimized />
              ) : (
                <span>
                  फोटो
                  <br />
                  राख्न क्लिक गर्नुहोस्
                </span>
              )}
              <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={onPhoto} aria-label="सदस्यको फोटो अपलोड" />
            </label>
            {b.blocks.map(renderBlock)}
          </div>
        );
      case "sign":
        return (
          <div className="kym-sign" key={key}>
            <div className="kym-sign__left">
              <label className="kym-in">
                <span>दस्तखत :</span>
                {line("sig", "दस्तखत")}
              </label>
              <label className="kym-in">
                <span>नाम :</span>
                {line("sigName", "नाम")}
              </label>
            </div>
            <div className="kym-sign__thumbs">
              <strong>औंठा छाप</strong>
              <div className="kym-sign__labels">
                <strong>दायाँ</strong>
                <strong>बायाँ</strong>
              </div>
              <div className="kym-sign__boxes">
                <span />
                <span />
              </div>
            </div>
          </div>
        );
      case "rule":
        return <hr className="kym-rule" key={key} />;
      case "recommend":
        return (
          <div className="kym-recommend" key={key}>
            {(["rec1", "rec2"] as const).map((p) => (
              <div key={p}>
                <strong>सिफारिस कर्ता सदस्यको दस्तखत{p === "rec1" ? "ः" : " :"}</strong>
                <label className="kym-in kym-in--fixed">
                  <span>नाम</span>
                  <i>:</i>
                  {line(`${p}.name`, "नाम")}
                </label>
                <label className="kym-in kym-in--fixed">
                  <span>सदस्यता नं.</span>
                  <i>:</i>
                  {line(`${p}.no`, "सदस्यता नं.")}
                </label>
              </div>
            ))}
            <Image className="kym-qr" src={ORG.qr} alt="QR कोड" width={222} height={222} unoptimized />
          </div>
        );
      case "map":
        return (
          <div className="kym-map" key={key}>
            <strong>सदस्यको आवास बसोवास गरेको ठाउको नक्सा</strong>
            <div className="kym-map__north" aria-hidden>
              <b>N</b>
              <svg viewBox="0 0 30 60" width="100%">
                <path d="M15 0 L30 20 L21 20 L21 60 L9 60 L9 20 L0 20 Z" fill="currentColor" />
              </svg>
            </div>
          </div>
        );
      case "office":
        return (
          <div className="kym-office" key={key}>
            <p className="kym-office__title">
              <u>कार्यालय प्रयोजनको लागी मात्र</u>
            </p>
            <label className="kym-in">
              <span>सदस्यको नाम</span>
              {line("office.name", "सदस्यको नाम")}
            </label>
            <div className="kym-office__sigs">
              <span>रुजुगर्नेको दस्तखत</span>
              <span>प्रमाणित गर्नेको दस्तखत</span>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="kym-wrapper">
      <div className="kym-toolbar">
        <p>फारम भरेर DOCX (Word) मा डाउनलोड गर्नुहोस्।</p>
        <div>
          <button type="button" className="kym-btn kym-btn--ghost" onClick={reset}>
            <RotateCcw size={16} aria-hidden /> रिसेट
          </button>
          <button type="button" className="kym-btn" onClick={download} disabled={busy}>
            <Download size={16} aria-hidden /> {busy ? "तयार हुँदैछ…" : "DOCX डाउनलोड"}
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="kym-error">
          {error}
        </p>
      )}
      {KYM_PAGES.map((blocks, i) => (
        <article className="kym-sheet" key={i} aria-label={`पृष्ठ ${i + 1}`}>
          {blocks.map(renderBlock)}
        </article>
      ))}
    </div>
  );
}

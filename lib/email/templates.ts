const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Row = [label: string, value: string];

/** Branded, table-based layout that renders reliably across email clients. */
export function emailLayout(opts: { heading: string; intro: string; rows?: Row[]; body?: string; action?: { label: string; url: string } }) {
  const rows = (opts.rows ?? [])
    .filter(([, v]) => v)
    .map(
      ([l, v]) =>
        `<tr><td style="padding:10px 16px 10px 0;border-bottom:1px solid #e6e8eb;color:#626b75;font-size:14px;width:150px;vertical-align:top">${esc(l)}</td><td style="padding:10px 0;border-bottom:1px solid #e6e8eb;color:#10151c;font-size:14px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#f7f8fa;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f8fa;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e6e8eb">
<tr><td style="background:#10151c;padding:22px 28px;font-size:24px;font-weight:bold;font-style:italic"><span style="color:#ffffff">PG</span> <span style="color:#00bfea">I</span><span style="color:#ec008c">N</span><span style="color:#ffd600">K</span></td></tr>
<tr><td style="font-size:0;line-height:0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td height="5" style="background:#00bfea"></td><td height="5" style="background:#ec008c"></td><td height="5" style="background:#ffd600"></td></tr></table></td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 10px;font-size:22px;color:#10151c">${esc(opts.heading)}</h1><p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#3c454e">${esc(opts.intro)}</p>
${rows ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>` : ""}
${opts.body ? `<p style="margin:20px 0 0;padding:16px;background:#f7f8fa;font-size:15px;line-height:1.6;color:#10151c">${esc(opts.body).replace(/\n/g, "<br>")}</p>` : ""}
${opts.action ? `<p style="margin:26px 0 0"><a href="${esc(opts.action.url)}" style="display:inline-block;background:#00bfea;color:#10151c;text-decoration:none;font-weight:bold;font-size:15px;padding:13px 22px;border-radius:5px">${esc(opts.action.label)}</a></p>` : ""}
</td></tr>
<tr><td style="padding:18px 28px;background:#f7f8fa;color:#626b75;font-size:12px">Performance Graphics Ink Inc.</td></tr>
</table></td></tr></table></body></html>`;
  const text = [
    opts.heading, "", opts.intro, "",
    ...(opts.rows ?? []).filter(([, v]) => v).map(([l, v]) => `${l}: ${v}`),
    ...(opts.body ? ["", opts.body] : []),
    ...(opts.action ? ["", `${opts.action.label}: ${opts.action.url}`] : []),
  ].join("\n");
  return { html, text };
}

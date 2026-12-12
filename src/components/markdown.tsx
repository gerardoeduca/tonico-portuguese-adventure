import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";

function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index} className="font-bold text-foreground">{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function Markdown({ text, className }: { text: string; className?: string }) {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index]?.trim() ?? "";
    if (!line) { index += 1; continue; }
    if (line.startsWith("|")) {
      const table: string[] = [];
      while (index < lines.length && lines[index]?.trim().startsWith("|")) {
        table.push(lines[index]?.trim() ?? ""); index += 1;
      }
      const rows = table.filter((row) => !/^\|[\s:|-]+\|$/.test(row)).map((row) => row.split("|").slice(1, -1).map((cell) => cell.trim()));
      blocks.push(<div key={`table-${index}`} className="my-5 overflow-x-auto rounded-xl border"><table className="w-full min-w-[520px] border-collapse text-sm"><tbody>{rows.map((row, rowIndex) => <tr key={rowIndex} className={rowIndex === 0 ? "bg-secondary font-bold text-secondary-foreground" : "border-t"}>{row.map((cell, cellIndex) => rowIndex === 0 ? <th key={cellIndex} className="px-4 py-3 text-left">{inline(cell)}</th> : <td key={cellIndex} className="px-4 py-3 align-top leading-6">{inline(cell)}</td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    if (line.startsWith("### ") || line.startsWith("## ")) {
      const level = line.startsWith("### ") ? 3 : 2;
      const content = line.replace(/^#{2,3}\s+/, "");
      blocks.push(level === 3 ? <h3 key={index} className="mb-3 mt-8 font-display text-2xl font-semibold text-primary">{inline(content)}</h3> : <h2 key={index} className="mb-3 mt-8 font-display text-3xl font-semibold text-primary">{inline(content)}</h2>);
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (index < lines.length && lines[index]?.trim().startsWith("- ")) { items.push(lines[index]?.trim().slice(2) ?? ""); index += 1; }
      blocks.push(<ul key={`list-${index}`} className="my-4 space-y-2 pl-5">{items.map((item, itemIndex) => <li key={itemIndex} className="list-disc pl-1 leading-7">{inline(item)}</li>)}</ul>);
      continue;
    } else if (line === "---") {
      blocks.push(<hr key={index} className="my-7" />);
    } else if (line.startsWith(">")) {
      blocks.push(<blockquote key={index} className="my-5 rounded-r-xl border-l-4 border-leaf bg-secondary/50 px-5 py-4 text-sm leading-6">{inline(line.replace(/^>\s*/, ""))}</blockquote>);
    } else {
      blocks.push(<p key={index} className="my-3 leading-7 text-muted-foreground">{inline(line)}</p>);
    }
    index += 1;
  }
  return <div className={cn("max-w-none", className)}>{blocks}</div>;
}

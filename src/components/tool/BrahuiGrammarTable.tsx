/* One table of the grammar page: English on the left, Brahui beside it, in easy letters and in script, with its sound. */
import { Fragment } from "react";
import type { GrammarTable } from "@/lib/data/brahui-grammar";
import BrahuiSound from "@/components/tool/BrahuiSound";
import { easyLetters } from "@/lib/tools/brahui-easy";

export default function BrahuiGrammarTable({ table, named = true }: { table: GrammarTable; named?: boolean }) {
  return (
    <div>
      <table className="w-full table-fixed border-separate border-spacing-y-1 text-left text-base">
        <caption className={named ? "pb-1 text-left text-lg font-semibold text-[var(--ink-900)]" : "sr-only"}>{table.title}</caption>
        <thead className="text-sm text-[var(--muted-foreground)]">
          <tr><th scope="col" className="w-[42%] px-3 py-1 font-medium">English</th><th scope="col" className="px-3 py-1 font-medium">Brahui</th></tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.english} className="bg-[var(--surface-panel)]">
              <th scope="row" className="rounded-l-[var(--radius-sm)] px-3 py-2 font-normal text-[var(--ink-900)]">{row.english}</th>
              <td className="rounded-r-[var(--radius-sm)] px-3 py-2">
                {row.brahui.length ? (
                  <div className="flex items-center gap-2">
                    <p className="min-w-0 flex-1 text-[var(--ink-900)]">
                      {row.brahui.map(([latin, script], at) => (
                        <Fragment key={latin}>
                          {at ? <span className="block text-sm text-[var(--muted-foreground)]">or</span> : null}
                          <b lang="brh" className="block font-semibold">{easyLetters(latin)}{row.check && !at ? <span title="Not checked by a speaker yet" className="text-[var(--accent-700)]"> *<span className="sr-only"> (not checked by a speaker yet)</span></span> : null}</b>
                          <span lang="brh-Arab" dir="rtl" className="block text-left text-lg leading-8 text-[var(--muted-foreground)]">{script}</span>
                        </Fragment>
                      ))}
                    </p>
                    {row.audio ? <BrahuiSound small audio={row.audio} word={row.brahui[0][0]} /> : null}
                  </div>
                ) : <span className="text-[var(--muted-foreground)]">Not known yet</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {table.note ? <p className="px-3 pt-1 text-sm leading-6 text-[var(--muted-foreground)]">{table.note}</p> : null}
    </div>
  );
}

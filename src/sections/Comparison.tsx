import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../lib/content'

export function Comparison() {
  const { comparison, display } = useContent()
  if (!comparison) return null
  return (
    <section id="comparison" className="scroll-mt-24 border-t border-line py-16 sm:py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow={comparison.eyebrow}
          title={comparison.title}
          description={comparison.description}
          style={display.sections.comparison}
        />
        <Reveal className="mt-8 overflow-x-auto sm:mt-12">
          <table className="w-full min-w-[480px] border-collapse text-[13px] sm:text-[14px]">
            <thead>
              <tr>
                {comparison.columns.map((col, i) => (
                  <th
                    key={`${col}-${i}`}
                    className="border-b border-line bg-surface-2/60 px-3 py-3 text-start font-bold text-fg sm:px-4"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row, ri) => (
                <tr key={ri} className="border-b border-line">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-3 text-fg/90 sm:px-4">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </section>
  )
}
export default function GoogleWord({ text, className = '' }) {
  const colors = ['text-blue-500','text-red-500','text-yellow-400','text-blue-500','text-green-500','text-red-500']
  let colorIdx = 0
  const spans = Array.from(text).map((ch, idx) => {
    if (ch === ' ') {
      return <span key={idx}>&nbsp;</span>
    }
    const span = (
      <span key={idx} className={colors[colorIdx % colors.length]}>{ch}</span>
    )
    colorIdx++
    return span
  })
  return <span className={className}>{spans}</span>
}


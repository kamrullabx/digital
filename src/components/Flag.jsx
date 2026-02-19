export default function Flag({ code, className = "w-5 h-4 rounded-sm" }) {
  const lower = (code || '').toLowerCase()
  const src = `https://flagcdn.com/${lower}.svg`
  return (
    <img src={src} alt={`${code} flag`} className={className} loading="lazy" referrerPolicy="no-referrer" width="20" height="16" />
  )
}


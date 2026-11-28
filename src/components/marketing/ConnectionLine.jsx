/**
 * An animated connection between 247Meetings and a tool, honest about its status:
 * - 'ok' (available): solid amber line, data pulses both ways.
 * - 'warn' (connect · sync coming): dashed line, pulses one way (into 247Meetings) only.
 * - 'neutral' (catalog · fetch coming): faint dotted line, no pulses.
 * Renders inside an SVG; `d` is the path from the tool to the hub.
 */
export default function ConnectionLine({ d, tone, delay = 0 }) {
  const id = `cl-${Math.abs(hash(d))}`
  if (tone === 'neutral') {
    return <path d={d} fill="none" stroke="var(--faint)" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
  }
  const solid = tone === 'ok'
  return (
    <g>
      <path id={id} d={d} fill="none" stroke="var(--accent)" strokeOpacity={solid ? 0.55 : 0.4} strokeWidth={solid ? 1.75 : 1.5} strokeDasharray={solid ? undefined : '6 6'} />
      {/* Into 247Meetings (tool → hub) */}
      <circle r="3.5" fill="var(--accent)" className="conn-pulse">
        <animateMotion dur="2.8s" begin={`${delay}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
          <mpath href={`#${id}`} />
        </animateMotion>
      </circle>
      {/* Out of 247Meetings (hub → tool), only when fully available */}
      {solid && (
        <circle r="3" fill="var(--stage-reply)" className="conn-pulse">
          <animateMotion dur="3.4s" begin={`${delay + 1.2}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      )}
    </g>
  )
}

function hash(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return h
}

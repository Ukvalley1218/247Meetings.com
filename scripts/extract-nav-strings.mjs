const { mainNav, footerColumns } = await import('../src/content/nav.js')
const set = new Set()
for (const item of mainNav) {
  set.add(item.label)
  if (!item.menu) continue
  for (const col of item.menu.columns) {
    set.add(col.title); if (col.description) set.add(col.description)
    for (const l of col.links) { set.add(l.label); if (l.title) set.add(l.title); if (l.badge) set.add(l.badge) }
  }
  for (const l of item.menu.footer || []) set.add(l.label)
}
for (const col of footerColumns) {
  set.add(col.title)
  for (const l of col.links) { set.add(l.label); if (l.title) set.add(l.title) }
}
console.log(JSON.stringify([...set], null, 2))

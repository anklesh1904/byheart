export function setSeoMeta({ title, description }) {
  if (title) document.title = title
  const meta = document.querySelector('meta[name="description"]')
  if (meta && description) meta.setAttribute('content', description)
}

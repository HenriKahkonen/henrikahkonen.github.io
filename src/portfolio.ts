import { static_content, formatTimeframe } from './portfolio-items.ts'
import type { PortfolioField, PortfolioProject } from './portfolio-items.ts'

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  options: { className?: string; text?: string } = {},
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag)
  if (options.className) element.className = options.className
  if (options.text !== undefined) element.textContent = options.text
  return element
}

function renderList(items: string[]): HTMLUListElement {
  const ul = el('ul')
  for (const item of items) {
    ul.append(el('li', { text: item }))
  }
  return ul
}

function renderLinks(project: PortfolioProject): DocumentFragment | null {
  if (!project.links || project.links.length === 0) return null

  const fragment = document.createDocumentFragment()
  fragment.append(el('p', { text: static_content.links_text }))

  const ul = el('ul')
  for (const link of project.links) {
    const a = el('a', { text: link.name })
    a.href = link.url
    a.target = '_blank'
    a.rel = 'noopener noreferrer'

    const li = el('li')
    li.append(a)
    ul.append(li)
  }
  fragment.append(ul)
  return fragment
}

function renderProject(project: PortfolioProject): HTMLElement {
  const item = el('div', { className: 'portfolio-item' })

  const title = el('b', { text: project.title })
  const time = el('span', { text: formatTimeframe(project.timeframe) })
  item.append(title, ', ', time)

  item.append(renderList(project.descriptors))

  item.append(el('p', { text: 'Tools:' }))
  item.append(renderList(project.tools))

  const links = renderLinks(project)
  if (links) item.append(links)

  return item
}

function renderField(field: PortfolioField): HTMLElement {
  const section = el('div', { className: 'portfolio-field' })
  section.append(el('h2', { text: field.fieldname }))
  for (const project of field.projects) {
    section.append(renderProject(project))
  }
  return section
}

/** Renders the whole portfolio page into the given container. */
export function renderPortfolio(container: HTMLElement): void {
  const page = el('div', { className: 'portfoliopage' })
  page.append(el('h1', { text: 'Henri Kähkönen' }))
  page.append(el('p', { className: '',  text: static_content.intro }))

  for (const field of static_content.fields) {
    page.append(renderField(field))
  }

  container.replaceChildren(page)
}
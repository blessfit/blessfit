import { useState } from 'react'
import { ProductCard } from '@/components/product'
import { Carousel, Container, Section, SectionHeader, Tab, TabList } from '@/components/ui'
import type { Gender, Kind } from '@/data/products'
import type { SectionTone } from '@/components/ui/Section/Section'
import { useCatalog } from '@/store/catalogContext'

type Filter = 'Todas' | Exclude<Kind, 'Conjunto'>

const TYPES: { filter: Exclude<Filter, 'Todas'>; label: string }[] = [
  { filter: 'Blusa', label: 'Blusas' },
  { filter: 'Shorts', label: 'Shorts' },
  { filter: 'Legging', label: 'Leggings' },
]

/** Texto de cada linha: o menu “Feminino”/“Masculino” (#feminino/#masculino) rola até a seção dela. */
const COPY: Record<Gender, { id: string; title: string; text: string }> = {
  Feminino: {
    id: 'feminino',
    title: 'Peças femininas',
    text: 'Top, regata, shorts e legging vendidos separadamente, na cor que você quiser.',
  },
  Masculino: {
    id: 'masculino',
    title: 'Peças masculinas',
    text: 'Camiseta, regata e shorts vendidos separadamente, na cor que você quiser.',
  },
}

/** Peças avulsas de uma linha (feminina ou masculina), com abas por tipo de peça. */
export function Pieces({ gender, tone }: { gender: Gender; tone: SectionTone }) {
  const { pieces } = useCatalog()
  const [filter, setFilter] = useState<Filter>('Todas')
  const copy = COPY[gender]

  const mine = pieces.filter((p) => p.gender === gender)
  // só mostra as abas dos tipos que a linha tem (o masculino, por exemplo, não tem legging)
  const tabs = [
    { filter: 'Todas' as Filter, label: 'Todas' },
    ...TYPES.filter((t) => mine.some((p) => p.kind === t.filter)),
  ]
  const items = filter === 'Todas' ? mine : mine.filter((p) => p.kind === filter)
  const listId = `${copy.id}-lista`

  if (!mine.length) return null

  return (
    <Section id={copy.id} $tone={tone} aria-labelledby={`${copy.id}-title`}>
      <Container>
        <SectionHeader
          id={`${copy.id}-title`}
          eyebrow="Peças avulsas"
          title={copy.title}
          text={copy.text}
          actions={
            tabs.length > 2 && (
              <TabList role="tablist" aria-label="Tipo de peça">
                {tabs.map((tab) => (
                  <Tab
                    key={tab.filter}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.filter}
                    aria-controls={listId}
                    onClick={() => setFilter(tab.filter)}
                  >
                    {tab.label}
                  </Tab>
                ))}
              </TabList>
            )
          }
        />
        <div id={listId} role="tabpanel" aria-label={`${copy.title}: ${tabs.find((t) => t.filter === filter)?.label}`}>
          {/* `key` volta o carrossel ao início ao trocar de aba */}
          <Carousel key={filter} label={copy.title} perView={{ desktop: 4, tablet: 2 }}>
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Carousel>
        </div>
      </Container>
    </Section>
  )
}

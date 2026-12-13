/*
 * TODAS as imagens da loja ficam aqui.
 *
 * Para trocar pelas fotos oficiais da Blessfit:
 *   1. coloque o arquivo em src/assets/img/ (de preferência .webp, ~1200px no lado maior);
 *   2. importe no topo deste arquivo (ex.: `import conjuntoAurora from '@/assets/img/conjunto-aurora.webp'`);
 *   3. troque a entrada desejada por `local(conjuntoAurora, 'texto alternativo')`
 *      (ou `sized(foto900, foto1600, 'texto')` se tiver a foto em dois tamanhos, como as do Maré e do Impulso).
 *
 * Cada COR de produto tem o seu conjunto de fotos em IMAGES.products (ex.: 'conjunto-impulso-preto'
 * e 'conjunto-impulso-marinho'); em src/data/catalog.ts cada cor aponta para a sua chave.
 *
 * As fotos `stock(...)` são do Unsplash (licença livre) e servem só como placeholder nesta primeira versão.
 *
 * Fotos com várias larguras (nome-900.webp, nome-1600.webp, ...) numa pasta: importe cada arquivo e
 * passe todos para `folder({ 'nome-900': foto900, 'nome-1600': foto1600 }, 'pasta')`.
 */
import type { StaticImageData } from 'next/image'
import fabricTeal from '@/assets/img/fabric-teal.webp'
import modelBlack from '@/assets/img/model-black.webp'
import modelMen from '@/assets/img/model-men.webp'
import modelTeal from '@/assets/img/model-teal.webp'
import shortsMen from '@/assets/img/shorts-men.webp'
import teeMen from '@/assets/img/tee-men.webp'
import topTeal from '@/assets/img/top-teal.webp'
// Avaliações das clientes no Instagram (prints dos stories, 9:16)
import avaliacaoDavi600 from '@/assets/img/avaliacoes/davi-600.webp'
import avaliacaoDavi1200 from '@/assets/img/avaliacoes/davi-1200.webp'
import avaliacaoDiego530 from '@/assets/img/avaliacoes/diego-530.webp'
import avaliacaoSextou600 from '@/assets/img/avaliacoes/sextou-600.webp'
import avaliacaoSextou1170 from '@/assets/img/avaliacoes/sextou-1170.webp'
// Conjunto Maré (azul petróleo) — fotos geradas no Google Flow a partir das peças reais
import mareCostas900 from '@/assets/img/mare/costas-900.webp'
import mareCostas1600 from '@/assets/img/mare/costas-1600.webp'
import mareFrente900 from '@/assets/img/mare/frente-900.webp'
import mareFrente1600 from '@/assets/img/mare/frente-1600.webp'
import mareShortsCostas900 from '@/assets/img/mare/shorts-costas-900.webp'
import mareShortsCostas1600 from '@/assets/img/mare/shorts-costas-1600.webp'
import mareShortsFrente900 from '@/assets/img/mare/shorts-frente-900.webp'
import mareShortsFrente1600 from '@/assets/img/mare/shorts-frente-1600.webp'
import mareTopCostas900 from '@/assets/img/mare/top-costas-900.webp'
import mareTopCostas1600 from '@/assets/img/mare/top-costas-1600.webp'
import mareTopFrente900 from '@/assets/img/mare/top-frente-900.webp'
import mareTopFrente1600 from '@/assets/img/mare/top-frente-1600.webp'
// Conjunto Impulso (preto e azul marinho) — fotos geradas no Google Flow a partir das peças reais
import impulsoCamisetaMarinho900 from '@/assets/img/impulso/camiseta-marinho-900.webp'
import impulsoCamisetaMarinho1600 from '@/assets/img/impulso/camiseta-marinho-1600.webp'
import impulsoCamisetaPreto900 from '@/assets/img/impulso/camiseta-preto-900.webp'
import impulsoCamisetaPreto1600 from '@/assets/img/impulso/camiseta-preto-1600.webp'
import impulsoMarinhoFrente900 from '@/assets/img/impulso/conjunto-marinho-frente-900.webp'
import impulsoMarinhoFrente1600 from '@/assets/img/impulso/conjunto-marinho-frente-1600.webp'
import impulsoPretoCostas900 from '@/assets/img/impulso/conjunto-preto-costas-900.webp'
import impulsoPretoCostas1600 from '@/assets/img/impulso/conjunto-preto-costas-1600.webp'
import impulsoPretoFrente900 from '@/assets/img/impulso/conjunto-preto-frente-900.webp'
import impulsoPretoFrente1600 from '@/assets/img/impulso/conjunto-preto-frente-1600.webp'
import impulsoShortsMarinhoCostas900 from '@/assets/img/impulso/shorts-marinho-costas-900.webp'
import impulsoShortsMarinhoCostas1600 from '@/assets/img/impulso/shorts-marinho-costas-1600.webp'
import impulsoShortsMarinhoFrente900 from '@/assets/img/impulso/shorts-marinho-frente-900.webp'
import impulsoShortsMarinhoFrente1600 from '@/assets/img/impulso/shorts-marinho-frente-1600.webp'
import impulsoShortsPretoCostas900 from '@/assets/img/impulso/shorts-preto-costas-900.webp'
import impulsoShortsPretoCostas1600 from '@/assets/img/impulso/shorts-preto-costas-1600.webp'
import impulsoShortsPretoFrente900 from '@/assets/img/impulso/shorts-preto-frente-900.webp'
import impulsoShortsPretoFrente1600 from '@/assets/img/impulso/shorts-preto-frente-1600.webp'
// Pilares Conforto · Performance · Estilo (seção “Sobre a Blessfit”) — fotos geradas no Google Flow
import sobreConforto900 from '@/assets/img/sobre/conforto-900.webp'
import sobreConforto1600 from '@/assets/img/sobre/conforto-1600.webp'
import sobreEstilo900 from '@/assets/img/sobre/estilo-900.webp'
import sobreEstilo1600 from '@/assets/img/sobre/estilo-1600.webp'
import sobrePerformance900 from '@/assets/img/sobre/performance-900.webp'
import sobrePerformance1600 from '@/assets/img/sobre/performance-1600.webp'
// Banner principal e Conjunto Brisa: as várias larguras de cada foto (nome-900.webp, nome-1600.webp, ...)
import bannerColecao1600 from '@/assets/img/banner/colecao-1600.webp'
import bannerColecao2400 from '@/assets/img/banner/colecao-2400.webp'
import bannerColecao900 from '@/assets/img/banner/colecao-900.webp'
import bannerFeminino1600 from '@/assets/img/banner/feminino-1600.webp'
import bannerFeminino2400 from '@/assets/img/banner/feminino-2400.webp'
import bannerFeminino900 from '@/assets/img/banner/feminino-900.webp'
import bannerMasculino1600 from '@/assets/img/banner/masculino-1600.webp'
import bannerMasculino2400 from '@/assets/img/banner/masculino-2400.webp'
import bannerMasculino900 from '@/assets/img/banner/masculino-900.webp'
import bannerPecas1600 from '@/assets/img/banner/pecas-1600.webp'
import bannerPecas2400 from '@/assets/img/banner/pecas-2400.webp'
import bannerPecas900 from '@/assets/img/banner/pecas-900.webp'
import brisaConjuntoBrancoCostas1600 from '@/assets/img/brisa/conjunto-branco-costas-1600.webp'
import brisaConjuntoBrancoCostas900 from '@/assets/img/brisa/conjunto-branco-costas-900.webp'
import brisaConjuntoBrancoFrente1600 from '@/assets/img/brisa/conjunto-branco-frente-1600.webp'
import brisaConjuntoBrancoFrente900 from '@/assets/img/brisa/conjunto-branco-frente-900.webp'
import brisaConjuntoMarinhoCostas1600 from '@/assets/img/brisa/conjunto-marinho-costas-1600.webp'
import brisaConjuntoMarinhoCostas900 from '@/assets/img/brisa/conjunto-marinho-costas-900.webp'
import brisaConjuntoMarinhoFrente1600 from '@/assets/img/brisa/conjunto-marinho-frente-1600.webp'
import brisaConjuntoMarinhoFrente900 from '@/assets/img/brisa/conjunto-marinho-frente-900.webp'
import brisaConjuntoPretoCostas1600 from '@/assets/img/brisa/conjunto-preto-costas-1600.webp'
import brisaConjuntoPretoCostas900 from '@/assets/img/brisa/conjunto-preto-costas-900.webp'
import brisaConjuntoPretoFrente1600 from '@/assets/img/brisa/conjunto-preto-frente-1600.webp'
import brisaConjuntoPretoFrente900 from '@/assets/img/brisa/conjunto-preto-frente-900.webp'
import brisaLeggingMarinhoCostas1600 from '@/assets/img/brisa/legging-marinho-costas-1600.webp'
import brisaLeggingMarinhoCostas900 from '@/assets/img/brisa/legging-marinho-costas-900.webp'
import brisaLeggingMarinhoFrente1600 from '@/assets/img/brisa/legging-marinho-frente-1600.webp'
import brisaLeggingMarinhoFrente900 from '@/assets/img/brisa/legging-marinho-frente-900.webp'
import brisaLeggingPretoCostas1600 from '@/assets/img/brisa/legging-preto-costas-1600.webp'
import brisaLeggingPretoCostas900 from '@/assets/img/brisa/legging-preto-costas-900.webp'
import brisaLeggingPretoFrente1600 from '@/assets/img/brisa/legging-preto-frente-1600.webp'
import brisaLeggingPretoFrente900 from '@/assets/img/brisa/legging-preto-frente-900.webp'
import brisaRegataBrancoCostas1600 from '@/assets/img/brisa/regata-branco-costas-1600.webp'
import brisaRegataBrancoCostas900 from '@/assets/img/brisa/regata-branco-costas-900.webp'
import brisaRegataBrancoFrente1600 from '@/assets/img/brisa/regata-branco-frente-1600.webp'
import brisaRegataBrancoFrente900 from '@/assets/img/brisa/regata-branco-frente-900.webp'
import brisaRegataMarinhoCostas1600 from '@/assets/img/brisa/regata-marinho-costas-1600.webp'
import brisaRegataMarinhoCostas900 from '@/assets/img/brisa/regata-marinho-costas-900.webp'
import brisaRegataMarinhoFrente1600 from '@/assets/img/brisa/regata-marinho-frente-1600.webp'
import brisaRegataMarinhoFrente900 from '@/assets/img/brisa/regata-marinho-frente-900.webp'
import brisaRegataPretoCostas1600 from '@/assets/img/brisa/regata-preto-costas-1600.webp'
import brisaRegataPretoCostas900 from '@/assets/img/brisa/regata-preto-costas-900.webp'
import brisaRegataPretoFrente1600 from '@/assets/img/brisa/regata-preto-frente-1600.webp'
import brisaRegataPretoFrente900 from '@/assets/img/brisa/regata-preto-frente-900.webp'
// Fôlego e Aurora: as várias larguras de cada foto (nome-900.webp, nome-1600.webp, ...)
import folegoConjuntoBrancoCostas1195 from '@/assets/img/folego/conjunto-branco-costas-1195.webp'
import folegoConjuntoBrancoCostas900 from '@/assets/img/folego/conjunto-branco-costas-900.webp'
import folegoConjuntoMarinhoCostas1600 from '@/assets/img/folego/conjunto-marinho-costas-1600.webp'
import folegoConjuntoMarinhoCostas900 from '@/assets/img/folego/conjunto-marinho-costas-900.webp'
import folegoConjuntoPretoCostas1600 from '@/assets/img/folego/conjunto-preto-costas-1600.webp'
import folegoConjuntoPretoCostas900 from '@/assets/img/folego/conjunto-preto-costas-900.webp'
import folegoRegataBrancoCostas1195 from '@/assets/img/folego/regata-branco-costas-1195.webp'
import folegoRegataBrancoCostas900 from '@/assets/img/folego/regata-branco-costas-900.webp'
import folegoRegataBrancoFrente1195 from '@/assets/img/folego/regata-branco-frente-1195.webp'
import folegoRegataBrancoFrente900 from '@/assets/img/folego/regata-branco-frente-900.webp'
import folegoRegataMarinhoCostas1600 from '@/assets/img/folego/regata-marinho-costas-1600.webp'
import folegoRegataMarinhoCostas900 from '@/assets/img/folego/regata-marinho-costas-900.webp'
import folegoRegataMarinhoFrente1600 from '@/assets/img/folego/regata-marinho-frente-1600.webp'
import folegoRegataMarinhoFrente900 from '@/assets/img/folego/regata-marinho-frente-900.webp'
import folegoRegataPretoCostas1600 from '@/assets/img/folego/regata-preto-costas-1600.webp'
import folegoRegataPretoCostas900 from '@/assets/img/folego/regata-preto-costas-900.webp'
import folegoRegataPretoFrente1600 from '@/assets/img/folego/regata-preto-frente-1600.webp'
import folegoRegataPretoFrente900 from '@/assets/img/folego/regata-preto-frente-900.webp'
// Shorts Ritmo (2 em 1, preto) — fotos geradas no Google Flow a partir da peça real
import ritmoShortsPretoCostas1195 from '@/assets/img/ritmo/shorts-preto-costas-1195.webp'
import ritmoShortsPretoCostas900 from '@/assets/img/ritmo/shorts-preto-costas-900.webp'
import ritmoShortsPretoFrente1195 from '@/assets/img/ritmo/shorts-preto-frente-1195.webp'
import ritmoShortsPretoFrente900 from '@/assets/img/ritmo/shorts-preto-frente-900.webp'
import auroraConjuntoPretoCostas1600 from '@/assets/img/aurora/conjunto-preto-costas-1600.webp'
import auroraConjuntoPretoCostas900 from '@/assets/img/aurora/conjunto-preto-costas-900.webp'
import auroraConjuntoPretoFrente1600 from '@/assets/img/aurora/conjunto-preto-frente-1600.webp'
import auroraConjuntoPretoFrente900 from '@/assets/img/aurora/conjunto-preto-frente-900.webp'
import auroraTopPretoCostas1600 from '@/assets/img/aurora/top-preto-costas-1600.webp'
import auroraTopPretoCostas900 from '@/assets/img/aurora/top-preto-costas-900.webp'
import auroraTopPretoFrente1600 from '@/assets/img/aurora/top-preto-frente-1600.webp'
import auroraTopPretoFrente900 from '@/assets/img/aurora/top-preto-frente-900.webp'

export type Img = {
  src: string
  /** Versões em larguras diferentes (o navegador escolhe a ideal). */
  srcSet?: string
  alt: string
  /** Ponto focal da foto quando ela é recortada (CSS object-position). */
  position?: string
}

/** Fotos de um produto numa cor: principal, a que aparece ao passar o mouse e (opcional) mais fotos para a galeria. */
export type ProductImages = { main: Img; hover: Img; gallery?: Img[] }

const WIDTHS = [480, 800, 1200, 1800]

/** Foto do Unsplash, com tamanhos otimizados gerados pela própria CDN. */
function stock(id: string, alt: string, position?: string): Img {
  const url = (w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=72&w=${w}`
  return { src: url(800), srcSet: WIDTHS.map((w) => `${url(w)} ${w}w`).join(', '), alt, position }
}

/** Arquivo importado de src/assets/img (o Next entrega o objeto da imagem; só a URL interessa). */
type Asset = StaticImageData | string

const url = (asset: Asset): string => (typeof asset === 'string' ? asset : asset.src)

/** Foto da própria loja (src/assets/img). */
function local(src: Asset, alt: string, position?: string): Img {
  return { src: url(src), alt, position }
}

/** Foto da própria loja em dois tamanhos (arquivos -900.webp e -1600.webp). */
function sized(small: Asset, large: Asset, alt: string, position?: string): Img {
  return { src: url(small), srcSet: `${url(small)} 900w, ${url(large)} 1600w`, alt, position }
}

/**
 * Fotos de uma pasta de src/assets/img salvas em várias larguras (nome-900.webp, nome-1600.webp, ...).
 * Todas as larguras encontradas entram no srcset; a menor vira o `src` padrão.
 */
function folder(files: Record<string, Asset>, dir: string) {
  return (name: string, alt: string, position?: string): Img => {
    const prefix = `${name}-`
    const sizes = Object.entries(files)
      .filter(([key]) => key.startsWith(prefix) && /^\d+$/.test(key.slice(prefix.length)))
      .map(([key, asset]) => ({ width: Number.parseInt(key.slice(prefix.length), 10), url: url(asset) }))
      .sort((a, b) => a.width - b.width)
    if (!sizes.length) throw new Error(`Foto não encontrada: src/assets/img/${dir}/${name}-<largura>.webp`)
    return { src: sizes[0].url, srcSet: sizes.map((s) => `${s.url} ${s.width}w`).join(', '), alt, position }
  }
}

// Banner principal — fotos de campanha geradas no Google Flow (16:9)
const banner = folder(
  {
    'colecao-1600': bannerColecao1600,
    'colecao-2400': bannerColecao2400,
    'colecao-900': bannerColecao900,
    'feminino-1600': bannerFeminino1600,
    'feminino-2400': bannerFeminino2400,
    'feminino-900': bannerFeminino900,
    'masculino-1600': bannerMasculino1600,
    'masculino-2400': bannerMasculino2400,
    'masculino-900': bannerMasculino900,
    'pecas-1600': bannerPecas1600,
    'pecas-2400': bannerPecas2400,
    'pecas-900': bannerPecas900,
  },
  'banner',
)

// Conjunto Brisa (regata + legging) — fotos geradas no Google Flow a partir das peças reais
const brisa = folder(
  {
    'conjunto-branco-costas-1600': brisaConjuntoBrancoCostas1600,
    'conjunto-branco-costas-900': brisaConjuntoBrancoCostas900,
    'conjunto-branco-frente-1600': brisaConjuntoBrancoFrente1600,
    'conjunto-branco-frente-900': brisaConjuntoBrancoFrente900,
    'conjunto-marinho-costas-1600': brisaConjuntoMarinhoCostas1600,
    'conjunto-marinho-costas-900': brisaConjuntoMarinhoCostas900,
    'conjunto-marinho-frente-1600': brisaConjuntoMarinhoFrente1600,
    'conjunto-marinho-frente-900': brisaConjuntoMarinhoFrente900,
    'conjunto-preto-costas-1600': brisaConjuntoPretoCostas1600,
    'conjunto-preto-costas-900': brisaConjuntoPretoCostas900,
    'conjunto-preto-frente-1600': brisaConjuntoPretoFrente1600,
    'conjunto-preto-frente-900': brisaConjuntoPretoFrente900,
    'legging-marinho-costas-1600': brisaLeggingMarinhoCostas1600,
    'legging-marinho-costas-900': brisaLeggingMarinhoCostas900,
    'legging-marinho-frente-1600': brisaLeggingMarinhoFrente1600,
    'legging-marinho-frente-900': brisaLeggingMarinhoFrente900,
    'legging-preto-costas-1600': brisaLeggingPretoCostas1600,
    'legging-preto-costas-900': brisaLeggingPretoCostas900,
    'legging-preto-frente-1600': brisaLeggingPretoFrente1600,
    'legging-preto-frente-900': brisaLeggingPretoFrente900,
    'regata-branco-costas-1600': brisaRegataBrancoCostas1600,
    'regata-branco-costas-900': brisaRegataBrancoCostas900,
    'regata-branco-frente-1600': brisaRegataBrancoFrente1600,
    'regata-branco-frente-900': brisaRegataBrancoFrente900,
    'regata-marinho-costas-1600': brisaRegataMarinhoCostas1600,
    'regata-marinho-costas-900': brisaRegataMarinhoCostas900,
    'regata-marinho-frente-1600': brisaRegataMarinhoFrente1600,
    'regata-marinho-frente-900': brisaRegataMarinhoFrente900,
    'regata-preto-costas-1600': brisaRegataPretoCostas1600,
    'regata-preto-costas-900': brisaRegataPretoCostas900,
    'regata-preto-frente-1600': brisaRegataPretoFrente1600,
    'regata-preto-frente-900': brisaRegataPretoFrente900,
  },
  'brisa',
)

const BRISA = {
  conjuntoPretoFrente: brisa('conjunto-preto-frente', 'Modelo de frente com o Conjunto Brisa preto: regata estampada e legging', '50% 30%'),
  conjuntoPretoCostas: brisa('conjunto-preto-costas', 'Modelo de costas com o Conjunto Brisa preto e o logo blessfit no cós', '50% 30%'),
  conjuntoMarinhoFrente: brisa('conjunto-marinho-frente', 'Modelo de frente com o Conjunto Brisa azul marinho: regata estampada azul e legging preta', '50% 30%'),
  conjuntoMarinhoCostas: brisa('conjunto-marinho-costas', 'Modelo de costas com o Conjunto Brisa azul marinho e o logo blessfit no cós', '50% 30%'),
  conjuntoBrancoFrente: brisa('conjunto-branco-frente', 'Modelo de frente com a regata branca estampada e legging preta', '50% 30%'),
  conjuntoBrancoCostas: brisa('conjunto-branco-costas', 'Modelo de costas com a regata branca e legging preta com o logo blessfit', '50% 30%'),
  regataPretoFrente: brisa('regata-preto-frente', 'Regata preta com estampa blessfit, de frente', '50% 25%'),
  regataPretoCostas: brisa('regata-preto-costas', 'Costas da regata preta com cava aberta', '50% 25%'),
  regataMarinhoFrente: brisa('regata-marinho-frente', 'Regata azul marinho com estampa blessfit, de frente', '50% 25%'),
  regataMarinhoCostas: brisa('regata-marinho-costas', 'Costas da regata azul marinho com o logo blessfit na barra', '50% 25%'),
  regataBrancoFrente: brisa('regata-branco-frente', 'Regata branca com estampa blessfit, de frente', '50% 25%'),
  regataBrancoCostas: brisa('regata-branco-costas', 'Costas da regata branca com barra arredondada', '50% 25%'),
  leggingPretoFrente: brisa('legging-preto-frente', 'Legging preta de cós alto com logo b.f, de frente', '50% 55%'),
  leggingPretoCostas: brisa('legging-preto-costas', 'Legging preta de costas com o logo blessfit no cós', '50% 55%'),
  leggingMarinhoFrente: brisa('legging-marinho-frente', 'Legging azul marinho de cós alto com logo b.f, de frente', '50% 55%'),
  leggingMarinhoCostas: brisa('legging-marinho-costas', 'Legging azul marinho de costas com o logo blessfit no cós', '50% 55%'),
}

// Regata masculina Fôlego (preto, azul marinho e branco) — fotos geradas no Google Flow a partir das peças reais
const folego = folder(
  {
    'conjunto-branco-costas-1195': folegoConjuntoBrancoCostas1195,
    'conjunto-branco-costas-900': folegoConjuntoBrancoCostas900,
    'conjunto-marinho-costas-1600': folegoConjuntoMarinhoCostas1600,
    'conjunto-marinho-costas-900': folegoConjuntoMarinhoCostas900,
    'conjunto-preto-costas-1600': folegoConjuntoPretoCostas1600,
    'conjunto-preto-costas-900': folegoConjuntoPretoCostas900,
    'regata-branco-costas-1195': folegoRegataBrancoCostas1195,
    'regata-branco-costas-900': folegoRegataBrancoCostas900,
    'regata-branco-frente-1195': folegoRegataBrancoFrente1195,
    'regata-branco-frente-900': folegoRegataBrancoFrente900,
    'regata-marinho-costas-1600': folegoRegataMarinhoCostas1600,
    'regata-marinho-costas-900': folegoRegataMarinhoCostas900,
    'regata-marinho-frente-1600': folegoRegataMarinhoFrente1600,
    'regata-marinho-frente-900': folegoRegataMarinhoFrente900,
    'regata-preto-costas-1600': folegoRegataPretoCostas1600,
    'regata-preto-costas-900': folegoRegataPretoCostas900,
    'regata-preto-frente-1600': folegoRegataPretoFrente1600,
    'regata-preto-frente-900': folegoRegataPretoFrente900,
  },
  'folego',
)

const FOLEGO = {
  regataPretoFrente: folego('regata-preto-frente', 'Regata masculina preta com o logo b.f no peito', '50% 20%'),
  regataPretoCostas: folego('regata-preto-costas', 'Costas da regata masculina preta com o logo blessfit', '50% 20%'),
  regataMarinhoFrente: folego('regata-marinho-frente', 'Regata masculina azul marinho com o logo b.f no peito', '50% 20%'),
  regataMarinhoCostas: folego('regata-marinho-costas', 'Costas da regata masculina azul marinho com o logo blessfit', '50% 20%'),
  conjuntoPretoCostas: folego('conjunto-preto-costas', 'Modelo de costas com regata e shorts pretos Blessfit', '50% 30%'),
  conjuntoMarinhoCostas: folego('conjunto-marinho-costas', 'Modelo de costas com regata e shorts azul marinho Blessfit', '50% 30%'),
  regataBrancoFrente: folego('regata-branco-frente', 'Regata masculina branca com o logo b.f azul marinho no peito', '50% 20%'),
  regataBrancoCostas: folego('regata-branco-costas', 'Costas da regata masculina branca com o logo blessfit', '50% 20%'),
  conjuntoBrancoCostas: folego('conjunto-branco-costas', 'Modelo de costas com regata branca e shorts preto Blessfit', '50% 30%'),
}

// Shorts Ritmo (2 em 1: shorts de cordão com bermuda de compressão por baixo)
const ritmo = folder(
  {
    'shorts-preto-costas-1195': ritmoShortsPretoCostas1195,
    'shorts-preto-costas-900': ritmoShortsPretoCostas900,
    'shorts-preto-frente-1195': ritmoShortsPretoFrente1195,
    'shorts-preto-frente-900': ritmoShortsPretoFrente900,
  },
  'ritmo',
)

const RITMO = {
  shortsPretoFrente: ritmo('shorts-preto-frente', 'Shorts masculino 2 em 1 preto com cordão, logo b.f e bermuda de compressão por baixo', '50% 25%'),
  shortsPretoCostas: ritmo('shorts-preto-costas', 'Shorts masculino 2 em 1 preto de costas, com bolso de zíper', '50% 25%'),
}

// Avaliações do Instagram — prints em 600 e 1170px (largura original do story)
const avaliacao = folder({ 'davi-600': avaliacaoDavi600, 'davi-1200': avaliacaoDavi1200, 'diego-530': avaliacaoDiego530, 'sextou-600': avaliacaoSextou600, 'sextou-1170': avaliacaoSextou1170 }, 'avaliacoes')

// Conjunto Aurora (preto: top nadador + legging) — fotos geradas no Google Flow a partir das peças reais
const aurora = folder(
  {
    'conjunto-preto-costas-1600': auroraConjuntoPretoCostas1600,
    'conjunto-preto-costas-900': auroraConjuntoPretoCostas900,
    'conjunto-preto-frente-1600': auroraConjuntoPretoFrente1600,
    'conjunto-preto-frente-900': auroraConjuntoPretoFrente900,
    'top-preto-costas-1600': auroraTopPretoCostas1600,
    'top-preto-costas-900': auroraTopPretoCostas900,
    'top-preto-frente-1600': auroraTopPretoFrente1600,
    'top-preto-frente-900': auroraTopPretoFrente900,
  },
  'aurora',
)

const AURORA = {
  conjuntoFrente: aurora('conjunto-preto-frente', 'Modelo de frente com o Conjunto Aurora preto: top nadador e legging', '50% 30%'),
  conjuntoCostas: aurora('conjunto-preto-costas', 'Modelo de costas com o Conjunto Aurora preto e o logo blessfit no top e no cós', '50% 30%'),
  topFrente: aurora('top-preto-frente', 'Top nadador preto com o logo b.f, de frente', '50% 30%'),
  topCostas: aurora('top-preto-costas', 'Costas do top nadador preto com o logo blessfit', '50% 30%'),
}

const MARE = {
  frente: sized(mareFrente900, mareFrente1600, 'Modelo de frente com o Conjunto Maré azul petróleo: top de alças finas e shorts de cós alto', '50% 30%'),
  costas: sized(mareCostas900, mareCostas1600, 'Modelo de costas com o Conjunto Maré, mostrando as alças cruzadas e o logo blessfit', '50% 30%'),
  topFrente: sized(mareTopFrente900, mareTopFrente1600, 'Top azul petróleo de frente, com o logo b.f'),
  topCostas: sized(mareTopCostas900, mareTopCostas1600, 'Costas do top com alças cruzadas em Y e o logo blessfit'),
  shortsFrente: sized(mareShortsFrente900, mareShortsFrente1600, 'Shorts azul petróleo de cós alto, de frente, com o logo b.f', '50% 25%'),
  shortsCostas: sized(mareShortsCostas900, mareShortsCostas1600, 'Shorts azul petróleo de costas, com o logo blessfit no cós', '50% 25%'),
}

const IMPULSO = {
  pretoFrente: sized(impulsoPretoFrente900, impulsoPretoFrente1600, 'Modelo de frente com o Conjunto Impulso preto: camiseta raglan e shorts com cordão', '50% 30%'),
  pretoCostas: sized(impulsoPretoCostas900, impulsoPretoCostas1600, 'Modelo de costas com o Conjunto Impulso preto e o logo blessfit na camiseta', '50% 30%'),
  marinhoFrente: sized(impulsoMarinhoFrente900, impulsoMarinhoFrente1600, 'Modelo de frente com o Conjunto Impulso azul marinho: camiseta raglan e shorts com cordão', '50% 30%'),
  camisetaPreto: sized(impulsoCamisetaPreto900, impulsoCamisetaPreto1600, 'Camiseta raglan preta com o logo b.f no peito'),
  camisetaMarinho: sized(impulsoCamisetaMarinho900, impulsoCamisetaMarinho1600, 'Camiseta raglan azul marinho com o logo b.f no peito'),
  shortsPretoFrente: sized(impulsoShortsPretoFrente900, impulsoShortsPretoFrente1600, 'Shorts masculino preto com cordão e logo b.f, de frente', '50% 25%'),
  shortsPretoCostas: sized(impulsoShortsPretoCostas900, impulsoShortsPretoCostas1600, 'Shorts masculino preto de costas', '50% 25%'),
  shortsMarinhoFrente: sized(impulsoShortsMarinhoFrente900, impulsoShortsMarinhoFrente1600, 'Shorts masculino azul marinho com cordão e logo b.f, de frente', '50% 25%'),
  shortsMarinhoCostas: sized(impulsoShortsMarinhoCostas900, impulsoShortsMarinhoCostas1600, 'Shorts masculino azul marinho de costas', '50% 25%'),
}

export const IMAGES = {
  /**
   * Slides do banner principal (carrossel), na mesma ordem de HERO_SLIDES (src/data/shop.ts).
   * Fotos horizontais 16:9 em src/assets/img/banner (nome-900/1600/2400.webp).
   */
  heroSlides: [
    banner('colecao', 'Casal caminhando à beira-mar com os conjuntos Maré azul petróleo e Impulso preto', '65% 50%'),
    banner('masculino', 'Homem sentado em escadaria de pedra com o Conjunto Impulso azul marinho', '30% 50%'),
    banner('feminino', 'Mulher se alongando em um deck de frente para o mar com o Conjunto Maré azul petróleo', '77% 50%'),
    banner('pecas', 'Amigos descansando em um terraço ensolarado com top Maré e camiseta Impulso', '35% 50%'),
  ],

  /** Uma entrada por produto + cor. */
  products: {
    // ——— Conjuntos femininos ———
    'conjunto-mare-petroleo': {
      main: MARE.frente,
      hover: MARE.costas,
      gallery: [MARE.topFrente, MARE.topCostas, MARE.shortsFrente, MARE.shortsCostas],
    },
    'conjunto-aurora-preto': {
      main: AURORA.conjuntoFrente,
      hover: AURORA.conjuntoCostas,
      gallery: [AURORA.topFrente, AURORA.topCostas],
    },
    'conjunto-brisa-preto': {
      main: BRISA.conjuntoPretoFrente,
      hover: BRISA.conjuntoPretoCostas,
      gallery: [BRISA.regataPretoFrente, BRISA.regataPretoCostas, BRISA.leggingPretoFrente, BRISA.leggingPretoCostas],
    },
    'conjunto-brisa-marinho': {
      main: BRISA.conjuntoMarinhoFrente,
      hover: BRISA.conjuntoMarinhoCostas,
      gallery: [
        BRISA.regataMarinhoFrente,
        BRISA.regataMarinhoCostas,
        BRISA.leggingPretoFrente,
        BRISA.leggingPretoCostas,
      ],
    },
    'conjunto-brisa-branco': {
      main: BRISA.conjuntoBrancoFrente,
      hover: BRISA.conjuntoBrancoCostas,
      gallery: [BRISA.regataBrancoFrente, BRISA.regataBrancoCostas, BRISA.leggingPretoFrente, BRISA.leggingPretoCostas],
    },

    // ——— Conjuntos masculinos ———
    'conjunto-impulso-preto': {
      main: IMPULSO.pretoFrente,
      hover: IMPULSO.pretoCostas,
      gallery: [IMPULSO.camisetaPreto, IMPULSO.shortsPretoFrente, IMPULSO.shortsPretoCostas],
    },
    'conjunto-impulso-marinho': {
      main: IMPULSO.marinhoFrente,
      hover: IMPULSO.camisetaMarinho,
      gallery: [IMPULSO.shortsMarinhoFrente, IMPULSO.shortsMarinhoCostas],
    },
    // Fôlego = regata masculina + o mesmo Shorts Impulso
    'conjunto-folego-preto': {
      main: FOLEGO.regataPretoFrente,
      hover: FOLEGO.conjuntoPretoCostas,
      gallery: [FOLEGO.regataPretoCostas, IMPULSO.shortsPretoFrente, IMPULSO.shortsPretoCostas],
    },
    'conjunto-folego-marinho': {
      main: FOLEGO.regataMarinhoFrente,
      hover: FOLEGO.conjuntoMarinhoCostas,
      gallery: [FOLEGO.regataMarinhoCostas, IMPULSO.shortsMarinhoFrente, IMPULSO.shortsMarinhoCostas],
    },
    'conjunto-folego-branco': {
      main: FOLEGO.regataBrancoFrente,
      hover: FOLEGO.conjuntoBrancoCostas,
      gallery: [FOLEGO.regataBrancoCostas, IMPULSO.shortsPretoFrente, IMPULSO.shortsPretoCostas],
    },
    // Conjunto Ritmo: Regata Fôlego na cor do conjunto + Shorts Ritmo (sempre preto).
    // A foto principal é o shorts 2 em 1, para o card não ficar igual ao do Conjunto Fôlego.
    'conjunto-ritmo-preto': {
      main: RITMO.shortsPretoFrente,
      hover: FOLEGO.regataPretoFrente,
      gallery: [FOLEGO.regataPretoCostas, RITMO.shortsPretoCostas],
    },
    'conjunto-ritmo-marinho': {
      main: RITMO.shortsPretoFrente,
      hover: FOLEGO.regataMarinhoFrente,
      gallery: [FOLEGO.regataMarinhoCostas, RITMO.shortsPretoCostas],
    },
    'conjunto-ritmo-branco': {
      main: RITMO.shortsPretoFrente,
      hover: FOLEGO.regataBrancoFrente,
      gallery: [FOLEGO.regataBrancoCostas, RITMO.shortsPretoCostas],
    },

    // ——— Peças avulsas ———
    'regata-folego-preto': {
      main: FOLEGO.regataPretoFrente,
      hover: FOLEGO.regataPretoCostas,
      gallery: [FOLEGO.conjuntoPretoCostas],
    },
    'regata-folego-marinho': {
      main: FOLEGO.regataMarinhoFrente,
      hover: FOLEGO.regataMarinhoCostas,
      gallery: [FOLEGO.conjuntoMarinhoCostas],
    },
    'regata-folego-branco': {
      main: FOLEGO.regataBrancoFrente,
      hover: FOLEGO.regataBrancoCostas,
      gallery: [FOLEGO.conjuntoBrancoCostas],
    },
    'shorts-ritmo-preto': { main: RITMO.shortsPretoFrente, hover: RITMO.shortsPretoCostas },
    'top-mare-petroleo': { main: MARE.topFrente, hover: MARE.topCostas, gallery: [MARE.frente, MARE.costas] },
    'shorts-mare-petroleo': { main: MARE.shortsFrente, hover: MARE.shortsCostas, gallery: [MARE.frente] },
    'camiseta-impulso-preto': { main: IMPULSO.camisetaPreto, hover: IMPULSO.pretoCostas, gallery: [IMPULSO.pretoFrente] },
    'camiseta-impulso-marinho': { main: IMPULSO.camisetaMarinho, hover: IMPULSO.marinhoFrente },
    'shorts-impulso-preto': { main: IMPULSO.shortsPretoFrente, hover: IMPULSO.shortsPretoCostas, gallery: [IMPULSO.pretoFrente] },
    'regata-brisa-preto': { main: BRISA.regataPretoFrente, hover: BRISA.regataPretoCostas, gallery: [BRISA.conjuntoPretoFrente] },
    'regata-brisa-marinho': {
      main: BRISA.regataMarinhoFrente,
      hover: BRISA.regataMarinhoCostas,
      gallery: [BRISA.conjuntoMarinhoFrente],
    },
    'regata-brisa-branco': { main: BRISA.regataBrancoFrente, hover: BRISA.regataBrancoCostas, gallery: [BRISA.conjuntoBrancoFrente] },
    'legging-brisa-preto': { main: BRISA.leggingPretoFrente, hover: BRISA.leggingPretoCostas, gallery: [BRISA.conjuntoPretoFrente] },
    'legging-brisa-marinho': {
      main: BRISA.leggingMarinhoFrente,
      hover: BRISA.leggingMarinhoCostas,
      gallery: [BRISA.conjuntoMarinhoFrente],
    },
    'shorts-impulso-marinho': {
      main: IMPULSO.shortsMarinhoFrente,
      hover: IMPULSO.shortsMarinhoCostas,
      gallery: [IMPULSO.marinhoFrente],
    },
  } satisfies Record<string, ProductImages>,

  categories: {
    feminino: local(modelTeal, 'Modelo com conjunto feminino azul petróleo', '50% 20%'),
    masculino: local(modelMen, 'Modelo com conjunto masculino preto', '50% 20%'),
    conjuntos: IMPULSO.marinhoFrente,
    shorts: MARE.shortsFrente,
    blusas: local(teeMen, 'Camiseta masculina preta', '50% 30%'),
  },

  benefits: local(fabricTeal, 'Close do tecido azul petróleo com costura de acabamento'),

  /** Fotos dos três pilares da seção “Sobre a Blessfit”. */
  about: {
    comfort: sized(
      sobreConforto900,
      sobreConforto1600,
      'Mulher de costas com regata preta e legging preta Blessfit, com o logo blessfit no cós',
      '50% 25%',
    ),
    performance: sized(
      sobrePerformance900,
      sobrePerformance1600,
      'Homem com camiseta preta Blessfit fazendo rosca martelo com halter na academia',
      '50% 25%',
    ),
    style: sized(
      sobreEstilo900,
      sobreEstilo1600,
      'Pernas de mulher com legging preta e tênis branco subindo um degrau de concreto',
      '50% 55%',
    ),
  },

  /** Fotos das avaliações do Instagram (REVIEWS em data/content.ts). */
  reviews: {
    sextou: avaliacao(
      'sextou',
      'Story da cliente: quatro selfies com a regata branca Brisa e o shorts azul petróleo Maré, com a legenda “Sextou de @blessfitstore_”',
      '50% 0%',
    ),
    diego: avaliacao('diego', 'Selfie do cliente no espelho da academia com a camiseta raglan azul marinho Impulso', '50% 40%'),
    davi: avaliacao('davi', 'Cliente correndo em um parque com a regata Fôlego e o shorts Impulso pretos', '50% 30%'),
  },

  community: [
    local(modelBlack, 'Cliente com regata e legging pretas Blessfit'),
    local(topTeal, 'Top azul petróleo Blessfit'),
    local(shortsMen, 'Bermuda preta masculina Blessfit'),
    stock('photo-1541534741688-6078c6bfb5c5', 'Atleta com top branco segurando a barra'),
    local(modelTeal, 'Cliente com conjunto azul petróleo Blessfit'),
    stock('photo-1552848031-326ec03fe2ec', 'Atleta treinando bíceps com barra'),
  ],
}

export type ProductImageKey = keyof typeof IMAGES.products

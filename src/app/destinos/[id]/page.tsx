import Layout from '@/components/Layout'
import { destinos } from '@/data/destinos'

interface Props {
  params: Promise<{
    id: string
  }>
}

export default async function DestinoDetalhes({
  params
}: Props) {
  const { id } = await params

  const destino = destinos.find(
    (item) => item.id === Number(id)
  )

  if (!destino) {
    return (
      <Layout>
        <h2>Destino não encontrado</h2>
      </Layout>
    )
  }

  return (
    <Layout>
      <h2>{destino.nome}</h2>

      <img
        src={destino.imagem}
        alt={destino.nome}
        width={500}
      />

      <p>{destino.descricao}</p>
    </Layout>
  )
}
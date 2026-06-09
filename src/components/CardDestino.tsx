import Link from 'next/link'
import styles from './CardDestino.module.css'

interface Props {
  id: number
  nome: string
  imagem: string
}

export default function CardDestino({
  id,
  nome,
  imagem
}: Props) {
  return (
    <div className={styles.card}>
      <img
        src={imagem}
        alt={nome}
        className={styles.imagem}
      />

      <h3>{nome}</h3>

      <Link href={`/destinos/${id}`}>
        Ver detalhes
      </Link>
    </div>
  )
}
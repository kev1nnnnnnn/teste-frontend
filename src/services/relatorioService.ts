import api from './api'

export interface RelatorioSql {
  id: number
  nome: string
  total_produtos: number
  media_preco: number
}

export const getRelatorioSql = () =>
  api.get<{ data: RelatorioSql[] }>('/relatorio-sql')
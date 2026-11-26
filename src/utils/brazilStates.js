// Siglas, nomes e regiões dos estados brasileiros (inclui o Distrito Federal).
export const BRAZILIAN_STATES = [
  { id: 'AC', nome: 'Acre', regiao: 'Norte' },
  { id: 'AL', nome: 'Alagoas', regiao: 'Nordeste' },
  { id: 'AP', nome: 'Amapá', regiao: 'Norte' },
  { id: 'AM', nome: 'Amazonas', regiao: 'Norte' },
  { id: 'BA', nome: 'Bahia', regiao: 'Nordeste' },
  { id: 'CE', nome: 'Ceará', regiao: 'Nordeste' },
  { id: 'DF', nome: 'Distrito Federal', regiao: 'Centro-Oeste' },
  { id: 'ES', nome: 'Espírito Santo', regiao: 'Sudeste' },
  { id: 'GO', nome: 'Goiás', regiao: 'Centro-Oeste' },
  { id: 'MA', nome: 'Maranhão', regiao: 'Nordeste' },
  { id: 'MT', nome: 'Mato Grosso', regiao: 'Centro-Oeste' },
  { id: 'MS', nome: 'Mato Grosso do Sul', regiao: 'Centro-Oeste' },
  { id: 'MG', nome: 'Minas Gerais', regiao: 'Sudeste' },
  { id: 'PA', nome: 'Pará', regiao: 'Norte' },
  { id: 'PB', nome: 'Paraíba', regiao: 'Nordeste' },
  { id: 'PR', nome: 'Paraná', regiao: 'Sul' },
  { id: 'PE', nome: 'Pernambuco', regiao: 'Nordeste' },
  { id: 'PI', nome: 'Piauí', regiao: 'Nordeste' },
  { id: 'RJ', nome: 'Rio de Janeiro', regiao: 'Sudeste' },
  { id: 'RN', nome: 'Rio Grande do Norte', regiao: 'Nordeste' },
  { id: 'RS', nome: 'Rio Grande do Sul', regiao: 'Sul' },
  { id: 'RO', nome: 'Rondônia', regiao: 'Norte' },
  { id: 'RR', nome: 'Roraima', regiao: 'Norte' },
  { id: 'SC', nome: 'Santa Catarina', regiao: 'Sul' },
  { id: 'SP', nome: 'São Paulo', regiao: 'Sudeste' },
  { id: 'SE', nome: 'Sergipe', regiao: 'Nordeste' },
  { id: 'TO', nome: 'Tocantins', regiao: 'Norte' },
];

export const findBrazilianState = (uf) =>
  BRAZILIAN_STATES.find(
    (state) => state.id === String(uf || '').trim().toUpperCase()
  ) || null;

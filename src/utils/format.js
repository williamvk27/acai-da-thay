const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/** Formata um número como moeda brasileira (R$ 4,00). */
export const money = (value) => formatter.format(value)

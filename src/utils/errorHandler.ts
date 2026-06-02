export const getErrorMessage = (err: any, defaultMessage = 'Erro na operação') => {
  const data = err?.response?.data

  // validação Laravel (422)
  if (data?.errors) {
    const firstKey = Object.keys(data.errors)[0]
    return data.errors[firstKey][0]
  }

  // fallback
  return data?.message || defaultMessage
}
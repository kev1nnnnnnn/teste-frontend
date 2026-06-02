export const stringToColor = (str: string | undefined) => {
  if (!str) return 'grey'

  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }

  const colors = [
    'indigo',
    'blue',
    'green',
    'purple',
    'pink',
    'teal',
    'orange',
    'deep-purple',
    'cyan'
  ]

  return colors[Math.abs(hash) % colors.length]
}

export const getInitials = (name: string | undefined) => {
  if (!name) return '?'

  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()
}
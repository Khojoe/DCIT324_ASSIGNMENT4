export const typeColors = {
  grass: '#48D0B0',
  fire: '#FB6C6C',
  water: '#76BDFE',
  electric: '#FFD86F',
  bug: '#A7B723',
  poison: '#A15BBA',
  normal: '#B5B9C4',
  ground: '#F7D18C',
  fairy: '#FFC2F9',
  fighting: '#FF5C5C',
  psychic: '#FF8AAB',
  rock: '#B69E31',
  steel: '#799BA8',
  ice: '#7ED5E5',
  ghost: '#8E6AB3',
  dragon: '#8570FF',
  flying: '#92A8E5',
  dark: '#4B4643',
};

export const getTypeColor = (type) => {
  if (!type) return '#B5B9C4';
  const lowercaseType = type.toLowerCase();
  return typeColors[lowercaseType] || '#B5B9C4';
};

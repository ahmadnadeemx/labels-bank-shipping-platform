export const extractFirstWord = (fullName) => {
  if (typeof fullName !== 'string') return '';
  return fullName.trim().split(' ')[0];
};

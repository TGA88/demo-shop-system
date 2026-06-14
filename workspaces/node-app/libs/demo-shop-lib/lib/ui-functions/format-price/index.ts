export const formatPrice = (n: number, currency = 'THB'): string =>
  new Intl.NumberFormat('th-TH', { style: 'currency', currency }).format(n);

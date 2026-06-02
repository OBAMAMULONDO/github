export const money = (n) => new Intl.NumberFormat('en-US', { style:'currency', currency:'USD' }).format(Number(n||0));
export const pct = (n) => `${Number(n||0).toFixed(1)}%`;

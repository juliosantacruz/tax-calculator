export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-CA", { 
    style: "currency",
    currency: "CAD",
  }).format(amount);
};

export const parseCurrencyToNumber = (value: string): number => {
  const cleanValue = value.replace(/[^0-9.]/g, "");
  return cleanValue === "" ? 0 : parseFloat(cleanValue);
};

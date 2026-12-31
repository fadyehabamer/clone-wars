/** Keeps what a payment address can hold. */
export const cleanName = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9.]/g, '')
    .slice(0, 16)

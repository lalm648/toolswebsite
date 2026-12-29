/** Latin letters without their marks, so that "xisun" finds "xísun". Tamil signs are left alone. */
export function plainLatin(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").replace(/ŧ/g, "t").replace(/đ/g, "d").replace(/ʰ/g, "h");
}

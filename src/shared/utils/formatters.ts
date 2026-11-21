export function formatarDuracao(minutos: number): string {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  if (horas === 0) return `${resto}m`;
  return `${horas}h ${String(resto).padStart(2, '0')}m`;
}

export function formatarDistancia(metros: number): string {
  if (metros < 1000) return `${Math.round(metros)} m`;
  return `${(metros / 1000).toFixed(1).replace('.', ',')} km`;
}

export function formatarToneladas(kg: number, casas = 2): string {
  return `${(kg / 1000).toFixed(casas).replace('.', ',')} ton`;
}
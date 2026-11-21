interface Coordenadas {
  latitude: number;
  longitude: number;
}

export function urlRotaExterna({ latitude, longitude }: Coordenadas): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
}

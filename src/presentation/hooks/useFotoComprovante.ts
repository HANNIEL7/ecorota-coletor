import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';

export function useFotoComprovante() {
  const [fotoUri, setFotoUri] = useState<string | undefined>();
  const [erro, setErro] = useState<string | null>(null);

  const tirarFoto = async () => {
    setErro(null);
    const permissao = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissao.granted) {
      setErro('Permita o acesso à câmera para anexar o comprovante.');
      return;
    }
    // quality 0.6: comprime a foto antes do envio (RNF-C05)
    const resultado = await ImagePicker.launchCameraAsync({ quality: 0.6 });
    if (!resultado.canceled) setFotoUri(resultado.assets[0].uri);
  };

  const removerFoto = () => setFotoUri(undefined);

  return { fotoUri, erro, tirarFoto, removerFoto };
}
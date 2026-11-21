import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Camera, Trash2 } from 'lucide-react-native';
import { Card } from '../../../components/Card/Card';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { colors } from '../../../theme/colors';

interface Props {
  fotoUri?: string;
  erro?: string | null;
  onTirarFoto: () => void;
  onRemover: () => void;
}

export function ComprovanteVisual({ fotoUri, erro, onTirarFoto, onRemover }: Props) {
  return (
    <Card>
      <View style={styles.header}>
        <View style={styles.tituloRow}>
          <Camera size={16} color={colors.primaryDark} />
          <Text style={styles.titulo}>Comprovante Visual</Text>
        </View>
        <StatusBadge label="OPCIONAL" variant="neutral" />
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.tirar} onPress={onTirarFoto} accessibilityRole="button">
          <View style={styles.camIcon}>
            <Camera size={20} color={colors.primaryDark} />
          </View>
          <Text style={styles.tirarText}>TIRAR FOTO DO PONTO</Text>
        </TouchableOpacity>

        {fotoUri ? (
          <View style={styles.preview}>
            <Image source={{ uri: fotoUri }} style={StyleSheet.absoluteFill} />
            <View style={styles.anexada}>
              <Text style={styles.anexadaText}>ANEXADA</Text>
            </View>
            <TouchableOpacity style={styles.remover} onPress={onRemover} accessibilityLabel="Remover foto">
              <Trash2 size={14} color={colors.danger} />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
      <Text style={styles.ajuda}>
        Recomendado registrar caso haja excesso de carga ou contaminação visível.
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  tituloRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  titulo: { fontSize: 15, fontWeight: '800', color: colors.textPrimary },
  row: { flexDirection: 'row', gap: 10 },
  tirar: {
    flex: 1, height: 110, borderRadius: 12, borderWidth: 1.5, borderStyle: 'dashed',
    borderColor: colors.border, backgroundColor: colors.infoLight,
    alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  camIcon: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#BBF7D0',
    alignItems: 'center', justifyContent: 'center',
  },
  tirarText: { fontSize: 11, fontWeight: '800', color: colors.primaryDark, textAlign: 'center' },
  preview: { flex: 1, height: 110, borderRadius: 12, overflow: 'hidden', backgroundColor: '#E5E7EB' },
  anexada: {
    position: 'absolute', top: 8, left: 8, backgroundColor: colors.primaryDark,
    borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3,
  },
  anexadaText: { color: colors.white, fontSize: 10, fontWeight: '800' },
  remover: {
    position: 'absolute', right: 8, bottom: 8, width: 26, height: 26, borderRadius: 8,
    backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center',
  },
  erro: { fontSize: 12, color: colors.danger, marginTop: 8 },
  ajuda: { fontSize: 11, color: colors.textSecondary, marginTop: 8 },
});
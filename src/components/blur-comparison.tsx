import MaskedView from '@expo/ui/community/masked-view';
import { BlurView } from 'expo-blur';
import { type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

/** The left and right boxes must look different. When they look the same, `intensity` is ignored. */
export function BlurComparison() {
  return (
    <>
      <Text style={styles.title}>BlurView</Text>
      <View style={styles.row}>
        <Box label="intensity 15">
          <BlurView intensity={15} style={StyleSheet.absoluteFill} />
        </Box>
        <Box label="intensity 100">
          <BlurView intensity={100} style={StyleSheet.absoluteFill} />
        </Box>
      </View>

      <Text style={styles.title}>BlurView in MaskedView</Text>
      <View style={styles.row}>
        <Box label="intensity 15">
          <Masked>
            <BlurView intensity={15} style={StyleSheet.absoluteFill} />
          </Masked>
        </Box>
        <Box label="intensity 100">
          <Masked>
            <BlurView intensity={100} style={StyleSheet.absoluteFill} />
          </Masked>
        </Box>
      </View>
    </>
  );
}

function Box({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.column}>
      <Text>{label}</Text>
      <View style={styles.box}>
        <Text style={styles.sample}>Blur me</Text>
        {children}
      </View>
    </View>
  );
}

function Masked({ children }: { children: ReactNode }) {
  return (
    <MaskedView
      style={StyleSheet.absoluteFill}
      maskElement={<View style={[StyleSheet.absoluteFill, { backgroundColor: 'black' }]} />}>
      {children}
    </MaskedView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: 'bold' },
  row: { flexDirection: 'row', gap: 16 },
  column: { flex: 1, gap: 4 },
  box: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#facc15',
  },
  sample: { fontSize: 32, fontWeight: 'bold', color: '#1d4ed8' },
});

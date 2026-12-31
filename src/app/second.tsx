import { ScrollView } from 'react-native';

import { BlurComparison } from '@/components/blur-comparison';

export default function SecondScreen() {
  return (
    <ScrollView style={{ backgroundColor: 'white' }} contentContainerStyle={{ padding: 16, gap: 16 }}>
      <BlurComparison />
    </ScrollView>
  );
}

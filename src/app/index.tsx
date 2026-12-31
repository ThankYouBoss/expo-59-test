import { Link } from 'expo-router';
import { useState } from 'react';
import { Button, ScrollView } from 'react-native';

import { BlurComparison } from '@/components/blur-comparison';

export default function FirstScreen() {
  const [mountKey, setMountKey] = useState(0);

  return (
    <ScrollView style={{ backgroundColor: 'white' }} contentContainerStyle={{ padding: 16, gap: 16 }}>
      <BlurComparison key={mountKey} />
      <Link href="/second" asChild>
        <Button title="Push second screen" />
      </Link>
      <Button title="Remount the blurs" onPress={() => setMountKey((key) => key + 1)} />
    </ScrollView>
  );
}

import { Text } from 'react-native';

import { MasteryCard } from '@/features/profile/MasteryCard';
import { StampGallery } from '@/features/profile/StampGallery';
import { Screen } from '@/ui/Screen';
import { text } from '@/ui/theme';

export default function StampsScreen() {
  return (
    <Screen>
      <Text style={text.title}>Sellos</Text>
      <MasteryCard />
      <StampGallery />
    </Screen>
  );
}

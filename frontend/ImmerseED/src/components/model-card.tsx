// One model as a pastel card. Used on Home (dashboard) and in the Model Library.
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CellModel } from '@/api/types';
import CellArt, { CellKind } from '@/components/cell-art';
import { colors, fonts, radius, space } from '@/constants/design';

// Each kind of cell keeps one pastel color everywhere in the app.
const TYPE_COLORS: Record<CellModel['modelType'], string> = {
  animal: colors.lilac,
  plant: colors.mint,
  bacterial: colors.sky,
  fungal: colors.butter,
  protist: colors.peach,
  archaeal: colors.rose,
  specialized: colors.lilac,
};

export function cardColor(model: CellModel): string {
  return TYPE_COLORS[model.modelType];
}

// Which drawing to show on the card (there are 3 drawings so far).
export function kindOf(model: CellModel): CellKind {
  if (model.modelType === 'plant') return 'plant';
  if (model.modelType === 'animal') return 'animal';
  return 'human'; // a plain round cell for the others until they have their own art
}

type Props = { model: CellModel; width: number; onPress: () => void };

export default function ModelCard({ model, width, onPress }: Props) {
  const kind = kindOf(model);
  const ready = !!model.modelUrl; // no 3D file yet = not built yet
  const parts = !ready ? 'Coming soon' : model.partsCount > 0 ? `${model.partsCount} parts` : 'Parts coming soon';

  return (
    <Pressable
      onPress={ready ? onPress : undefined}
      disabled={!ready}
      accessibilityRole="button"
      accessibilityState={{ disabled: !ready }}
      accessibilityLabel={ready ? `${model.name}, ${model.level}, ${parts}. Opens in 3D.` : `${model.name}, coming soon`}
      style={({ pressed }) => [styles.card, { width, backgroundColor: cardColor(model) }, !ready && styles.soon, pressed && styles.pressed]}>
      <View style={styles.text}>
        <Text style={styles.title}>{model.name}</Text>
        <Text style={styles.meta}>{parts}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{model.level}</Text>
        </View>
      </View>
      <CellArt kind={kind} size={112} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 156,
    borderRadius: radius.card,
    padding: space.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  text: { flex: 1, minWidth: 0, gap: 6, alignSelf: 'stretch' },
  title: { fontFamily: fonts.heading, fontSize: 22, lineHeight: 26, color: colors.ink },
  meta: { fontFamily: fonts.body, fontSize: 14, color: colors.textOnPastel },
  badge: {
    marginTop: 'auto',
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.chip,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: { fontFamily: fonts.bodySemibold, fontSize: 13, color: colors.ink },
  pressed: { opacity: 0.85 },
  soon: { opacity: 0.55 },
});

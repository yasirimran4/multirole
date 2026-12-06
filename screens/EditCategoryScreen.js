import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormField from '../components/FormField';
import { colors, radius, spacing, typography } from '../constants/theme';
import { categoryColors, getCategoryById } from '../data/mock';

export default function EditCategoryScreen() {
  const router = useRouter();
  const { categoryId } = useLocalSearchParams();
  const existing = categoryId ? getCategoryById(categoryId) : null;
  const isEdit = Boolean(existing);

  const [name, setName] = useState(existing?.name ?? '');
  const [color, setColor] = useState(existing?.color ?? categoryColors[0]);

  const save = () => {
    router.back();
  };

  const remove = () => {
    Alert.alert('Delete category', `Remove “${name || 'this category'}”?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Stack.Screen options={{ title: isEdit ? 'Edit Category' : 'Add Category' }} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <FormField
          label="Category name"
          value={name}
          onChangeText={setName}
          placeholder="e.g. Academics"
        />

        <Text style={styles.label}>Color</Text>
        <View style={styles.palette}>
          {categoryColors.map((c) => {
            const selected = color === c;
            return (
              <Pressable
                key={c}
                onPress={() => setColor(c)}
                style={[
                  styles.swatch,
                  { backgroundColor: c },
                  selected && styles.swatchSelected,
                ]}
              />
            );
          })}
        </View>

        <Pressable
          onPress={save}
          style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.9 }]}
        >
          <Text style={styles.primaryText}>Save</Text>
        </Pressable>

        {isEdit ? (
          <Pressable
            onPress={remove}
            style={({ pressed }) => [styles.dangerBtn, pressed && { opacity: 0.9 }]}
          >
            <Text style={styles.dangerText}>Delete</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: {
    padding: spacing.xl,
  },
  label: {
    ...typography.label,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  palette: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: spacing.xxl,
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  swatchSelected: {
    borderWidth: 3,
    borderColor: colors.text,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryText: { ...typography.button },
  dangerBtn: {
    marginTop: spacing.md,
    borderRadius: radius.sm,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  dangerText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.danger,
  },
});

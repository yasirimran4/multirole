import { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormField from '../components/FormField';
import { colors, radius, spacing, typography } from '../constants/theme';
import { categories, formatDeadline, tasks } from '../data/mock';

const PRIORITIES = ['High', 'Medium', 'Low'];
const REMIND_OPTIONS = ['30 min before start', '1 hour before start', '1 day before deadline'];

export default function EditTaskScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const existing = useMemo(
    () => tasks.find((t) => t.id === params.taskId),
    [params.taskId]
  );
  const isEdit = Boolean(existing);

  const [title, setTitle] = useState(existing?.title ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [categoryId, setCategoryId] = useState(
    existing?.categoryId ?? params.categoryId ?? categories[0]?.id
  );
  const [priority, setPriority] = useState(existing?.priority ?? 'Medium');
  const [remind, setRemind] = useState(existing?.remind ?? false);
  const [remindWhen, setRemindWhen] = useState(REMIND_OPTIONS[0]);

  const startLabel = existing ? formatDeadline(existing.startAt) : 'Today · 10:00 AM';
  const deadlineLabel = existing ? formatDeadline(existing.deadline) : 'Today · 6:00 PM';

  const save = () => router.back();

  const remove = () => {
    Alert.alert('Delete task', `Remove “${title || 'this task'}”?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Stack.Screen options={{ title: isEdit ? 'Edit Task' : 'Add Task' }} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <FormField
          label="Title"
          value={title}
          onChangeText={setTitle}
          placeholder="What needs to be done?"
        />
        <FormField
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Optional details"
          multiline
        />

        <Text style={styles.label}>Category</Text>
        <View style={styles.chips}>
          {categories.map((c) => {
            const active = categoryId === c.id;
            return (
              <Pressable
                key={c.id}
                onPress={() => setCategoryId(c.id)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <View style={[styles.chipDot, { backgroundColor: c.color }]} />
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{c.name}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Priority</Text>
        <View style={styles.segment}>
          {PRIORITIES.map((p) => {
            const active = priority === p;
            return (
              <Pressable
                key={p}
                onPress={() => setPriority(p)}
                style={[styles.segItem, active && styles.segActive]}
              >
                <View
                  style={[
                    styles.priDot,
                    { backgroundColor: colors.priority[p] },
                    !active && { opacity: 0.45 },
                  ]}
                />
                <Text style={[styles.segText, active && styles.segTextActive]}>{p}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Schedule</Text>
        <View style={styles.scheduleCard}>
          <View style={styles.scheduleRow}>
            <Text style={styles.scheduleKey}>Start</Text>
            <Text style={styles.scheduleVal}>{startLabel}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.scheduleRow}>
            <Text style={styles.scheduleKey}>Deadline</Text>
            <Text style={styles.scheduleVal}>{deadlineLabel}</Text>
          </View>
        </View>
        <Text style={styles.hint}>Static preview — date pickers come later with backend.</Text>

        <View style={styles.remindRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.remindTitle}>Remind me</Text>
            <Text style={styles.hint}>Phone notification at the chosen time</Text>
          </View>
          <Switch
            value={remind}
            onValueChange={setRemind}
            trackColor={{ false: colors.borderStrong, true: '#93C5FD' }}
            thumbColor={remind ? colors.primary : '#f4f4f5'}
          />
        </View>

        {remind ? (
          <View style={styles.chips}>
            {REMIND_OPTIONS.map((opt) => {
              const active = remindWhen === opt;
              return (
                <Pressable
                  key={opt}
                  onPress={() => setRemindWhen(opt)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>{opt}</Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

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
  content: { padding: spacing.xl, paddingBottom: 40 },
  label: {
    ...typography.label,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: spacing.lg,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  chipDot: { width: 7, height: 7, borderRadius: 4 },
  chipText: { fontSize: 13, fontWeight: '500', color: colors.textSecondary },
  chipTextActive: { color: colors.primary },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 3,
    marginBottom: spacing.lg,
  },
  segItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 6,
  },
  segActive: { backgroundColor: colors.primarySoft },
  segText: { fontSize: 13, fontWeight: '500', color: colors.textMuted },
  segTextActive: { color: colors.primary, fontWeight: '600' },
  priDot: { width: 7, height: 7, borderRadius: 4 },
  scheduleCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  scheduleKey: { ...typography.caption, fontWeight: '500' },
  scheduleVal: { ...typography.bodyMed, fontSize: 14 },
  divider: { height: 1, backgroundColor: colors.border },
  hint: { ...typography.caption, marginBottom: spacing.lg },
  remindRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: spacing.md,
  },
  remindTitle: { ...typography.bodyMed },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: spacing.sm,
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
  dangerText: { fontSize: 15, fontWeight: '600', color: colors.danger },
});

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../constants/theme';
import { formatDeadline, getCategoryById } from '../data/mock';

export default function TaskItem({ task, onPress, onToggle, overdue = false }) {
  const category = getCategoryById(task.categoryId);
  const priorityColor = colors.priority[task.priority] || colors.textMuted;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Pressable
        onPress={onToggle}
        hitSlop={10}
        style={[styles.check, task.completed && styles.checkDone]}
      >
        {task.completed ? (
          <Ionicons name="checkmark" size={14} color="#fff" />
        ) : null}
      </Pressable>

      <View style={styles.content}>
        <Text
          style={[styles.title, task.completed && styles.titleDone]}
          numberOfLines={1}
        >
          {task.title}
        </Text>
        <View style={styles.meta}>
          {category ? (
            <View style={styles.catChip}>
              <View style={[styles.dot, { backgroundColor: category.color }]} />
              <Text style={styles.metaText}>{category.name}</Text>
            </View>
          ) : null}
          <Text style={[styles.metaText, overdue && !task.completed && styles.overdue]}>
            {formatDeadline(task.deadline)}
          </Text>
        </View>
      </View>

      <View style={[styles.priority, { backgroundColor: priorityColor }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    gap: 12,
  },
  pressed: {
    backgroundColor: '#FAFBFC',
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkDone: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  title: {
    ...typography.bodyMed,
  },
  titleDone: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  metaText: {
    ...typography.caption,
    fontSize: 12,
  },
  overdue: {
    color: colors.overdue,
    fontWeight: '500',
  },
  priority: {
    width: 3,
    height: 28,
    borderRadius: 2,
  },
});

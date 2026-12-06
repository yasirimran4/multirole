import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import EmptyState from '../components/EmptyState';
import TaskItem from '../components/TaskItem';
import { colors, spacing, typography } from '../constants/theme';
import { getCategoryById, tasks as seedTasks } from '../data/mock';

export default function CategoryTasksScreen() {
  const router = useRouter();
  const { categoryId } = useLocalSearchParams();
  const category = getCategoryById(categoryId);
  const [tasks, setTasks] = useState(seedTasks);

  const list = useMemo(
    () => tasks.filter((t) => t.categoryId === category?.id),
    [tasks, category?.id]
  );

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  if (!category) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>Category not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.banner}>
        <View style={[styles.dot, { backgroundColor: category.color }]} />
        <View style={styles.bannerText}>
          <Text style={styles.name}>{category.name}</Text>
          <Text style={styles.count}>
            {list.length} {list.length === 1 ? 'task' : 'tasks'}
          </Text>
        </View>
        <Pressable
          onPress={() =>
            router.push({
              pathname: '/edit-category',
              params: { categoryId: category.id },
            })
          }
          hitSlop={8}
        >
          <Text style={styles.editLink}>Edit</Text>
        </Pressable>
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="list-outline"
            title="No tasks in this category"
            subtitle="Tap + to add a task."
          />
        }
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onPress={() =>
              router.push({ pathname: '/edit-task', params: { taskId: item.id } })
            }
            onToggle={() => toggleTask(item.id)}
          />
        )}
      />

      <Pressable
        onPress={() =>
          router.push({
            pathname: '/edit-task',
            params: { categoryId: category.id },
          })
        }
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.9 }]}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
  missingText: { ...typography.body },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
    marginTop: spacing.md,
    marginBottom: spacing.md,
    gap: 12,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  bannerText: { flex: 1 },
  name: { ...typography.h2 },
  count: { ...typography.caption },
  editLink: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  list: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 100,
  },
  fab: {
    position: 'absolute',
    right: spacing.xl,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#1A1D26',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
});

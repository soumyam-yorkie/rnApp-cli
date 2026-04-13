import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusChip } from '../../components/StatusChip';
import { RootStackParamList } from '../../navigation/types';
import { hubApi } from '../../services/hubApi';
import { colors, spacing } from '../../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList>;

export function HomeScreen({ navigation }: Props) {
  const { data: tasks = [] } = useQuery({
    queryKey: ['tasks'],
    queryFn: hubApi.getTasks,
  });

  const overdueCount = tasks.filter(task => task.dueDate < '2026-04-13').length;
  const blockedCount = tasks.filter(task => task.status === 'Blocked').length;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Work Dashboard</Text>
      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Overdue</Text>
          <Text style={styles.summaryValue}>{overdueCount}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Blocked</Text>
          <Text style={styles.summaryValue}>{blockedCount}</Text>
        </View>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
          >
            <Text style={styles.taskTitle}>{item.title}</Text>
            <StatusChip status={item.status} />
            <Text style={styles.meta}>
              Due {item.dueDate} | Progress {item.progress}%
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: spacing.lg,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.md,
    color: colors.text,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: spacing.md,
  },
  summaryLabel: {
    color: colors.subText,
  },
  summaryValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  list: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: spacing.md,
    gap: spacing.sm,
  },
  taskTitle: {
    color: colors.text,
    fontWeight: '600',
  },
  meta: {
    color: colors.subText,
  },
});

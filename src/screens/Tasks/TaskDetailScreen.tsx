import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusChip } from '../../components/StatusChip';
import { RootStackParamList } from '../../navigation/types';
import { hubApi } from '../../services/hubApi';
import { statusOrder } from '../../services/mockData';
import { colors, spacing } from '../../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetail'>;

export function TaskDetailScreen({ route }: Props) {
  const queryClient = useQueryClient();
  const { taskId } = route.params;
  const { data: task, isLoading } = useQuery({
    queryKey: ['task', taskId],
    queryFn: () => hubApi.getTask(taskId),
  });
  const [notes, setNotes] = useState('');

  const updateTask = useMutation({
    mutationFn: () =>
      hubApi.updateTask(taskId, {
        notes: notes || task?.notes,
        status:
          task?.status && statusOrder.includes(task.status)
            ? statusOrder[(statusOrder.indexOf(task.status) + 1) % statusOrder.length]
            : 'Todo',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['task', taskId] });
    },
  });

  if (isLoading || !task) {
    return <ActivityIndicator style={styles.loader} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      <StatusChip status={task.status} />
      <Text style={styles.meta}>Due: {task.dueDate}</Text>
      <Text style={styles.meta}>Progress: {task.progress}%</Text>
      <TextInput
        style={styles.notes}
        value={notes}
        placeholder={task.notes}
        onChangeText={setNotes}
        multiline
      />
      <Pressable style={styles.button} onPress={() => updateTask.mutate()}>
        <Text style={styles.buttonText}>Save + Advance Status</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: colors.bg,
    gap: spacing.md,
  },
  title: {
    fontWeight: '700',
    fontSize: 22,
    color: colors.text,
  },
  meta: {
    color: colors.subText,
  },
  notes: {
    backgroundColor: colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 120,
    textAlignVertical: 'top',
    padding: spacing.md,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: spacing.md,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  loader: {
    marginTop: 30,
  },
});

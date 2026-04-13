import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../../navigation/types';
import { hubApi } from '../../services/hubApi';
import { colors, spacing } from '../../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList>;

export function NotificationsScreen({ navigation }: Props) {
  const queryClient = useQueryClient();
  const { data: notifications = [] } = useQuery({
    queryKey: ['notifications'],
    queryFn: hubApi.getNotifications,
  });

  const markRead = useMutation({
    mutationFn: (id: string) => hubApi.markNotificationRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const handlePress = (id: string, taskId?: string, workspaceId?: string) => {
    markRead.mutate(id);
    if (taskId) {
      navigation.navigate('TaskDetail', { taskId });
      return;
    }
    if (workspaceId) {
      navigation.navigate('WorkspaceDetail', { workspaceId });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Notifications</Text>
      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.card, item.isRead ? styles.readCard : undefined]}
            onPress={() => handlePress(item.id, item.taskId, item.workspaceId)}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body}>{item.body}</Text>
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
    color: colors.text,
    marginBottom: spacing.md,
  },
  list: {
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    gap: spacing.xs,
  },
  readCard: {
    borderColor: colors.border,
  },
  title: {
    color: colors.text,
    fontWeight: '700',
  },
  body: {
    color: colors.subText,
  },
});

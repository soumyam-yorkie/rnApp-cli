import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { RootStackParamList } from '../../navigation/types';
import { hubApi } from '../../services/hubApi';
import { colors, spacing } from '../../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'WorkspaceDetail'>;

export function WorkspaceDetailScreen({ route }: Props) {
  const queryClient = useQueryClient();
  const [message, setMessage] = useState('');
  const { workspaceId } = route.params;
  const { data: workspace, isLoading } = useQuery({
    queryKey: ['workspace', workspaceId],
    queryFn: () => hubApi.getWorkspace(workspaceId),
  });

  const addUpdate = useMutation({
    mutationFn: () => hubApi.postWorkspaceUpdate(workspaceId, message),
    onSuccess: () => {
      setMessage('');
      queryClient.invalidateQueries({ queryKey: ['workspaces'] });
      queryClient.invalidateQueries({ queryKey: ['workspace', workspaceId] });
    },
  });

  if (isLoading || !workspace) {
    return <ActivityIndicator style={styles.loader} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{workspace.name}</Text>
      <Text style={styles.stage}>{workspace.stage}</Text>
      <Text style={styles.description}>{workspace.description}</Text>
      <TextInput
        style={styles.input}
        placeholder="Post a short update..."
        value={message}
        onChangeText={setMessage}
      />
      <Pressable
        style={styles.button}
        onPress={() => addUpdate.mutate()}
        disabled={!message.trim()}
      >
        <Text style={styles.buttonText}>Post update</Text>
      </Pressable>
      <FlatList
        data={workspace.updates}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.updateCard}>
            <Text style={styles.author}>{item.author}</Text>
            <Text style={styles.message}>{item.message}</Text>
          </View>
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
    gap: spacing.sm,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  stage: {
    color: colors.primary,
    fontWeight: '600',
  },
  description: {
    color: colors.subText,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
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
    fontWeight: '600',
  },
  list: {
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  updateCard: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: spacing.md,
    gap: spacing.xs,
  },
  author: {
    color: colors.text,
    fontWeight: '700',
  },
  message: {
    color: colors.subText,
  },
  loader: {
    marginTop: 30,
  },
});

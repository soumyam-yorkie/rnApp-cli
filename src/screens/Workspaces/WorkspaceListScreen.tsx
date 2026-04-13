import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../../navigation/types';
import { hubApi } from '../../services/hubApi';
import { colors, spacing } from '../../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList>;

export function WorkspaceListScreen({ navigation }: Props) {
  const { data: workspaces = [] } = useQuery({
    queryKey: ['workspaces'],
    queryFn: hubApi.getWorkspaces,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Workspaces</Text>
      <FlatList
        data={workspaces}
        keyExtractor={workspace => workspace.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              navigation.navigate('WorkspaceDetail', {
                workspaceId: item.id,
              })
            }
          >
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.meta}>{item.stage}</Text>
            <Text style={styles.description}>{item.description}</Text>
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
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontWeight: '700',
  },
  meta: {
    color: colors.primary,
    fontWeight: '600',
  },
  description: {
    color: colors.subText,
  },
});

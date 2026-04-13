import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TaskStatus } from '../types/models';
import { colors, spacing } from '../theme/tokens';

const bgByStatus: Record<TaskStatus, string> = {
  Todo: '#DBEAFE',
  'In Progress': '#E0E7FF',
  Blocked: '#FEE2E2',
  Done: '#DCFCE7',
};

export function StatusChip({ status }: { status: TaskStatus }) {
  return (
    <View style={[styles.chip, { backgroundColor: bgByStatus[status] }]}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    alignSelf: 'flex-start',
  },
  text: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
});

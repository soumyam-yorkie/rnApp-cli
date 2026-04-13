import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { hubApi } from '../../services/hubApi';
import { useAuth } from '../../state/AuthContext';
import { colors, spacing } from '../../theme/tokens';

export function ProfileScreen() {
  const queryClient = useQueryClient();
  const { signOut, userName } = useAuth();
  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: hubApi.getProfile,
  });

  const updatePrefs = useMutation({
    mutationFn: hubApi.updateProfilePreferences,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profile'] }),
  });

  if (!profile) {
    return <Text style={styles.loaderText}>Loading profile...</Text>;
  }

  const prefs = profile.notificationPreferences;
  const toggle = (key: 'taskAssignments' | 'mentions' | 'dueReminders') => {
    updatePrefs.mutate({ ...prefs, [key]: !prefs[key] });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{userName ?? profile.name}</Text>
      <Text style={styles.meta}>{profile.role}</Text>
      <Text style={styles.meta}>{profile.email}</Text>

      <Text style={styles.section}>Notification Preferences</Text>
      <PreferenceRow
        label="Task assignments"
        value={prefs.taskAssignments}
        onChange={() => toggle('taskAssignments')}
      />
      <PreferenceRow
        label="Mentions"
        value={prefs.mentions}
        onChange={() => toggle('mentions')}
      />
      <PreferenceRow
        label="Due reminders"
        value={prefs.dueReminders}
        onChange={() => toggle('dueReminders')}
      />
      <Text style={styles.meta}>Quiet hours: {prefs.quietHours}</Text>
      <Pressable style={styles.logout} onPress={() => signOut()}>
        <Text style={styles.logoutText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

function PreferenceRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: () => void;
}) {
  return (
    <View style={styles.prefRow}>
      <Text style={styles.prefLabel}>{label}</Text>
      <Switch value={value} onValueChange={onChange} />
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
  name: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
  meta: {
    color: colors.subText,
  },
  section: {
    marginTop: spacing.md,
    color: colors.text,
    fontWeight: '700',
  },
  prefRow: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prefLabel: {
    color: colors.text,
  },
  logout: {
    marginTop: spacing.lg,
    backgroundColor: '#7F1D1D',
    borderRadius: 10,
    padding: spacing.md,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  loaderText: {
    marginTop: 30,
  },
});

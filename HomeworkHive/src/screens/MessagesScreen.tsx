import React, { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth, useData } from '../context';
import { useAppTheme } from '../theme';

export function MessagesScreen({ route }: { route?: { params?: { assignmentId?: string } } }) {
  const { user } = useAuth();
  const { messages, assignments, profiles, sendMessage } = useData();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  const [draft, setDraft] = useState('');
  const [taggedAssignmentId, setTaggedAssignmentId] = useState<string | undefined>(
    route?.params?.assignmentId
  );

  const senderId = user?.id ?? 'u-parent-1';
  const recipientId = user?.role === 'teacher' ? 'u-parent-1' : 'u-teacher-1';

  const handleSend = () => {
    if (!draft.trim()) return;
    sendMessage(senderId, recipientId, draft, 'text', taggedAssignmentId, 'u-student-1');
    setDraft('');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.sm }}
        renderItem={({ item }) => {
          const mine = item.senderId === senderId;
          const sender = profiles.find((p) => p.id === item.senderId);
          const tagged = assignments.find((a) => a.id === item.assignmentId);

          return (
            <View
              style={[
                styles.bubble,
                {
                  alignSelf: mine ? 'flex-end' : 'flex-start',
                  backgroundColor: mine ? colors.primary : colors.surface,
                  borderColor: mine ? colors.primary : colors.border,
                  borderRadius: radius.lg,
                  padding: spacing.md,
                },
              ]}
            >
              <Text style={[typography.label, { color: mine ? colors.primaryText : colors.primary, opacity: mine ? 0.9 : 1 }]}>
                {sender?.name ?? 'User'}
              </Text>
              {tagged ? (
                <View style={[styles.tagChip, { backgroundColor: mine ? 'rgba(255,255,255,0.2)' : colors.secondarySoft, borderRadius: radius.sm }]}>
                  <Ionicons name="pricetag-outline" size={12} color={mine ? colors.primaryText : colors.secondary} />
                  <Text style={[typography.badge, { color: mine ? colors.primaryText : colors.secondary }]}>
                    {tagged.title}
                  </Text>
                </View>
              ) : null}
              <Text style={[typography.body, { color: mine ? colors.primaryText : colors.text, marginTop: 4 }]}>
                {item.body}
              </Text>
            </View>
          );
        }}
      />

      <View style={[styles.composer, { backgroundColor: colors.surface, borderTopColor: colors.border, padding: spacing.md, gap: spacing.sm }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
          <Pressable
            onPress={() => setTaggedAssignmentId(undefined)}
            style={[styles.tagPicker, { backgroundColor: !taggedAssignmentId ? colors.primarySoft : colors.background, borderColor: colors.border, borderRadius: radius.pill }]}
          >
            <Text style={[typography.caption, { color: !taggedAssignmentId ? colors.primary : colors.textSecondary }]}>No tag</Text>
          </Pressable>
          {assignments.slice(0, 4).map((a) => {
            const active = taggedAssignmentId === a.id;
            return (
              <Pressable
                key={a.id}
                onPress={() => setTaggedAssignmentId(a.id)}
                style={[styles.tagPicker, { backgroundColor: active ? colors.secondarySoft : colors.background, borderColor: active ? colors.secondary : colors.border, borderRadius: radius.pill }]}
              >
                <Text style={[typography.caption, { color: active ? colors.secondary : colors.textSecondary }]} numberOfLines={1}>
                  #{a.title.split(' ').slice(0, 2).join(' ')}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={handleSend}
            placeholder="Write a message..."
            placeholderTextColor={colors.textSecondary}
            style={[styles.input, typography.body, { flex: 1, minHeight: primaryTapHeight, backgroundColor: colors.background, borderColor: colors.border, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md }]}
          />
          <Pressable
            onPress={handleSend}
            style={[styles.sendBtn, { minWidth: 52, minHeight: primaryTapHeight, backgroundColor: colors.primary, borderRadius: radius.md }]}
          >
            <Ionicons name="send" size={20} color={colors.primaryText} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bubble: { maxWidth: '84%', borderWidth: 1 },
  tagChip: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 3, marginTop: 4, alignSelf: 'flex-start' },
  composer: { borderTopWidth: 1 },
  tagPicker: { paddingHorizontal: 10, paddingVertical: 6, borderWidth: 1, maxWidth: 160 },
  input: { borderWidth: 1 },
  sendBtn: { alignItems: 'center', justifyContent: 'center' },
});

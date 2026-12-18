import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { typography } from '../../../theme';
import { OUI, OrgSectionHead, ui } from '../../Shared/ui';
import { HOME_COPY as COPY } from '../constants';
import type { HomeTask } from '../types';

/** Today's tasks: a round tick and the task, tap to mark done. */
export function TodayTasks({
  tasks,
  onToggle,
}: {
  tasks: HomeTask[];
  onToggle: (task: HomeTask) => void;
}) {
  const done = tasks.filter(t => t.done).length;
  return (
    <View>
      <OrgSectionHead
        title={COPY.tasksTitle}
        action={COPY.tasksDone(done, tasks.length)}
      />
      <View style={ui.list}>
        {tasks.map((task, i) => (
          <Pressable
            key={task.id}
            style={({ pressed }) => [
              ui.row,
              i < tasks.length - 1 && ui.rowRule,
              pressed && ui.pressed,
            ]}
            onPress={() => onToggle(task)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: task.done }}
            accessibilityLabel={task.title}
          >
            <View style={[s.box, task.done && s.boxOn]}>
              {task.done ? (
                <EventlyIcon name="check" size={15} color="#ffffff" />
              ) : null}
            </View>
            <AppText
              variant="body"
              style={[s.title, task.done && s.done]}
              numberOfLines={2}
            >
              {task.title}
            </AppText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  box: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#cfd2da',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxOn: { backgroundColor: OUI.green, borderColor: OUI.green },
  title: { flex: 1, color: OUI.ink, ...typography.bodySmall },
  done: { color: OUI.faint, textDecorationLine: 'line-through' },
});

export default TodayTasks;

import { Pressable, View } from 'react-native';
import { AppText, FadeInUp } from '../../../Components';
import { OrgEmpty, OrgSectionHead } from '../../Shared/ui';
import { EVENT_COPY, TASK_COLUMNS } from '../constants';
import { boardStyles as s } from '../styles';
import type { TaskCardModel, TaskProgress, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';

const COPY = EVENT_COPY.board;

/**
 * The work: To do · In progress · Done as underline tabs (one list at a
 * time) and Add task. Progress lives in the stat row above. Read-only once
 * the event is closed.
 */
export function TaskBoard({
  progress,
  column,
  cards,
  moving,
  editable,
  onColumn,
  onOpen,
  onMove,
  onAdd,
}: {
  progress: TaskProgress;
  column: TaskStatus;
  cards: TaskCardModel[];
  moving: Record<string, boolean>;
  editable: boolean;
  onColumn: (column: TaskStatus) => void;
  onOpen: (taskId: string) => void;
  onMove: (task: TaskCardModel) => void;
  onAdd: () => void;
}) {
  const canAdd = editable && progress.total > 0;
  const head = (
    <OrgSectionHead
      title={COPY.title}
      action={canAdd ? COPY.add : undefined}
      onAction={canAdd ? onAdd : undefined}
      testID="task-add"
    />
  );

  if (progress.total === 0) {
    return (
      <View style={s.section}>
        {head}
        <OrgEmpty
          icon="clipboard-check-outline"
          title={editable ? COPY.firstTitle : COPY.noTasks}
          text={editable ? COPY.firstBody : undefined}
          action={editable ? COPY.addFirst : undefined}
          onAction={editable ? onAdd : undefined}
        />
      </View>
    );
  }

  return (
    <View style={s.section}>
      {head}
      <View style={s.tabs} accessibilityRole="tablist">
        {TASK_COLUMNS.map(c => {
          const on = c === column;
          return (
            <Pressable
              key={c}
              style={[s.tab, on && s.tabOn]}
              onPress={() => onColumn(c)}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              accessibilityLabel={COPY.columns[c]}
            >
              <AppText
                variant="bodySmall"
                style={[s.tabText, on && s.tabTextOn]}
              >
                {COPY.columns[c]}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <View style={s.list}>
        {cards.length === 0 ? (
          <AppText variant="bodySmall" style={s.emptyText}>
            {COPY.empty[column]}
          </AppText>
        ) : (
          cards.map((task, i) => (
            <FadeInUp key={task.id} delay={Math.min(i, 6) * 40}>
              <TaskCard
                task={task}
                editable={editable}
                moving={!!moving[task.id]}
                onOpen={() => onOpen(task.id)}
                onMove={() => onMove(task)}
              />
            </FadeInUp>
          ))
        )}
      </View>

      {editable ? null : (
        <AppText variant="caption" style={s.readOnly}>
          {COPY.readOnly}
        </AppText>
      )}
    </View>
  );
}

export default TaskBoard;

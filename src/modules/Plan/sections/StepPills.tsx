import { View } from 'react-native';
import { AppText } from '../../../Components';
import { stepPillStyles } from '../styles';

interface StepPillsProps {
  /** 1-based position of the current step. */
  stepNumber: number;
  stepCount: number;
}

/** "Step 2 of 4" in accent — sits at the right of the Plan header. */
export function StepPills({ stepNumber, stepCount }: StepPillsProps) {
  return (
    <View
      style={stepPillStyles.stepPill}
      accessibilityLabel={`Step ${stepNumber} of ${stepCount}`}
    >
      <AppText variant="label" style={stepPillStyles.stepPillText}>
        {`Step ${stepNumber} of ${stepCount}`}
      </AppText>
    </View>
  );
}

export default StepPills;

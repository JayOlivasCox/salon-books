import DateTimePicker, { DateTimePickerAndroid, type AndroidNativeProps } from '@react-native-community/datetimepicker';
import { Platform, Pressable, StyleSheet, Text } from 'react-native';

import { isoDate, longDate, time } from '@/lib/format';
import { C, R, T } from '@/lib/theme';

type Props = {
  value: Date;
  mode: 'date' | 'time';
  onChange: (value: Date) => void;
  minimumDate?: Date;
  minuteInterval?: AndroidNativeProps['minuteInterval'];
};

/**
 * Date or time input. iOS shows the compact inline picker. On Android the picker
 * is a dialog that opens as soon as it renders, so there this shows the value and
 * opens the dialog only when tapped.
 */
export function DateField({ value, mode, onChange, minimumDate, minuteInterval }: Props) {
  if (Platform.OS !== 'android') {
    return (
      <DateTimePicker value={value} mode={mode} display="compact" minimumDate={minimumDate}
        minuteInterval={minuteInterval} onValueChange={(_e, d) => onChange(d)} />
    );
  }

  const label = mode === 'date' ? longDate(isoDate(value)) : time(value.toISOString());
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={mode === 'date' ? 'Opens a date picker' : 'Opens a time picker'}
      onPress={() => DateTimePickerAndroid.open({
        value, mode, minimumDate, minuteInterval, onValueChange: (_e, d) => onChange(d),
      })}
      style={({ pressed }) => [styles.field, pressed && { opacity: 0.6 }]}>
      <Text style={[T.body, { color: C.ink }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  field: { backgroundColor: C.line, borderRadius: R.sm, paddingHorizontal: 12, paddingVertical: 7 },
});

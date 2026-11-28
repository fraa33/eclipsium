import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import { Button, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';

type Exercise = { name: string; sets: number; reps: number; weight: number };
type Workout = { date: string; exercises: Exercise[] };

const storageKey = 'eclipsium.workouts.v1';
const emptyForm = { name: '', sets: '', reps: '', weight: '' };
const fields = [
  { key: 'name', label: 'Exercise name' },
  { key: 'sets', label: 'Sets' },
  { key: 'reps', label: 'Reps per set' },
  { key: 'weight', label: 'Weight (kg)' },
] as const;

export default function App() {
  const [form, setForm] = useState(emptyForm);
  const [draft, setDraft] = useState<Exercise[]>([]);
  const [history, setHistory] = useState<Workout[]>([]);
  const [exerciseSearch, setExerciseSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const writing = useRef(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    void (async () => {
      try {
        const stored = await AsyncStorage.getItem(storageKey);
        if (stored !== null) setHistory(JSON.parse(stored));
      } catch {
        setLoadFailed(true);
        setMessage('Could not load workout history. Reopen the app to try again.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function addExercise() {
    const name = form.name.trim();
    const sets = Number(form.sets);
    const reps = Number(form.reps);
    const weightText = form.weight.trim().replace(',', '.');
    const weight = Number(weightText);
    if (!name || !Number.isSafeInteger(sets) || sets < 1 ||
        !Number.isSafeInteger(reps) || reps < 1 ||
        !/^\d+(\.\d+)?$/.test(weightText) || !Number.isFinite(weight)) {
      setMessage('Enter a name, positive whole numbers for sets and reps, and a weight of 0 kg or more.');
      return;
    }

    setDraft(current => [...current, { name, sets, reps, weight }]);
    setForm(emptyForm);
    setMessage('');
  }

  async function saveWorkout() {
    if (writing.current || loading || loadFailed || draft.length === 0) return;

    writing.current = true;
    setSaving(true);
    const next = [{ date: new Date().toISOString(), exercises: draft }, ...history];
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(next));
      setHistory(next);
      setDraft([]);
      setMessage('Workout saved.');
    } catch {
      setMessage('Could not save the workout. Your exercises are still here. Try again.');
    } finally {
      writing.current = false;
      setSaving(false);
    }
  }

  function exerciseSummary(exercise: Exercise) {
    return exercise.name + ' · ' + exercise.sets + ' × ' + exercise.reps + ' · ' + exercise.weight + ' kg';
  }

  const query = exerciseSearch.trim().toLowerCase();
  const visibleWorkouts = history
    .map((workout, index) => ({ workout, index }))
    .filter(({ workout }) => workout.exercises.some(exercise =>
      exercise.name.toLowerCase().includes(query)
    ));

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>Eclipsium</Text>
        <Text accessibilityRole="header" style={styles.heading}>Log a workout</Text>
        {fields.map(({ key, label }) => (
          <View key={key} style={styles.field}>
            <Text style={styles.text}>{label}</Text>
            <TextInput
              accessibilityLabel={label}
              value={form[key]}
              editable={!saving}
              keyboardType={key === 'name' ? 'default' : key === 'weight' ? 'decimal-pad' : 'number-pad'}
              onChangeText={value => setForm(current => ({ ...current, [key]: value }))}
              style={styles.input}
            />
          </View>
        ))}
        <Button title="Add exercise" disabled={saving} onPress={addExercise} />
        {draft.map((exercise, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.text}>{exerciseSummary(exercise)}</Text>
            <Button
              title="Remove"
              accessibilityLabel={'Remove ' + exercise.name + ', exercise ' + (index + 1)}
              disabled={saving}
              onPress={() => setDraft(current => current.filter((_, position) => position !== index))}
            />
          </View>
        ))}
        <Button
          title={saving ? 'Saving…' : 'Save workout'}
          disabled={loading || loadFailed || saving || draft.length === 0}
          onPress={() => void saveWorkout()}
        />
        <Text accessibilityLiveRegion="polite" style={styles.text}>{message}</Text>
        <Text accessibilityRole="header" style={styles.heading}>Workout history</Text>
        {loading && <Text style={styles.text}>Loading workouts…</Text>}
        {!loading && !loadFailed && history.length === 0 && (
          <Text style={styles.text}>No workouts saved yet.</Text>
        )}
        {history.length > 0 && (
          <View style={styles.field}>
            <Text style={styles.text}>Find workouts by exercise</Text>
            <TextInput
              accessibilityLabel="Find workouts by exercise"
              value={exerciseSearch}
              onChangeText={setExerciseSearch}
              style={styles.input}
            />
          </View>
        )}
        {history.length > 0 && visibleWorkouts.length === 0 && (
          <Text accessibilityLiveRegion="polite" style={styles.text}>No workouts match this exercise.</Text>
        )}
        {visibleWorkouts.map(({ workout, index }) => (
          <View key={workout.date + '-' + index} style={styles.card}>
            <Text style={styles.text}>{new Date(workout.date).toLocaleString()}</Text>
            {workout.exercises.map((exercise, position) => (
              <Text key={position} style={styles.text}>{exerciseSummary(exercise)}</Text>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#151321' },
  content: { padding: 24, gap: 12, width: '100%', maxWidth: 640, alignSelf: 'center' },
  title: { color: '#f8f6ff', fontSize: 36, fontWeight: '700' },
  heading: { color: '#f8f6ff', fontSize: 22, fontWeight: '600', marginTop: 8 },
  text: { color: '#e5dff3', fontSize: 16 },
  field: { gap: 5 },
  input: {
    color: '#f8f6ff', backgroundColor: '#262238', borderColor: '#746989',
    borderWidth: 1, borderRadius: 8, padding: 10, minHeight: 44,
  },
  card: { backgroundColor: '#262238', borderRadius: 8, padding: 12, gap: 6 },
});

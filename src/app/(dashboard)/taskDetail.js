import { useState } from 'react';
import { Alert, Button, StyleSheet, TextInput, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { deleteTask, updateTask } from '../../features/tasks/taskSlice';

export default function TaskDetailScreen({ route, navigation }) {
  const { task } = route.params;
  const [title, setTitle] = useState(task.title);
  const dispatch = useDispatch();

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Task title cannot be empty');
      return;
    }
    dispatch(updateTask({ ...task, title }));
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert('Delete Task', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: () => {
          dispatch(deleteTask(task.id));
          navigation.goBack();
        },
        style: 'destructive',
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        style={styles.input}
        placeholder="Task Title"
      />
      <View style={styles.buttons}>
        <Button title="Save" onPress={handleSave} />
        <Button title="Delete" onPress={handleDelete} color="red" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex:1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 18,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

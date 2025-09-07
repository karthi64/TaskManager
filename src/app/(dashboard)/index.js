import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import {
  addTask,
  deleteTask,
  loadTasks,
  toggleComplete,
  updateTask,
} from '../../features/tasks/taskSlice';
import { toggleDarkMode } from '../../features/theme/themeSlice';

export default function Dashboard() {
  const dispatch = useDispatch();
  const router = useRouter();

  const tasks = useSelector((state) => state.tasks.tasks);
  const darkMode = useSelector((state) => state.theme.darkMode);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editTaskId, setEditTaskId] = useState(null);
  const [editTaskTitle, setEditTaskTitle] = useState('');

  useEffect(() => {
    async function loadStoredTasks() {
      const storedTasks = await AsyncStorage.getItem('tasks');
      if (storedTasks) {
        dispatch(loadTasks(JSON.parse(storedTasks)));
      }
    }
    loadStoredTasks();
  }, [dispatch]);

  const handleAdd = () => {
    if (!newTaskTitle.trim()) return;
    const newTask = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      completed: false,
    };
    dispatch(addTask(newTask));
    setNewTaskTitle('');
  };

  const openEditModal = (task) => {
    setEditTaskId(task.id);
    setEditTaskTitle(task.title);
    setEditModalVisible(true);
  };

  const saveEdit = () => {
    if (!editTaskTitle.trim()) return;
    dispatch(updateTask({ id: editTaskId, title: editTaskTitle.trim(), completed: false }));
    setEditModalVisible(false);
    setEditTaskId(null);
    setEditTaskTitle('');
  };

  const handleLogout = () => {
    dispatch(logout());
    router.replace('/(auth)/login');
  };

  const backgroundColor = darkMode ? '#121212' : '#fdfdfd';
  const cardBackground = darkMode ? '#1e1e1e' : '#fff';
  const textColor = darkMode ? '#eee' : '#111';
  const placeholderColor = darkMode ? '#888' : '#aaa';

  const renderItem = ({ item }) => (
    <View style={[styles.taskCard, { backgroundColor: cardBackground }]}>
      <TouchableOpacity
        style={styles.taskTitleContainer}
        onPress={() => dispatch(toggleComplete(item.id))}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.taskTitle,
            {
              textDecorationLine: item.completed ? 'line-through' : 'none',
              color: textColor,
            },
          ]}
        >
          {item.title}
        </Text>
      </TouchableOpacity>

      <View style={styles.taskButtons}>
        <TouchableOpacity
          onPress={() => openEditModal(item)}
          style={[styles.actionButton, { backgroundColor: '#3b82f6' }]}
          activeOpacity={0.7}
        >
          <Text style={styles.actionButtonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => dispatch(deleteTask(item.id))}
          style={[styles.actionButton, { backgroundColor: '#ef4444' }]}
          activeOpacity={0.7}
        >
          <Text style={styles.actionButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Tasks</Text>
        <View style={styles.darkModeToggle}>
          <Text style={{ color: textColor, marginRight: 8 }}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={() => dispatch(toggleDarkMode())}
            thumbColor={Platform.OS === 'android' ? (darkMode ? '#2563eb' : '#f4f3f4') : undefined}
            trackColor={{ false: '#767577', true: '#3b82f6' }}
          />
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, { color: textColor, borderColor: placeholderColor }]}
            placeholder="Add new task"
            placeholderTextColor={placeholderColor}
            value={newTaskTitle}
            onChangeText={setNewTaskTitle}
            onSubmitEditing={handleAdd}
            returnKeyType="done"
          />
          <TouchableOpacity
            onPress={handleAdd}
            style={[styles.addButton, { backgroundColor: '#2563eb' }]}
            activeOpacity={0.8}
          >
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
          showsVerticalScrollIndicator={false}
          style={{ flex: 1 }}
        />
      </KeyboardAvoidingView>

      <TouchableOpacity
        style={[styles.logoutButton, { backgroundColor: '#dc2626' }]}
        onPress={handleLogout}
        activeOpacity={0.8}
      >
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent
        visible={editModalVisible}
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { backgroundColor: cardBackground }]}>
            <Text style={[styles.modalTitle, { color: textColor }]}>Edit Task</Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: textColor,
                  borderColor: placeholderColor,
                  backgroundColor: darkMode ? '#2c2c2c' : '#fff',
                },
              ]}
              value={editTaskTitle}
              onChangeText={setEditTaskTitle}
              autoFocus
              placeholder="Task title"
              placeholderTextColor={placeholderColor}
              onSubmitEditing={saveEdit}
              returnKeyType="done"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                onPress={() => setEditModalVisible(false)}
                style={[styles.modalButton, { backgroundColor: '#ef4444' }]}
                activeOpacity={0.7}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={saveEdit}
                style={[styles.modalButton, { backgroundColor: '#2563eb' }]}
                activeOpacity={0.7}
              >
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  darkModeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  logoutButtonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 18,
    letterSpacing: 1,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    fontSize: 18,
  },
  addButton: {
    marginLeft: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  taskCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 12,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  taskTitleContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: '500',
  },
  taskButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginLeft: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 15,
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    padding: 30,
  },
  modalContainer: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20,
  },
  modalButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginLeft: 10,
  },
  modalButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
});

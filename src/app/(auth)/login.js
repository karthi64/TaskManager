import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loginFailure, loginStart, loginSuccess } from '../../features/auth/authSlice';

const correctEmail = 'karthick@gmail.com';
const correctPassword = 'password@123';

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);

  const isEmailValid = (email) =>
    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Validation Error', 'Please enter both email and password.');
      return;
    }
    if (!isEmailValid(email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address.');
      return;
    }

    dispatch(loginStart());

    setTimeout(() => {
      if (email.toLowerCase() === correctEmail && password === correctPassword) {
        dispatch(loginSuccess({ email }));
        router.replace('/(dashboard)');
      } else {
        dispatch(loginFailure('Wrong credentials.'));
      }
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Welcome Back</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="karthick@gmail.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          editable={!loading}
          placeholderTextColor="#888"
        />

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.passwordinput, { flex: 1 }]}
            placeholder="password@123"
            secureTextEntry={secureText}
            value={password}
            onChangeText={setPassword}
            editable={!loading}
            placeholderTextColor="#888"
          />
          <TouchableOpacity
            onPress={() => setSecureText((prev) => !prev)}
            style={styles.eyeIcon}
            activeOpacity={0.7}
          >
            <Ionicons name={secureText ? 'eye-off' : 'eye'} size={24} color="#555" />
          </TouchableOpacity>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        {loading ? (
          <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 20 }} />
        ) : (
          <TouchableOpacity style={styles.button} onPress={handleLogin} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3eafc',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: 25,
    paddingVertical: 40,
    paddingHorizontal: 30,
    shadowColor: '#3067f5',
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 30,
    color: '#1c1e21',
    textAlign: 'center',
  },
  label: {
    fontSize: 15,
    color: '#696d79',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 20,
    color: '#1c1e21',
    backgroundColor: '#f9fafb',
  },
  passwordinput: {
    height: 38,
   
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 20,
    color: '#1c1e21',
    backgroundColor: '#f9fafb',
  },
  
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 10,
    backgroundColor: '#f9fafb',
    marginBottom: 20,
  },
  eyeIcon: {
    padding: 8,
  },
  error: {
    color: '#ef4444',
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 30,
    shadowColor: '#2563eb',
    shadowOpacity: 0.4,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
    textAlign: 'center',
  },
});

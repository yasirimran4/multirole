import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import EditCategoryScreen from '../screens/EditCategoryScreen';
import CategoryTasksScreen from '../screens/CategoryTasksScreen';
import EditTaskScreen from '../screens/EditTaskScreen';
import { colors } from '../constants/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size }) => {
          const icon =
            route.name === 'Dashboard' ? 'home-outline' : 'grid-outline';
          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
    </Tab.Navigator>
  );
}

const formOptions = {
  headerStyle: { backgroundColor: colors.bg },
  headerShadowVisible: false,
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '600', fontSize: 17 },
  contentStyle: { backgroundColor: colors.bg },
};

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen
          name="EditTask"
          component={EditTaskScreen}
          options={({ route }) => ({
            ...formOptions,
            headerShown: true,
            title: route.params?.taskId ? 'Edit Task' : 'Add Task',
            presentation: 'modal',
          })}
        />
        <Stack.Screen
          name="EditCategory"
          component={EditCategoryScreen}
          options={({ route }) => ({
            ...formOptions,
            headerShown: true,
            title: route.params?.categoryId ? 'Edit Category' : 'Add Category',
            presentation: 'modal',
          })}
        />
        <Stack.Screen
          name="CategoryTasks"
          component={CategoryTasksScreen}
          options={{
            ...formOptions,
            headerShown: true,
            title: 'Category Tasks',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

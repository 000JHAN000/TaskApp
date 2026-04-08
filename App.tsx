import React from 'react'; 
import { Provider } from 'react-redux'; 
import { NavigationContainer } from '@react-navigation/native'; 
import { createNativeStackNavigator } from '@react-navigation/native-stack'; 
import { store } from './src/presentation/store/store'; 
import { DashboardScreen } from './src/presentation/screens/DashboardScreen'; 

const Stack = createNativeStackNavigator(); 

const AppContent = () => { 
  return (
<NavigationContainer>
<Stack.Navigator>
 < Stack.Screen 
          name = "Dashboard" 
          component = { DashboardScreen } 
          options = {{ title: 'Mis Tareas (Offline-First)' } }
 />
      </Stack.Navigator >
    </NavigationContainer >
  ); 
}; 

const App = () => { 
  return (
 < Provider store = { store } >
 < AppContent />
    </Provider >
  ); 
 }; 

export default App; 


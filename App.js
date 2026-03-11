import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ExpenseProvider } from './src/context/ExpenseContext';

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <ExpenseProvider>
                <NavigationContainer>
                    <StatusBar style="dark" />
                    <AppNavigator />
                </NavigationContainer>
            </ExpenseProvider>
        </GestureHandlerRootView>
    );
}

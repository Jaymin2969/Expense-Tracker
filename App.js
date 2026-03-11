import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ExpenseProvider } from './src/context/ExpenseContext';
import Dashboard from './src/screens/Dashboard';
import AddExpense from './src/screens/AddExpense';
import { theme } from './src/styles/theme';

const Stack = createStackNavigator();

export default function App() {
    return (
        <ExpenseProvider>
            <NavigationContainer>
                <Stack.Navigator
                    initialRouteName="Dashboard"
                    screenOptions={{
                        headerShown: false,
                        cardStyleInterpolator: ({ current, layouts }) => {
                            return {
                                cardStyle: {
                                    transform: [
                                        {
                                            translateX: current.progress.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: [layouts.screen.width, 0],
                                            }),
                                        },
                                    ],
                                },
                            };
                        },
                    }}
                >
                    <Stack.Screen name="Dashboard" component={Dashboard} />
                    <Stack.Screen name="AddExpense" component={AddExpense} />
                </Stack.Navigator>
            </NavigationContainer>
        </ExpenseProvider>
    );
}

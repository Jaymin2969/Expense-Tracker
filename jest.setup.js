// Mock global objects required for React Native testing
if (typeof global.NativeModules === 'undefined') {
    global.NativeModules = {
        UIManager: {
            getViewManagerConfig: jest.fn(),
        },
        RNGestureHandlerModule: {
            State: {},
            attachGestureHandler: jest.fn(),
            createGestureHandler: jest.fn(),
            dropGestureHandler: jest.fn(),
            updateGestureHandler: jest.fn(),
        },
        PlatformConstants: {
            forceTouchAvailable: false,
        },
    };
}

import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-reanimated', () => {
    const Reanimated = require('react-native-reanimated/mock');
    Reanimated.default.call = () => { };
    return Reanimated;
});

jest.mock('@react-native-async-storage/async-storage', () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

jest.mock('expo-haptics', () => ({
    selectionAsync: jest.fn(),
    impactAsync: jest.fn(),
    notificationAsync: jest.fn(),
}));

jest.mock('expo-linear-gradient', () => {
    const React = require('react');
    const { View } = require('react-native');
    return {
        LinearGradient: ({ children, style }) => <View style={style}>{children}</View>,
    };
});

jest.mock('lucide-react-native', () => {
    const React = require('react');
    const { View } = require('react-native');
    return {
        ChevronLeft: (props) => <View {...props} />,
        Trash2: (props) => <View {...props} />,
        Plus: (props) => <View {...props} />,
        Search: (props) => <View {...props} />,
        Filter: (props) => <View {...props} />,
        TrendingUp: (props) => <View {...props} />,
        DollarSign: (props) => <View {...props} />,
    };
});

// Mock expo-status-bar
jest.mock('expo-status-bar', () => ({
    StatusBar: () => null,
}));

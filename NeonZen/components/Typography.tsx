import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';

export function Title({ style, ...props }: TextProps) {
    return <Text style={[styles.title, style]} {...props} />;
}

export function Subtitle({ style, ...props }: TextProps) {
    return <Text style={[styles.subtitle, style]} {...props} />;
}

export function Body({ style, ...props }: TextProps) {
    return <Text style={[styles.body, style]} {...props} />;
}

const styles = StyleSheet.create({
    title: {
        fontSize: 32,
        fontWeight: '900',
        color: '#ffffff',
        letterSpacing: 1,
        marginBottom: 8,
        textShadowColor: 'rgba(255, 255, 255, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    subtitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#a0a0a0',
        marginBottom: 24,
        letterSpacing: 0.5,
    },
    body: {
        fontSize: 16,
        color: '#e0e0e0',
        lineHeight: 24,
    },
});

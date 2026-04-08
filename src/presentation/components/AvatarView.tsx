import React from 'react';
import { requireNativeComponent, ViewStyle, StyleProp } from 'react-native';

interface AvatarViewProps {
  name: string;
  style?: StyleProp<ViewStyle>;
}

const NativeAvatarView = requireNativeComponent<AvatarViewProps>('AvatarView');

export const AvatarView: React.FC<AvatarViewProps> = ({ name, style }) => (
  <NativeAvatarView name={name} style={[{ width: 40, height: 40, overflow: 'hidden', borderRadius: 20 }, style]} />
);


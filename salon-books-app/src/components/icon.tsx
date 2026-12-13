import { SymbolView, type AndroidSymbol, type SFSymbol } from 'expo-symbols';
import type { ColorValue } from 'react-native';

/**
 * Android (and web) can't draw SF Symbols, so every icon the app uses is paired
 * with the closest Material Symbol. Add a row here before using a new icon.
 */
const MATERIAL = {
  'arrow.triangle.2.circlepath.camera': 'flip_camera_android',
  camera: 'photo_camera',
  'chart.bar': 'bar_chart',
  'chevron.left': 'chevron_left',
  'chevron.right': 'chevron_right',
  gearshape: 'settings',
  key: 'key',
  'lock.shield': 'shield_lock',
  magnifyingglass: 'search',
  'minus.circle': 'remove_circle',
  paperclip: 'attach_file',
  photo: 'image',
  plus: 'add',
  'plus.circle': 'add_circle',
  qrcode: 'qr_code',
  'qrcode.viewfinder': 'qr_code_scanner',
  receipt: 'receipt_long',
  scissors: 'content_cut',
  sparkles: 'auto_awesome',
  'square.and.arrow.up': 'share',
  trash: 'delete',
  'wifi.slash': 'wifi_off',
} as const satisfies Partial<Record<SFSymbol, AndroidSymbol>>;

export type IconName = keyof typeof MATERIAL;

/** SF Symbol on iOS, the matching Material Symbol on Android and web. */
export function Icon({ name, size, tintColor }: { name: IconName; size?: number; tintColor?: ColorValue }) {
  const material = MATERIAL[name];
  return <SymbolView name={{ ios: name, android: material, web: material }} size={size} tintColor={tintColor} />;
}

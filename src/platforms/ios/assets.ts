import type { IosOutputAssetTemplate, IosOutputAssetTemplateSplash } from '../../definitions';
import { AssetKind, Format, IosIdiom, Orientation, Platform, Theme } from '../../definitions';

/**
 * 1024px Icon
 *
 * - iOS 1024 icon
 */
export const IOS_1024_ICON: IosOutputAssetTemplate = {
  platform: Platform.Ios,
  idiom: IosIdiom.Universal,
  kind: AssetKind.Icon,
  name: 'AppIcon-512@2x.png',
  format: Format.Png,
  width: 1024,
  height: 1024,
};

// A 2400 px square at 4 bytes per pixel leaves room under iOS's 25 MB launch screen limit.
const IOS_SPLASH_SIZE = 2400;

export const IOS_1X_UNIVERSAL_ANYANY_SPLASH: IosOutputAssetTemplateSplash = {
  platform: Platform.Ios,
  idiom: IosIdiom.Universal,
  kind: AssetKind.Splash,
  name: 'Default@1x~universal~anyany.png',
  format: Format.Png,
  width: IOS_SPLASH_SIZE,
  height: IOS_SPLASH_SIZE,
  orientation: Orientation.Portrait,
  scale: 1,
  theme: Theme.Any,
};

export const IOS_2X_UNIVERSAL_ANYANY_SPLASH: IosOutputAssetTemplateSplash = {
  platform: Platform.Ios,
  idiom: IosIdiom.Universal,
  kind: AssetKind.Splash,
  name: 'Default@2x~universal~anyany.png',
  format: Format.Png,
  width: IOS_SPLASH_SIZE,
  height: IOS_SPLASH_SIZE,
  orientation: Orientation.Portrait,
  scale: 2,
  theme: Theme.Any,
};

export const IOS_3X_UNIVERSAL_ANYANY_SPLASH: IosOutputAssetTemplateSplash = {
  platform: Platform.Ios,
  idiom: IosIdiom.Universal,
  kind: AssetKind.Splash,
  name: 'Default@3x~universal~anyany.png',
  format: Format.Png,
  width: IOS_SPLASH_SIZE,
  height: IOS_SPLASH_SIZE,
  orientation: Orientation.Portrait,
  scale: 3,
  theme: Theme.Any,
};

export const IOS_1X_UNIVERSAL_ANYANY_SPLASH_DARK: IosOutputAssetTemplateSplash = {
  platform: Platform.Ios,
  idiom: IosIdiom.Universal,
  kind: AssetKind.SplashDark,
  name: 'Default@1x~universal~anyany-dark.png',
  format: Format.Png,
  width: IOS_SPLASH_SIZE,
  height: IOS_SPLASH_SIZE,
  orientation: Orientation.Portrait,
  scale: 1,
  theme: Theme.Dark,
};

export const IOS_2X_UNIVERSAL_ANYANY_SPLASH_DARK: IosOutputAssetTemplateSplash = {
  platform: Platform.Ios,
  idiom: IosIdiom.Universal,
  kind: AssetKind.SplashDark,
  name: 'Default@2x~universal~anyany-dark.png',
  format: Format.Png,
  width: IOS_SPLASH_SIZE,
  height: IOS_SPLASH_SIZE,
  orientation: Orientation.Portrait,
  scale: 2,
  theme: Theme.Dark,
};

export const IOS_3X_UNIVERSAL_ANYANY_SPLASH_DARK: IosOutputAssetTemplateSplash = {
  platform: Platform.Ios,
  idiom: IosIdiom.Universal,
  kind: AssetKind.SplashDark,
  name: 'Default@3x~universal~anyany-dark.png',
  format: Format.Png,
  width: IOS_SPLASH_SIZE,
  height: IOS_SPLASH_SIZE,
  orientation: Orientation.Portrait,
  scale: 3,
  theme: Theme.Dark,
};

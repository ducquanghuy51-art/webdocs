import {Config} from '@remotion/cli/config';
import {getModuleAliases, toWebpackAliases} from './scripts/module-aliases.mjs';

// Remotion CLI luôn chạy tệp này với thư mục làm việc là gốc dự án.
const moduleAliases = toWebpackAliases(getModuleAliases(process.cwd()));

Config.setVideoImageFormat('png');
Config.setCrf(14);
Config.setScale(2);
Config.setX264Preset('slow');
Config.setPixelFormat('yuv420p');

// Để trống thì Remotion tự tải Chrome Headless Shell ở lần chạy đầu.
if (process.env.REMOTION_BROWSER_EXECUTABLE) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE);
}

Config.overrideWebpackConfig((currentConfiguration) => ({
  ...currentConfiguration,
  resolve: {
    ...currentConfiguration.resolve,
    alias: {...currentConfiguration.resolve?.alias, ...moduleAliases},
  },
}));

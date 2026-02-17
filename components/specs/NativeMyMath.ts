import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
    readonly add: (a: number, b: number) => number;
    readonly getDeviceName: () => string;
}

export default TurboModuleRegistry.getEnrolled<Spec>('MyMath');

export interface D50Input {
  pH: number;
  nh3: number;
  rpm: number;
}

/**
 * Predicts D50 value based on the regression mathematical model:
 * d50 = 1298 - 261.1 * pH + 16.91 * nh3 - 0.00594 * rpm + 13.23 * pH^2 - 1.698 * pH * nh3
 */
export function predictD50({ pH, nh3, rpm }: D50Input): number {
  const d50 =
    1298 -
    261.1 * pH +
    16.91 * nh3 -
    0.00594 * rpm +
    13.23 * Math.pow(pH, 2) -
    1.698 * pH * nh3;

  return Number(d50.toFixed(2));
}

export interface CircularityInput {
  pH: number;
  nh3: number;
  rpm: number;
}

/**
 * Predicts Circularity (圆形度)
 */
export function predictCircularity({ pH, nh3, rpm }: CircularityInput): number {
  const value =
    -52.39 +
    10.48 * pH -
    0.302 * nh3 +
    0.004520 * rpm -
    0.5408 * pH * pH -
    0.00569 * nh3 * nh3 -
    0.000002 * rpm * rpm +
    0.0333 * pH * nh3;

  return Number(value.toFixed(4));
}

export interface ParticleThicknessInput {
  pH: number;
  nh3: number;
  rpm: number;
}

/**
 * Predicts Particle Thickness (一次颗粒厚度)
 */
export function predictParticleThickness({ pH, nh3, rpm }: ParticleThicknessInput): number {
  const value =
    22177 -
    4275 * pH -
    106 * nh3 -
    2.24 * rpm +
    208 * pH * pH -
    3.15 * nh3 * nh3 +
    0.000246 * rpm * rpm +
    13.1 * pH * nh3 +
    0.177 * pH * rpm +
    0.0200 * nh3 * rpm;

  return Number(value.toFixed(2)); // nm 级别
}

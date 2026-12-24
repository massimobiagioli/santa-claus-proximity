from machine import Pin, PWM
from time import ticks_ms, ticks_diff


PWM_FREQUENCY_HZ = 50
PWM_PERIOD_US = 20000
DUTY_MAX = 65535

PULSE_MIN_US = 500
PULSE_MAX_US = 2500
FULL_ROTATION_DEG = 180

REST_ANGLE_DEG = 90
SWEEP_MIN_ANGLE_DEG = 45
SWEEP_MAX_ANGLE_DEG = 135
SWEEP_STEP_DEG = 1
SWEEP_STEP_INTERVAL_MS = 80

REST_SETTLE_MS = 500

DIRECTION_LEFT = -1
DIRECTION_RIGHT = 1

MODE_REST = 0
MODE_SWEEP = 1


class Servo:
    def __init__(self, pin, sweep_step_interval_ms=SWEEP_STEP_INTERVAL_MS):
        self.pin_number = pin
        self.pwm = None
        self.mode = MODE_REST
        self.angle = REST_ANGLE_DEG
        self.direction = DIRECTION_LEFT
        self.last_step_ms = 0
        self.rest_start_ms = 0
        self.sweep_step_interval_ms = sweep_step_interval_ms

    def _attach(self):
        if self.pwm is None:
            self.pwm = PWM(Pin(self.pin_number))
            self.pwm.freq(PWM_FREQUENCY_HZ)

    def _detach(self):
        if self.pwm is not None:
            self.pwm.deinit()
            self.pwm = None

    def _duty_for_angle(self, angle):
        pulse_us = PULSE_MIN_US + (PULSE_MAX_US - PULSE_MIN_US) * angle // FULL_ROTATION_DEG
        return pulse_us * DUTY_MAX // PWM_PERIOD_US

    def _write_angle(self, angle):
        if angle < 0:
            angle = 0
        elif angle > FULL_ROTATION_DEG:
            angle = FULL_ROTATION_DEG
        self.angle = angle
        if self.pwm is not None:
            self.pwm.duty_u16(self._duty_for_angle(angle))

    def move_to_angle(self, angle):
        self._attach()
        self._write_angle(angle)

    def start_sweep(self, now_ms=None):
        if now_ms is None:
            now_ms = ticks_ms()
        self._attach()
        self._write_angle(REST_ANGLE_DEG)
        self.direction = DIRECTION_LEFT
        self.last_step_ms = now_ms
        self.mode = MODE_SWEEP

    def sweep_step(self, now_ms):
        if self.pwm is None or self.mode != MODE_SWEEP:
            return
        if ticks_diff(now_ms, self.last_step_ms) < self.sweep_step_interval_ms:
            return
        self.last_step_ms = now_ms
        next_angle = self.angle + self.direction * SWEEP_STEP_DEG
        if next_angle <= SWEEP_MIN_ANGLE_DEG:
            next_angle = SWEEP_MIN_ANGLE_DEG
            self.direction = DIRECTION_RIGHT
        elif next_angle >= SWEEP_MAX_ANGLE_DEG:
            next_angle = SWEEP_MAX_ANGLE_DEG
            self.direction = DIRECTION_LEFT
        self._write_angle(next_angle)

    def rest(self, now_ms=None):
        if now_ms is None:
            now_ms = ticks_ms()
        self.mode = MODE_REST
        self._attach()
        self._write_angle(REST_ANGLE_DEG)
        self.rest_start_ms = now_ms

    def update(self, now_ms):
        if self.mode == MODE_SWEEP:
            self.sweep_step(now_ms)
        elif self.pwm is not None:
            if ticks_diff(now_ms, self.rest_start_ms) >= REST_SETTLE_MS:
                self._detach()

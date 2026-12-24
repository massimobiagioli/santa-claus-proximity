import time
import machine
from hcsr04 import HCSR04
import uart_mp3
from servo import Servo


DISTANCE_THRESHOLD_CM = 80

STATE_IDLE = 0
STATE_DETECTED = 1
STATE_PLAYING = 2

SONAR_TRIGGER_PIN = 15
SONAR_ECHO_PIN = 14
SERVO_SIGNAL_PIN = 16
SERVO_SWEEP_STEP_INTERVAL_MS = 60

SLEEP_DURATION_MS = 300
PLAYING_SLEEP_DURATION_MS = 20
ERR_TIMEOUT = -1.0

PLAYBACK_DURATION_MS = 30000 
MP3_DEFAULT_VOLUME = 15
MP3_FOLDER = 1
MP3_MIN_SONG = 1
MP3_MAX_SONG = 3


sonar = HCSR04(
    trigger_pin=SONAR_TRIGGER_PIN, 
    echo_pin=SONAR_ECHO_PIN
)

servo = Servo(SERVO_SIGNAL_PIN, SERVO_SWEEP_STEP_INTERVAL_MS)

uart_mp3.reset()
uart_mp3.set_volume(MP3_DEFAULT_VOLUME)
servo.rest()

print("***** Oh Oh Oh !!! Santa Claus is Coming to Town !!! *****")


def reset():
    print("Resetting...")
    time.sleep(5)
    machine.reset()


def main():
    current_state = STATE_IDLE
    playback_start_time = 0
    last_song = None
    
    while True:
        now_ms = time.ticks_ms()
        sleep_duration_ms = SLEEP_DURATION_MS

        if current_state == STATE_IDLE:
            servo.update(now_ms)
            distance = sonar.distance_cm()
            #print(f"Distance: {distance} cm")
            if distance != ERR_TIMEOUT:
                if distance < DISTANCE_THRESHOLD_CM:
                    current_state = STATE_DETECTED
            else:
                print("WARNING: Timeout occurred !!!")

        elif current_state == STATE_DETECTED:
            if last_song is None:
                song = MP3_MIN_SONG
            else:
                song = last_song + 1
                if song > MP3_MAX_SONG:
                    song = MP3_MIN_SONG
            last_song = song
            print(f"[Singing track {song}]")
            uart_mp3.play_with_folder_and_filename(MP3_FOLDER, song)
            playback_start_time = time.ticks_ms()
            servo.start_sweep(playback_start_time)
            current_state = STATE_PLAYING
        
        elif current_state == STATE_PLAYING:
            servo.update(now_ms)
            elapsed_time = time.ticks_diff(now_ms, playback_start_time)
            if elapsed_time > PLAYBACK_DURATION_MS:
                uart_mp3.stop_play()
                print("Santa Claus is waiting outside...")
                servo.rest(now_ms)
                current_state = STATE_IDLE
            else:
                sleep_duration_ms = PLAYING_SLEEP_DURATION_MS
    
        time.sleep_ms(sleep_duration_ms)


if __name__ == "__main__":
    while True:
        try:
            main()
        except OSError as e:
            print("ERROR: " + str(e))
            reset()

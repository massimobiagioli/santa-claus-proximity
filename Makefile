PORT ?= auto

MPREMOTE_BIN := $(if $(wildcard .venv/bin/mpremote),.venv/bin/mpremote,mpremote)

MPREMOTE = $(MPREMOTE_BIN) connect $(PORT)

.DEFAULT_GOAL := help

.PHONY: help flash logs

help:
	@echo "Usage: make <target> [PORT=<device>]"
	@echo ""
	@echo "Targets:"
	@echo "  help    Show this help"
	@echo "  flash   Copy main.py and lib/ to the Pico and reset it"
	@echo "  logs    Open the serial REPL/monitor"

flash:
	$(MPREMOTE) fs cp main.py :main.py
	-$(MPREMOTE) fs mkdir :lib
	$(MPREMOTE) fs cp lib/hcsr04.py :lib/hcsr04.py
	$(MPREMOTE) fs cp lib/uart_mp3.py :lib/uart_mp3.py
	$(MPREMOTE) fs cp lib/servo.py :lib/servo.py
	$(MPREMOTE) reset

logs:
	$(MPREMOTE) repl

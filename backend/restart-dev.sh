#!/bin/sh

if [ -x "$HOME/.local/share/Steam/steam.sh" ]; then
    steam_command="$HOME/.local/share/Steam/steam.sh"
else
    steam_command=$(command -v steam 2>/dev/null || true)
fi

if [ -z "$steam_command" ] || [ ! -x "$steam_command" ]; then
    exit 1
fi

"$steam_command" -shutdown >/dev/null 2>&1 &

setsid /bin/sh -c '
    sleep 1
    waited=0

    # Wait until the official Steam PID from the lockfile exits (max 30s)
    if [ -f "$HOME/.steam/steam.pid" ]; then
        steam_pid=$(cat "$HOME/.steam/steam.pid")
        while [ -n "$steam_pid" ] && kill -0 "$steam_pid" 2>/dev/null && [ "$waited" -lt 60 ]; do
            sleep 0.5
            waited=$((waited + 1))
        done
    fi

    # Wait until SteamRT3, SteamRT2, and webhelper processes have exited
    while pgrep -f "steamrt64/steam|ubuntu12_32/steam|steamwebhelper" >/dev/null 2>&1 && [ "$waited" -lt 60 ]; do
        sleep 0.5
        waited=$((waited + 1))
    done

    sleep 1
    exec env -u PRESSURE_VESSEL_RUNTIME -u PRESSURE_VESSEL_RUNTIME_BASE -u LD_PRELOAD -u STEAM_RUNTIME \
        "'"$steam_command"'" -dev >/dev/null 2>&1
' </dev/null >/dev/null 2>&1 &

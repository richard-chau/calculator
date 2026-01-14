#!/bin/bash

# Define colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Get optional port argument
TARGET_PORT=$1

echo -e "${BLUE}🔍 Scanning for open ports...${NC}\n"

# Print Header
printf "% -8s % -65s % -15s %b\n" "PORT" "WORKING DIRECTORY [COMMAND]" "PID" "NOTE"
echo "--------------------------------------------------------------------------------------------------------------------------------"

# Use ss to get listening ports
ss -tunlp | grep LISTEN | while read -r line; do
    local_addr=$(echo $line | awk '{print $5}')
    port=${local_addr##*:}
    
    if [ -n "$TARGET_PORT" ] && [ "$port" != "$TARGET_PORT" ]; then
        continue
    fi
    
    proc_raw=$(echo $line | grep -o 'users:(.*)')
    
    if [ -n "$proc_raw" ]; then
        pid=$(echo $proc_raw | grep -o 'pid=[0-9]*' | head -n 1 | cut -d'=' -f2)
        
        # Get Current Working Directory
        cwd=$(readlink -f /proc/$pid/cwd 2>/dev/null)
        [ -z "$cwd" ] && cwd="unknown"
        
        # Get Command
        cmd_full=$(cat /proc/$pid/cmdline 2>/dev/null | tr '\0' ' ' | sed 's/ $//')
        
        # Child process handling
        if [[ "$cmd_full" == *"spawn_main"* ]]; then
            ppid=$(ps -o ppid= -p $pid 2>/dev/null | tr -d ' ')
            [ -n "$ppid" ] && cmd_full=$(cat /proc/$ppid/cmdline 2>/dev/null | tr '\0' ' ' | sed 's/ $//')
        fi

        # Extract Brief Command
        if [[ "$cmd_full" == *"python"* ]]; then
            # Extract script name or module
            cmd_brief=$(echo "$cmd_full" | grep -oE "([^ ]+\.py|-m [^ ]+)" | head -1)
            [ -z "$cmd_brief" ] && cmd_brief="python"
        elif [[ "$cmd_full" == *"node"* ]]; then
            # Just take the first argument after node if it exists
            cmd_brief=$(echo "$cmd_full" | awk '{print $2}')
            [ -z "$cmd_brief" ] || [[ "$cmd_brief" == -* ]] && cmd_brief="node"
            cmd_brief=$(basename "$cmd_brief")
        else
            cmd_brief=$(echo "$cmd_full" | awk '{print $1}')
            cmd_brief=$(basename "$cmd_brief")
        fi

        cwd_short=$(echo "$cwd" | sed "s|/home/$USER|~|g")
        info_display="${cwd_short} [${cmd_brief}]"
    else
        pid="-"
        info_display="-"
    fi
    
    note=""
    if [ "$port" == "8000" ]; then note="${GREEN}Visa-Backend${NC}"
    elif [ "$port" == "13001" ]; then note="${GREEN}Visa-Frontend${NC}"
    elif [ "$port" == "10318" ]; then note="${BLUE}n8n${NC}"
    elif [ "$port" == "20241" ]; then note="${BLUE}Cloudflare${NC}"
    elif [ "$port" == "8501" ]; then note="${YELLOW}Streamlit${NC}"
    fi

    printf "% -8s % -65s % -15s %b\n" "$port" "${info_display:0:64}" "$pid" "$note"
done | sort -n

echo -e "\n${BLUE}💡 Format: WORKING_DIR [SCRIPT/COMMAND]${NC}"
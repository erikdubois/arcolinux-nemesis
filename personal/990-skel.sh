#!/usr/bin/env bash
source "$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")"/.. && pwd)/common/common.sh"

log_section "Running $(script_name)"

pause_if_debug

##################################################################################################################################
# Author    : Erik Dubois
# Website   : https://www.erikdubois.be
# Youtube   : https://youtube.com/erikdubois
##################################################################################################################################
#
#   DO NOT JUST RUN THIS. EXAMINE AND JUDGE. RUN AT YOUR OWN RISK.
#
##################################################################################################################################

copy_skel_to_home() {

    log_section "Final SKEL configuration"

    echo "Copying what is missing in HOME from /etc/skel - existing files stay"
    echo "First we make a backup of ~/.config"
    echo "Wait for it ...."

    if [[ -d "${HOME}/.config" ]]; then
        local backup_dir="${HOME}/.config-backup-$(date +%Y.%m.%d-%H.%M.%S)"

        log_subsection "Creating backup: ${backup_dir}"
        cp -Rf "${HOME}/.config" "${backup_dir}"
    fi

    log_subsection "Copying missing files from /etc/skel to HOME"
    # Keep existing files: overwriting them resets the theme and settings of the user.
    # Not -a: that also gives existing folders, HOME included, the permissions of /etc/skel.
    cp -r --update=none /etc/skel/. "${HOME}/"
}

copy_skel_to_home

log_subsection "$(script_name) done"
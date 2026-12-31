#!/usr/bin/env bash

##################################################################################################################################
# Author    : Erik Dubois
# Website   : https://www.erikdubois.be
# Youtube   : https://youtube.com/erikdubois
##################################################################################################################################
#
#   DO NOT JUST RUN THIS. EXAMINE AND JUDGE. RUN AT YOUR OWN RISK.
#
##################################################################################################################################

##################################################################################################################################
# Purpose
# - Install all Kiro packages from nemesis_repo, gathered in one place
# - Core Kiro set: dot-files, arc-dawn, arc-kde, keybindings, rofi + rofi-themes, sddm-simplicity,
#   shells, variety-config, xfce, powermenu, plymouth-theme-kiro-logo
# - Kiro apps used to build/run Kiro: iso-builder, assistant, news
# - Virtual Machine Tweak Tool: sets up QEMU or VirtualBox when the user wants it (already on Kiro)
# - Gaming Tweak Tool: gets Steam working when the user wants it (already on Kiro)
# - Kiro TWM Tweak Tool: only when there is an X11 session
# - Kiro icon themes: neo-candy variants (arc, arc-mint-grey/red, qogir, tela) and papirus-dark-tela variants
# - kiro-system-files installed separately (dry-run + guarded) since it overwrites /etc and may conflict
##################################################################################################################################

# Load shared helper functions
source "$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/common/common.sh"

# Log current script
log_section "Running $(script_name)"

# Pause when debug mode is enabled
pause_if_debug

# Install all Kiro packages from nemesis_repo
install_kiro_packages() {
    local pkgs=(
        kiro-arc-dawn
        kiro-arc-kde
        kiro-keybindings
        kiro-iso-builder
        kiro-assistant
        kiro-news
        kiro-rofi
        kiro-rofi-themes
        kiro-shells
        kiro-variety-config
        kiro-powermenu
        virtual-machine-tweak-tool
        gaming-tweak-tool
    )

    # KIROTUX ships variants that conflict with these Kiro packages. pacman --noconfirm
    # answers N to the conflict prompt and would abort the whole batch.
    if pkg_installed kiro-wayland-dotfiles; then
        log_warn "kiro-wayland-dotfiles installed - keeping it, skipping kiro-dot-files"
    else
        pkgs+=(kiro-dot-files)
    fi

    if pkg_installed kiro-sddm-simplicity-hyprland; then
        log_warn "kiro-sddm-simplicity-hyprland installed - keeping it, skipping kiro-sddm-simplicity"
    else
        pkgs+=(kiro-sddm-simplicity)
    fi

    if pkg_installed kirotux-thunar; then
        log_warn "kirotux-thunar installed - keeping it, skipping kiro-xfce"
    else
        pkgs+=(kiro-xfce)
    fi

    # The free app for the X11 tiling window managers: no use on a Wayland-only system
    if has_x11_session; then
        pkgs+=(kiro-twm-tweak-tool)
    fi

    install_packages "${pkgs[@]}"
}

# Install kiro-system-files on its own — it overwrites real /etc system files and
# can hit "exists in filesystem" conflicts. A dry-run confirms it resolves first;
# the real install runs in a condition context so any failure logs a warning and
# the pipeline keeps going instead of aborting the whole batch.
install_kiro_system_files() {
    log_subsection "kiro-system-files: dry-run check"

    if ! sudo pacman -Sp kiro-system-files &>/dev/null; then
        log_warn "kiro-system-files not found in repos - skipping"
        return 0
    fi

    log_info "Dry-run OK - installing kiro-system-files"

    if sudo pacman -S --noconfirm --needed kiro-system-files; then
        log_success "kiro-system-files installed"
    else
        log_warn "kiro-system-files failed to install - continuing pipeline"
    fi
}

# Main execution
log_section "Installing Kiro packages from nemesis_repo"

install_kiro_packages
#install_kiro_system_files

# Finished
log_subsection "$(script_name) done"

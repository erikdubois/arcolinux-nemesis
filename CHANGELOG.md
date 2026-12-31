# CHANGELOG

## 2026.12.31

### The last kernel is never removed

**What Changed.** `0-current-choices.sh` removes `linux-zen` and `linux-lts` only when another kernel is installed. Before, a machine with `linux-lts` as its only kernel was left with nothing to boot.

**Technical Details.**
- New helper `remove_kernel_unless_last` in `common/common.sh`. It reads `/usr/lib/modules/*/pkgbase`, which every Arch kernel package ships, so any other kernel counts, `linux-cachyos` included.
- With only `linux-zen` and `linux-lts` installed, zen goes and lts stays.

**Files Modified.**
- `0-current-choices.sh`, `common/common.sh`, `CLAUDE.md`, `CHANGELOG.md`

### QEMU: the KVM module line is written to kvm.conf

**What Changed.** The optional nested KVM step in both `install-qemu.sh` scripts now really adds `kvm_intel` or `kvm_amd` to `/etc/modules-load.d/kvm.conf`.

**Technical Details.**
- `append_line_if_missing_root` takes the file first, then the line. The two were swapped, so the helper looked for a file named `kvm_intel` and skipped.

**Files Modified.**
- `personal/install-qemu.sh`, `scripts/install-qemu.sh`, `CHANGELOG.md`

### LAMP: phpMyAdmin and WordPress are added to Apache

**What Changed.** `scripts/install-lamp.sh` now adds the `Include` lines for phpMyAdmin and WordPress to the Apache configuration. Before, they were skipped, so `/phpmyadmin` and `/wordpress` were not set up.

**Technical Details.**
- Same swapped arguments of `append_line_if_missing_root` as in the QEMU scripts.

**Files Modified.**
- `scripts/install-lamp.sh`, `CHANGELOG.md`

### Virtual machines: the app instead of an automatic install

**What Changed.** The pipeline no longer installs QEMU and VirtualBox on every real computer. It installs Virtual Machine Tweak Tool, which sets up either one with a click when you want it. On Kiro the app is already there, so nothing is added.

**Technical Details.**
- `virtual-machine-tweak-tool` is in the list of `101-install-kiro-packages.sh`; `pacman --needed` skips it where it is installed.
- `930-real-metal.sh` no longer copies the VirtualBox template to `~/VirtualBox VMs`. It still sets the screen resolution inside a virtual machine.

**Files Modified.**
- `0-current-choices.sh`, `101-install-kiro-packages.sh`, `personal/930-real-metal.sh`, `test-validation.sh`
- `CHANGELOG.md`
- `personal/940-virtual-machines.sh`, `personal/install-qemu.sh`, `personal/install-virtualbox-for-linux.sh` (removed)

### Kiro TWM Tweak Tool is installed too

**What Changed.** `101-install-kiro-packages.sh` also installs the free Kiro TWM Tweak Tool: resolution, wallpaper, theme, gaps and borders for the X11 tiling window managers.

**Technical Details.**
- Only when an X11 session is installed (`has_x11_session`). It does not conflict with the Premium edition.

**Files Modified.**
- `101-install-kiro-packages.sh`, `test-validation.sh`, `CHANGELOG.md`

### Gaming Tweak Tool is installed too

**What Changed.** `101-install-kiro-packages.sh` also installs the free Gaming Tweak Tool, which gets Steam working on Arch Linux: multilib, the matching 32-bit drivers and Steam.

**Technical Details.**
- Only the app is installed. Steam and the drivers come when you click for them.

**Files Modified.**
- `101-install-kiro-packages.sh`, `CHANGELOG.md`

### QEMU and VirtualBox scripts removed

**What Changed.** The scripts that installed QEMU and VirtualBox on Arch are gone, with their notes, both machine templates and the script that made one virtual machine per desktop. Virtual Machine Tweak Tool does this work now. The website says so too.

**Technical Details.**
- `reload_firewalld_for_libvirt` and `bind_virbr0_to_libvirt_zone` are gone from `common/common.sh`: only the QEMU script used them, and the app takes care of the firewall itself.
- Kept: the checks for running inside a virtual machine, and the QEMU scripts for Debian, Ubuntu and other non-Arch systems, where the app does not work.

**Files Modified.**
- `common/common.sh`, `docs/the-scripts.html`, `CHANGELOG.md`
- `scripts/install-qemu.sh`, `scripts/install-qemu-recommended-config.txt`, `scripts/create-qemu-desktop-vm.sh` (removed)
- `scripts/install-virtualbox-for-linux.sh`, `scripts/install-virtualbox-recommended-config.txt` (removed)
- `personal/settings/qemu-template/`, `personal/settings/virtualbox-template/` (removed)

### Personal fish aliases stay off

**What Changed.** Step 900 no longer switches on seven personal fish aliases. One of them, `undopush`, force-pushes, and most of the others already exist in Kiro under another name.

**Technical Details.**
- The step edited `/usr/share/kiro/fish/parts/40-aliases.fish`, a file of the package `kiro-fish-config`. The lines are still in it, commented out, for who wants one.

**Files Modified.**
- `personal/900-install-personal-settings-folders.sh`, `CHANGELOG.md`

### Fewer icon themes and VLC plugins

**What Changed.** Nemesis no longer adds other Surfn icon themes: the Surfn Kiro icons are enough. VLC gets the plugins we use instead of all of them, the same set as on Kiro.

**Technical Details.**
- `surfn-icons-git` is out of steps 100 and 110, the two Surfn Plasma themes are out of 500. `surfn-kiro-icons-git` comes with `kiro-dot-files`. Step 400, all Surfn icons, stays and is off.
- `vlc-plugins-extra` replaces `vlc-plugins-all`. VLC itself brings the basic plugins, video output and sound. No longer installed: visualizations, network shares through SMB, making H.264 and H.265 files, JACK, FireWire, GStreamer, FluidSynth, SVG, notifications and the password store.

**Files Modified.**
- `100-install-nemesis-software.sh`, `110-install-core-software.sh`, `500-plasma.sh`, `CHANGELOG.md`

### /etc/environment is left alone

**What Changed.** Step 900 no longer writes to `/etc/environment`. ArchLinux Tweak Tool and our premium apps set the theme and the editor now. Before, a forced `GTK_THEME` stopped programs from following a theme change on the desktop.

**Technical Details.**
- `QT_QPA_PLATFORMTHEME`, `QT_STYLE_OVERRIDE`, `GTK_THEME`, `EDITOR` and `BROWSER` are not set or removed any more, so what is in the file stays.
- The backup to `/etc/environment-nemesis` is gone too: nothing in Nemesis changes the file.

**Files Modified.**
- `personal/900-install-personal-settings-folders.sh`, `0-current-choices.sh`, `CLAUDE.md`, `CHANGELOG.md`

### Your settings stay, and Whisper without PyTorch

**What Changed.** Step 990 copies only the files from `/etc/skel` that are missing in your home folder. Before, it overwrote existing ones, so a theme you had chosen was reset. Step 105 installs only `whisper-cpp-git` for speech to text, which saves more than 2 GB.

**Technical Details.**
- `cp -r --update=none` replaces `cp -arf`. Without `-a` the permissions of folders that exist, the home folder included, stay as they are. The backup of `~/.config` is still made.
- `python-openai-whisper` pulled in PyTorch and Intel MKL. Install it yourself if a script needs the Python command `whisper`.

**Files Modified.**
- `105-install-dev-tooling.sh`, `personal/990-skel.sh`, `CHANGELOG.md`

### Tools for a work computer are off

**What Changed.** Node.js, npm, GitHub CLI, sshpass, codespell, ruff, flake8 and pylint are no longer installed. They are only useful on a computer where you build and publish. They stay in the lists with a `#` in front and the note `work computer`.

**Technical Details.**
- For a new work computer: `grep -n "work computer" 1*.sh` shows them, remove the `#` in front of the ones you want.
- The two lists in step 105 are arrays now, because a `#` line inside a command with `\` line endings cuts the command off.

**Files Modified.**
- `105-install-dev-tooling.sh`, `110-install-core-software.sh`, `CHANGELOG.md`

### Website: twelve accent colours

**What Changed.** The palette button of the website has twelve colours instead of five, the same as the Kiro website: Orange, Lime, Cyan, Pink, Silver, Arc-Dawn and Mauve are new.

**Technical Details.**
- Arc-Dawn and Mauve are dark, so a filled button gets white text there (`html.accent-deep` in `docs/css/style.css`).

**Files Modified.**
- `docs/*.html`, `docs/css/style.css`, `docs/dist/tailwind.css`

### Website: new look, dark and light, and corrected facts

**What Changed.** The website has a new look, the same as the coming Kiro website, in a dark and a light version with a button to switch. The addresses of the pages are unchanged. Corrected on the site: the folder is `kiro-desktops`, `DEBUG` is set inside `0-current-choices.sh`, backups end in `-nemesis`, and non-Arch systems get Chadwm. The site now says that the scripts also remove programs.

**Technical Details.**
- `docs/` holds only the built site: the pages, `assets/`, `css/`, `dist/tailwind.css`, `robots.txt` and `sitemap.xml`. The source and build tools are kept outside this repo, so the old Node tooling is removed from `docs/`.
- Screenshots are webp now. The script is at `assets/js/site.js`.
- `CLAUDE.md` now names the folder `kiro-desktops`.

**Files Modified.**
- `docs/*.html`, `docs/css/style.css`, `docs/dist/tailwind.css`, `docs/sitemap.xml`
- `docs/assets/` (new webp screenshots, branding and `js/site.js`; old PNG/JPG files and `site.js` removed)
- `docs/build-css.sh`, `docs/package.json`, `docs/package-lock.json`, `docs/tailwind.config.js`, `docs/tailwind.input.css` (removed)
- `CLAUDE.md`, `CHANGELOG.md`

## 2026.11.05

### New: scripts/create-qemu-desktop-vm.sh — one QEMU VM per desktop

**What Changed.** A new script creates a libvirt VM for one of our X11 or Wayland desktops. It gives the VM 1/3 of the host CPU threads and 1/3 of the host RAM. Desktops behave differently in QEMU, so a numbered menu feeds `pick_desktop()`, a case with one branch per desktop that sets its video profile. Change a desktop's branch there when it misbehaves. The desktop can also be given as a number or a name on the command line. Pass `--iso` to boot an ISO, `--profile` to override the profile, and `--dry-run` to only write and validate the XML.

**Technical Details.**
- Three video profiles. `gl` is virtio-gpu with virgl 3D and SPICE local GL, without blob. libvirt resolves it to `virtio-vga-gl`, the setup the KIROTUX release plans record as working for niri-dms, niri-noctalia, hyprland-dms, hyprland-noctalia and wayfire. All X11 desktops use it too. `nogl` is plain `virtio-vga` with SPICE GL off: hyprland-impasto froze on a black screen with blob + `virtio-vga-gl`. `gl-blob` is the `kiro-template` setup (blob + memfd shared memory). It is opt-in only, because the notes cannot tell whether blob or GL caused the impasto freeze.
- Based on `personal/settings/qemu-template/kiro-template.xml`, plus a non-secure-boot UEFI firmware request, `host-passthrough` CPU with a `cores=N threads=1` topology (an odd vCPU count does not split into threads), ich9 sound on a SPICE audio backend, a guest agent channel and USB redirection.
- No sudo needed: the disk is created with `virsh vol-create-as` in the `default` pool. The script refuses an existing VM name or disk and leaves `kiro-template` alone. It assumes `install-qemu.sh` has run, so it does not check for packages, libvirtd or the default pool.
- Verified: `shellcheck`, `virt-xml-validate` for every profile, and a test define/undefine in `qemu:///session`. No VM was booted.

**Files Modified.**
- `scripts/create-qemu-desktop-vm.sh` (new)
- `CHANGELOG.md`

## 2026.10.09

### 101: kiro-dot-files skipped when kiro-wayland-dotfiles is installed

**What Changed.** Wayland desktops (KIROTUX) ship `kiro-wayland-dotfiles`, which conflicts with `kiro-dot-files`. 101 now keeps the Wayland package and skips `kiro-dot-files`, instead of letting pacman abort the whole batch on the conflict prompt.

**Technical Details.** Same `pkg_installed` guard pattern as the `kiro-sddm-simplicity` and `kiro-xfce` skips. The check looks for the package, not for a Wayland session, so a box with ohmychadwm plus xfce-wayland still gets `kiro-dot-files`.

**Files Modified.**
- `101-install-kiro-packages.sh`

### .codespellrc added

**What Changed.** codespell flagged the quoted old typo `seperate` in an earlier CHANGELOG entry on every run. `.codespellrc` now ignores that backticked word, so a real new misspelling of it is still caught.

**Files Modified.**
- `.codespellrc` (new)

### VirtualBox skipped on Wayland-only systems; orphan noctalia hypr folder removed

**What Changed.** A full run on riker (KIROTUX hyprland-dms, Wayland-only) installed VirtualBox and copied the VirtualBox template VM into `~/VirtualBox VMs`. On a Wayland-only system 940 no longer installs VirtualBox, and 930 no longer copies the template. QEMU/KVM is still installed. The unused `personal/settings/hyprland-noctalia/hypr/` folder is removed; no script referenced it.

**Technical Details.** New `is_wayland_only` in `common/common.sh` is true when there is no `/usr/share/xsessions/*.desktop` and at least one `/usr/share/wayland-sessions/*.desktop` (new `has_wayland_session`). 940 skips VirtualBox when it is true. A box with both X11 and Wayland sessions, such as ohmychadwm plus xfce-wayland, still gets VirtualBox. So does a box with no desktop session at all. 930 runs under `/bin/sh` and does not source common.sh, so it repeats the same two-folder check with `ls`.

**Files Modified.**
- `common/common.sh`
- `personal/940-virtual-machines.sh`
- `personal/930-real-metal.sh`
- `personal/settings/hyprland-noctalia/hypr/` (removed)

## 2026.10.06

### X11-only tools skipped on Wayland-only systems

**What Changed.** A full run on the msi laptop (KIROTUX hyprland-dms) installed eight tools that only work on X11: arandr, dmenu, numlockx, xcolor, xorg-xkill, scrot (all from 110), xclip and gpick (from 105). 110 treated every non-Plasma desktop as an X11 window manager. These tools are now installed only when an X session exists, so a Wayland-only system skips them.

**Technical Details.** New `has_x11_session` in `common/common.sh` checks for any `/usr/share/xsessions/*.desktop`; KIROTUX ships no such folder. 110 gets `install_x11_only_packages`: scrot whenever an X session exists, and the other five only when Plasma is also absent, matching the old non-Plasma rule. 105 installs xclip and gpick behind the same check. `test-validation.sh` gets an `X11_ONLY_PKGS` guard so these show as SKIPPED, not FAILED, on Wayland-only hosts. The validator does not source common.sh, so it has its own copy of the check. Known edge: 110 runs before `600-ohmychadwm`, so on a KIROTUX box where you choose ohmychadwm, the first run still skips them (600 installs dmenu itself).

**Files Modified.**
- `common/common.sh`
- `110-install-core-software.sh`
- `105-install-dev-tooling.sh`
- `test-validation.sh`
- `CHANGELOG.md`

### KIROTUX: no package conflicts in 101

**What Changed.** KIROTUX ships two packages that conflict with Kiro ones that `101-install-kiro-packages.sh` installs: `kiro-sddm-simplicity-hyprland` (conflicts with `kiro-sddm-simplicity`) and `kirotux-thunar` (conflicts with `kiro-xfce` and `kiro-thunar`). 101 installs all Kiro packages in one batch, and pacman `--noconfirm` answers N to a conflict prompt, so the whole batch would abort on KIROTUX. 101 now skips `kiro-sddm-simplicity` and `kiro-xfce` when the KIROTUX variant is installed, and keeps the KIROTUX one. `kiro-thunar` is not installed by any nemesis script.

**Technical Details.** The package list became a `pkgs` array; each conflicting package is appended only when `pkg_installed` says its KIROTUX variant is absent. Side effect: `test-validation.sh` parses the array but not the `pkgs+=` lines, so it no longer checks those two packages on plain Kiro. `600-ohmychadwm.sh` (opt-in) and the manual `kiro-desktops/*.sh` scripts still list `kiro-xfce`; they install an X11 desktop on purpose and were left alone.

**Files Modified.**
- `101-install-kiro-packages.sh`
- `CHANGELOG.md`

### KIROTUX apps: already covered, no extra script

**What Changed.** `700-kirotux.sh` was added to install the apps the KIROTUX ISO leaves out compared to the Kiro ISO (brave-bin, chromium, vivaldi + codecs, visual-studio-code-bin, claude-code, gimp, inkscape, obs-studio, qbittorrent, neo-candy-icons-git), then removed the same day. Every one of them is already installed, on every Arch-based system, by an earlier stage. A full run of `0-current-choices.sh` on KIROTUX therefore installs them without a dedicated script.

**Technical Details.** Already covered by: `110-install-core-software.sh` (browsers, VS Code, gimp, inkscape, qbittorrent), `105-install-dev-tooling.sh` (obs-studio), `200-software-aur-repo.sh` (claude-code) and `100-install-nemesis-software.sh` (neo-candy-icons-git). None of these are gated by distro.

**Files Modified.**
- `700-kirotux.sh` (added, then removed)
- `0-current-choices.sh`, `test-validation.sh` (wiring added, then removed)
- `CHANGELOG.md`

## 2026.10.03

### User is added to vboxusers again

**What Changed.** `install-virtualbox-for-linux.sh` only added the user to `vboxusers` when `SUDO_USER` was set. The pipeline runs as the normal user, so that step never ran, and the bare `gpasswd` without sudo would have failed anyway. A full run on a real-metal test machine left the user outside `vboxusers`. The script now uses `add_user_to_group "${SUDO_USER:-$USER}" vboxusers`, the same way `install-qemu.sh` adds `kvm` and `libvirt`.

**Files Modified.**
- `personal/install-virtualbox-for-linux.sh`

### Validator covers more of the pipeline

**What Changed.** `test-validation.sh` reported 280/280 passed on that same machine and missed the `vboxusers` bug, because it never looked at stage 940. It now checks:
- **Stage 940** (real metal only, matching `0-current-choices.sh`): the packages, `libvirtd` and group membership set up by `install-qemu.sh` and `install-virtualbox-for-linux.sh`.
- **Repository setup:** `[nemesis_repo]` and `[chaotic-aur]` in `pacman.conf`, `ParallelDownloads = 25`, and `kiro-keyring`/`kiro-mirrorlist`.
- **Folder backups:** `backup_folder_as_root` destinations such as `/etc/sysctl.d-nemesis`.
- **990-skel:** that a `~/.config-backup-*` exists.

The new validator flagged the `vboxusers` bug on the machine that had passed 280/280 (298 of 299 checks passed).

**Technical Details.** New parsers `parse_backup_folders` and `parse_user_groups`, plus a `script_calls` helper that keys checks off a helper call at the start of a line, so commented-out calls are skipped. 940 is validated through the two installers it calls, because `940-virtual-machines.sh` itself only wraps them.

**Files Modified.**
- `test-validation.sh`

### Validator output cleanups

**What Changed.** The filesystem tools (`btrfs-progs`, `xfsprogs`, `jfsutils`) were counted three times each, because every root-filesystem `case` branch lists them. Each removed package is now checked once, so a full run reports 293 checks instead of 299. The drive health section used to report `UNKNOWN` when sudo couldn't prompt for a password, for example over SSH. It now says it is skipping for that reason. Run from a terminal, it prompts and works as before.

**Technical Details.** `parse_remove_packages` drops duplicates with `awk '!seen[$0]++'`. `print_smart_summary` skips when there is no TTY and `sudo -n true` fails.

**Files Modified.**
- `test-validation.sh`

## 2026.10.02

### Unused Vulkan drivers are removed

**What Changed.** `0-current-choices.sh` now removes `vulkan-intel` when the machine has no Intel GPU, and `vulkan-radeon` when it has no AMD GPU. A driver is kept whenever a matching GPU is present. `test-validation.sh` skips the check for a driver whose GPU is present, so it doesn't report it as "still installed".

**Technical Details.** The script finds GPU vendors by reading `/sys/bus/pci/devices/*/class` (display controllers are class `0x03xxxx`) and `vendor` (`0x8086` Intel, `0x1002` AMD). Reading sysfs means `pciutils` doesn't need to be installed. The validator does the same test through a new `GPU_VULKAN_PKGS` map and a `has_gpu_for_pkg()` helper, following the existing `FS_TOOL_PKGS` pattern.

**Files Modified.**
- `0-current-choices.sh`
- `test-validation.sh`

### linux-lts is removed

**What Changed.** `run_remove_anywhere_software` now removes `linux-lts` and `linux-lts-headers` alongside `linux-zen`. `test-report.txt` is refreshed from the latest validator run.

**Files Modified.**
- `0-current-choices.sh`
- `test-report.txt`

### Validator accepts the beta "-nemesis" packages

**What Changed.** Machines installed from the kiro-iso-next ISO ship `kiro-iso-builder-nemesis`, the beta build of the ISO builder, in place of `kiro-iso-builder`. The two packages conflict, and the beta one is correct on those machines. `test-validation.sh` used to report `kiro-iso-builder` as "not found" there. It now passes the check when the `-nemesis` variant is installed. `101-install-kiro-packages.sh` is unchanged.

**Technical Details.** `check_pkg_installed` checks for `${pkg}-nemesis` after the existing `${pkg}-git` fallback. Tested on a machine installed from the next ISO, where the check now passes.

**Files Modified.**
- `test-validation.sh`

## 2026.10.01

### archlinux-logout-gtk4 is now archlinux-logout

**What Changed.** The logout app's package and repo names carried a GTK version suffix that says nothing to users. Everything it installs was already named `archlinux-logout`, so only the package name and the references to it change.

**Technical Details.** The install scripts use the new package name. The voyage-of-chadwm installers now clone `https://github.com/kirodubes/archlinux-logout` directly instead of the old erikdubois URL.

**Files Modified.**
- `100-install-nemesis-software.sh`
- `600-ohmychadwm.sh`
- `personal/settings/hyprland-noctalia/kiro-hyprland-noctalia/hyprland.lua` (comment)
- `personal/settings/voyage-of-chadwm/{mint,solus,ubuntu}-chadwm/install-chadwm.sh`

## 2026.09.26

### What Changed

- `test-validation.sh` no longer fails on a btrfs (or xfs/jfs) root with "btrfs-progs - still installed". `0-current-choices.sh` keeps the tooling that matches the root filesystem and removes only the others, but the validator treated every `remove_matching_packages` line as unconditional. The tool that matches the root filesystem is now SKIPPED.
- `handle_cachyos` in `common/handle.sh` removed `btrfs-progs` unconditionally, which stripped the tooling from CachyOS's default btrfs root. It now removes it only when `/` is not btrfs.

### Technical Details

- New `FS_TOOL_PKGS` map (`btrfs-progs`→btrfs, `xfsprogs`→xfs, `jfsutils`→jfs) and `is_root_fs_tool()` helper using the same `findmnt -no FSTYPE /` test as `0-current-choices.sh`; `check_pkg_removed` skips a package when it returns true.

### Files Modified

- `common/handle.sh`
- `test-validation.sh`

## 2026.09.25

### What Changed

- `100-install-nemesis-software.sh` still installed `archlinux-tweak-tool-gtk4`, which no longer exists in `nemesis_repo` — the package is now `archlinux-tweak-tool`. Renamed in the install list and the header comment. Found by `test-validation.sh` after a full run in a Kiro VirtualBox VM.
- `test-validation.sh` no longer reports hardware-gated operations as failures. A VM run used to end with 3 false failures: `ckb-next-git` + `ckb-next-daemon.service` (920 installs them only for a Corsair keyboard) and `virtualbox-guest-utils` "still installed" (930 removes guest tools only on bare metal). They are now SKIPPED when their guard is not met; the same VM run now scores 278/278.

### Technical Details

- New guard arrays next to the existing `VBOX_ONLY_*` / `PIPEWIRE_REPLACED_PKGS`: `CORSAIR_ONLY_PKGS`, `CORSAIR_ONLY_SVCS`, `BARE_METAL_REMOVE_PKGS` (`qemu-guest-agent`, `virtualbox-guest-utils`).
- New helpers `has_corsair_keyboard()` (same `hwinfo --keyboard | grep -qi corsair` test as 920; false when hwinfo is absent) and `is_virtual_machine()` (`systemd-detect-virt --quiet`, any hypervisor — matching 930's `!= none` gate, unlike the Oracle-only `is_virtualbox_guest`).
- `pkg_should_skip` / `svc_should_skip` gained the Corsair loops; `check_pkg_removed` now skips bare-metal-only removals inside a VM.

### Files Modified

- `100-install-nemesis-software.sh`
- `test-validation.sh`

## 2026.07.04

### What Changed

`scripts/install-qemu.sh` now also **creates an ideal Wayland/niri-capable VM template** (`kiro-template`) as the final step of the QEMU/KVM install, so a fresh box ends up with a ready-to-clone base domain that renders Wayland compositors (niri, sway, Hyprland) with GPU acceleration — no hand-editing of video devices in virt-manager. The config mirrors the proven `personal/settings/qemu-template/kiro-template.xml`.

### Technical Details

- New `ensure_wayland_template()` function, called from `main()` after `ensure_default_pool`. It creates a sparse 40G qcow2 template disk in the default pool (only if missing, then `pool-refresh default`), then `virsh -c qemu:///system define`s a domain built via heredoc.
- The template is the full Wayland-capable GL stack, the three pieces that are easy to miss: `<memoryBacking><source type='memfd'/><access mode='shared'/>` (required for virtio-gpu blob resources), `<video><model type='virtio' … blob='on'><acceleration accel3d='yes'/>` (virtio-gpu + virgl 3D), and `<graphics type='spice'><listen type='none'/><gl enable='yes'/>` (local SPICE GL). UEFI (`firmware='efi'`) + q35, `cpu mode='maximum'`, 10 GiB / 8 vcpu, virtio net on the default network, empty SATA cdrom + `boot hd,cdrom` so it can install from an attached ISO.
- Config knobs hoisted to top of script: `TEMPLATE_NAME`, `TEMPLATE_DISK`, `TEMPLATE_DISK_SIZE`.
- Verified the emitted XML defines cleanly against libvirt 12.5 / qemu 11 — resolves to `virtio-vga-gl` with `accel3d`, `blob=on`, `memfd` intact.

### Files Modified

- `scripts/install-qemu.sh`

## 2026.06.14

### What Changed

Switched the nemesis_repo key bootstrap from the `pacman -U` URL hack to the proper **keyserver recv + lsign** path, and made it install **both** packages the repo needs — `kiro-keyring` *and* `kiro-mirrorlist`. The 06.13 entry noted keyserver bootstrap "is not usable here — the Kiro key is not published on keyserver.ubuntu.com"; that limitation is now lifted: the Kiro signing key `149ABD0C3A0563EE` was published to `keyserver.ubuntu.com` and `keys.openpgp.org`, so a non-Kiro box can fetch and verify it directly. This also fixes a real bug — the old `pacman -U <remote url>` path is governed by `RemoteFileSigLevel` (defaults to `Required`), not `LocalFileSigLevel`, so it would reject the not-yet-trusted Kiro signature on a foreign box rather than bootstrap it.

### Technical Details

- Renamed `install_kiro_keyring()` → `install_kiro_keyring_and_mirrorlist()` in `common/common.sh`. New body: skip if both `kiro-keyring` and `kiro-mirrorlist` are already installed (no-op on Kiro), else `pacman-key --recv-keys 149ABD0C3A0563EE` (ubuntu keyserver, falling back to keys.openpgp.org) + `--lsign-key`, then `pacman -Sy --needed kiro-keyring kiro-mirrorlist`. Same recv+lsign pattern the ISO build host uses for cachyos.
- Updated both call sites: `0-current-choices.sh` (after `append_nemesis_repo`) and `scripts/give-me-nemesis-and-chaotic.sh`.
- `scripts/give-me-nemesis-repo.sh` (standalone, no `common.sh`) got the same keyserver bootstrap inline, installing both packages; on total keyserver failure it `error`s out (this script's existing fail-hard semantics) rather than continuing.
- `append_nemesis_repo` left on the direct `Server =` line by design — the foreign-bootstrap script can't `Include = /etc/pacman.d/kiro-mirrorlist` before that file exists, and `kiro-mirrorlist` still gets installed for parity with the Kiro ISO. nemesis_repo keeps inheriting the global `SigLevel = Required DatabaseOptional`; with the key now trusted before any install, signed packages verify cleanly.

**Website (GitHub Pages, `docs/`):** brought the site in line with the now-signed repo. The quick-start blocks on `index.html` and `getting-started.html` were still showing the stale `[nemesis_repo]` block with `SigLevel = Never` and a "Never is intentional" note. Reworked again to match the real installed `/etc/pacman.conf`, which now uses the `kiro-mirrorlist` package's `Include` line rather than a hard-coded `Server =`.

- Dropped `SigLevel = Never` from both `[nemesis_repo]` blocks (the repo is signed and inherits the global `SigLevel = Required`).
- Both pages now show the canonical end-state block matching the installed system: `[nemesis_repo]` / `Include = /etc/pacman.d/kiro-mirrorlist` (the file is shipped by the `kiro-mirrorlist` package; trust comes from `kiro-keyring`).
- Lead path on both pages is the helper one-liner `curl -sL bit.ly/nemesis-repo | sudo bash`, which trusts the key and installs `kiro-keyring` + `kiro-mirrorlist`. The `Include` block is framed as "what you end up with", not as a paste-first step — an `Include` line would error on a fresh box before the mirrorlist file exists.
- `getting-started.html`: the by-hand path moved into a collapsible `<details>` that bootstraps correctly — a temporary `Server =` line first (so pacman can pull the packages), then `pacman -Sy` → `pacman-key --recv-keys 149ABD0C3A0563EE` → `--lsign-key` → `pacman -Sy --needed kiro-keyring kiro-mirrorlist`, then swap to the `Include` line. Mirrors `scripts/give-me-nemesis-repo.sh`.
- Rebuilt `dist/tailwind.css` via `build-css.sh` to pick up the new `<details>` utilities (`cursor-pointer`, `bg-slate-900/50`).
- `README.md`: same rework — helper as the lead path, canonical `Include = /etc/pacman.d/kiro-mirrorlist` block, and a by-hand bootstrap. Also fixed a pre-existing typo (`seperate` → `separate`).

### Files Modified

- `docs/index.html`
- `docs/getting-started.html`
- `docs/dist/tailwind.css`
- `README.md`

## 2026.06.13

### What Changed

Switched `nemesis_repo` and `chaotic-aur` to inherit the global `SigLevel` instead of carrying their own per-repo override, and added an automatic Kiro-key bootstrap so the signed `nemesis_repo` works on non-Kiro boxes (e.g. Garuda). `nemesis_repo` is now PGP-signed by the Kiro key (trusted via `kiro-keyring`), so it no longer needs `SigLevel = Never`; both repos now fall under the global `SigLevel = Required DatabaseOptional` from `pacman.conf`. Since a fresh non-Kiro system doesn't trust the Kiro key, the repo-adding scripts now install `kiro-keyring` directly from the repo URL before any signed install.

### Technical Details

- Dropped `SigLevel = Never` from the `nemesis_repo` block written by `scripts/give-me-nemesis-repo.sh`, `scripts/give-me-nemesis-and-chaotic.sh`, and `common/common.sh` (`append_nemesis_repo`).
- Dropped `SigLevel = Required DatabaseOptional` from the `chaotic-aur` block written by `scripts/give-me-nemesis-and-chaotic.sh` and `common/common.sh` (`append_chaotic_repo`); it now inherits the same global value. `pacman.conf` template already had both per-repo `SigLevel` lines removed.
- New `install_kiro_keyring()` in `common/common.sh`: skips if `kiro-keyring` already installed (no-op on Kiro), else `pacman -Sy` then resolves the keyring URL via `pacman -Sp nemesis_repo/kiro-keyring` and `pacman -U`s it. The `-U` path is governed by `LocalFileSigLevel = Optional`, which permits the not-yet-trusted Kiro signature; the keyring's `post_install` runs `pacman-key --populate kiro` to trust key `149ABD0C3A0563EE`, after which normal `-S` installs verify under the global `Required`.
- Wired `install_kiro_keyring` into `0-current-choices.sh` right after `append_nemesis_repo`, and into `scripts/give-me-nemesis-and-chaotic.sh` after the repos are added.
- `scripts/give-me-nemesis-repo.sh` (standalone, no `common.sh`) got the same bootstrap inline after the db sync. URL is resolved at runtime via `pacman -Sp`, so it never goes stale when the keyring is rebuilt. Keyserver bootstrap (the chaotic/cachyos `--recv-key` pattern) is not usable here — the Kiro key is not published on `keyserver.ubuntu.com`.

### Files Modified

- `pacman.conf`
- `scripts/give-me-nemesis-repo.sh`
- `scripts/give-me-nemesis-and-chaotic.sh`
- `common/common.sh`
- `0-current-choices.sh`

## 2026.06.11

### What Changed

Fixed QEMU/KVM guests getting no internet (link-up but no DHCP lease) after a fresh `install-qemu.sh` run. The default libvirt NAT bridge `virbr0` was not being placed in firewalld's `libvirt` zone, so it fell under the default `public` zone, which silently dropped the guests' DHCP (UDP 67) and DNS (53) requests. Symptom in the guest: virtio NIC up, NetworkManager active, but `Activation: failed for connection` repeating every 45s and no `192.168.122.x` address. Added a `bind_virbr0_to_libvirt_zone()` helper that explicitly binds the bridge to the `libvirt` zone, and wired it into both QEMU installers after the network starts.

### Technical Details

- New `bind_virbr0_to_libvirt_zone()` in `common/common.sh`: idempotent — skips if firewalld inactive, if `virbr0` doesn't exist yet, if the `libvirt` zone isn't loaded, or if the interface is already bound (`firewall-cmd --permanent --zone=libvirt --query-interface=virbr0`). Otherwise does a permanent `--change-interface=virbr0` + reload.
- Call ordering matters: `reload_firewalld_for_libvirt` must stay *before* `ensure_default_network` (the libvirt zone has to be loadable or `virsh net-start` fails), but the bind must run *after* it so `virbr0` actually exists. Inserted `bind_virbr0_to_libvirt_zone` between `ensure_default_network` and `ensure_default_pool` in both `scripts/install-qemu.sh` and `personal/install-qemu.sh`.
- Updated `scripts/install-qemu-recommended-config.txt` Firewall line to document the bind.

### Files Modified

- `common/common.sh` (new `bind_virbr0_to_libvirt_zone` helper)
- `scripts/install-qemu.sh`
- `personal/install-qemu.sh`
- `scripts/install-qemu-recommended-config.txt`

## 2026.06.10

### What Changed

Restored standalone QEMU/KVM and VirtualBox installers in `scripts/` so they reappear as options in the `scripts/1-install-scripts.sh` interactive menu. The June 8 move relocated both installers into `personal/` (driven by `personal/940-virtual-machines.sh`), which removed them from the generic `scripts/` menu. They are now available in both places: `personal/940` still drives the personal-pipeline install unchanged, and the `scripts/` copies give a manual menu entry for each. The `scripts/` copies are stripped of the personal `kiro-template` VM provisioning (it was causing install issues), so they do a clean install of just the software plus the setup it needs. Also added a recommended-config `.txt` companion next to each installer documenting the settings the script applies plus recommended VM-creation settings and guest-additions notes.

### Technical Details

- `cp personal/install-qemu.sh scripts/install-qemu.sh` and `cp personal/install-virtualbox-for-linux.sh scripts/install-virtualbox-for-linux.sh`, then stripped the template logic from the `scripts/` copies: removed `define_kiro_template()` + its call + the now-dead `PROJECT_DIR` var from `scripts/install-qemu.sh`, and removed the `VBoxManage setextradata "template" ...` line from `scripts/install-virtualbox-for-linux.sh`. Everything else (services, group adds, default network/pool, kernel modules, log-silencing) is kept since the software needs it.
- `scripts/` and `personal/` are both direct children of the repo root, so `SCRIPT_DIR`/`COMMON_DIR`/`PROJECT_DIR` resolve identically; the qemu template path `${PROJECT_DIR}/personal/settings/qemu-template/kiro-template.xml` stays valid from `scripts/` too (and degrades gracefully with a warn if missing).
- `personal/940-virtual-machines.sh` left untouched, as requested.
- The menu picks them up automatically: `collect_scripts` globs `scripts/*.sh` (skips only `1-*`), and the checklist description comes from each script's `# Purpose` block via `extract_purpose`.

### Files Modified

- `scripts/install-qemu.sh` (new — copy of `personal/install-qemu.sh`)
- `scripts/install-virtualbox-for-linux.sh` (new — copy of `personal/install-virtualbox-for-linux.sh`)
- `scripts/install-qemu-recommended-config.txt` (new)
- `scripts/install-virtualbox-recommended-config.txt` (new)

---

## 2026.06.08

### What Changed

Moved both virtualization installers into the personal pipeline and made VirtualBox install by default alongside QEMU/KVM. The two installers used to be called directly from the main orchestrator via `scripts/`; they now live in `personal/` and are driven by a new `personal/940-virtual-machines.sh`, picked up by the `940-*` glob. Rationale: these are personal-setup installs, so they belong in the `9xx` personal section users opt into, not the core scripts pipeline. The QEMU `kiro-template` VM is still defined by `install-qemu.sh`; the VirtualBox template is still copied into `~/VirtualBox VMs/` on real hardware by `personal/930-real-metal.sh`.

### Technical Details

- `git mv scripts/install-qemu.sh personal/install-qemu.sh` and `git mv scripts/install-virtualbox-for-linux.sh personal/install-virtualbox-for-linux.sh`. Both resolve `common.sh` via `../common`, so they work unchanged from `personal/` (verified `PROJECT_DIR`/`COMMON_DIR` still point at the project root; the qemu template path `${PROJECT_DIR}/personal/settings/qemu-template/` stays valid).
- New `personal/940-virtual-machines.sh` follows the personal-script idiom (`source ../common/common.sh`, `log_section "Running $(script_name)"`, `pause_if_debug`, erikdubois banner, `$(script_name) done` footer). It just calls the two `install-*` helpers via `bash`.
- `0-current-choices.sh`: removed the two `bash "${WORKING_DIR}/scripts/install-*.sh"` lines from the core section and added `run_glob "${PERSONAL_DIR}/940-*"` right after the `930-*` run.
- The `install-*` helpers keep their non-numeric names, so they are not matched by any `9x0-*` glob — only `940-virtual-machines.sh` triggers them.
- Order is preserved: `930-real-metal.sh` (copies the VirtualBox template files / removes guest-utils on real metal) runs before `940` (installs the hypervisors).

### Files Modified

- `0-current-choices.sh`
- `personal/install-qemu.sh` (moved from `scripts/`)
- `personal/install-virtualbox-for-linux.sh` (moved from `scripts/`)
- `personal/940-virtual-machines.sh` (new)

---

### What Changed

Added `edu-desktops/niri.sh` — a personal-exploration install for **niri**, the scrollable-tiling Wayland compositor, so its development over the past year can be tried out. niri ships only a compositor, so the script also pulls a minimal usable Wayland stack and writes a `~/.config/niri/config.kdl` that carries Kiro's keybinding scheme adapted to niri's column model. Lives in `edu-desktops/` (edu = Erik Dubois = personal/unofficial), **not** `kiro-desktops/` (the official shipped Kiro desktops): niri is personal exploration tooling, not a shipped Kiro desktop, and Kiro stays X11-only by design (see Kiro-HQ/KIRO-NIRI-WAYLAND-STUDY.md).

### Technical Details

- Follows the repo desktop-script idiom exactly: erikdubois header banner, `set -Euo pipefail` + `shopt -s nullglob`, `source ../common/common.sh`, `install_packages` loop over a package `list=()`, tput banners, `$(basename $0) done` footer.
- Package set (all verified in Arch `extra`): `niri` + `waybar fuzzel mako swaylock swayidle swaybg grim slurp wl-clipboard xdg-desktop-portal-gtk xorg-xwayland qt5-wayland qt6-wayland brightnessctl` + the family defaults (alacritty, thunar*, polkit-gnome, noto-fonts, ttf-hack).
- No `kiro-niri` package or `/etc/skel` config exists, so the script writes `config.kdl` from a quoted heredoc instead of the usual skel copy; backs up any pre-existing config to `config.kdl.bak` first (never overwrite originals).
- Keybindings mirror `ohmychadwm/keybindings.txt` where they translate (terminal, launcher→fuzzel, close, file manager, app F-keys, workspaces 1-9, multimedia, screenshots, `Super+Ctrl+s` cheatsheet). Window-management binds that can't exist on a scrollable compositor (master/stack/gaps) are replaced by niri-native column navigation (`focus/move-column-*`, `consume/expel-window`, `set/switch-preset-column-width`).
- Placed in `edu-desktops/` (personal/unofficial), so it is intentionally **not** picked up by the official `kiro-desktops/1-install-desktops.sh` menu (which globs only its own directory). Run it standalone; it sources `../common/common.sh` itself.
- KDL not live-validated (niri isn't installed on this X11 box); `bash -n` passes.

---

### What Changed

Fixed `scripts/install-qemu.sh` failing at "Ensuring default libvirt network" now that firewalld is installed on the system. `virsh net-start default` aborted with `firewalld can't find the 'libvirt' zone that should have been installed with libvirt`. firewalld only loads new zone files on reload, and it hadn't reloaded since the libvirt package dropped its `libvirt` zone file — so the zone was missing from firewalld's runtime config when the network tried to start.

### Technical Details

- Added a shared helper `reload_firewalld_for_libvirt()` to `common/common.sh` (next to `disable_firewalld_stack`): if `systemctl is-active --quiet firewalld`, run `sudo firewall-cmd --reload` so firewalld picks up `/usr/lib/firewalld/zones/libvirt.xml`. No-op when firewalld isn't running, so it stays safe on the historical firewalld-less setups.
- `install-qemu.sh` calls it in `main()` immediately before `ensure_default_network`, so the zone exists before `virsh net-start default` runs.
- Minimal fix by design — no `network.conf`/`firewall_backend` changes. Diagnosed from the live error, not theory: the two firewalld failure modes (hard-fail vs. no-VM-network) need different fixes; this was the hard-fail/zone branch.
- `bash -n` passes on both files.

### Files Modified

- `common/common.sh`
- `scripts/install-qemu.sh`

---

### What Changed

Added the QEMU/KVM host template (part A of the deferred QEMU MASTER_TODO item) and made QEMU install by default, so a tuned `kiro-template` libvirt domain is registered and shows up in virt-manager ready to clone — no hand-building a domain. Verified: `kiro-template` appears under the QEMU/KVM (system) connection. Part B (`spice-vdagent` in the ISO + Calamares VM-cleanup) remains open in MASTER_TODO.

### Technical Details

- New `personal/settings/qemu-template/kiro-template.xml` — libvirt domain: `type=kvm`, q35 machine, UEFI (`firmware='efi'`), `cpu mode='maximum'` with topology 1 socket / 4 cores / 2 threads (8 vCPU), 10 GiB RAM, virtio disk (`cache=none io=native discard=unmap`) at `/var/lib/libvirt/images/kiro-template.qcow2`, virtio NIC on the default network, virtio-gpu + SPICE with the `spicevmc` channel (ready for part B's guest agent), plus an empty SATA CD-ROM (`dev='sda'`) so the ISO can be attached and booted on first start. No UUID/MAC baked in — libvirt generates them on define.
- `scripts/install-qemu.sh` now also registers the template after the network: `ensure_default_pool()` (define/build/start/autostart the default `dir` pool at `/var/lib/libvirt/images` only if absent) and `define_kiro_template()` (create an empty 40 G qcow2 if absent, then `virsh -c qemu:///system define` only if the domain isn't already defined). Idempotent. A libvirt domain must be *registered* with libvirtd to appear — it can't sit as a loose file like the VirtualBox folder template, which is why this lives in the installer rather than as a copied file.
- `0-current-choices.sh` runs `scripts/install-qemu.sh` by default (in the Arch-only pipeline section, after the AUR repo). Non-Arch distros never reach it — `run_non_arch_distro_script` does `exit 0`.
- Decided against the original `handle_qemu_template()` in `personal/930-real-metal.sh`: a libvirt define needs QEMU already installed, so the natural trigger is the QEMU installer itself, not the personal pipeline. `930` is unchanged.
- `bash -n` / `sh -n` pass; XML validates with `xmllint --noout`.

### Files Modified

- `personal/settings/qemu-template/kiro-template.xml` (new)
- `scripts/install-qemu.sh`
- `0-current-choices.sh`

## 2026.06.03

### What Changed

Gathered all Kiro packages into a new dedicated `101-install-kiro-packages.sh`. Previously the `kiro-*` packages were scattered: 9 mixed into `100-install-nemesis-software.sh` and 7 icon themes inside `120-install-nemesis-icon-themes.sh`. They now live in one place (20 packages total), making the Kiro set easy to find and maintain. Wired into the pipeline right after `100-*`. While here, cross-checked against the `kiro-v26.06.02` ISO pkglist and added four packages not previously installed by the framework: `kiro-keybindings`, `kiro-powermenu`, `kiro-system-files`, and `plymouth-theme-kiro-logo`.

### Technical Details

- New `101-install-kiro-packages.sh` follows the existing repo script idiom (erikdubois header banner, `source common/common.sh`, `log_section` + `pause_if_debug`, single `install_packages` call).
- Moved out of `100-install-nemesis-software.sh`: `kiro-dot-files`, `kiro-arc-dawn`, `kiro-arc-kde`, `kiro-rofi`, `kiro-rofi-themes`, `kiro-sddm-simplicity`, `kiro-shells`, `kiro-variety-config`, `kiro-xfce`. The non-Kiro Nemesis set (ATT, arc-gtk-theme, flameshot, neo-candy-icons, surfn-icons, rofi, etc.) stays in 100.
- Moved out of `120-install-nemesis-icon-themes.sh`: the 7 Kiro icon themes (`kiro-neo-candy-*`, `kiro-papirus-dark-tela*`). `surfn-plasma-flow-git` remains, so 120 still ships the non-Kiro icon theme.
- Added four packages from the ISO pkglist that the framework did not install before: `kiro-keybindings` (distinct from the plasma-specific `kiro-plasma-keybindings`, which intentionally stays in `500-plasma.sh`), `kiro-powermenu`, `kiro-system-files`, and `plymouth-theme-kiro-logo`. `kiro-calamares-config` was intentionally left out (installer-only).
- `kiro-system-files` is installed by its own `install_kiro_system_files()` step, **not** in the atomic `install_packages` batch — it overwrites real `/etc` files and can hit `exists in filesystem` conflicts. A `pacman -Sp` dry-run confirms it resolves, then the real install runs inside an `if` (condition context), so a conflict logs a warning and the pipeline continues instead of the whole 19-package transaction aborting. Relies on `common.sh` using `set -Euo pipefail` with no `-e` and a non-exiting `ERR` trap.

**Robustness fixes surfaced while testing the run in a VirtualBox VM:**

- **`enable_now_service` now skips missing units** (`common/common.sh`). It blindly ran `sudo systemctl enable --now "${service}"`; when a unit didn't exist (e.g. `man-db.timer`, `plocate-updatedb.timer` on a system where those packages failed to install), systemctl errored and the `ERR` trap stalled ~10s per miss — twice per call via `errtrace` (helper line + call site). Now it guards with `systemctl cat "${service}" &>/dev/null` and `log_warn`+`return 0` when absent. Fixes every caller (cups, bluetooth, samba, mariadb, …), not just the timers.
- **`fastfetch` → `fastfetch-git` swap reworked into a single deterministic step in `110-install-core-software.sh`.** The journey: `fastfetch-git` **Provides** and **Conflicts** `fastfetch`, but under `--noconfirm` pacman answers **N** to the `Remove fastfetch?` prompt, so `pacman -S fastfetch-git` aborts the whole core batch. And the old `remove_matching_packages fastfetch` (`-Rs`) in `0-current-choices.sh` / `handle.sh` broke `alacritty-tweak-tool-gtk4-git`'s hard dep. Final design: the early `-Rs` removals were **deleted**, and `install_core_packages` now does `remove_matching_packages_deps_dd fastfetch` (`-Rdd`, drops stock fastfetch ignoring the ATT dep) immediately followed by `install_packages fastfetch-git` (which re-provides `fastfetch`, restoring the dep). `fastfetch-git` was pulled out of the big batch so the swap can't take the batch down.
- **Fixed a `pacman -Qq | grep -q` SIGPIPE bug in `remove_matching_packages_deps` and `remove_matching_packages_deps_dd`** (`common/common.sh`). `grep -q` exits on first match and SIGPIPEs `pacman`; under `set -o pipefail` the pipeline goes non-zero, so the helper **falsely reported an installed package as "not installed"** and skipped the removal — exactly why the VM hit the fastfetch conflict (it logged "No package named 'fastfetch' is installed" while stock fastfetch was present). Both helpers now capture `pacman -Qq` into a variable once and match with a here-string — no pipe, no SIGPIPE. (Note: the `pacman -Q`-based `pkg_installed`/`remove_matching_packages` resolve *provides*, so `fastfetch` would match `fastfetch-git` there; the `-Qq | grep -Fxq` exact-name path is intentional for the swap and was the right helper to harden.)
- **Replaced bogus `sudo add-virtualbox-guest-utils`** in `600-ohmychadwm.sh` (a non-existent command → `command not found` → 10s ERR-trap stall on VBox guests) with `install_packages virtualbox-guest-utils` + `enable_now_service vboxservice.service`.
- Orchestrator: added `run_glob "${WORKING_DIR}/101-*"` after the `100-*` line in `0-current-choices.sh`. Note `120-*` remains commented out (pre-existing).
- All touched scripts pass `bash -n`.

### Files Modified

- `101-install-kiro-packages.sh` (new)
- `100-install-nemesis-software.sh`, `120-install-nemesis-icon-themes.sh`, `0-current-choices.sh`
- `110-install-core-software.sh` (fastfetch swap), `600-ohmychadwm.sh` (vbox guest utils)
- `common/common.sh` (enable_now_service guard + SIGPIPE-safe removers), `common/handle.sh` (fastfetch `-Rs` dropped)

## 2026.06.03 — edu→kiro repoint

### What Changed

Repointed all `edu-*` references to the new `kiro-*` names after the edu→kiro repo move and package rename. Fresh installs now pull the renamed packages from nemesis_repo and clone from the `kirodubes` account instead of `erikdubois`. 33 scripts touched across the numbered pipeline, the desktop installers, and the voyage-of-chadwm distro scripts.

### Technical Details

- **Package names drop the `-git` suffix** — the rename was not 1:1. `edu-X-git` → `kiro-X` (e.g. `edu-chadwm-git` → `kiro-chadwm`, `edu-xfce-git` → `kiro-xfce`); `edu-arc-kde` (already suffix-less) → `kiro-arc-kde`. Verified every target exists in `~/EDU/nemesis_repo/x86_64/`. A naive `edu-`→`kiro-` swap would have produced nonexistent `kiro-*-git` names.
- **Clone URLs** — `github.com/erikdubois/edu-X` → `github.com/kirodubes/kiro-X` (Phase-1 repo move is live with redirects; URLs cleaned up to the real targets). One exception: `edu-pkgbuild` moved to `kirodubes/KIRO-PKG-BUILD-APPS` (not `kiro-pkgbuild`), subpath `archlinux-tweak-tool-gtk4-git` unchanged.
- **Deliberately preserved (still ship as `edu-`)** — three artifacts inside the renamed repos were not renamed: the SDDM theme dir `edu-simplicity` (`Current=edu-simplicity`), the `/usr/local/bin/edu-powermenu` binary basename, and one `# getting edu-powermenu` comment that accurately names it. Confirmed against the live `kirodubes` repos.
- **`/tmp/edu-*` working dirs left untouched** by rule — never modify `/tmp` paths.
- Applied via two scoped sed passes whose regexes (`-git` suffix / `erikdubois/` prefix) cannot match the preserved items; all 33 scripts pass `bash -n`.

### Files Modified

- Package lists: `100-install-nemesis-software.sh`, `120-install-nemesis-icon-themes.sh`, `500-plasma.sh`, `600-ohmychadwm.sh`, `arcolinux-desktops/{awesome,bspwm,chadwm,i3,leftwm,ohmychadwm,qtile,xfce}.sh`
- Clone URLs: `scripts/install-archlinux-tweak-tool-gtk4.sh`, `personal/settings/voyage-of-chadwm/*/install-chadwm.sh`, `.../{mint,ubuntu}-chadwm/{personal-configs,install-apps-install}.sh`

## 2026.05.29

### What Changed

Added a full learning website under `docs/`, served by GitHub Pages at `https://erikdubois.github.io/arcolinux-nemesis`. It rewrites the README's content into a multi-page site that matches the kiro-website look (dark slate theme, switchable accent palette, accessibility widget). Six pages: landing, learning hub, getting started, the scripts, desktops, distros — plus a 404. The site logo is the Kiro "K".

### Technical Details

- Build pipeline mirrors kiro-website: Tailwind v3 CLI (`build-css.sh`) scans the HTML pages listed in `tailwind.config.js` and emits minified `dist/tailwind.css`. The accent system resolves through CSS variables (`--accent-200..500`) so the visitor-switchable theme needs no rebuild.
- **Differs from kiro-website on purpose** (both noted in-file): `dist/` is committed (GitHub Pages serves `/docs` directly, no build step), and the shared interactions live in one `assets/site.js` (loaded `defer`) instead of being inlined into every page — only a small pre-paint accent/a11y boot is inline per page.
- Content drawn from the existing README and scripts: quick-start (`nemesis_repo` + `0-current-choices.sh`), the numbered pipeline (100–600, personal 900–999), `common/common.sh` helper summary, the 13 desktops from `arcolinux-desktops/`, and the full Arch-based + non-Arch distro lists with their real YouTube playlist links.
- Assets reused from the repo: `personal/settings/arcolinux.png` (initial logo, since replaced by the Kiro logo) and the seven `personal/settings/desktop-images/` screenshots, copied into `docs/assets/`.
- Logo set to the Kiro "K" (`docs/assets/branding/logo.png`, copied from `kiro-website/assets/branding/logo.png`). Favicon currently points at that logo; a lightweight dedicated favicon set is not yet generated.
- SEO scaffold: `robots.txt`, `sitemap.xml` (5 indexable pages), per-page canonical + Open Graph tags; `404.html` is `noindex`.

### Files Modified

- `docs/` (new): `index.html`, `learn.html`, `getting-started.html`, `the-scripts.html`, `desktops.html`, `distros.html`, `404.html`
- `docs/` tooling: `build-css.sh`, `package.json`, `tailwind.config.js`, `tailwind.input.css`, `css/style.css`, `assets/site.js`, `.gitignore`, `robots.txt`, `sitemap.xml`
- `docs/assets/branding/logo.png`, `docs/assets/screenshots/*` (7 images)

### Refinements (same day)

After the initial build, the site was reviewed and iterated, then deployed:

- **Layout** — widened the body 10% on every page (`max-w-5xl` → `70.4rem`, `max-w-6xl` → `79.2rem`); still centered and responsive on all devices.
- **Personal credit** — changed from "creator of ArcoLinux" to **"creator of Kiro"** (hero subline, all footers, homepage meta descriptions). The "ArcoLinux Nemesis" project name and every repo/URL reference were intentionally kept.
- **Copy polish (review pass)** —
  - Homepage hero pill relabeled to **"The learning hub"** (it pointed at `learn.html` while the "Get started" button points at `getting-started.html` — two "start" prompts were confusing).
  - Desktop names normalized to first-letter-capital everywhere (hero, Desktops cards, gallery captions, meta): Awesome, Bspwm, I3, Leftwm, Qtile, Chadwm, Ohmychadwm, Plasma, Gnome, Cinnamon, Mate, Budgie, Xfce.
  - Footer brand expanded from "Nemesis" to the full **"ArcoLinux Nemesis"** on all pages (matching the header).
  - Added a calm safety line — *"Prefer to read it first? Use the manual block above."* — under both `curl … | sudo bash` one-liners (index + getting-started).
  - Hero ending reworded: *"— reproducibly, on any distro."* → *"— and lets you reproduce it on any distro."*
  - Learn page: *"Customization & ricing"* → *"Customization & ricing (theming your setup)"*.
  - Left unchanged by choice: the homepage quick-start "Clone the repo" step.
- **Deployed** — GitHub Pages build succeeded (commit `43ed2b6`); live and verified at `https://erikdubois.github.io/arcolinux-nemesis/`.

### New: Links page

- Added **`links.html`** — a curated set of the most important resources for an Arch Linux beginner, researched from the web and grouped into four sections: *start here* (Installation guide, Help:Reading, FAQ, Download), *understand it* (Arch Linux / the Arch Way, terminology, General recommendations), *keep it healthy* (pacman, AUR, System maintenance, Arch news), and *help & give back* (Forums, Code of conduct, Getting involved, ArchWiki home). Every URL was verified to return HTTP 200.
- **"Links" added to the nav (at the end) and the footer "Learn" list on all pages**, plus `sitemap.xml` and the `tailwind.config.js` content array.
- Dropped the `arch-announce` mailing-list link — `lists.archlinux.org` was returning 502/unreachable at the time, so the verified **Code of conduct** page was used instead (the "warning before updates" value is already covered by the Arch news card). No social-media links included, per project preference.
- **Fix:** the `getting-started.html` steps were in a narrow off-center column (`max-w-3xl`); widened to `max-w-[70.4rem]` to align with the hero and the rest of the site.

## 2026.05.25

### What Changed

Removed the Chadwm installation path from the Arch pipeline, leaving only Ohmychadwm. The renamed `600-chadwm.sh` → `600-ohmychadwm.sh` now installs ohmychadwm exclusively, and the dead chadwm decision point was stripped from the orchestrator and shared library.

### Technical Details

- `600-ohmychadwm.sh` — dropped `install_chadwm_package()`, the `_install_chadwm` flag and its `/tmp/install-chadwm` check, and the chadwm install block. Core packages + VirtualBox guest utils now install only when `/tmp/install-ohmychadwm` is present. Purpose header and the core-packages log line updated to ohmychadwm-only.
- `0-current-choices.sh` — removed the already-commented `#run_chadwm_choice` decision point and its comment (lines 112-113).
- `common/common.sh` — removed the now-dead `run_chadwm_choice()` function (it was the only writer of `/tmp/install-chadwm`, which nothing reads anymore).
- **Not touched:** the cross-distro `personal/settings/voyage-of-chadwm/*-chadwm/install-chadwm.sh` installers still build chadwm — that is the separate non-Arch subsystem, out of scope for the Arch pipeline.

### Files Modified

- [600-ohmychadwm.sh](600-ohmychadwm.sh)
- [0-current-choices.sh](0-current-choices.sh)
- [common/common.sh](common/common.sh)

## 2026.05.24

### What Changed

Full chadwm de-brand, triggered by `edu-chadwm` renaming its desktop config folder `arco-chadwm` → `chadwm` (Kiro de-brand). Two parts:

1. **Arch installers (functional fix)** — `arcolinux-desktops/chadwm.sh` and `ohmychadwm.sh` broke because they copied the now-gone `/etc/skel/.config/arco-chadwm`.
2. **Cross-distro `voyage-of-chadwm` migration** — all 16 distro chadwm installers now use `~/.config/chadwm`, and the 13 that pulled the desktop from the upstream **`arcolinux/arcolinux-chadwm`** repo were switched to clone **`erikdubois/edu-chadwm`** instead. (Correcting an earlier note in this log: those 13 were *not* self-contained — they cloned the ArcoLinux upstream, which is why renaming required switching the clone source.)

### Technical Details

- `arcolinux-desktops/chadwm.sh` — copies `/etc/skel/.config/chadwm` (was `arco-chadwm`); the `edu-chadwm-git` package now ships that path.
- `arcolinux-desktops/ohmychadwm.sh` — was copying `/etc/skel/.config/arco-chadwm` (latent copy-paste bug in an ohmychadwm installer); now copies `/etc/skel/.config/ohmychadwm`, its own config.
- `voyage-of-chadwm` (16 subtrees): `arcolinux/arcolinux-chadwm` → `erikdubois/edu-chadwm` clone source (+ `/tmp/arcolinux-chadwm` → `/tmp/edu-chadwm`), and `arco-chadwm` → `chadwm` across install scripts, run.sh, bar.sh, sxhkdrc, and gtk bookmarks. The mint bundled override dir `mint-chadwm/arco-chadwm/` was `git mv`'d to `chadwm/`.
- Stripped the `arcolinux.* / alci.online / ariser.eu` Website URL header lines (kept `erikdubois.be`) from the chadwm entry scripts (`install-chadwm.sh`, `1-all-in-one.sh`).
- **Left for follow-up** (see TODO): the parallel `arcolinux/arcolinux-powermenu` → `edu-powermenu` migration, and stripping the same brand URL headers from the ~150 non-chadwm install scripts across voyage-of-chadwm.

### Files Modified

- arcolinux-desktops/chadwm.sh, arcolinux-desktops/ohmychadwm.sh
- personal/settings/voyage-of-chadwm/ — all 16 `*-chadwm/` subtrees (install scripts, run.sh, bar.sh, sxhkdrc, bookmarks; mint bundled dir renamed)

## 2026.05.21

### What Changed

Refreshed the saved ckb-next config in `personal/settings/ckb-next/` from the now-working live config, and simplified `personal/920-ckb-next.sh` to match how autostart actually works on Erik's ohmychadwm setup.

### Technical Details

- `personal/settings/ckb-next/ckb-next.conf` updated from 199 B (stub) to 127 KB (the live, dialled-in config with all RGB profiles and key remaps).
- Removed `personal/settings/ckb-next/ckb-next.autostart.desktop` — `~/.config/autostart/*.desktop` is dead code on ohmychadwm (bare WM, no XDG autostart). GUI autostart is handled by `ohmychadwm/scripts/run.sh` via `command -v ckb-next && ckb-next --background`, with hardware-tolerant `pgrep -x` guard.
- `920-ckb-next.sh`: dropped the `~/.config/autostart` mkdir and the `.desktop` copy. Added a `log_info` note that GUI autostart is handled by `ohmychadwm/scripts/run.sh`. Daemon service (`ckb-next-daemon.service`) still enabled as before. Script remains hardware-gated by `hwinfo --keyboard | grep -qi corsair`.

### Files Modified

- [personal/settings/ckb-next/ckb-next.conf](personal/settings/ckb-next/ckb-next.conf)
- [personal/settings/ckb-next/ckb-next.autostart.desktop](personal/settings/ckb-next/ckb-next.autostart.desktop) (deleted)
- [personal/920-ckb-next.sh](personal/920-ckb-next.sh)

---

### What Changed (later, same day)

Removed two scripts that collided with system-level configs now owned by `edu-system-files` (Kiro block). Cross-stack audit between this personal install repo and the Kiro `edu-system-files` block identified that nemesis was overwriting Kiro-tuned files; ownership moved to the Kiro side.

### Technical Details

- `scripts/install-zram.sh` deleted — was writing `/etc/systemd/zram-generator.conf` with `lz4` + uncapped `ram/2`. `edu-system-files` now ships this file with `zstd` + `min(ram/2, 4096)` cap. Kiro owns zram tuning.
- `scripts/enable-oomd.sh` deleted — was writing `/etc/systemd/system.conf.d/90-memory-accounting.conf` including the deprecated `DefaultSwapAccounting=true`. `edu-system-files` ships the correct file (memory accounting only). Kiro owns this.
- `scripts/disable-oomd.sh` deleted as a pair — its remaining purpose was to undo what enable-oomd.sh did; with the enable side gone and Kiro owning the memory-accounting config, the disable script no longer has a meaningful job.
- Audit results recorded in [Kiro-HQ/TODO.md](/home/erik/Insync/Kiro/Kiro-HQ/TODO.md) item closed.

### Files Modified

- [scripts/install-zram.sh](scripts/install-zram.sh) (deleted)
- [scripts/enable-oomd.sh](scripts/enable-oomd.sh) (deleted)
- [scripts/disable-oomd.sh](scripts/disable-oomd.sh) (deleted)

---

### What Changed (later, same day — describe-mode for the launcher)

Wired up a "describe what each script does" feature in `scripts/1-install-scripts.sh` so a user can preview what a script will do without running it or reading its bash. Backed by a new `# Purpose:` block convention in each script's header and a small parsing helper in `common/common.sh`. Two scripts updated as a pilot; the remaining 15 are tracked in TODO.md.

### Technical Details

- New helper `extract_purpose <script>` in [common/common.sh](common/common.sh) — awk-based parser that returns the bullets under a script's `# Purpose` (or `# Purpose:`) header. Exits cleanly on the next blank-comment line, banner separator (`^##+`), or non-comment line.
- [scripts/1-install-scripts.sh](scripts/1-install-scripts.sh) updated:
    - `build_menu_items` now fills the dialog description column with each script's first Purpose bullet (truncated to 60 chars).
    - New top-of-checklist option **"Describe selected scripts (don't run anything)"** alongside the existing "Install all scripts". When checked, prints each selected script's full Purpose block and exits without running anything; if checked alone (no scripts), describes all discovered scripts.
    - New helpers `describe_selected_scripts`, `is_describe_selected`, `filter_out_describe_and_all`.
- Purpose blocks added to 2 scripts as pilot: [100-install-nemesis-software.sh](100-install-nemesis-software.sh) (5 bullets) and [120-install-nemesis-icon-themes.sh](120-install-nemesis-icon-themes.sh) (3 bullets). 8 other scripts already had Purpose blocks from earlier; 15 still need one (tracked in [TODO.md](TODO.md)).
- Format convention: a `##############...` banner line, `# Purpose` (no colon needed) on its own line, then `# - bullet` lines, then a closing banner. Sits right after the standard `DO NOT JUST RUN THIS` banner.

### Files Modified

- [common/common.sh](common/common.sh)
- [scripts/1-install-scripts.sh](scripts/1-install-scripts.sh)
- [100-install-nemesis-software.sh](100-install-nemesis-software.sh)
- [120-install-nemesis-icon-themes.sh](120-install-nemesis-icon-themes.sh)
- [TODO.md](TODO.md)

## 2026.05.18

### What Changed

Added `flake8` and `ruff` to the core packages installed by `110-install-core-software.sh`, ensuring Python linting tools are always present system-wide. Updated the Arch mirrorlist to the 2026-05-18 generated version with two new mirrors added and one stale mirror removed.

### Technical Details

- `flake8` and `ruff` added to the `install_core_packages()` array in alphabetical order alongside existing dev tools
- Mirrorlist regenerated: added `arch.ljkx.org` and `mirror.tzulo.com`, removed `mirror.thereisno.page/archlinux` (stale)
- No structural changes; pure package list and mirror maintenance

### Files Modified

- [110-install-core-software.sh](110-install-core-software.sh)
- [mirrorlist](mirrorlist)

---

## 2026.05.06

### What Changed

Extended `is_omarchy()` in [common/handle.sh](common/handle.sh) to detect Omarchy via an ATT marker file in addition to the existing plymouth config check.

### Technical Details

- Previous logic: `[[ -f /etc/plymouth/plymouthd.conf ]] && grep -qi "omarchy" /etc/plymouth/plymouthd.conf`
- New logic: same plymouth check **OR** `[[ -f /etc/att/att-omarchy-marker ]]`
- Curly-brace grouping `{ ...; } ||` is required so the `||` applies to the entire `&&` chain, not just the grep
- Matches the detection logic in ATT Python: `fn.check_content("omarchy", ...) or fn.os.path.isfile("/etc/att/att-omarchy-marker")`

### Files Modified

- [common/handle.sh](common/handle.sh)

---

## 2026.05.02

### What Changed

Fixed audio system: PulseAudio doesn't work with modern Spotify. Created [install-pipewire.sh](scripts/install-pipewire.sh) as the recommended audio backend (Arch default). Made both audio scripts symmetric so users can switch between PipeWire and PulseAudio. Enhanced [110-install-core-software.sh](110-install-core-software.sh) to safely skip plocate timer on systems where it's not enableable.

### Technical Details

- Spotify on modern Linux is hardcoded to use PipeWire (`pw.loop`); PulseAudio was breaking audio completely
- [install-pipewire.sh](scripts/install-pipewire.sh) cleanly removes PulseAudio and installs PipeWire + wireplumber. Installs and enables `pipewire-pulse` service for PulseAudio API compatibility (allows pavucontrol and PulseAudio-based apps to work). Removes stale `/etc/alsa/conf.d/99-pipewire-default.conf` that breaks ALSA when PipeWire is absent
- [install-pulseaudio.sh](scripts/install-pulseaudio.sh) enhanced to cleanly switch from PipeWire: stops/disables both `pipewire` and `pipewire-pulse` user services, removes PipeWire ALSA config, and removes all PipeWire packages before installing PulseAudio
- [110-install-core-software.sh](110-install-core-software.sh): plocate-updatedb.timer is a static unit on some systems and cannot be enabled via systemctl; added conditional check to skip enabling if unit state is static

### Files Modified

- [scripts/install-pipewire.sh](scripts/install-pipewire.sh) (updated with pipewire-pulse emulation)
- [scripts/install-pulseaudio.sh](scripts/install-pulseaudio.sh) (enhanced to properly switch from PipeWire)
- [110-install-core-software.sh](110-install-core-software.sh)

---

## 2026.05.01

### What Changed

Added `claude-code` AUR package installation to the AUR software script. Updated Chaotic AUR mirrorlist to the 2026-04-28 build.

### Technical Details

`install_aur_package claude-code` appended in [200-software-aur-repo.sh](200-software-aur-repo.sh) alongside the existing Opera AUR build. Two chaotic-mirrorlist package files present in `packages/` reflect the April→May mirrorlist refresh cycle.

### Files Modified

- [200-software-aur-repo.sh](200-software-aur-repo.sh)
- [mirrorlist](mirrorlist)
- [packages/chaotic-mirrorlist-20260406-1-any.pkg.tar.zst](packages/chaotic-mirrorlist-20260406-1-any.pkg.tar.zst)
- [packages/chaotic-mirrorlist-20260428-1-any.pkg.tar.zst](packages/chaotic-mirrorlist-20260428-1-any.pkg.tar.zst)

---

## 2026.04.26

### What Changed

Updated mirrorlist.

### Technical Details

Routine mirrorlist refresh.

### Files Modified

- [mirrorlist](mirrorlist)

---

## 2026.04.24

### What Changed

Updated chadwm configuration and SDDM KDE settings.

### Technical Details

Changes to [600-chadwm.sh](600-chadwm.sh) and the SDDM config at `personal/settings/sddm/kde_settings.conf`. Mirrorlist also refreshed.

### Files Modified

- [600-chadwm.sh](600-chadwm.sh)
- [mirrorlist](mirrorlist)
- [personal/settings/sddm/kde_settings.conf](personal/settings/sddm/kde_settings.conf)

---

## 2026.04.23

### What Changed

Extended chadwm support to Ubuntu and Linux Mint. Built out a "voyage of chadwm" collection — full chadwm install scripts for Ubuntu and Mint, covering dotfiles, sxhkdrc keybindings, picom config, alacritty config, and bar/run scripts.

### Technical Details

New directory structure under `personal/settings/voyage-of-chadwm/` with separate `ubuntu-chadwm/` and `mint-chadwm/` subtrees. Each contains an `install-chadwm.sh` orchestrator plus config subdirectories for both `arco-chadwm` and `ohmychadwm` variants. Alacritty configs use the `.toml` format.

### Files Modified

- [personal/settings/voyage-of-chadwm/ubuntu-chadwm/install-chadwm.sh](personal/settings/voyage-of-chadwm/ubuntu-chadwm/install-chadwm.sh)
- [personal/settings/voyage-of-chadwm/ubuntu-chadwm/dotfiles/alacritty/alacritty.toml](personal/settings/voyage-of-chadwm/ubuntu-chadwm/dotfiles/alacritty/alacritty.toml)
- [personal/settings/voyage-of-chadwm/mint-chadwm/install-chadwm.sh](personal/settings/voyage-of-chadwm/mint-chadwm/install-chadwm.sh)
- [personal/settings/voyage-of-chadwm/mint-chadwm/ohmychadwm/](personal/settings/voyage-of-chadwm/mint-chadwm/ohmychadwm/) (alacritty.toml, picom.conf, run.sh, sxhkdrc, uca.xml)
- [personal/settings/voyage-of-chadwm/mint-chadwm/arco-chadwm/](personal/settings/voyage-of-chadwm/mint-chadwm/arco-chadwm/) (bar.sh, config.def.h, picom.conf, run.sh, sxhkdrc, uca.xml)
- [mirrorlist](mirrorlist)

---

## 2026.04.21

### What Changed

Added Mint chadwm app installation scripts (PPA and Snap variants). Updated core software list and mirrorlist.

### Technical Details

Two new scripts: `install-apps-ppa.sh` (PPA-sourced apps for Mint chadwm) and `install-apps-snap.sh` (Snap-sourced apps). Core software script [110-install-core-software.sh](110-install-core-software.sh) updated.

### Files Modified

- [personal/settings/voyage-of-chadwm/mint-chadwm/install-apps-ppa.sh](personal/settings/voyage-of-chadwm/mint-chadwm/install-apps-ppa.sh)
- [personal/settings/voyage-of-chadwm/mint-chadwm/install-apps-snap.sh](personal/settings/voyage-of-chadwm/mint-chadwm/install-apps-snap.sh)
- [110-install-core-software.sh](110-install-core-software.sh)
- [mirrorlist](mirrorlist)
